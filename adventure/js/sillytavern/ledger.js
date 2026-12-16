/* ============================================================
   SillyTavern Web — 账本（方案 C）
   ------------------------------------------------------------
   目标：把「记账」从主模型上下文里拆出去（防污染）。
   · 世界账 / 物品账 / 剧情账：纯函数，从规则引擎结算前后的变量树 diff 出流水，零 LLM
   · 人物账：独立上下文的「书记官」代理（次 API 优先），只读本轮正文 + 当前人物账
   · 四本账存 chat.ledgers，互不混写；人物账可（可选）以极简摘要注入主模型
   挂载点：store.js 回合落库后（纯函数部分同步，书记官异步后台）
   ============================================================ */
(function (ST) {
  "use strict";

  ST.LEDGER_DEFAULTS = {
    enabled: true,       // 人物书记官开关（纯函数流水不受此开关影响）
    inject: false,       // 人物账极简摘要注入主模型（默认关，保持隔离）
    maxBody: 8000,       // 喂给书记官的正文上限（字符）
    maxChars: 40         // 人物账最多追踪的人数
  };

  /* ---------------- 纯函数：从变量树 diff 抽流水 ---------------- */

  function pathOf(v, seg) {
    var cur = v;
    for (var i = 0; i < seg.length; i++) {
      if (!cur || typeof cur !== "object") return undefined;
      cur = cur[seg[i]];
    }
    return cur;
  }

  /** 世界账：日期 / 当前地点 / 当前位置 的变更流水 */
  ST.extractWorldLedger = function (prevVars, nextVars, turn) {
    var out = [];
    var prev = prevVars || {}, next = nextVars || {};
    var pWorld = pathOf(prev, ["世界"]) || {};
    var nWorld = pathOf(next, ["世界"]) || {};
    var keys = [["日期", "date"], ["当前地点", "loc"], ["当前位置", "region"], ["当前区域", "region"]];
    var changes = [];
    keys.forEach(function (kv) {
      var k = kv[0], tag = kv[1];
      var a = pWorld[k], b = nWorld[k];
      if (a === b) return;
      if (a === undefined && (b === undefined || b === "")) return;
      changes.push({ field: k, from: a === undefined ? null : a, to: b === undefined ? null : b });
    });
    if (changes.length) {
      out.push({
        turn: turn,
        date: nWorld.日期 || pWorld.日期 || "",
        loc: nWorld.当前地点 || pWorld.当前地点 || "",
        changes: changes
      });
    }
    return out;
  };

  /** 物品账：物品栏逐件进出流水（新增 / 数量变化 / 移除） */
  ST.extractItemLedger = function (prevVars, nextVars, turn) {
    var out = [];
    var pInv = pathOf(prevVars, ["主角", "资产与能力", "物品栏"]) || {};
    var nInv = pathOf(nextVars, ["主角", "资产与能力", "物品栏"]) || {};
    var names = {};
    Object.keys(pInv).forEach(function (n) { names[n] = true; });
    Object.keys(nInv).forEach(function (n) { names[n] = true; });
    Object.keys(names).forEach(function (name) {
      var a = pInv[name], b = nInv[name];
      var qa = (a && typeof a === "object") ? (Number(a.数量) || (a.数量 === undefined ? 1 : 0)) : (typeof a === "number" ? a : (a ? 1 : 0));
      var qb = (b && typeof b === "object") ? (Number(b.数量) || (b.数量 === undefined ? 1 : 0)) : (typeof b === "number" ? b : (b ? 1 : 0));
      if (qa === qb) return;
      out.push({
        turn: turn,
        item: name,
        op: qa === 0 ? "gain" : (qb === 0 ? "lose" : "delta"),
        delta: qb - qa,
        now: qb
      });
    });
    return out;
  };

  /* 编剧账：由书记官（独立上下文）维护的长远规划 —— 主线走向 / 阶段目标 / 伏笔 / 待回收 / 下一步。
     与「人物账」同一次调用产出（同一份近况读两次没有意义），存 chat.ledgers.screenplay。 */
  ST.mergeScreenplay = function (prev, next, turn) {
    var base = Object.assign({ 主线走向: "", 阶段目标: "", 伏笔: [], 待回收: [], 下一步: "", review: [], economy: [], turn: 0 }, prev || {});
    if (!next || typeof next !== "object") return base;
    ["主线走向", "阶段目标", "下一步"].forEach(function (k) { if (next[k]) base[k] = String(next[k]).slice(0, 240); });
    ["伏笔", "待回收"].forEach(function (k) {
      if (Array.isArray(next[k])) {
        var merged = (base[k] || []).concat(next[k].map(function (x) { return String(x).slice(0, 120); }));
        base[k] = merged.slice(-12);
      }
    });
    /* 经济账：每轮一份 { 收入[], 支出[], 产业, turn }，保留最近 12 轮 */
    if (next.economy && typeof next.economy === "object") {
      function moneyList(arr) {
        if (!Array.isArray(arr)) return [];
        return arr.slice(0, 12).map(function (x) {
          return {
            项目: String((x && x.项目) || "").slice(0, 40),
            金额: Number(x && x.金额) || 0,
            单位: String((x && x.单位) || "")
          };
        }).filter(function (x) { return x.项目; });
      }
      var ec = {
        收入: moneyList(next.economy.收入),
        支出: moneyList(next.economy.支出),
        产业: String(next.economy.产业 || "").slice(0, 120),
        turn: Number(turn) || 0
      };
      if (ec.收入.length || ec.支出.length || ec.产业) {
        var eco = Array.isArray(base.economy) ? base.economy.slice() : [];
        eco.push(ec);
        base.economy = eco.slice(-12);
      }
    }
    /* 审校栏（原「工头监修」并进来）：只保留最近 12 条，越新越靠后 */
    if (Array.isArray(next.review)) {
      var rv = (base.review || []).concat(next.review.map(function (x) { return String(x).slice(0, 160); })).filter(Boolean);
      base.review = rv.slice(-12);
    }
    base.turn = Number(turn) || base.turn;
    return base;
  };

  /** 剧情账：任务新增 / 状态变更 + 等阶与主线推进（纯规则可确证的） */
  ST.extractPlotLedger = function (prevVars, nextVars, turn) {
    var out = [];
    var pTask = pathOf(prevVars, ["主角", "任务"]) || {};
    var nTask = pathOf(nextVars, ["主角", "任务"]) || {};
    var names = {};
    Object.keys(pTask).forEach(function (n) { names[n] = true; });
    Object.keys(nTask).forEach(function (n) { names[n] = true; });
    Object.keys(names).forEach(function (name) {
      var a = pTask[name], b = nTask[name];
      var sa = (a && typeof a === "object") ? String(a.状态 || "") : "";
      var sb = (b && typeof b === "object") ? String(b.状态 || "") : "";
      if (!a) out.push({ turn: turn, kind: "quest-new", what: name, detail: sb });
      else if (sa !== sb) out.push({ turn: turn, kind: "quest-status", what: name, detail: sa ? (sa + " → " + sb) : sb });
    });
    var pTier = pathOf(prevVars, ["主角", "等阶"]);
    var nTier = pathOf(nextVars, ["主角", "等阶"]);
    if (pTier !== nTier && nTier) out.push({ turn: turn, kind: "tier", what: String(nTier), detail: "" });
    return out;
  };

  /* ---------------- 人物账 merge ---------------- */

  /** 把书记官输出 merge 进当前人物账；非法输出原样返回，绝不抛异常 */
  ST.mergeCharacterLedger = function (current, delta, turn, maxChars) {
    var out = current && typeof current === "object" ? Object.assign({}, current) : {};
    var chars = delta && typeof delta === "object" && delta.characters && typeof delta.characters === "object" ? delta.characters : null;
    if (!chars) return out;
    Object.keys(chars).forEach(function (name) {
      var v = chars[name];
      if (!v || typeof v !== "object" || !name) return;
      var prev = out[name] || {};
      out[name] = {
        alive: typeof v.alive === "boolean" ? v.alive : (prev.alive !== undefined ? prev.alive : true),
        status: String(v.status != null ? v.status : (prev.status || "")).slice(0, 120),
        relation: String(v.relation != null ? v.relation : (prev.relation || "")).slice(0, 120),
        personality: String(v.personality != null ? v.personality : (prev.personality || "")).slice(0, 80),
        note: String(v.note != null ? v.note : (prev.note || "")).slice(0, 200),
        lastSeenTurn: Number(turn) || (prev.lastSeenTurn || 0)
      };
    });
    /* 超出容量：按 lastSeenTurn 淘汰最久没出现的 */
    var limit = Number(maxChars) || 40;
    var names = Object.keys(out);
    if (names.length > limit) {
      names.sort(function (a, b) { return (out[b].lastSeenTurn || 0) - (out[a].lastSeenTurn || 0); })
        .slice(limit).forEach(function (n) { delete out[n]; });
    }
    return out;
  };

  /* ---------------- 摘要（供注入 / 查看） ---------------- */

  /** 一行式人物摘要：只取在世且最近出现的人物，每人一句（注入主模型用，默认关） */
  ST.summarizeCharacterLedger = function (chars, opts) {
    var o = opts || {};
    var max = Number(o.max) || 8;
    if (!chars || typeof chars !== "object") return "";
    var names = Object.keys(chars).filter(function (n) { return chars[n] && chars[n].alive !== false; });
    names.sort(function (a, b) { return (chars[b].lastSeenTurn || 0) - (chars[a].lastSeenTurn || 0); });
    return names.slice(0, max).map(function (n) {
      var c = chars[n];
      var bits = [n];
      if (c.relation) bits.push(c.relation);
      if (c.status) bits.push(c.status);
      return bits.filter(Boolean).join("：");
    }).join("\n");
  };

  /** 四本账的查看快照（弹层用）：各账截尾，防弹层过大 */
  ST.ledgerSnapshot = function (ledgers, limits) {
    var L = ledgers || {};
    var lim = limits || { world: 30, items: 60, plot: 30 };
    return {
      turn: L.turn || 0,
      characters: L.characters || {},
      world: (L.world || []).slice(-lim.world),
      items: (L.items || []).slice(-lim.items),
      plot: (L.plot || []).slice(-lim.plot),
      screenplay: L.screenplay || null,
      review: (L.screenplay && L.screenplay.review) || [],
      economy: (L.screenplay && L.screenplay.economy) || []
    };
  };

  /* ---------------- 家族培养：把书记官的分点结果落进变量树 ----------------
     只动子辈；点数按「进度折算 − 已用」封顶，书记官想超发也超不了；
     资质天生不可改，只在完全缺失时补填一次。 */
  var CULT_ATTRS = ["力量", "敏捷", "体质", "智力", "感知", "魅力"];

  ST.cultivationQuota = function (member) {
    var plan = (member && member.培养计划) || {};
    var progress = Number(plan.成长进度) || 0;
    var pool = (ST.attrPoolOf ? ST.attrPoolOf(member) : 5);
    var earned = Math.min(pool, Math.floor(progress / 10));
    var used = (ST.usedPool ? ST.usedPool(member) : 0);
    return { earned: earned, used: used, avail: Math.max(0, earned - used), pool: pool };
  };

  /** 返回 { granted, applied[], notes[] } */
  ST.applyCultivation = function (vars, list, today) {
    var out = { granted: 0, applied: [], notes: [] };
    if (!vars || typeof vars !== "object" || !Array.isArray(list)) return out;
    var members = vars.家族 && vars.家族.成员;
    if (!members || typeof members !== "object") return out;
    list.forEach(function (item) {
      if (!item || typeof item !== "object") return;
      var name = String(item.成员 || item.name || "").trim();
      var m = members[name];
      if (!m) { out.notes.push("未找到成员「" + name + "」"); return; }
      if (String(m.世代 || "") !== "子辈") { out.notes.push(name + " 不是子辈，跳过培养"); return; }
      if (/已故|失踪|已独立/.test(String(m.存亡 || ""))) { out.notes.push(name + " 已不在培养期"); return; }
      var q = ST.cultivationQuota(m);
      var adult = /已成年|true/.test(String(m.已成年)) || Number(m.年龄) >= (ST.ADULT_AGE || 16);
      var base = adult ? 10 : 0;
      var alloc = (item.分配 && typeof item.分配 === "object") ? item.分配 : {};
      if (!m.基础属性 || typeof m.基础属性 !== "object") m.基础属性 = {};
      var left = q.avail, took = {};
      CULT_ATTRS.forEach(function (k) {
        var want = Math.max(0, Math.min(3, Math.floor(Number(alloc[k]) || 0)));
        var give = Math.min(want, left);
        if (!give) return;
        m.基础属性[k] = Math.max(base, Number(m.基础属性[k]) || base) + give;
        left -= give;
        took[k] = give;
        out.granted += give;
      });
      if (Object.keys(took).length) {
        if (!Array.isArray(m.培养记录)) m.培养记录 = [];
        m.培养记录.push({
          时间: String(today || ""),
          内容: String(item.记录 || "按期培养").slice(0, 120),
          效果: Object.keys(took).map(function (k) { return k + "+" + took[k]; }).join("、")
        });
        if (m.培养记录.length > 30) m.培养记录 = m.培养记录.slice(-30);
        out.applied.push({ 成员: name, 分配: took, 描述: String(item.描述 || ""), 记录: String(item.记录 || "") });
      }
      if (item.描述) m.描述 = String(item.描述).slice(0, 200);
      if (item.资质 && !m.资质) m.资质 = item.资质;
      else if (item.资质 && m.资质) out.notes.push(name + " 资质为天生，不予改写");
    });
    return out;
  };

  /* ---------------- 人物书记官（独立上下文的 LLM 代理） ---------------- */

  var LEDGER_SYSTEM = [
    "你是《伊瑟利亚大陆》跑团卡的「人物书记官」。你只维护人物账，绝不改写剧情、绝不生成正文。",
    "输入：本轮剧情正文、主角身份快照、当前人物账。",
    "任务：从正文中识别【新出现的人物】与【已有人物的状态变化】（在场/离开/受伤/死亡/态度转变/新结识），输出人物账增量。",
    "规则：",
    "· 只记录正文可确证的信息，不脑补；正文没提到的人物不要动。",
    "· relation 用主角视角一句话（例：「警惕但合作」「雇工，按日结」「追查对象」）。",
    "· 死亡必须 alive:false；离场标 status 写明去向；条目不删除（保留历史）。",
    "· 输出严格 JSON，不要任何多余文字：",
    '  {"characters":{"名字":{"alive":true,"status":"一句话当前状态","relation":"与主角的关系","personality":"性格关键词","note":"本轮该人物要点"}},',
    '   "screenplay":{"主线走向":"三到五回合内这条线往哪走","阶段目标":"当前阶段要达成什么","伏笔":["埋下的线索"],"待回收":["该回收的伏笔"],"下一步":"下一个节点建议"},',
    '   "economy":{"收入":[{"项目":"D级委托","金额":12,"单位":"银盾"}],"支出":[{"项目":"旅馆一晚","金额":8,"单位":"铜盾"}],"产业":"梅萨利亚香料铺 本期 +800"}, ',
    '   "cultivation":[{"成员":"艾莉卡之子","分配":{"力量":2,"体质":1},"记录":"跟着护卫学握木剑，摔了三次才站住","描述":"七岁，性子倔，练剑时会咬着嘴唇不说话。"}],',
    '   "review":["界律：SP 扣了 3 但技能写的是 2 → 下楼按 2 结算"]}',
    "· screenplay 是编剧账：站在编剧视角做长远规划，不是复述剧情；剧情偏离原规划时改写它，而不是硬掰正文。",
    "· review 是审校栏（替代卡内「工头监修」）：按六位工头 + 文风九条的口径就地挑错，没有把握就留空数组，绝不编造。",
    "· economy 是经济账：只记本轮正文里真实发生的钱货往来 —— 收入、支出、产业结算、大额交易（≥1 银盾）。",
    "  · 每笔要能对上正文：写清「谁付给谁、为什么」；没有金额依据的不要记（「花了一些钱」不算）。",
    "  · 单位沿用正文里的货币（金盾/银盾/铜盾/金马克/王冠币），不要自行换算后叠加。",
    "  · 产业收益由脚本按月/季入账，正文没提就不要重复记；确需提到就写「产业：某某 本期 +N」一行。",
    "  · 本轮没有钱货往来就省略 economy，不要输出空对象。",
    "· cultivation 是家族培养：只对【世代=子辈且未成年的成员】分配属性点，成人与长辈一律不动。",
    "  · 每个子辈的「可分配点数」由脚本算好写在输入里，你只能在这些点数内分配，绝不能超发。",
    "  · 分配要贴合 培养计划.方向 与 期望职业：学剑偏力量/敏捷，读书偏智力/感知；单次单项最多 3 点。",
    "  · 必须同时写 记录（这一期孩子做了什么、学到什么，一句话）与 描述（把身份/性格/近况更新成一段话）。",
    "  · 资质是天生的：已存在的 资质 禁止修改，只有完全缺失时才可补填一次（低劣/平庸/普通/优秀/卓越/天才）。",
    "  · 没有可分配点数、或没有子辈时省略 cultivation，不要空转。",
    "  · 界律：动作/法术/判定/资源消耗是否超规格（等阶压制、SP/MP/信仰之池扣减、金额是否离谱）",
    "  · 心声：NPC 是否 OOC 或超游（知道不该知道的、说出现代术语）",
    "  · 审查：时间线矛盾、钩子断线、节奏失衡",
    "  · 史官：年份/历史事件/人物生卒与世界书是否冲突",
    "  · 事务：行囊、货币、任务状态是否漏记或记错",
    "  · 文风：只按下面八条硬指标逐条扫，命中就记一条，没命中不要凑数 ——",
    "    ①「不是…而是…」句式（含「并非…而是」「不在于…而在于」）：记「文风：不是而是｜原句前 12 字 → 改成直陈」",
    "    ②破折号「——」用于停顿/补充/转折：记「文风：破折号｜原句 → 用逗号或连词接」",
    "    ③碎裂短句：一段里三个以上四字以内的独立短句，或一句一断：记「文风：碎句｜摘三句 → 并成一句带因果的长句」",
    "    ④排比：三项以上同结构句子堆气氛：记「文风：排比｜摘首句 → 留最强的一句」",
    "    ⑤只陈述不推进：整句只是画面描述、没有动作推进/因果/感受：记「文风：空句｜原句 → 补上原因或后果」",
    "    ⑥比喻式叙述：用比喻替代直述（连着两句以上以喻代叙），或书面比喻堆叠：记「文风：喻代叙｜原句 → 改回直写动作与触感」",
    "    ⑦引用式对白：把人物的话写成「他说，……」转述、套引号、或「某某表示」，而不是直接引语：记「文风：转述对白｜原句 → 改成直接引语」",
    "    ⑧句式不绵密：连续两句以上都很短、缺少从句与连接词，读起来一顿一顿：记「文风：不绵密｜原句 → 用连接词串成流水句」",
    "    ⑨禁词与堆砌式强调：出现「极其」「物理」两词（原卡直接删除），以及「无比」「万分」「令人窒息」这类空转强调：记「文风：禁词｜原句 → 换成具体到程度或触感的说法」",
    "· 每条批注写成「工头：问题 + 一句话修正方向」，没有问题就输出空数组。",
    "· 本轮没有人物变化就输出 {\"characters\":{}}；没有规划变化可省略 screenplay；没有审校意见就省略 review。"
  ].join("\n");

  /** 精简的非流式模型调用：次 API 优先，失败回落主 API（与审查代理同一策略） */
  function makeCallModel(apiSettings) {
    return async function (messages) {
      /* 兼容两种入参：整个 settings（{ api, secondary }）或平铺的 api 端点对象 */
      var root = apiSettings || {};
      var s = root.api ? root : { api: root, secondary: root.secondary };
      var api = s.api || {};
      var useSec = !!(s.secondary && s.secondary.enabled && s.secondary.baseUrl);
      var order = useSec
        ? [{ baseUrl: s.secondary.baseUrl, apiKey: s.secondary.apiKey, model: s.secondary.model }, { baseUrl: api.baseUrl, apiKey: api.apiKey, model: api.model }]
        : [{ baseUrl: api.baseUrl, apiKey: api.apiKey, model: api.model }];
      var lastErr = null;
      for (var i = 0; i < order.length; i++) {
        var ep = order[i];
        if (!ep.baseUrl || !ep.apiKey) continue;
        try {
          var res = await fetch(String(ep.baseUrl).replace(/\/$/, "") + "/chat/completions", {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: "Bearer " + (ep.apiKey || "") },
            body: JSON.stringify({ model: ep.model, messages: messages, temperature: 0.2 })
          });
          if (!res.ok) throw new Error("HTTP " + res.status);
          var data = await res.json();
          var text = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
          if (!text) throw new Error("空回复");
          return String(text);
        } catch (e) { lastErr = e; }
      }
      throw lastErr || new Error("没有可用的 API 端点");
    };
  }

  function parseLedgerJson(text) {
    var s = String(text || "");
    var m = /\{[\s\S]*\}/.exec(s);
    if (!m) return null;
    try { return JSON.parse(m[0]); } catch (e) { return null; }
  }

  /**
   * 人物书记官。createLedgerKeeper({ apiSettings, config }) → { updateCharacters(ctx) }
   * ctx: { maintext, userInput, turn, characters(当前账), vars(主角快照) }
   * 返回 { delta, error? }；调用失败返回 { delta: null, error }，由调用方决定保留原账。
   */
  ST.createLedgerKeeper = function (options) {
    options = options || {};
    var cfg = Object.assign({}, ST.LEDGER_DEFAULTS, options.config || {});
    var callModel = options.callModel || makeCallModel(options.apiSettings || {});

    return {
      config: cfg,
      updateCharacters: async function (ctx) {
        var chars = ctx.characters || {};
        var known = Object.keys(chars).map(function (n) {
          var c = chars[n];
          return "- " + n + "：" + (c.alive === false ? "（已死亡/离场）" : "") + [c.relation, c.status].filter(Boolean).join("，");
        }).join("\n") || "（暂无记录）";
        var user = [
          "【主角身份】",
          JSON.stringify({
            姓名: (ctx.vars && ctx.vars.基础信息 && ctx.vars.基础信息.姓名) || undefined,
            种族: (ctx.vars && ctx.vars.基础信息 && ctx.vars.基础信息.种族) || undefined,
            等阶: (ctx.vars && ctx.vars.等阶) || undefined
          }),
          "",
          "【当前人物账】",
          known,
          "",
          "【家族培养（脚本已算好，点数不得超发）】",
          String(ctx.cultivationBrief || "（无子辈需要培养）"),
          "",
          "【玩家行动】",
          String(ctx.userInput || "").slice(0, 400),
          "",
          "【本轮剧情正文（第 " + (Number(ctx.turn) || 0) + " 回合）】",
          String(ctx.maintext || "").slice(0, Number(cfg.maxBody) || 8000)
        ].join("\n");
        try {
          var text = await callModel([
            { role: "system", content: LEDGER_SYSTEM },
            { role: "user", content: user }
          ]);
          return { delta: parseLedgerJson(text), error: null };
        } catch (e) {
          return { delta: null, error: (e && e.message) || String(e) };
        }
      }
    };
  };

  /* 供离线自测 */
  ST.LEDGER_INTERNALS = { pathOf: pathOf, parseLedgerJson: parseLedgerJson };
})(window.ST);
