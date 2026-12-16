/* ============================================================
   伊瑟利亚 · 上下文压缩（编年史 / Chronicle Compaction）
   ------------------------------------------------------------
   解决的问题：现有 prompt-assembler 的「历史裁剪」把最早的消息**直接删掉**，
   没有摘要、没有提示，而且触发刻度是错的（字符数/4，中文低估约 4 倍），
   实测 400 回合都不会触发 —— 等于没有管理，最后撞模型窗口整轮报错。

   本模块的做法（对齐 DSH 的 compaction 思路，但按这张卡特化）：

     1) 触发：**固定回合数**。未被压缩的回合数超过 everyTurns + keepRecentTurns 时，
        把最老的一批回合收成「一编年史卷」。
     2) 双层摘要：
        · 结构层（谁在哪、HP/等级/资产、同伴/NPC、任务）→ **直接读变量**，确定性、零幻觉；
        · 叙事层（发生了什么、伏笔）→ 让模型摘要成严格 JSON。
     3) 原始聊天记录**不删**，只把 compaction.coveredCount 往前推；卷只追加不改写。
     4) 缓存友好：每卷是**独立的一条 system 消息**，放在「预设 system 之后、最近若干回合之前」；
        追加新卷不会改动旧卷的字节，前缀能持续复用。
     5) 失败即回退：摘要调用失败 / JSON 解析失败 → **不推进 coveredCount**，历史原样保留。
   ============================================================ */
window.ST = window.ST || {};
(function (ST) {
  "use strict";

  ST.COMPACTION_DEFAULTS = {
    enabled: true,
    everyTurns: 20,        // 每积累多少回合收一卷
    keepRecentTurns: 8,    // 最近多少回合永远保留原文
    mergeAt: 12,           // 同层攒够多少份就往上合一份（12 卷 → 1 章，12 章 → 1 纪元）
    maxInputChars: 60000,  // 单批送进摘要的字符上限（防把 20 回合全文塞爆）
    summaryModel: "",      // 留空 = 用副 API
    temperature: 0.3,
    debug: false
  };

  /* ---------------- 分层结构（把线性增长压成对数） ---------------- */
  var LEVELS = ["vols", "chapters", "epochs"];
  var LEVEL_META = {
    vols: { label: "卷", one: "卷", title: "编年史·卷" },
    chapters: { label: "章", one: "章", title: "编年史·章" },
    epochs: { label: "纪元", one: "纪元", title: "编年史·纪元" }
  };
  ST.COMPACTION_LEVELS = LEVELS;

  /** 读取/迁移分层结构。老的 chat.compaction.volumes 会自动搬进 levels.vols。 */
  ST.levelsOf = function (compaction) {
    var c = compaction || {};
    if (c.levels && typeof c.levels === "object") {
      return {
        vols: c.levels.vols || [],
        chapters: c.levels.chapters || [],
        epochs: c.levels.epochs || []
      };
    }
    return { vols: c.volumes || [], chapters: [], epochs: [] };
  };

  /** 判断同层是否该往上合并 */
  ST.planMerge = function (compaction, cfg) {
    cfg = Object.assign({}, ST.COMPACTION_DEFAULTS, cfg || {});
    var lv = ST.levelsOf(compaction);
    var n = Math.max(2, Number(cfg.mergeAt) || 12);
    if (lv.chapters.length >= n) return { from: "chapters", to: "epochs", inputs: lv.chapters.slice(0, n) };
    if (lv.vols.length >= n) return { from: "vols", to: "chapters", inputs: lv.vols.slice(0, n) };
    return null;
  };

  /** 执行一次合并：把 inputs 从 from 层摘掉，把 merged 放进 to 层（纯函数） */
  ST.applyMerge = function (chat, plan, merged) {
    var lv = ST.levelsOf(chat.compaction);
    var drop = Object.create(null);
    (plan.inputs || []).forEach(function (v) { drop[v.index] = true; });
    var remain = lv[plan.from].filter(function (v) { return !drop[v.index]; });
    var next = {
      vols: lv.vols, chapters: lv.chapters, epochs: lv.epochs
    };
    next[plan.from] = remain;
    next[plan.to] = lv[plan.to].concat([merged]);
    var prev = chat.compaction || {};
    chat.compaction = {
      levels: next,
      coveredCount: prev.coveredCount || 0,
      turnsCovered: prev.turnsCovered || 0,
      mergeCount: (prev.mergeCount || 0) + 1,
      updatedAt: Date.now()
    };
    return chat.compaction;
  };

  /** 渲染顺序：纪元 → 章 → 卷（粗到细，符合阅读直觉），每份一条独立消息 */
  ST.compactionVolumesOf = function (chat) {
    var lv = ST.levelsOf(chat && chat.compaction);
    var out = [];
    ["epochs", "chapters", "vols"].forEach(function (k) {
      lv[k].forEach(function (item) { var t = ST.renderVolume(item); if (t) out.push(t); });
    });
    return out;
  };

  /** 分层统计（用于设置界面/调试） */
  ST.compactionStats = function (chat) {
    var lv = ST.levelsOf(chat && chat.compaction);
    return { vols: lv.vols.length, chapters: lv.chapters.length, epochs: lv.epochs.length, coveredCount: (chat && chat.compaction && chat.compaction.coveredCount) || 0 };
  };


  /* ---------------- token 估算（修正中文低估） ---------------- */
  /** CJK 及全角标点 ≈ 1 token/字；其余 ≈ 1 token/4 字符 */
  ST.estimateTokens = function (text) {
    var s = String(text == null ? "" : text);
    var cjk = 0, other = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if ((c >= 0x3000 && c <= 0x9fff) || (c >= 0xff00 && c <= 0xffef) || (c >= 0x2e80 && c <= 0x2eff)) cjk++;
      else other++;
    }
    return Math.round(cjk + other / 4);
  };
  ST.estimateMessagesTokens = function (messages) {
    return (messages || []).reduce(function (a, m) {
      return a + 4 + (m && m.role === "user" ? 2 : 0) + ST.estimateTokens(m && m.content);
    }, 0);
  };

  /* ---------------- 触发判断（纯函数，便于测试） ---------------- */
  /** 统计 messages 里的回合数（以 user 消息计） */
  function turnStarts(messages) {
    var idx = [];
    (messages || []).forEach(function (m, i) { if (m && m.role === "user") idx.push(i); });
    return idx;
  }

  /**
   * @returns {{
   *   compact: boolean, reason: string, pendingTurns: number, totalTurns: number,
   *   fromIndex: number, toIndexExclusive: number, turns: number, chars: number
   * }}
   */
  ST.decideCompaction = function (messages, compaction, cfg) {
    cfg = Object.assign({}, ST.COMPACTION_DEFAULTS, cfg || {});
    var all = messages || [];
    var covered = Math.max(0, Math.min((compaction && compaction.coveredCount) || 0, all.length));
    var rest = all.slice(covered);
    var starts = turnStarts(rest);
    var totalTurns = starts.length;
    var keep = Math.max(0, Number(cfg.keepRecentTurns) || 0);
    var every = Math.max(1, Number(cfg.everyTurns) || 20);
    var pending = totalTurns - keep;

    var base = { compact: false, pendingTurns: Math.max(0, pending), totalTurns: totalTurns, fromIndex: covered, toIndexExclusive: covered, turns: 0, chars: 0 };
    if (!cfg.enabled) return Object.assign(base, { reason: "compaction disabled" });
    if (pending < every) return Object.assign(base, { reason: "pending " + Math.max(0, pending) + " < everyTurns " + every });

    /* 覆盖：第 1 个 .. 第 pending 个回合（即「最近 keep 个回合」之前的全部） */
    var endExclusiveLocal = pending < totalTurns ? starts[pending] : rest.length;
    var batch = rest.slice(0, endExclusiveLocal);
    var chars = batch.reduce(function (a, m) { return a + String((m && m.content) || "").length; }, 0);
    return {
      compact: true,
      reason: "ready " + pending + " turns",
      pendingTurns: pending,
      totalTurns: totalTurns,
      fromIndex: covered,
      toIndexExclusive: covered + endExclusiveLocal,
      turns: pending,
      chars: chars
    };
  };

  /* ---------------- 结构层：直接从变量树抽状态（零幻觉） ---------------- */
  ST.buildStateSnapshot = function (variables) {
    var v = variables || {};
    var out = [];
    var w = v.世界 || {};
    if (w.日期) out.push("日期 " + w.日期);
    var loc = w.当前地点 || w.当前位置 || (w.地图 && w.地图.当前区域);
    if (loc) out.push("位置 " + loc);
    var p = v.主角 || {};
    var bs = p.基础状态 || {};
    if (bs.HP && bs.HP.最大) out.push("主角 HP " + bs.HP.当前 + "/" + bs.HP.最大);
    if (bs.MP && bs.MP.最大) out.push("MP " + bs.MP.当前 + "/" + bs.MP.最大);
    if (bs.SP && bs.SP.最大) out.push("SP " + bs.SP.当前 + "/" + bs.SP.最大);
    if (bs.总等级 != null) out.push("总等级 " + bs.总等级);
    var money = p.资产与能力 && p.资产与能力.货币;
    if (money != null) out.push("货币 " + money);
    var allies = Object.keys(v.同伴 || {});
    if (allies.length) out.push("同伴 " + allies.join("、"));
    var npcs = Object.keys(v.主要NPC || {});
    if (npcs.length) out.push("主要NPC " + npcs.join("、"));
    var quests = Object.keys(p.任务 || {});
    if (quests.length) out.push("任务 " + quests.join("、"));
    return out.join("；");
  };

  /* ---------------- 摘要提示词 ---------------- */
  var SUMMARY_SYSTEM = [
    "你是《伊瑟利亚大陆》跑团卡的编年史官。把给定的若干回合剧情压缩成一份**可长期留存的编年史条目**。",
    "只记录已经发生的事实，不要推测、不要评价、不要补充设定。拿不准的宁可不写。",
    "严格输出 JSON，不要任何多余文字：",
    "{",
    '  "dateRange": "起始日期 → 结束日期（从剧情里能找到就填，找不到留空）",',
    '  "locations": ["按出场顺序的地点"],',
    '  "timeline": [{ "date": "若有具体日期则填", "event": "一句话事件（≤40字）" }],',
    '  "characters": [{ "name": "角色名", "change": "这一段的身份/关系/状态变化（≤40字）" }],',
    '  "threads": ["尚未了结的线索、承诺、伏笔（每条≤40字）"],',
    '  "summary": "2~4 句话的叙事概述，保留因果与转折"',
    "}",
    "要求：timeline 按时间先后排列；只写这一段里真正发生的事；人物只写有变化的。"
  ].join("\n");

  /* 分层合并用的提示词：把 N 份同级摘要再压成 1 份上一级摘要 */
  var MERGE_SYSTEM = [
    "你是《伊瑟利亚大陆》跑团卡的编年史官。下面给你若干份**同级编年史摘要**，请把它们合并成**一份上一级摘要**。",
    "合并原则（与压缩相反，这里要主动丢弃细节、保住骨架）：",
    "· timeline 只留**改变走向**的事件，日常琐事全部丢掉；条数不超过 12 条。",
    "· characters 只留**关系或身份发生了持久变化**的，条数不超过 10 条；合并同一个人的多次变化为最终状态。",
    "· threads 只留**至今仍未了结**的线索；已经了结的删掉。",
    "· summary 用 3~5 句话写清这一段时期的整体脉络（谁和谁成了什么关系、势力格局怎么变了）。",
    "只记录摘要里写过的事实，不要推演、不要补充、不要编造。拿不准的宁可不写。",
    "严格输出同样的 JSON，不要任何多余文字：",
    "{",
    '  "dateRange": "起始日期 → 结束日期",',
    '  "locations": ["关键地点"],',
    '  "timeline": [{ "date": "", "event": "改变走向的事件" }],',
    '  "characters": [{ "name": "", "change": "最终关系/身份状态" }],',
    '  "threads": ["仍未了结的线索"],',
    '  "summary": "3~5 句的时期概述"',
    "}"
  ].join("\n");

  function buildSummaryInput(batch, meta) {
    var lines = [];
    lines.push("【本次要压缩的范围】第 " + meta.fromTurn + " ~ " + meta.toTurn + " 回合");
    lines.push("【压缩前的状态快照（来自变量，供你锚定时间与人物，不要照抄）】" + (meta.snapshot || "（无）"));
    lines.push("");
    lines.push("【剧情原文】");
    var used = 0, capped = Number(meta.maxInputChars) || 60000;
    for (var i = 0; i < batch.length; i++) {
      var m = batch[i];
      var role = m.role === "user" ? "玩家" : "叙事";
      var text = String(m.content || "");
      if (used + text.length > capped) { lines.push("…（篇幅所限，后续回合已省略）"); break; }
      used += text.length;
      lines.push("── " + role + " ──");
      lines.push(text);
    }
    return lines.join("\n");
  }

  /** 分层合并的输入：N 份同级摘要拼在一起 */
  function buildMergeInput(body, meta) {
    return [
      "【本次要合并成】" + (meta.label || meta.level) + "（覆盖第 " + meta.fromTurn + " ~ " + meta.toTurn + " 回合，共 " + meta.count + " 份下级摘要）",
      "【当前状态快照（来自变量，供你判断哪些线索还没了结）】" + (meta.snapshot || "（无）"),
      "",
      "【待合并的下级摘要】",
      body
    ].join("\n");
  }

  function parseVolumeJson(text) {
    var s = String(text || "");
    var m = /\{[\s\S]*\}/.exec(s);
    if (!m) return null;
    try {
      var o = JSON.parse(m[0]);
      if (!o || typeof o !== "object") return null;
      var arr = function (x) { return Array.isArray(x) ? x : []; };
      return {
        dateRange: String(o.dateRange || "").trim(),
        locations: arr(o.locations).map(String).slice(0, 20),
        timeline: arr(o.timeline).map(function (t) {
          return { date: String((t && t.date) || "").trim(), event: String((t && t.event) || "").trim() };
        }).filter(function (t) { return t.event; }).slice(0, 40),
        characters: arr(o.characters).map(function (c) {
          return { name: String((c && c.name) || "").trim(), change: String((c && c.change) || "").trim() };
        }).filter(function (c) { return c.name; }).slice(0, 30),
        threads: arr(o.threads).map(String).filter(Boolean).slice(0, 20),
        summary: String(o.summary || "").trim()
      };
    } catch (e) { return null; }
  }

  /* ---------------- 渲染成注入文本（确定性，缓存友好） ---------------- */
  ST.renderVolume = function (vol) {
    if (!vol) return "";
    var lv = vol.level || "vols";
    var meta = LEVEL_META[lv] || LEVEL_META.vols;
    var L = [];
    var head = "[" + meta.title + vol.index + " | 第 " + vol.fromTurn + "~" + vol.toTurn + " 回合";
    if (vol.dateRange) head += " | " + vol.dateRange;
    head += "]";
    L.push(head);
    (vol.timeline || []).forEach(function (t) {
      if (t.event) L.push("· " + (t.date ? t.date + " " : "") + t.event);
    });
    if (vol.characters && vol.characters.length) {
      L.push("【人物】" + vol.characters.map(function (c) { return c.name + "：" + (c.change || "—"); }).join("；"));
    }
    if (vol.locations && vol.locations.length) L.push("【地点】" + vol.locations.join(" → "));
    if (vol.threads && vol.threads.length) L.push("【未结线索】" + vol.threads.join("；"));
    if (vol.snapshot) L.push("【压缩时状态】" + vol.snapshot);
    if (vol.summary) L.push("【概述】" + vol.summary);
    L.push("[/" + meta.title + vol.index + "]");
    return L.join("\n");
  };

  /** 把卷写进 chat（纯函数式：不原地改旧对象）。
      必须同时累加 turnsCovered —— 否则下一卷的「第 N~M 回合」会从 1 重新开始。 */
  ST.applyVolume = function (chat, volume, coveredTo) {
    var prev = chat.compaction || {};
    var lv = ST.levelsOf(prev);
    var span = Math.max(0, (Number(volume.toTurn) || 0) - (Number(volume.fromTurn) || 0) + 1);
    var v = Object.assign({}, volume, { level: "vols" });
    chat.compaction = {
      levels: { vols: lv.vols.concat([v]), chapters: lv.chapters, epochs: lv.epochs },
      coveredCount: Math.max(0, coveredTo | 0),
      turnsCovered: (Number(prev.turnsCovered) || 0) + span,
      mergeCount: prev.mergeCount || 0,
      updatedAt: Date.now()
    };
    return chat.compaction;
  };

  /* ---------------- 模型调用（副 API 优先，失败回落主 API） ---------------- */
  function resolveEndpoint(apiSettings, cfg) {
    var api = apiSettings || {};
    var sec = api.secondary || {};
    var useSec = !!sec.enabled;
    var base = useSec ? sec : api;
    return {
      target: useSec ? "secondary" : "primary",
      /* 次 API 的地址/密钥留空时回落主接口 —— 只填主接口也能跑压缩 */
      baseUrl: String(base.baseUrl || api.baseUrl || "").replace(/\/$/, ""),
      apiKey: base.apiKey || api.apiKey || "",
      model: cfg.summaryModel || base.model || api.model || ""
    };
  }

  async function callOnce(ep, body, timeoutMs) {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, timeoutMs || 60000);
    try {
      var res = await fetch(ep.baseUrl + "/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + (ep.apiKey || "") },
        body: JSON.stringify(Object.assign({ model: ep.model }, body)),
        signal: ctrl.signal
      });
      if (!res.ok) {
        var t = "";
        try { t = (await res.text()).slice(0, 200); } catch (e) { /* ignore */ }
        throw new Error("HTTP " + res.status + (t ? " · " + t : ""));
      }
      var data = await res.json();
      var msg = data && data.choices && data.choices[0] && data.choices[0].message;
      if (!msg) throw new Error("响应结构异常");
      return msg;
    } finally { clearTimeout(timer); }
  }

  function makeDefaultCallModel(apiSettings, cfg) {
    return async function (messages) {
      var ep = resolveEndpoint(apiSettings, cfg);
      var body = { messages: messages, temperature: Number(cfg.temperature) || 0.3, stream: false };
      try {
        return await callOnce(ep, body, (apiSettings && apiSettings.timeout) || 60000);
      } catch (err) {
        if (ep.target === "secondary") {
          var pri = { baseUrl: String(apiSettings.baseUrl || "").replace(/\/$/, ""), apiKey: apiSettings.apiKey || "", model: cfg.summaryModel || apiSettings.model };
          body.model = pri.model;
          return await callOnce(pri, body, (apiSettings && apiSettings.timeout) || 60000);
        }
        throw err;
      }
    };
  }

  /* ---------------- 对外：压缩器 ---------------- */
  ST.createCompactor = function (options) {
    options = options || {};
    var cfg = Object.assign({}, ST.COMPACTION_DEFAULTS, options.config || {});
    var callModel = options.callModel || makeDefaultCallModel(options.apiSettings || {}, cfg);
    var log = cfg.debug ? function () { try { console.log.apply(console, ["[COMPACT]"].concat([].slice.call(arguments))); } catch (e) { /* ignore */ } } : function () {};

    return {
      config: cfg,
      decide: function (chat) {
        return ST.decideCompaction((chat && chat.messages) || [], chat && chat.compaction, cfg);
      },
      /**
       * 执行一次压缩。**失败不推进 coveredCount**（历史原样保留）。
       * @returns {Promise<{ok:boolean, reason?:string, volume?:object, decision?:object, error?:string}>}
       */
      compact: async function (chat) {
        if (!chat || !Array.isArray(chat.messages)) return { ok: false, reason: "no chat" };
        var d = this.decide(chat);
        if (!d.compact) return { ok: false, reason: d.reason, decision: d };

        var batch = chat.messages.slice(d.fromIndex, d.toIndexExclusive);
        var prevVolumes = ST.levelsOf(chat.compaction).vols;
        var fromTurn = (chat.compaction && chat.compaction.turnsCovered || 0) + 1;
        var meta = {
          fromTurn: fromTurn,
          toTurn: fromTurn + d.turns - 1,
          snapshot: ST.buildStateSnapshot(chat.variables || {}),
          maxInputChars: cfg.maxInputChars
        };

        var msg;
        try {
          msg = await callModel([
            { role: "system", content: SUMMARY_SYSTEM },
            { role: "user", content: buildSummaryInput(batch, meta) }
          ]);
        } catch (err) {
          log("摘要调用失败，保持原文：", err && err.message);
          return { ok: false, reason: "summary call failed", error: String((err && err.message) || err), decision: d };
        }

        var parsed = parseVolumeJson(msg && msg.content);
        if (!parsed) {
          log("摘要 JSON 解析失败，保持原文");
          return { ok: false, reason: "summary parse failed", decision: d };
        }

        var volume = Object.assign({
          level: "vols",
          index: prevVolumes.length + 1,
          fromTurn: meta.fromTurn,
          toTurn: meta.toTurn,
          coveredFrom: (batch[0] && batch[0].id) || null,
          coveredTo: (batch[batch.length - 1] && batch[batch.length - 1].id) || null,
          snapshot: meta.snapshot,
          createdAt: Date.now()
        }, parsed);

        volume.text = ST.renderVolume(volume);
        log("卷" + volume.index + " 覆盖第 " + meta.fromTurn + "~" + meta.toTurn + " 回合，原文字符 " + d.chars + " → 摘要字符 " + volume.text.length);
        return { ok: true, volume: volume, decision: d };
      },

      /** 本次是否需要向上合并（12 卷 → 1 章 / 12 章 → 1 纪元） */
      mergePlan: function (chat) { return ST.planMerge(chat && chat.compaction, cfg); },

      /**
       * 执行一次分层合并。失败**不动任何数据**（卷原样留着）。
       * @returns {Promise<{ok:boolean, level?:string, merged?:object, plan?:object, reason?:string}>}
       */
      merge: async function (chat) {
        if (!chat) return { ok: false, reason: "no chat" };
        var plan = ST.planMerge(chat.compaction, cfg);
        if (!plan) return { ok: false, reason: "nothing to merge" };

        var lv = ST.levelsOf(chat.compaction);
        var nextIndex = lv[plan.to].length + 1;
        var fromTurn = Math.min.apply(null, plan.inputs.map(function (v) { return Number(v.fromTurn) || 0; }));
        var toTurn = Math.max.apply(null, plan.inputs.map(function (v) { return Number(v.toTurn) || 0; }));
        var meta = {
          level: plan.to,
          label: (LEVEL_META[plan.to] || {}).title || plan.to,
          count: plan.inputs.length,
          fromTurn: fromTurn,
          toTurn: toTurn,
          snapshot: ST.buildStateSnapshot(chat.variables || {}),
          maxInputChars: cfg.maxInputChars
        };

        /* 合并的输入是「已经压缩过的摘要」，所以体积天然可控；仍然设上限兜底 */
        var body = plan.inputs.map(function (v) { return ST.renderVolume(v); }).join("\n\n");
        if (body.length > (Number(cfg.maxInputChars) || 60000)) body = body.slice(0, cfg.maxInputChars);

        var msg;
        try {
          msg = await callModel([
            { role: "system", content: MERGE_SYSTEM },
            { role: "user", content: buildMergeInput(body, meta) }
          ]);
        } catch (err) {
          log("合并调用失败，保持原样：", err && err.message);
          return { ok: false, reason: "merge call failed", error: String((err && err.message) || err), plan: plan };
        }
        var parsed = parseVolumeJson(msg && msg.content);
        if (!parsed) {
          log("合并 JSON 解析失败，保持原样");
          return { ok: false, reason: "merge parse failed", plan: plan };
        }

        var merged = Object.assign({
          level: plan.to,
          index: nextIndex,
          fromTurn: fromTurn,
          toTurn: toTurn,
          mergedFrom: plan.inputs.map(function (v) { return v.level + v.index; }),
          createdAt: Date.now()
        }, parsed);
        merged.text = ST.renderVolume(merged);
        log("合并 " + plan.inputs.length + " 份「" + (LEVEL_META[plan.from] || {}).label + "」→ " + meta.label + merged.index +
          "（第 " + fromTurn + "~" + toTurn + " 回合，摘要字符 " + merged.text.length + "）");
        return { ok: true, level: plan.to, merged: merged, plan: plan };
      }
    };
  };
})(window.ST);
