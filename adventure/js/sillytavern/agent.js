/* ============================================================
   伊瑟利亚 · Agent 层（最小移植版）
   ------------------------------------------------------------
   职责三件事：
     1) 用「工具调用」按剧情检索世界书，把结果交给主模型注入；
     2) 主模型输出后做规则符合性审查（战斗轮 / 各类鉴定）+ 逻辑漏洞审查；
     3) 全程保持「世界书在前、聊天记录在后」的稳定前缀，最大化缓存命中。

   设计要点（务必别改坏）：
     · Agent 自己是一次独立的模型调用（副 API 优先），不占用主模型上下文；
     · 注入块恒定挂在 messages[0]，且**只增不改、按首次命中顺序排列**（append-only），
       这样前缀在不同轮次之间逐字节稳定，KV 缓存才能命中；
     · 注入块里不允许出现时间戳 / 随机数 / 每次变化的措辞；
     · 审查重生成时，把「修正指令」追加到消息**末尾**，前缀不动 → 缓存继续命中。

   依赖：window.ST（types / lorebook-engine / api-router 需先加载）
   ============================================================ */
window.ST = window.ST || {};
(function (ST) {
  "use strict";

  /* ---------------- 默认配置 ---------------- */
  ST.AGENT_DEFAULTS = {
    enabled: false,          // 总开关：开启后主模型不再拿到世界书，只吃 agent 注入
    write: true,             // 允许 agent 通过 apply_patch 改「装备/物品/技能/神术/任务/货币」
    model: "",               // 留空=副 API；副 API 未启用则用主 API
    temperature: 0.2,
    maxSteps: 4,             // agent 最多几轮工具调用（防死循环）
    injectBudget: 12000,     // 注入块字符预算（中文约 1 字 1 token，12000 字 ≈ 12k token）
    readLimit: 1600,         // 单条条目读全文时的截断
    includeDisabled: true,   // 连「禁用」条目一起索引（本卡的规则条目大多被设为禁用 = 改成按需注入）
    /* EJS 处理模式：
         'strip'  —— 默认。剥掉 <% %> 代码，只留正文（安全、稳定，缓存友好）
         'render' —— 用当前 MVU 变量真渲染模板（角色年龄/HP 等会变成具体数值）。
                     渲染结果随变量变化 → 这类条目自动归入「易变」，永远放尾部，不破坏头部缓存。 */
    ejsMode: "strip",
    /* 不想让 agent 碰的条目（按标题子串匹配）。
       默认排除 `[mvu_update]变量更新规则`（35,140 字）：变量更新由主模型按输出格式自行给出
       <UpdateVariable> JSONPatch、前端负责落库，agent 没必要把它读进来占预算与上下文——
       它只会在检索里反复命中、挤掉真正需要注入的剧情/规则条目。 */
    excludeTitles: ["[mvu_update]变量更新规则"],
    chunkChars: 2400,        // 超大条目分块的块大小
    sticky: true,            // 粘性：已注入过的条目保留，注入块只增不减
    /* ---- rules.json（结构化规则层，与散文并存、可回退） ---- */
    rulesMode: "auto",       // auto = 尝试加载 data/rules.json，缺失/损坏自动回退散文；off = 完全不用
    rulesContract: "off",    // off = 只给审查员用；relevant = 把本轮相关规则的紧凑 JSON 也注入主模型（放尾部易变区）
    rulesBudget: 6000,       // 结构化规则注入的字符预算
    rulesMaxForReview: 5,    // 一次审查最多带几条规则（防一轮拉进来十几条）
    searchEveryTurns: 3,     // 检索代理每 N 回合跑一次（首轮必跑；战斗回合必跑）。粘性注入会保留旧条目，跨轮检索收益递减
    reviewEveryTurns: 3,     // 审查代理每 N 回合跑一次（战斗回合必跑）。审查上下文跨轮无法命中缓存，降频是省 token 的最大杠杆
    /* 本轮新增条目的落点：
         'tail'   —— 放到历史之后的易变区（默认）。每回合多处理这一小段，但任何新增
                     都不打断历史前缀 → 缓存命中率高。实测 prefix 在剧情换景频繁时
                     几乎每轮都在 messages[0] 追加条目，其后全部历史每轮未命中
                     （50 楼实跑 4.9M 未命中 tokens 的主因）。
         'prefix' —— 紧跟头部世界书。仅在「新增极少、会话很长」时才可能更省。 */
    deltaPlacement: "tail",
    review: true,            // 输出审查开关
    reviewRetry: true,       // 审查不通过时重生成一次
    reviewMaxIssues: 6,
    ruleKeywords: ["判定", "鉴定", "战斗", "回合协议", "输出规则", "变量更新", "死亡", "回溯", "协议", "规则"],
    debug: false
  };

  function cfgGet(cfg, key) {
    var v = cfg ? cfg[key] : undefined;
    return v === undefined || v === null || v === "" ? ST.AGENT_DEFAULTS[key] : v;
  }
  function log(cfg, tag, payload) {
    if (!cfgGet(cfg, "debug")) return;
    try { console.log("[AGENT][" + tag + "]", payload === undefined ? "" : payload); } catch (e) { /* ignore */ }
  }

  /* ---------------- Agent 日志（用户可见） ----------------
     每次都记，不受 debug 开关影响：玩家要能看见它到底在干嘛。
     只保留最近 200 条；UI 通过 ST.agentLog() 取。 */
  ST.AGENT_LOG = [];
  function alog(kind, text, turn) {
    try {
      ST.AGENT_LOG.push({ t: Date.now(), turn: Number(turn) || 0, kind: String(kind || "info"), text: String(text || "") });
      if (ST.AGENT_LOG.length > 200) ST.AGENT_LOG.splice(0, ST.AGENT_LOG.length - 200);
    } catch (e) { /* ignore */ }
  }
  ST.agentLog = function (limit) {
    var n = Number(limit) || 120;
    return ST.AGENT_LOG.slice(-n);
  };
  ST.clearAgentLog = function () { ST.AGENT_LOG = []; };
  /** 供自测/界面判断：这条路径 agent 能不能改 */
  ST.agentPatchAllowed = patchAllowed;
  /** 供自测/其它模块补记日志（内部 alog 走同一条环形缓冲） */
  ST.pushAgentLog = alog;

  /* ---------------- 变量改写：白名单 + 守卫 ----------------
     用户要求「Agent 也能改装备一类」。这里只放行玩家自己的东西：
     装备栏 / 物品栏 / 角色技能 / 神术栏 / 任务 / 货币。
     属性、经验、等级、家族、产业、追踪记录、$flags 一律拒绝（脚本托管）。 */
  var PATCH_ALLOW = [
    /^\/主角\/资产与能力\/(装备栏|物品栏|角色技能|神术栏)(\/|$)/,
    /^\/主角\/任务(\/|$)/,
    /^\/主角\/资产与能力\/货币$/
  ];
  var PATCH_DENY = [
    /\$flags/, /\/_/, /经验值/, /^\/主角\/基础属性/, /^\/主角\/基础状态/,
    /^\/世界\/追踪记录/, /^\/家族/, /^\/产业/
  ];
  function patchAllowed(path) {
    var pth = String(path || "");
    for (var i = 0; i < PATCH_DENY.length; i++) if (PATCH_DENY[i].test(pth)) return false;
    for (var j = 0; j < PATCH_ALLOW.length; j++) if (PATCH_ALLOW[j].test(pth)) return true;
    return false;
  }

  /* ---------------- 世界书条目小工具 ---------------- */
  function entryTitle(e) {
    return String(e.comment || e.name || e.title || (e.keys && e.keys[0]) || ("#" + e.id));
  }
  /** 「[判定规则] 短剑命中」→ 分类 [判定规则]；「角色/莉莉娅」→ 分类 角色 */
  function entryPath(title) {
    var t = String(title || "").trim();
    var m = /^\s*[\[【]([^\]】]{1,24})[\]】]/.exec(t);
    if (m) return ["[" + m[1] + "]", t.slice(m[0].length).trim()];
    var parts = t.split("/").map(function (s) { return s.trim(); }).filter(Boolean);
    return parts.length ? parts : [t];
  }
  function entryPrefix(title) { return entryPath(title)[0] || ""; }
  function textOf(e) { return String(e.content || ""); }

  /** 世界书里混入了 EJS 模板（`<% getvar(...) %>`），而这个站点没有 EJS 渲染器：
      原样注入只会给主模型一堆无意义的模板代码。默认剥掉。 */
  function hasEjs(s) { return /<%/.test(String(s == null ? "" : s)); }
  function stripEjs(s) {
    return String(s || "")
      .replace(/<%[\s\S]*?%>/g, "")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  /* ---------------- MVU 变量 shim + EJS 渲染 ----------------
     两张卡约定不一致的地方（这是兼容的关键）：
       · 世界书里写的是 getvar('stat_data.世界.日期')；
       · 而本站的 chat.variables **本身就是 stat_data 树**（variables.js:111 initialStatData），
         没有外层 stat_data 包装。
     所以 getvar 必须把开头的 `stat_data.` 剥掉再取值，否则所有模板都会拿到 undefined。
     scope:'local' 这类酒馆助手独有作用域本站没有 → 返回 defaults（模板自己会走兜底分支）。 */
  function makeGetVar(variables) {
    var root = variables || {};
    return function getvar(path, opts) {
      opts = opts || {};
      var p = String(path == null ? "" : path);
      if (p.indexOf("stat_data.") === 0) p = p.slice("stat_data.".length);
      if (p === "stat_data") p = "";
      var cur = root;
      if (p) {
        var segs = p.split(".");
        for (var i = 0; i < segs.length; i++) {
          if (cur == null || typeof cur !== "object") { cur = undefined; break; }
          cur = cur[segs[i]];
        }
      }
      if (cur === undefined || cur === null) {
        return opts.defaults === undefined ? undefined : opts.defaults;
      }
      return cur;
    };
  }

  /** 把 EJS 模板编译成 JS 函数体。
      额外提供酒馆助手的 `print()`（`<% print(x) %>` 是输出，不是日志）—— 本卡有 28 条在用。 */
  function compileEjs(src) {
    src = src.replace(/<%_/g, "<%").replace(/_%>/g, "%>");
    var re = /<%([=\-]?)([\s\S]*?)%>/g;
    var body = "var __o=[];" +
      "var print=function(){for(var i=0;i<arguments.length;i++){var v=arguments[i];__o.push(v==null?'':String(v));}" +
      " if(arguments.length>1||arguments.length===0)__o.push('\\n');};";
    var last = 0, m;
    while ((m = re.exec(src)) !== null) {
      if (m.index > last) body += "__o.push(" + JSON.stringify(src.slice(last, m.index)) + ");";
      var mode = m[1], code = m[2];
      if (mode === "=" || mode === "-") body += "__o.push(" + code.trim() + ");";
      else body += code + "\n";
      last = m.index + m[0].length;
    }
    if (last < src.length) body += "__o.push(" + JSON.stringify(src.slice(last)) + ");";
    body += "return __o.join('');";
    return body;
  }

  var EJS_GLOBALS = ["Math", "Number", "String", "Array", "Object", "JSON", "parseInt", "parseFloat", "isNaN", "Boolean", "Date", "RegExp"];

  /* 危险标识符拦截。注意：new Function 里的代码仍然跑在全局作用域，
     这不是真正的沙箱；这里只是拦掉「明显越界」的写法，防止一条脏模板把页面搞坏。
     真正的隔离需要 Worker / iframe。默认 ejsMode='strip'，render 是显式 opt-in。 */
  var EJS_DENY = /\b(window|document|globalThis|self|top|parent|fetch|XMLHttpRequest|WebSocket|localStorage|sessionStorage|indexedDB|require|eval|Function|setTimeout|setInterval|postMessage|Worker|navigator|location|cookie|process|constructor)\b/;

  function ejsFragments(src) {
    var re = /<%([=\-]?)([\s\S]*?)%>/g, out = [], m;
    while ((m = re.exec(src)) !== null) out.push(m[2]);
    return out;
  }

  /** 渲染一条含 EJS 的条目；失败/被拦截时退回 strip（绝不让一条坏模板打断整轮）。 */
  function renderEjs(src, getvar, opts) {
    opts = opts || {};
    if (!/<%/.test(src)) return { text: src, rendered: false, hasEjs: false };
    if (opts.allowUnsafe !== true) {
      var bad = ejsFragments(src).filter(function (f) { return EJS_DENY.test(f); });
      if (bad.length) {
        return { text: stripEjs(src), rendered: false, hasEjs: true, blocked: true, error: "模板含被拦截的写法，已改为剥离模式：" + bad[0].replace(/\s+/g, " ").slice(0, 80) };
      }
    }
    try {
      const helpers = {get(obj, path, fallback) {
        const value = String(path).split(".").reduce((cur,key) => cur?.[key],obj);
        return value === undefined ? fallback : value;
      }};
      var args = ["getvar","_"].concat(EJS_GLOBALS);
      var fn = Function.apply(null, args.concat([compileEjs(src)]));
      var vals = [getvar, helpers].concat(EJS_GLOBALS.map(function (k) { return globalThis[k]; }));
      var text = fn.apply(null, vals);
      return { text: String(text == null ? "" : text).replace(/\n{3,}/g, "\n\n").trim(), rendered: true, hasEjs: true };
    } catch (err) {
      return { text: stripEjs(src), rendered: false, hasEjs: true, error: String((err && err.message) || err) };
    }
  }

  /* ---------------- EJS 引擎对外暴露（共享） ----------------
     世界书注入有两条路：
       · agent 模式 —— agent 自己检索并注入，用 cfg.ejsMode 控制渲染/剥离；
       · 非 agent 模式 —— prompt-assembler 按关键词扫描后注入。
     两条路必须用**同一套**渲染器，否则同一个条目在两种模式下的文本会不一样。
     所以引擎挂到 ST.EJS，供 prompt-assembler 直接复用（它只依赖 ST，不依赖 agent）。 */
  ST.EJS = {
    hasEjs: hasEjs,
    strip: stripEjs,
    fragments: ejsFragments,
    makeGetVar: makeGetVar,
    compile: compileEjs,
    render: renderEjs,
    GLOBALS: EJS_GLOBALS,
    DENY: EJS_DENY,
    /* 一步到位：按 mode 处理一段文本
         "render" = 用当前变量真渲染（失败/被拦截自动退回剥离）
         "strip"  = 只剥掉模板，不执行
         "off"    = 原样返回（旧行为，模板会进提示词） */
    apply: function (text, variables, mode, opts) {
      var s = String(text == null ? "" : text);
      if (!hasEjs(s)) return { text: s, rendered: false, hasEjs: false };
      if (mode === "off") return { text: s, rendered: false, hasEjs: true };
      if (mode !== "render") return { text: stripEjs(s), rendered: false, hasEjs: true };
      return renderEjs(s, makeGetVar(variables), opts);
    }
  };

  /* ---------------- 结构分块（给超大条目用） ----------------
     本卡的超大条目是「缩进 + 冒号标题 + 短横线条目」的伪 YAML 结构
     （例：[职业技能树] 30,635 字 / [mvu_update]变量更新规则 35,140 字），
     没有 markdown 标题，所以分节识别必须同时认这几种形态。 */
  function isSectionHeader(line) {
    var t = String(line).trim();
    if (!t || t.length > 46) return false;
    if (/^#{1,6}\s/.test(t)) return true;                       // markdown 标题
    if (/^[【〔\[<].{0,36}[】〕\]>]\s*$/.test(t)) return true;    // 【小节】 / <小节>
    if (/[:：]\s*$/.test(t) && !/[。！？；]$/.test(t)) return true; // 「xxx:」式小标题
    if (/^\d{1,3}[、.．]\s*\S/.test(t)) return true;             // 1、xxx
    if (/^[一二三四五六七八九十]{1,3}[、.．]\s*\S/.test(t)) return true;
    return false;
  }
  function splitSections(text) {
    var lines = String(text || "").split("\n");
    var out = [], cur = { title: "(开头)", lines: [] };
    lines.forEach(function (l) {
      if (isSectionHeader(l) && cur.lines.join("\n").trim()) {
        out.push(cur);
        cur = { title: String(l).trim().replace(/[:：]\s*$/, ""), lines: [l] };
      } else {
        cur.lines.push(l);
      }
    });
    out.push(cur);
    return out
      .map(function (s) { return { title: s.title, text: s.lines.join("\n") }; })
      .filter(function (s) { return s.text.trim(); });
  }
  /** 把分节贪心合并成 ≤ maxChars 的块；单节自身超限时按行硬切 */
  function chunkText(text, maxChars) {
    var sections = splitSections(text);
    var chunks = [], buf = [], bufLen = 0;
    function flush() { if (buf.length) { chunks.push(buf.join("\n\n")); buf = []; bufLen = 0; } }
    sections.forEach(function (s) {
      var body = s.text;
      if (body.length > maxChars) {
        flush();
        var lines = body.split("\n"), part = [], partLen = 0;
        lines.forEach(function (l) {
          if (partLen && partLen + l.length + 1 > maxChars) { chunks.push(part.join("\n")); part = []; partLen = 0; }
          part.push(l); partLen += l.length + 1;
        });
        if (part.length) chunks.push(part.join("\n"));
        return;
      }
      if (bufLen && bufLen + body.length + 2 > maxChars) flush();
      buf.push(body); bufLen += body.length + 2;
    });
    flush();
    return chunks;
  }
  function snippet(s, n) {
    s = String(s || "").replace(/\s+/g, " ").trim();
    return s.length > n ? s.slice(0, n) + "…" : s;
  }

  /** 把 state.lorebooks 里启用的书摊平成一张扁平索引
      注意 includeDisabled：这张卡里作者把「战斗回合协议/判定规则」等大规则条目**设为禁用**，
      本意是「不要关键词自动注入，改成按需注入」——agent 正是那个按需注入器，
      所以默认连禁用条目一起索引（会在条目上标 disabled，供筛选与显示）。 */
  function flattenEntries(lorebooks, opts) {
    opts = opts || {};
    var includeDisabled = opts.includeDisabled !== false;   // 默认 true
    var ejsMode = opts.ejsMode === "render" ? "render" : "strip";
    var excludes = (opts.excludeTitles || []).map(String).filter(Boolean);
    var getvar = opts.variables ? makeGetVar(opts.variables) : null;
    var out = [];
    (lorebooks || []).forEach(function (book) {
      (book.entries || []).forEach(function (e) {
        if (e.disable && !includeDisabled) return;
        var title = entryTitle(e);
        if (excludes.some(function (x) { return title.indexOf(x) >= 0; })) return;   // 用户点名要忽略的条目
        var path = entryPath(title);
        var raw = textOf(e);
        var hasEjs = /<%/.test(raw);
        var content = ejsMode === "render" && hasEjs && getvar
          ? renderEjs(raw, getvar)
          : { text: stripEjs(raw), rendered: false, hasEjs: hasEjs };
        if (!content.text && !e.constant) return;           // 纯分隔符空条目直接丢掉
        out.push({
          bookId: book.id,
          bookName: book.name || book.id,
          id: String(e.id),
          title: title,
          path: path,
          prefix: path[0] || "",
          keys: Array.isArray(e.keys) ? e.keys : (Array.isArray(e.key) ? e.key : []),
          content: content.text,
          constant: !!e.constant,
          disabled: !!e.disable,
          hasEjs: hasEjs,
          rendered: !!content.rendered,
          renderError: content.error || null,
          /* 易变 = 内容会随变量变化。这类条目必须放尾部，否则每回合都会打断头部缓存。 */
          volatile: hasEjs && ejsMode === "render",
          order: e.order == null ? 100 : e.order
        });
      });
    });
    return out;
  }

  /* ============================================================
     rules.json —— 规则层的「机器可读镜像」
     ------------------------------------------------------------
     定位：**与散文世界书并存，可随时回退**。
       · 散文世界书依旧是唯一事实来源（rules.json 是它的派生视图）；
       · rules.json 缺失 / 损坏 / 校验不过 → 自动回退到纯散文审查，绝不影响主流程；
       · 只装规则/协议类条目（20~40 条），装不了设定。
     用途：
       1) 审查员按字段核对（mustDo / mustNot / requiredOutputs / checks / numbers）；
       2) 可选：把相关规则的紧凑 JSON 注入给主模型（rulesContract）。
     ============================================================ */
  var RULE_PACK_URL = "data/rules.json";

  /* 类别 → 触发关键词。只在「按注入条目反查不到任何规则」时才用它兜底，
     所以这里必须写得**窄**：宽词（如 输出/字段/标签）会让一轮战斗拉进十几条规则。 */
  var CATEGORY_HINTS = {
    combat: ["战斗结算", "先攻", "突袭", "咏唱", "交战", "格挡", "闪避", "命中"],
    check: ["检定", "判定", "d20", "骰子", "投骰", "优势", "劣化"],
    output: ["<maintext>", "<option>", "<sum>", "<vars>", "<UpdateVariable>"],
    variable: ["JSONPatch", "stat_data", "UpdateVariable"],
    progression: ["获得经验", "经验值", "升级", "技能点", "转职"],
    economy: ["锻造", "生产结算", "产业收益"],
    death: ["死亡旗标", "复活", "回溯", "濒死"],
    faith: ["信仰之池", "神术"],
    quest: ["委托", "任务面板"],
    meta: []
  };

  function validateRulePack(raw) {
    if (!raw || typeof raw !== "object" || !Array.isArray(raw.rules)) return { ok: false, error: "缺少 rules 数组" };
    var rules = [], seen = {};
    raw.rules.forEach(function (r) {
      if (!r || typeof r !== "object" || !r.key || !r.title) return;
      var key = String(r.key);
      if (seen[key]) return;                       // 去重：同 key 只保留第一条
      seen[key] = true;
      rules.push({
        key: key,
        title: String(r.title),
        sources: Array.isArray(r.sources) ? r.sources.map(String) : [],
        keywords: Array.isArray(r.keywords) ? r.keywords.map(String) : [],
        category: String(r.category || "meta"),
        severity: String(r.severity || "medium"),
        appliesWhen: String(r.appliesWhen || ""),
        mustDo: Array.isArray(r.mustDo) ? r.mustDo.map(String) : [],
        mustNot: Array.isArray(r.mustNot) ? r.mustNot.map(String) : [],
        requiredOutputs: Array.isArray(r.requiredOutputs) ? r.requiredOutputs.map(String) : [],
        checks: Array.isArray(r.checks) ? r.checks : [],
        numbers: Array.isArray(r.numbers) ? r.numbers : [],
        note: r.note ? String(r.note) : "",
        sourceQuote: r.sourceQuote ? String(r.sourceQuote) : ""
      });
    });
    if (!rules.length) return { ok: false, error: "没有可用的规则条目" };
    return { ok: true, rules: rules, version: raw.version || 1, dropped: raw.rules.length - rules.length };
  }

  function makeRulePack(rules, url, meta) {
    var byKey = {};
    rules.forEach(function (r) { byKey[r.key] = r; });
    var pack = {
      loaded: true,
      url: url,
      version: meta.version,
      dropped: meta.dropped || 0,
      rules: rules,
      byKey: byKey,
      error: null,
      byCategory: function (cat) { return rules.filter(function (r) { return r.category === cat; }); },
      get: function (key) { return byKey[key]; },
      /* 由「本轮注入的散文条目标题」反查结构化规则 —— 主路径 */
      matchSources: function (titles) {
        var set = {};
        (titles || []).forEach(function (t) { set[String(t)] = true; });
        return rules.filter(function (r) {
          return r.sources.some(function (s) { return set[s]; });
        });
      },
      /* 由「输出正文/玩家行动」反查 —— 兜底路径（散文没注入，但输出里明显有战斗） */
      matchText: function (text) {
        var t = String(text || "");
        return rules.filter(function (r) {
          var kws = r.keywords.length ? r.keywords : (CATEGORY_HINTS[r.category] || []);
          return kws.some(function (k) { return k && t.indexOf(k) >= 0; });
        });
      },
      /** 合并去重（先按命中顺序，再按 key） */
      merge: function () {
        var out = [], seen = {};
        for (var i = 0; i < arguments.length; i++) {
          (arguments[i] || []).forEach(function (r) {
            if (seen[r.key]) return;
            seen[r.key] = true; out.push(r);
          });
        }
        return out;
      },
      /** 紧凑 JSON（丢掉 sourceQuote/note，给模型看的版本），带预算控制。
          至少保证 1 条 —— 否则预算太小会让审查员完全拿不到规则。 */
      compact: function (list, maxChars) {
        var budget = maxChars || 9000;
        var picked = [], used = 0, skipped = 0;
        (list || []).forEach(function (r) {
          var slim = {
            key: r.key, title: r.title, severity: r.severity,
            appliesWhen: snippet(r.appliesWhen, 120),
            mustDo: r.mustDo.slice(0, 12),
            mustNot: r.mustNot.slice(0, 12),
            requiredOutputs: r.requiredOutputs.slice(0, 10),
            checks: r.checks.slice(0, 6),
            numbers: r.numbers.slice(0, 10)
          };
          var text = JSON.stringify(slim);
          if (picked.length && used + text.length > budget) { skipped++; return; }
          used += text.length;
          picked.push(slim);
        });
        return { json: JSON.stringify({ rules: picked }, null, 0), count: picked.length, skipped: skipped, chars: used };
      }
    };
    return pack;
  }

  /** 加载 rules.json。**永不抛异常**；任何问题都返回 {loaded:false, error}。 */
  ST.loadRulePack = function (opts) {
    opts = opts || {};
    var url = opts.url || RULE_PACK_URL;
    var doFetch = opts.fetch || (typeof fetch === "function" ? fetch.bind(globalThis) : null);
    if (!doFetch) return Promise.resolve({ loaded: false, error: "没有可用的 fetch", rules: [], byKey: {} });
    return Promise.resolve()
      .then(function () { return doFetch(url, { cache: "no-cache" }); })
      .then(function (res) {
        if (!res || !res.ok) throw new Error("HTTP " + (res && res.status));
        return res.json();
      })
      .then(function (raw) {
        var v = validateRulePack(raw);
        if (!v.ok) return { loaded: false, error: v.error, rules: [], byKey: {}, url: url };
        return makeRulePack(v.rules, url, v);
      })
      .catch(function (err) {
        return { loaded: false, error: String((err && err.message) || err), rules: [], byKey: {}, url: url };
      });
  };

  /** 进程内记忆化：同一页面只加载一次 */
  var _rulePackPromise = null;
  ST.getRulePack = function (opts) {
    if (opts && opts.force) _rulePackPromise = null;
    if (!_rulePackPromise) _rulePackPromise = ST.loadRulePack(opts || {});
    return _rulePackPromise;
  };
  ST.resetRulePack = function () { _rulePackPromise = null; };

  /** 统一的「拿到规则包」入口：rulesMode='off' 或加载失败都返回 not-loaded */
  function resolveRulePack(cfg, options) {
    if (cfgGet(cfg, "rulesMode") === "off") return Promise.resolve({ loaded: false, error: "rulesMode=off", rules: [] });
    var src = (options && options.rulePack) || (typeof ST.getRulePack === "function" ? ST.getRulePack() : null);
    if (!src) return Promise.resolve({ loaded: false, error: "无规则包来源", rules: [] });
    return Promise.resolve(src).catch(function (e) {
      return { loaded: false, error: String((e && e.message) || e), rules: [] };
    });
  }
  /* ---------------- 工具定义（OpenAI function-calling） ---------------- */
  function buildTools() {
    return [
      {
        type: "function",
        function: {
          name: "wb_search",
          description: "按关键词检索世界书条目（标题/关键词/正文都参与匹配）。只返回摘要，不含全文。用于找「这轮剧情可能用到哪些设定」。",
          parameters: {
            type: "object",
            properties: {
              query: { type: "string", description: "检索词，空格分隔多个词，例如：白银 商会 走私" },
              category: { type: "string", description: "可选分类过滤，例如 角色 / 地点 / 势力 / [判定规则] / [战斗回合协议]" },
              includeDisabled: { type: "boolean", description: "是否包含被作者禁用关键词注入的条目，默认包含（这类条目正是需要按需注入的规则）" },
              limit: { type: "integer", description: "最多返回几条，默认 8" }
            },
            required: ["query"]
          }
        }
      },
      {
        type: "function",
        function: {
          name: "wb_read",
          description: "读取指定条目的内容。超大条目会自动分块：只返回第一块并告诉你共几块，可以用 chunk 取后续块，或用 keyword 只取相关小节（推荐，省 token）。",
          parameters: {
            type: "object",
            properties: {
              ids: { type: "array", items: { type: "string" }, description: "条目 id 数组" },
              chunk: { type: "integer", description: "取第几块（从 0 开始）。省略则取第一块" },
              keyword: { type: "string", description: "只取包含该关键词的小节（对超大条目最省 token）" }
            },
            required: ["ids"]
          }
        }
      },
      {
        type: "function",
        function: {
          name: "wb_outline",
          description: "看一个条目的目录结构（各小节标题与字数）。超大条目先用它定位，再决定读哪一块。",
          parameters: {
            type: "object",
            properties: {
              id: { type: "string", description: "条目 id" },
              limit: { type: "integer", description: "最多列多少个小节，默认 60" }
            },
            required: ["id"]
          }
        }
      },
      {
        type: "function",
        function: {
          name: "wb_list",
          description: "按分类前缀列出条目名（例如 [判定规则]、[战斗回合协议]）。用于确认某类规则一共有哪些条目。",
          parameters: {
            type: "object",
            properties: {
              prefix: { type: "string", description: "分类前缀关键词，留空则列出所有分类统计" },
              limit: { type: "integer", description: "最多返回几条，默认 20" }
            }
          }
        }
      },
      {
        type: "function",
        function: {
          name: "plot_state",
          description: "读取当前局面快照（日期、区域、HP/资源、是否处于战斗、当前任务）。判断该注入哪些规则时必看。",
          parameters: { type: "object", properties: {} }
        }
      },
      {
        type: "function",
        function: {
          name: "apply_patch",
          description: "【可写变量】修改玩家自己的资产：装备栏 / 物品栏 / 角色技能 / 神术栏 / 任务 / 货币。" +
            "玩家明确要求「帮我改技能/换上这把剑/删掉这个物品」时用它，一次最多 8 条。" +
            "禁止改属性、经验、等级、家族、产业、追踪记录。",
          parameters: {
            type: "object",
            properties: {
              ops: {
                type: "array",
                description: "JSONPatch 操作数组，path 用 /主角/资产与能力/... 形式",
                items: {
                  type: "object",
                  properties: {
                    op: { type: "string", description: "replace / insert / remove / add" },
                    path: { type: "string", description: "如 /主角/资产与能力/角色技能/剑刃附魔" },
                    value: { type: "string", description: "写入的值（JSON 字符串；replace/insert/add 必填）" }
                  },
                  required: ["op", "path"]
                }
              },
              reason: { type: "string", description: "一句话说明为什么改（会记进 Agent 日志）" }
            },
            required: ["ops"]
          }
        }
      },
      {
        type: "function",
        function: {
          name: "commit_worldinfo",
          description: "【收尾动作】提交本轮要注入给主模型的世界书条目 id 列表。调用它之后本轮检索结束。不需要任何条目时传空数组。",
          parameters: {
            type: "object",
            properties: {
              ids: { type: "array", items: { type: "string" }, description: "要注入的条目 id 数组" },
              reason: { type: "string", description: "一句话说明依据的剧情线索" }
            },
            required: ["ids"]
          }
        }
      }
    ];
  }

  /* ---------------- 工具执行 ---------------- */
  function makeToolRunner(entries, ctx, cfg) {
    var byId = {};
    entries.forEach(function (e) { byId[e.id] = e; });
    var readIds = {};       // 本轮被读过的条目（兜底注入用）

    function score(e, terms) {
      var s = 0;
      var title = e.title.toLowerCase();
      var keyStr = e.keys.join(" ").toLowerCase();
      var body = e.content.toLowerCase();
      terms.forEach(function (t) {
        if (!t) return;
        if (title.indexOf(t) >= 0) s += 6;
        if (keyStr.indexOf(t) >= 0) s += 4;
        var idx = body.indexOf(t);
        if (idx >= 0) s += 2;
      });
      if (e.constant) s += 1;                 // 常驻条目略加权
      return s;
    }

    return {
      readIds: readIds,
      run: function (name, args) {
        args = args || {};
        switch (name) {
          case "wb_search": {
            var terms = String(args.query || "").toLowerCase().split(/[\s,，、]+/).filter(Boolean);
            var limit = Math.max(1, Math.min(Number(args.limit) || 8, 30));
            var cat = String(args.category || "").toLowerCase();
            var wantDisabled = args.includeDisabled === undefined ? true : !!args.includeDisabled;
            var pool = entries.filter(function (e) {
              if (e.disabled && !wantDisabled) return false;
              if (cat && e.prefix.toLowerCase().indexOf(cat) < 0 && e.path.join("/").toLowerCase().indexOf(cat) < 0) return false;
              return true;
            });
            var hits = pool
              .map(function (e) { return { e: e, s: score(e, terms) }; })
              .filter(function (x) { return x.s > 0; })
              .sort(function (a, b) { return b.s - a.s || (a.e.id < b.e.id ? -1 : 1); })
              .slice(0, limit);
            return {
              found: hits.length,
              entries: hits.map(function (x) {
                return {
                  id: x.e.id, title: x.e.title, category: x.e.prefix, disabled: x.e.disabled,
                  keys: x.e.keys.slice(0, 6), chars: x.e.content.length, score: x.s,
                  snippet: snippet(x.e.content, 90)
                };
              })
            };
          }
          case "wb_read": {
            var ids = Array.isArray(args.ids) ? args.ids : [args.ids];
            var limitChars = Number(cfgGet(cfg, "readLimit"));
            var chunkChars = Number(cfgGet(cfg, "chunkChars"));
            var wantChunk = args.chunk === undefined ? null : Number(args.chunk);
            var kw = String(args.keyword || "").trim();
            var out = [];
            ids.forEach(function (id) {
              var e = byId[String(id)];
              if (!e) { out.push({ id: String(id), error: "未找到该条目" }); return; }
              readIds[e.id] = true;
              var text = e.content;
              var rec = { id: e.id, title: e.title, category: e.prefix, disabled: e.disabled, chars: text.length };

              /* 关键词模式：只回相关小节 —— 超大条目的正解 */
              if (kw) {
                var secs = splitSections(text).filter(function (s) { return s.text.indexOf(kw) >= 0; });
                rec.mode = "keyword";
                rec.matchedSections = secs.length;
                rec.content = secs.slice(0, 6).map(function (s) { return snippet(s.text, limitChars); }).join("\n\n---\n\n")
                  || "（该条目里没有出现这个关键词）";
                out.push(rec);
                return;
              }

              /* 需要分块？（按结构分块，块大小 = max(readLimit, chunkChars)） */
              var size = Math.max(limitChars, chunkChars);
              var chunks = text.length > size ? chunkText(text, size) : [text];
              if (chunks.length > 1) {
                var idx = wantChunk === null ? 0 : Math.max(0, Math.min(wantChunk | 0, chunks.length - 1));
                rec.mode = "chunk";
                rec.chunks = chunks.length;
                rec.chunk = idx;
                rec.content = snippet(chunks[idx], size);
                rec.hint = "共 " + chunks.length + " 块；用 chunk=" + (idx + 1 < chunks.length ? idx + 1 : idx) +
                  " 取后续，或用 keyword 只取相关小节，或用 wb_outline 看目录";
                if (chunks.length > 1 && idx === 0) {
                  rec.outline = splitSections(text).map(function (s) { return s.title + "(" + s.text.length + "字)"; }).slice(0, 25);
                }
              } else {
                rec.content = snippet(text, limitChars);
                rec.truncated = text.length > limitChars;
              }
              out.push(rec);
            });
            return { entries: out };
          }
          case "wb_outline": {
            var e2 = byId[String(args.id)];
            if (!e2) return { error: "未找到该条目" };
            var limit3 = Math.max(1, Math.min(Number(args.limit) || 60, 200));
            var secs2 = splitSections(e2.content);
            return {
              id: e2.id, title: e2.title, chars: e2.content.length, sectionCount: secs2.length,
              sections: secs2.slice(0, limit3).map(function (s) { return { title: s.title, chars: s.text.length }; })
            };
          }
          case "wb_list": {
            var kw = String(args.prefix || "").toLowerCase();
            var limit2 = Math.max(1, Math.min(Number(args.limit) || 20, 100));
            var matched = entries.filter(function (e) { return !kw || e.title.toLowerCase().indexOf(kw) >= 0 || e.prefix.toLowerCase().indexOf(kw) >= 0; });
            var counts = {};
            entries.forEach(function (e) { var p = e.prefix || "(无分类)"; counts[p] = (counts[p] || 0) + 1; });
            return {
              totalEntries: entries.length,
              prefixes: counts,
              listed: matched.slice(0, limit2).map(function (e) { return { id: e.id, title: e.title }; }),
              listedTotal: matched.length
            };
          }
          case "apply_patch": {
            /* 改玩家自己的资产：白名单 + 守卫 + 条数上限；改的是草稿变量，由调用方决定何时落库 */
            if (!cfgGet(cfg, "write")) return { ok: false, error: "写变量已被关闭（设置 → Agent → 允许 Agent 修改变量）" };
            if (!ctx.vars) return { ok: false, error: "没有可写的变量树" };
            var rawOps = Array.isArray(args.ops) ? args.ops : [];
            if (!rawOps.length) return { ok: false, error: "ops 为空" };
            if (rawOps.length > 8) rawOps = rawOps.slice(0, 8);
            var ops = [];
            var rejected = [];
            rawOps.forEach(function (o) {
              var pth = String((o && o.path) || "");
              if (!pth) { rejected.push("缺 path"); return; }
              if (!patchAllowed(pth)) { rejected.push("不允许改 " + pth); return; }
              var val = o.value;
              if (typeof val === "string") { try { val = JSON.parse(val); } catch (e) { /* 保留字符串 */ } }
              ops.push({ op: String(o.op || "replace"), path: pth, value: val });
            });
            if (!ops.length) return { ok: false, error: "全部被拒：" + rejected.join("；") };
            var res = ST.applyJsonPatch(ctx.vars, ops);
            if (res && res.root) ctx.vars = res.root;
            var applied = ops.filter(function (o) { return !(res.rejected || []).some(function (r) { return (r.path || r.op && r.op.path) === o.path; }); });
            (ctx.applied || (ctx.applied = [])).push.apply(ctx.applied, ops);
            ctx.appliedReason = String(args.reason || "");
            (res.rejected || []).forEach(function (r) { rejected.push(JSON.stringify(r).slice(0, 80)); });
            return {
              ok: applied.length > 0,
              applied: applied.map(function (o) { return o.op + " " + o.path; }),
              rejected: rejected,
              hint: "已写入。用文字告诉玩家改了什么，不要重复输出变量块。"
            };
          }
          case "plot_state":
            return ctx.plotState ? ctx.plotState() : { note: "无状态快照" };
          default:
            return { error: "未知工具 " + name };
        }
      }
    };
  }

  /* ---------------- 模型调用（副 API 优先，失败回落主 API） ---------------- */
  function resolveEndpoint(apiSettings, cfg) {
    var api = apiSettings || {};
    var sec = api.secondary || {};
    var useSecondary = !!sec.enabled;
    var base = useSecondary ? sec : api;
    return {
      target: useSecondary ? "secondary" : "primary",
      /* 次 API 的地址/密钥留空时回落主接口 —— 只填主接口也能跑 Agent */
      baseUrl: String(base.baseUrl || api.baseUrl || "").replace(/\/$/, ""),
      apiKey: base.apiKey || api.apiKey || "",
      model: cfgGet(cfg, "model") || base.model || api.model || ""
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
        try { t = (await res.text()).slice(0, 300); } catch (e) { /* ignore */ }
        throw new Error("HTTP " + res.status + (t ? " · " + t : ""));
      }
      var data = await res.json();
      var msg = data && data.choices && data.choices[0] && data.choices[0].message;
      if (!msg) throw new Error("模型响应结构异常");
      return msg;
    } finally {
      clearTimeout(timer);
    }
  }

  function makeDefaultCallModel(apiSettings, cfg) {
    return async function (messages, tools) {
      var ep = resolveEndpoint(apiSettings, cfg);
      var body = { messages: messages, temperature: Number(cfgGet(cfg, "temperature")), stream: false };
      if (tools && tools.length) { body.tools = tools; body.tool_choice = "auto"; }
      try {
        return await callOnce(ep, body, (apiSettings && apiSettings.timeout) || 60000);
      } catch (err) {
        // 副 API 挂了就回落主 API，避免因为副 API 配置问题卡住整局
        if (ep.target === "secondary") {
          var pri = { baseUrl: String((apiSettings.baseUrl || "")).replace(/\/$/, ""), apiKey: apiSettings.apiKey || "", model: cfgGet(cfg, "model") || apiSettings.model };
          log(cfg, "fallback", "副 API 失败，回落主 API：" + err.message);
          body.model = pri.model;
          return await callOnce(pri, body, (apiSettings && apiSettings.timeout) || 60000);
        }
        throw err;
      }
    };
  }

  /* ---------------- Agent 系统提示词 ---------------- */
  var AGENT_SYSTEM = [
    "你是《伊瑟利亚大陆》跑团卡的世界书调度员（World Info Agent）。",
    "你的唯一职责：根据【当前剧情】检索世界书，挑出这一轮主模型真正需要的设定与规则条目，交给主模型。你不写剧情、不做判定、不编造设定。",
    "",
    "工作流程：",
    "1. 先看剧情与局面快照，判断本轮涉及：地点/人物/势力/物品/历史（设定类）与 战斗轮/判定鉴定/输出格式/变量规则（规则类）。",
    "2. 用 wb_search 找候选，必要时用 wb_list 看分类、用 wb_read 确认内容。",
    "3. 遇到超大条目（wb_read 会告诉你「共 N 块」）：**不要整篇读**。先用 wb_outline 看目录，"
      + "再用 wb_read(keyword=…) 只取相关小节（例如玩家是战士，就只取「战士」那一节）。",
    "4. 挑选原则：只挑「本轮会被用到」的；规则类只要沾边就必须带上（漏规则比多带更严重）。",
    "5. 全部读完后再调用一次 commit_worldinfo(ids, reason) 收尾。",
    "6. 如果玩家明确要求改自己的东西（「把技能改成…」「换上这把剑」「删掉这个物品」「记一条任务」），" +
      "用 apply_patch 直接改，path 用 /主角/资产与能力/装备栏|物品栏|角色技能|神术栏/名字，或 /主角/任务/名字；" +
      "改完在 commit_worldinfo 的 reason 里提一句。属性/经验/等级/家族/产业不要碰（脚本托管）。",
    "",
    "硬约束：",
    "· 不要输出剧情、不要扮演角色、不要评价玩家。",
    "· 不要臆造条目 id；只能用工具返回过的 id。",
    "· commit_worldinfo 只调用一次，且必须是最后一个动作。"
  ].join("\n");

  /* ---------------- 会话态（粘性注入，append-only） ---------------- */
  function loadSticky(chat, cfg) {
    var s = (chat && chat.agentState) || null;
    if (!s || !cfgGet(cfg, "sticky") || !Array.isArray(s.order)) return { order: [], headCount: undefined, reason: "" };
    return { order: s.order.slice(), headCount: s.headCount, reason: s.reason || "" };
  }

  /* ---------------- 组装注入块 ----------------
     variant:
       'head' —— 首批注入（会话第一轮确定），之后永不改动，钉在 messages[0]
       'tail' —— 后续按剧情新增的条目，放在「历史之后、用户输入之前」的尾部
     这样拆开的原因：缓存是「前缀」缓存，只要开头动一个字节，后面全部失效。
     把稳定的一批放头部、把每轮新增的放尾部，新增条目就不会打断已经缓存的历史前缀。 */
  function buildInjectionText(ordered, entriesById, cfg, variant) {
    if (!ordered.length) return "";
    var budget = Number(cfgGet(cfg, "injectBudget"));
    var head = variant === "tail";
    var open = head ? "[AGENT·世界书·本轮新增]" : "[AGENT·世界书]";
    var close = head ? "[/AGENT·世界书·本轮新增]" : "[/AGENT·世界书]";
    var note = head
      ? "（以下条目由 Agent 依本轮剧情补充，追加在末尾以保住已缓存前缀）"
      : "（由 Agent 依剧情注入 · 首批固定，不随后续回合改动）";
    var parts = [open, note];
    var used = 0, dropped = 0;
    ordered.forEach(function (id) {
      var e = entriesById[id];
      if (!e) return;
      /* 只写标题不写条目 id：id 每次导入都会重新生成，写进 prompt 会让前缀无谓地变
         （缓存未命中的典型隐形杀手）。 */
      var block = "### " + e.title + "\n" + e.content;
      if (used + block.length > budget) { dropped++; return; }
      used += block.length;
      parts.push(block);
    });
    parts.push(close);
    if (dropped) parts.splice(2, 0, "（预算已满，本轮省略 " + dropped + " 条较低优先级条目）");
    return parts.join("\n\n");
  }

  /* ---------------- 审查 ---------------- */
  var REVIEW_SYSTEM = [
    "你是《伊瑟利亚大陆》跑团卡的规则审查员。你只做审查，不改写正文。",
    "输入：主模型本轮输出（含 XML 标签）、本轮已注入的规则条目、局面快照。",
    "检查两类问题：",
    "A. 规则符合性（优先级最高）：",
    "   · 战斗回合：是否缺少应有的战斗结算记录、先攻/命中/伤害/掉落是否按规则给出、行动次数是否越界；",
    "   · 各类鉴定：需要检定的行动是否走了检定、骰值是否凭空自编（骰值必须来自脚本/骰子池，不许模型编）、难度与结果是否匹配；",
    "   · 输出格式：maintext / option / sum / vars / UpdateVariable 等标签是否齐全且未越界；",
    "   · 变量规则：是否违反规则条目里写明的字段约束与禁写项。",
    "B. 剧情逻辑漏洞：前后矛盾、无因之果、已死亡/已离场角色突然出现、无视已确立的地理与时间。",
    "只报你能从「输出文本 + 已注入规则」中确证的问题，不确定就判 ok=true。",
    "严格输出 JSON，不要任何多余文字：",
    '{"ok":true|false,"violations":[{"rule":"命中的规则条目名","what":"问题是什么","severity":"high|medium|low"}],"fix":"给主模型的一句话修正指令；ok=true 时留空"}'
  ].join("\n");

  function isRuleEntry(e, cfg) {
    var kws = cfgGet(cfg, "ruleKeywords") || [];
    var t = e.title + " " + (e.prefix || "");
    for (var i = 0; i < kws.length; i++) if (t.indexOf(kws[i]) >= 0) return true;
    return false;
  }

  function parseReviewJson(text) {
    var s = String(text || "");
    var m = /\{[\s\S]*\}/.exec(s);
    if (!m) return { ok: true, violations: [], fix: "", parseError: "审查模型未返回 JSON" };
    try {
      var o = JSON.parse(m[0]);
      var vs = Array.isArray(o.violations) ? o.violations.slice(0, 12) : [];
      return { ok: o.ok !== false && vs.length === 0 ? true : !!o.ok && vs.length === 0, violations: vs, fix: String(o.fix || "") };
    } catch (e) {
      return { ok: true, violations: [], fix: "", parseError: "审查 JSON 解析失败" };
    }
  }

  /* ============================================================
     公开 API
     ============================================================ */
  ST.createAgent = function (options) {
    options = options || {};
    var cfg = Object.assign({}, ST.AGENT_DEFAULTS, options.config || {});
    var callModel = options.callModel || makeDefaultCallModel(options.apiSettings || {}, cfg);
    var tools = buildTools();

    function plotStateFrom(ctx) {
      var v = (ctx && ctx.variables) || {};
      var pick = {};
      ["世界", "当前区域", "区域", "日期", "战斗", "战斗状态", "主线", "紧张度"].forEach(function (k) {
        if (v[k] !== undefined) pick[k] = v[k];
      });
      /* 主角：只取判断局面需要的字段。整棵子树含物品栏 / 任务 / 记忆，实测单次可达 2 万字符，
         而审查与检索只需要「谁、什么状态、有什么装备、几个任务」。 */
      var pc = v["主角"] || {};
      if (pc && typeof pc === "object") {
        var bs = pc.基础状态 || {};
        var info = pc.基础信息 || {};
        var assets = pc.资产与能力 || {};
        pick["主角"] = {
          姓名: info.姓名 || "",
          种族: info.种族 || "",
          职业: Object.keys(bs.职业信息 || {}).join("/"),
          总等级: bs.总等级 || "",
          等阶: pc.等阶 || "",
          属性: pc.基础属性 || {},
          HP: bs.HP, MP: bs.MP, SP: bs.SP,
          加护: info.具体加护 || info.加护 || "",
          装备: Object.keys(assets.装备栏 || {}),
          技能数: Object.keys(assets.角色技能 || {}).length,
          任务数: Object.keys(pc.任务 || {}).length
        };
      }
      var recent = ((ctx && ctx.history) || []).slice(-2).map(function (m) { return snippet(m.content, 220); });
      return { variables: pick, recentPlot: recent, note: "变量为节选，仅用于判断该注入哪些条目" };
    }

    return {
      config: cfg,
      tools: tools,

      /**
       * 用工具检索世界书 → 返回 { text, entries, trace }
       * @param ctx { userInput, history, variables, lorebooks, chat, plotState }
       */
      prepareWorldInfo: async function (ctx) {
        var entries = flattenEntries(ctx.lorebooks || [], {
          includeDisabled: cfgGet(cfg, "includeDisabled"),
          ejsMode: cfgGet(cfg, "ejsMode"),
          excludeTitles: cfgGet(cfg, "excludeTitles"),
          variables: ctx.variables
        });
        var byId = {};
        entries.forEach(function (e) { byId[e.id] = e; });
        var sticky = loadSticky(ctx.chat, cfg);
        var trace = [];
        var committed = null;

        if (!entries.length) {
          return { text: "", entries: [], trace: ["世界书为空，跳过"] };
        }

        /* 草稿变量：agent 的写入先落在副本上，成功才由 store 落库，避免半途失败污染存档 */
        var draft = null;
        try { draft = JSON.parse(JSON.stringify(ctx.variables || {})); } catch (e) { draft = null; }
        var applied = [];
        var runner = makeToolRunner(entries, {
          plotState: ctx.plotState || function () { return plotStateFrom(ctx); },
          vars: draft,
          applied: applied
        }, cfg);
        alog("turn", "T" + (Number(ctx.turn) || 0) + " 开始检索｜玩家：" + snippet(ctx.userInput, 60), ctx.turn);

        var messages = [
          { role: "system", content: AGENT_SYSTEM },
          {
            role: "user",
            content: [
              "【当前剧情】",
              "玩家这一轮的行动：" + String(ctx.userInput || ""),
              "",
              "最近两回合正文：",
              ((ctx.history || []).slice(-2).map(function (m) { return snippet(m.content, 260); }).join("\n---\n")) || "（开局，无历史）",
              "",
              "【可用工具】wb_list 看分类 / wb_search 检索 / wb_read 读内容（超大条目用 chunk 或 keyword）/ wb_outline 看目录 / plot_state 看局面 / commit_worldinfo 提交",
              "请开始检索，最后用 commit_worldinfo 收尾。"
            ].join("\n")
          }
        ];

        var steps = Number(cfgGet(cfg, "maxSteps"));
        for (var step = 0; step < steps; step++) {
          var msg;
          try {
            msg = await callModel(messages, tools);
          } catch (err) {
            trace.push("agent 调用失败：" + (err && err.message));
            break;
          }
          var calls = (msg && msg.tool_calls) || [];
          if (!calls.length) {
            // 模型没走工具就直接说话：把本轮读过的条目兜底注入
            trace.push("agent 未调用工具，直接回复：" + snippet(msg && msg.content, 80));
            break;
          }
          messages.push({
            role: "assistant",
            content: msg.content == null ? null : msg.content,
            tool_calls: calls
          });
          var stop = false;
          for (var i = 0; i < calls.length; i++) {
            var call = calls[i] || {};
            var fn = call.function || {};
            var args = {};
            try { args = JSON.parse(fn.arguments || "{}"); } catch (e) { args = {}; }
            if (fn.name === "commit_worldinfo") {
              committed = Array.isArray(args.ids) ? args.ids.map(String) : [];
              trace.push("commit " + committed.length + " 条：" + (args.reason || ""));
              alog("commit", "注入 " + committed.length + " 条：" + (args.reason || "无说明"), ctx.turn);
              messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify({ ok: true, injected: committed.length }) });
              stop = true;
              break;
            }
            var result = runner.run(fn.name, args);
            trace.push(fn.name + " -> " + snippet(JSON.stringify(result), 120));
            /* 人话日志：让玩家能看见它调了什么 */
            if (fn.name === "wb_search") alog("tool", "检索「" + (args.query || "") + "」→ " + ((result && result.results || []).length) + " 条", ctx.turn);
            else if (fn.name === "wb_read") alog("tool", "读取 " + ((args.ids || []).join(",") || "") + (args.keyword ? "（关键词 " + args.keyword + "）" : ""), ctx.turn);
            else if (fn.name === "wb_outline") alog("tool", "看目录 " + (args.id || ""), ctx.turn);
            else if (fn.name === "wb_list") alog("tool", "列分类", ctx.turn);
            else if (fn.name === "plot_state") alog("tool", "查看局面", ctx.turn);
            else if (fn.name === "apply_patch") {
              var okN = (result && result.applied || []).length;
              alog(okN ? "write" : "warn", (okN ? "改写了 " + okN + " 处：" + result.applied.join("；") : "改写被拒：" + ((result && result.error) || (result && result.rejected || []).join("；"))) + (args.reason ? "（" + args.reason + "）" : ""), ctx.turn);
            }
            messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(result) });
          }
          if (stop) break;
          if (step === steps - 1) trace.push("达到最大步数 " + steps + "，用已读条目兜底");
        }

        /* 决定最终注入集合：commit 优先，否则兜底用读过的条目 */
        var chosenIds = committed;
        if (!chosenIds) {
          chosenIds = Object.keys(runner.readIds);
          if (!chosenIds.length) chosenIds = sticky.order;   // 真的一条没读到：沿用上一轮，保持前缀稳定
        }

        /* append-only 粘性顺序：老条目保持原位，新条目追加到末尾 */
        var prevOrder = sticky.order.slice();
        var order = prevOrder.slice();
        chosenIds.forEach(function (id) {
          if (byId[id] && order.indexOf(id) < 0) order.push(id);
        });
        /* 极端情况：本轮新选的条目很多而预算有限，优先保留本轮选中的 */
        if (Number(cfgGet(cfg, "sticky")) === 0) order = chosenIds.slice();

        /* 头部 / 尾部分区：首批（会话第一轮）钉在头部，此后新增的一律进尾部。
           头部的字节一旦确定就不再改动，尾部逐轮追加——这样新条目不会打断已缓存前缀。 */
        var isFirstRun = prevOrder.length === 0;
        var headCount;
        if (isFirstRun) headCount = order.length;                       // 第一轮：全部进头部（此时还没有历史缓存怕被打破）
        else if (sticky.headCount === undefined) {
          /* 老存档没有分区信息：把「本轮之前就已经在里面」的视为头部，本轮新选的进尾部 —— 头部因此不会增长 */
          headCount = prevOrder.filter(function (id) { return !!byId[id]; }).length;
        } else headCount = Math.min(sticky.headCount, order.length);
        if (Number(cfgGet(cfg, "sticky")) === 0) headCount = order.length;

        var headIds = [], tailIds = [];
        order.forEach(function (id, i) {
          var e = byId[id];
          /* 易变条目（EJS 真渲染出来的、随变量变的内容）一律进尾部，
             哪怕它排在 headCount 之前 —— 否则每回合变量一动，头部缓存就废了。 */
          if (i < headCount && e && !e.volatile) headIds.push(id);
          else tailIds.push(id);
        });
        var headText = buildInjectionText(headIds, byId, cfg, "head");
        var tailText = buildInjectionText(tailIds, byId, cfg, "tail");

        /* 可选：把本轮相关规则的「紧凑 JSON 契约」注入主模型。
           放尾部易变区 → 规则契约变化不会打断已缓存的历史前缀。 */
        var contractText = "";
        if (cfgGet(cfg, "rulesContract") === "relevant") {
          var packC = await resolveRulePack(cfg, options);
          if (packC && packC.loaded) {
            var chosenTitles = order.filter(function (id) { return byId[id]; }).map(function (id) { return byId[id].title; });
            var bySrc = packC.matchSources(chosenTitles);
            var rel = (bySrc.length ? bySrc : packC.matchText(String(ctx.userInput || ""))).slice(0, Number(cfgGet(cfg, "rulesMaxForReview")));
            if (rel.length) {
              var compacted = packC.compact(rel, Number(cfgGet(cfg, "rulesBudget")));
              contractText = "[AGENT·规则契约 rules.json]\n（以下为机器可读规则，与散文规则等价；冲突时以本块为准）\n" +
                compacted.json + "\n[/AGENT·规则契约]";
              tailText = [tailText, contractText].filter(Boolean).join("\n\n");
            }
          }
        }
        var text = [headText, tailText].filter(Boolean).join("\n\n");
        var used = order.filter(function (id) { return byId[id]; }).map(function (id) { return byId[id]; });

        return {
          text: text,
          headText: headText,
          tailText: tailText,
          contractText: contractText,
          ids: order,
          headIds: headIds,
          tailIds: tailIds,
          headCount: headCount,
          entries: used,
          trace: trace,
          /* 本轮 agent 改过的变量（store 负责落库；空数组表示没改） */
          variables: applied.length ? draft : null,
          patches: applied.slice()
        };
      },

      /**
       * 输出审查：规则符合性 + 剧情逻辑
       * @param ctx { userInput, history, output, injectedEntries, variables, lorebooks }
       */
      reviewOutput: async function (ctx) {
        alog("review", "T" + (Number(ctx.turn) || 0) + " 开始审查输出（" + String(ctx.output || "").length + " 字）", ctx.turn);
        var injected = ctx.injectedEntries || [];
        var ruleEntries = injected.filter(function (e) { return isRuleEntry(e, cfg); });
        /* 没注入规则条目时，退而取世界书里所有规则类条目的标题，供审查员按名索规 */
        var allRules = flattenEntries(ctx.lorebooks || [], {
          includeDisabled: cfgGet(cfg, "includeDisabled"),
          ejsMode: cfgGet(cfg, "ejsMode"),
          excludeTitles: cfgGet(cfg, "excludeTitles"),
          variables: ctx.variables
        }).filter(function (e) { return isRuleEntry(e, cfg); });

        /* ---- 规则来源一：rules.json（结构化，优先） ---- */
        var pack = await resolveRulePack(cfg, options);
        var structured = null, matched = [], matchedKeys = [];
        if (pack && pack.loaded) {
          var titles = injected.map(function (e) { return e.title; });
          /* 主路径：按「本轮注入的散文条目」精确反查；
             兜底路径：一条都没匹配上，才用正文关键词猜（关键词刻意写窄，避免一轮拉进十几条）。 */
          var bySource = pack.matchSources(titles);
          matched = bySource.length ? bySource : pack.matchText(String(ctx.output || "") + " " + String(ctx.userInput || ""));
          matched = matched.slice(0, Number(cfgGet(cfg, "rulesMaxForReview")));
          matchedKeys = matched.map(function (r) { return r.key; });
          structured = matched.length ? pack.compact(matched, Number(cfgGet(cfg, "rulesBudget"))) : null;
        }

        /* ---- 规则来源二：散文条目（回退路径，也是 rules.json 的对照物） ---- */
        var rulesText = (ruleEntries.length ? ruleEntries : allRules.slice(0, 12))
          .map(function (e) { return "### " + e.title + "\n" + snippet(e.content, 1200); })
          .join("\n\n");

        var ruleSection = structured
          ? [
            "【结构化规则 rules.json —— 请逐字段核对】",
            structured.json,
            structured.skipped ? "（预算不足，另有 " + structured.skipped + " 条规则未列出）" : "",
            "",
            /* 散文原文与结构化字段是同一批规则的两种表述：审查只需结构化字段（逐字段核对），
               散文再进来会让单次审查输入翻三倍（实测 21K → 7K），而判断依据完全相同。 */
            structured.skipped ? "（散文原文略，以结构化字段为准）" : ""
          ].filter(Boolean).join("\n")
          : ["【本轮已注入的规则条目】", rulesText || "（本轮没有注入规则条目）"].join("\n");

        var userContent = [
          "【局面快照】",
          JSON.stringify(plotStateFrom(ctx)),
          "",
          ruleSection,
          "",
          "【玩家本轮行动】",
          String(ctx.userInput || ""),
          "",
          "【主模型本轮输出（原文）】",
          String(ctx.output || "").slice(0, 3000)
        ].join("\n");

        var systemContent = REVIEW_SYSTEM;
        if (structured) {
          systemContent += [
            "",
            "本次输入带有【结构化规则 rules.json】。核对方式：",
            "· 对每条规则逐项检查 mustDo（该做的做了没）、mustNot（禁止的犯了没）、requiredOutputs（该输出的标签/字段有没有）、checks（该走检定的走了没、骰值与难度对不对）、numbers（数值约束有没有越界）；",
            "· 违规项的 rule 字段必须填该规则的 key（如 combat-round / check-general）；",
            "· 结构化字段与散文原文冲突时，以结构化字段为准，并在 notes 里说明冲突。"
          ].join("\n");
        }

        var msg;
        try {
          msg = await callModel([
            { role: "system", content: systemContent },
            { role: "user", content: userContent }
          ], null);
        } catch (err) {
          return { ok: true, violations: [], fix: "", error: (err && err.message) || String(err) };
        }
        var parsed = parseReviewJson(msg && msg.content);
        parsed.ruleEntryCount = ruleEntries.length;
        parsed.checkedAllRules = allRules.length;
        parsed.ruleSource = structured ? "rules.json" : "prose";
        parsed.rulesFromPack = matchedKeys;
        parsed.rulesPackError = pack && !pack.loaded ? (pack.error || null) : null;
        return parsed;
      },

      /** 审查不通过时，生成追加在消息末尾的修正指令（前缀不动 → 缓存继续命中） */
      buildCorrection: function (review, ctx) {
        var list = (review.violations || []).slice(0, Number(cfgGet(cfg, "reviewMaxIssues"))).map(function (v, i) {
          return (i + 1) + ") [" + (v.severity || "medium") + "] " + (v.rule || "规则") + "：" + (v.what || "");
        });
        /* 重生成是一次「全新的生成」：只把修正指令追加在末尾时，模型很容易丢掉输出标签、
           把思考/规划直接写出来。所以这里必须把格式契约重申一遍，且放在消息最后。 */
        return [
          "[审查修正] 你上一轮的输出存在下列问题，请**重新输出本回合的完整回复**：",
          list.join("\n"),
          review.fix ? "修正要点：" + review.fix : "",
          "",
          "【本次输出的硬性格式要求 · 违反即视为无效】",
          "· 回复的第一个字符必须是 <，除标签内容外不得输出任何其它文字。",
          "· 严禁输出思考、分析、规划、步骤清单或自述（「让我分析」「我需要输出」「1. 思维链 2. 场景卡」之类一律不得出现）。",
          "· 本回合剧情正文必须完整写在 <maintext>…</maintext> 内；不要把正文写在标签外面。",
          "· 结尾必须给出 <option>…</option>（至少 2 行，每行一个）与 <sum>…</sum>（一句话总结）。",
          "· 需要时按 <thinking>…</thinking> 写思考；本回合没有战斗就不要输出 <战斗结算>。",
          "· 变量更新按 <UpdateVariable><Analysis>…</Analysis><JSONPatch>…</JSONPatch></UpdateVariable> 原有格式给出。",
          "· 只输出本回合回复本身，不要解释、不要道歉、不要复述上述要求。"
        ].filter(Boolean).join("\n");
      }
    };
  };

  /* 供离线自测：不依赖 DOM 的纯函数也挂出来 */
  ST.AGENT_INTERNALS = {
    flattenEntries: flattenEntries,
    entryPrefix: entryPrefix,
    entryPath: entryPath,
    buildInjectionText: buildInjectionText,
    parseReviewJson: parseReviewJson,
    isRuleEntry: isRuleEntry,
    buildTools: buildTools,
    splitSections: splitSections,
    chunkText: chunkText,
    isSectionHeader: isSectionHeader,
    renderEjs: renderEjs,
    stripEjs: stripEjs,
    makeGetVar: makeGetVar,
    compileEjs: compileEjs,
    validateRulePack: validateRulePack,
    makeRulePack: makeRulePack,
    CATEGORY_HINTS: CATEGORY_HINTS
  };
})(window.ST);
