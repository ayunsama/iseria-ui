/* ============================================================
   SillyTavern Web — Prompt 组装器（尊重 preset.prompt_order）
   对照 tavernlike@3.0.0 templates/react/sillytavern/prompt-assembler.ts
   ============================================================ */
(function (ST) {
  "use strict";

  /* ---------------- 宏替换 ----------------
     本卡预设里用了大量酒馆宏，原实现只认 {{user}}/{{char}}/{{original}} 与「{{变量名}}」，
     于是 {{setvar::…}}（96 处）、{{getvar::…}}（67 处）、{{addvar::…}}（11 处）、
     {{trim}}（46 处）、{{lastUserMessage}}（5 处）全都**原样进了提示词** —— 模型看到的是
     一堆宏代码。这里补齐成一遍完整替换。

     语义要点：
       · setvar / addvar / incvar / decvar 是「写」宏，本身不产出文本（替换为空串）；
       · 作用域是**本轮组装**的局部表（由 context.variables 播种），
         宏按出现顺序一次扫描，所以后面的 getvar 能读到前面 setvar 的值；
       · getvar 取不到时返回空串而不是原样保留 —— 宁可留白，也不要把宏代码喂给模型。 */
  /* 宏系统：ST 标准宏 + 本轮局部作用域 + 骰子宏，并正确处理「嵌套宏」。
     本卡预设里的 {{setvar::骰子池:: … {{roll 1d20}} … }} 就是嵌套形态 ——
     旧写法用 /\{\{([^{}]*)\}\}/ 全局替换，遇到内层 {{ 会整体失配，
     导致骰子池（含 100 处 {{roll}}）原样进了提示词。
     未识别的 {{…}} 一律原样保留：预设里大量用它作「字段占位说明」给模型看
     （如 {{NPC姓名}}、{{独特规程/…普通怪物一律留空}}），清空反而丢信息。 */
  ST.replaceMacros = function (template, context, sharedScope) {
    var ctx = context || {};
    var scope = sharedScope || Object.assign({}, ctx.variables || {});
    function num(k) { var n = Number(scope[k]); return isNaN(n) ? 0 : n; }

    /* 骰子：{{roll 1d20}} / {{roll 2d6+3}} / {{roll d20}} → 掷出的数值。
       只认「空格写法」：本卡实测 170 处空格写法全部用于「骰池/要真掷值」
       （预设 100 处、世界书 [骰子池] 70 处）；而 12 处「冒号写法」
       （{{roll:1d20}} 等）全部出现在《[战斗轮交互协议]》的语法示范表与
       结算模板里（条目标注「会在显示时掷出真实结果」）—— 那里必须保持
       示范形态，展开成数字反而把说明毁掉。故冒号写法一律原样保留。 */
    function rollDice(spec) {
      var m = /^\s*(\d{0,3})\s*[dD]\s*(\d{1,5})\s*(?:([+\-])\s*(\d{1,6}))?\s*$/.exec(String(spec || ""));
      if (!m) return null;
      var n = m[1] ? parseInt(m[1], 10) : 1;
      var faces = parseInt(m[2], 10);
      var mod = m[4] ? (m[3] === "-" ? -1 : 1) * parseInt(m[4], 10) : 0;
      if (n < 1 || n > 100 || faces < 1) return null;
      var sum = 0;
      for (var i = 0; i < n; i++) sum += 1 + Math.floor(Math.random() * faces);
      return String(sum + mod);
    }

    /* 单个宏求值；返回 null 表示「不认识」，由调用方原样保留 */
    function evalMacro(inner) {
      var raw = String(inner).trim();
      if (!raw) return null;
      var rm = /^roll\s+(\S.*)$/i.exec(raw);                 /* 仅空格写法；冒号写法落到 default 保留 */
      if (rm) { var r = rollDice(rm[1]); if (r !== null) return r; }
      var parts = raw.split("::");
      var name = parts[0].trim();
      var key = parts.length > 1 ? String(parts[1]).trim() : "";
      var val = parts.length > 2 ? parts.slice(2).join("::") : undefined;
      switch (name.toLowerCase()) {
        case "user": return ctx.userName == null ? "" : String(ctx.userName);
        case "char": return ctx.characterName == null ? "" : String(ctx.characterName);
        case "original": return ctx.userInput == null ? "" : String(ctx.userInput);
        case "lastusermessage": return ctx.lastUserMessage == null ? String(ctx.userInput || "") : String(ctx.lastUserMessage);
        case "group": return ctx.group == null ? "" : String(ctx.group);
        case "personality": return ctx.personality == null ? "" : String(ctx.personality);
        case "scenario": return ctx.scenario == null ? "" : String(ctx.scenario);
        case "trim": return "";
        case "setvar": if (key) scope[key] = val === undefined ? "" : val; return "";
        /* addvar：本卡 8 条文风条目都用它「追加」说明文本（{{addvar::文风:: - 叙事风格…}}），
           只做数字相加会把整段文风变成 0 —— 数值就相加，出现非数字就按字符串追加。 */
        case "addvar": {
          if (!key) return "";
          var addRaw = val === undefined ? "" : String(val);
          var curVal = scope[key];
          if (curVal === undefined) { scope[key] = addRaw; return ""; }
          var a = Number(curVal), b = Number(addRaw);
          if (String(curVal).trim() !== "" && addRaw.trim() !== "" && isFinite(a) && isFinite(b)) scope[key] = a + b;
          else scope[key] = String(curVal) + addRaw;
          return "";
        }
        case "incvar": if (key) scope[key] = num(key) + 1; return "";
        case "decvar": if (key) scope[key] = num(key) - 1; return "";
        case "getvar": { var gv = scope[key]; return gv === undefined ? "" : String(gv); }
        default: {
          var dv = scope[name];
          return dv === undefined ? null : String(dv);
        }
      }
    }

    /* 括号配对扫描（内层先展开）：{{setvar::X::{{roll 1d6}}}} 也能正确落地 */
    function expand(str, depth) {
      var s = String(str == null ? "" : str);
      if (depth > 8) return s;
      var out = "", i = 0;
      while (i < s.length) {
        var open = s.indexOf("{{", i);
        if (open < 0) { out += s.slice(i); break; }
        out += s.slice(i, open);
        var j = open + 2, d = 1;
        while (j < s.length && d > 0) {
          if (s.charAt(j) === "{" && s.charAt(j + 1) === "{") { d++; j += 2; }
          else if (s.charAt(j) === "}" && s.charAt(j + 1) === "}") { d--; j += 2; }
          else j++;
        }
        if (d !== 0) { out += s.slice(open); break; }        /* 未闭合 → 原样保留 */
        var inner = s.slice(open + 2, j - 2);
        if (inner.indexOf("{{") >= 0) inner = expand(inner, depth + 1);
        var rep = evalMacro(inner);
        if (rep === null) {
          out += s.slice(open, j);
        } else if (/^\s*trim\s*$/i.test(inner)) {              /* {{trim}}：吃掉前后空白 */
          out = out.replace(/[ \t]+$/, "");
          i = j;
          while (i < s.length && " \t\r\n".indexOf(s.charAt(i)) >= 0) i++;
          continue;
        } else {
          out += rep;
        }
        i = j;
      }
      return out;
    }

    return expand(template, 0);
  };

  ST.SUPPORTED_MACROS = [
    { name: "{{user}}", description: "用户名" },
    { name: "{{char}}", description: "AI 角色名" },
    { name: "{{original}}", description: "用户原始输入" },
    { name: "{{lastUserMessage}}", description: "最近一条用户消息" },
    { name: "{{roll 1d20}}", description: "掷骰（支持 NdM±K，如 2d6+3）" },
    { name: "{{setvar::名::值}}", description: "设置本轮局部变量（不产出文本）" },
    { name: "{{addvar::名::数量}}", description: "局部变量数值累加" },
    { name: "{{incvar::名}} / {{decvar::名}}", description: "局部变量 +1 / -1" },
    { name: "{{getvar::名}}", description: "读取局部变量" },
    { name: "{{trim}}", description: "吃掉自身及相邻空白（用于收紧排版）" },
    { name: "{{变量名}}", description: "自定义变量（例如 {{HP}}）" }
  ];

  ST.assemblePrompt = function (options) {
    var userInput = options.userInput;
    var history = options.history || [];
    var preset = options.preset;
    var lorebooks = options.lorebooks || [];
    var userName = options.userName;
    var characterName = options.characterName;
    var variables = options.variables;
    var extraVariables = options.extraVariables;
    var formatPrompt = options.formatPrompt;
    /* {{lastUserMessage}} 宏用的值：历史里最后一条用户消息 */
    var lastUserMsg = userInput;
    for (var _hi = history.length - 1; _hi >= 0; _hi--) {
      if (history[_hi].role === "user") { lastUserMsg = String(history[_hi].content || ""); break; }
    }

    /* 1) 世界书匹配 —— agent 模式：主模型不再自己扫世界书，改由 agent 注入 */
    var agentMode = !!options.agentMode;
    var allMatched = [];
    var uniqueEntries = [];
    if (!agentMode) {
      var scanText = userInput + " " + history.slice(-3).map(function (m) { return m.content; }).join(" ");
      lorebooks.forEach(function (book) {
        var engine = ST.createLorebookEngine(book);
        allMatched = allMatched.concat(engine.recursiveScan(scanText, 3));
      });
      var uniqMap = {};
      allMatched.forEach(function (e) { uniqMap[e.entry.id] = e; });
      uniqueEntries = Object.keys(uniqMap).map(function (k) { return uniqMap[k]; })
        .sort(function (a, b) { return a.score - b.score; });
    }

    /* 2) 历史裁剪（token 估算：中文≈1字1token，别再用「字符数/4」） */
    var maxContext = (preset.settings && (preset.settings.openai_max_context || preset.settings.max_length)) || 98304;
    /* 卡未声明上下文窗口时用 96k：DeepSeek 128k 下安全，且长会话历史不再被逐轮裁头 ——
       裁头会让消息序列每轮从头变化，缓存前缀全断（模型也只能看到最近几楼，长线剧情失忆）。 */
    var currentTokens = 0;
    var recentHistory = [];
    for (var i = history.length - 1; i >= 0; i--) {
      var msg = history[i];
      if (msg.role === "system") continue;
      var msgTokens = ST.estimateTokens ? ST.estimateTokens(msg.content) : msg.content.length / 4;
      if (currentTokens + msgTokens > maxContext * 0.8) break;
      recentHistory.unshift({ role: msg.role, content: msg.content });
      currentTokens += msgTokens;
    }

    var promptOrder = (preset.settings && preset.settings.prompt_order) || [];
    // 兼容 SillyTavern 原生嵌套结构：prompt_order: [{ character_id, order: [...] }, ...]
    // 本卡导出为双容器：100000（ST 默认 13 项）+ 100001（角色专属 95 项，前者的超集）。
    // 取条目最多的容器为有效顺序（作者策展序），其余容器中独有的项追加到末尾。
    if (promptOrder.length && promptOrder[0] && Array.isArray(promptOrder[0].order)) {
      var containers = promptOrder.map(function (c) { return c.order || []; });
      containers.sort(function (a, b) { return b.length - a.length; });
      var seen = {};
      var flat = [];
      containers.forEach(function (list) {
        list.forEach(function (o) {
          if (seen[o.identifier]) return;
          seen[o.identifier] = true;
          flat.push(o);
        });
      });
      promptOrder = flat;
    }
    var prompts = (preset.settings && preset.settings.prompts) || [];

    /* 世界书预算：防止 74 万字级世界书撑爆上下文（按 order 优先级取用，超出则丢弃并计数） */
    var wiBudget = options.worldInfoBudget == null ? 12000 : options.worldInfoBudget;

    /* ---- 宏（{{…}}）：一次组装内共享作用域 ----
       本卡存在「一处 setvar、另一处 getvar」的跨块依赖（世界书 {{setvar::主线推进协议::…}}
       ↔ 别处 {{getvar::主线推进协议}}），而条目注入顺序不保证，所以先做一遍「副作用预扫」
       （只执行 setvar 等、丢弃输出），再正式展开 —— 定义在前在后都能读到。
       骰池 {{setvar::骰子池::…{{roll}}…}} 也因此只掷一次、后续 getvar 读到同一批骰值。 */
    var macroCtx = {
      userName: userName, characterName: characterName, userInput: userInput,
      lastUserMessage: lastUserMsg,
      scenario: (preset.settings && preset.settings.scenario) || null,
      personality: (preset.settings && preset.settings.character_personality) || null,
      variables: extraVariables || variables || {}
    };
    /* 预设策展（preset-profile.js）：先把「设置面板选出来的默认值」铺进宏作用域，
       再让 variables（真变量树）覆盖它 —— 这样删掉卡里的「变量初始化」也不会让
       COT 里的 {{getvar::难度}} 变空，而且值就是玩家在面板里选的那个。 */
    var macroScope = Object.assign({}, options.presetVars || {}, extraVariables || variables || {});
    /* 策展覆盖：设置里关掉的条目一律不注入、也不参与 setvar 预扫（否则它的
       {{setvar::难度::命轨之坪}} 会悄悄盖掉面板选择）。 */
    var enabledOverride = options.presetEnabled || null;
    function isOn(id) {
      if (!enabledOverride) return true;
      return enabledOverride[id] !== false;
    }
    var MACRO_SIDE_EFFECT = /\{\{\s*(?:setvar|addvar|incvar|decvar)\s*::/i;
    var macroStats = { texts: 0, prescanned: 0 };
    function macroPrescan(text) {
      var t = String(text == null ? "" : text);
      if (!MACRO_SIDE_EFFECT.test(t)) return;
      macroStats.prescanned++;
      ST.replaceMacros(t, macroCtx, macroScope);            /* 丢弃输出，只取副作用 */
    }
    function macroApply(text) {
      var t = String(text == null ? "" : text);
      if (t.indexOf("{{") < 0) return t;
      macroStats.texts++;
      return ST.replaceMacros(t, macroCtx, macroScope);
    }
    /* 骰池段搬移：卡自带格式块（约 19.5K 字符）中嵌着每回合重掷的骰子池
       （「依此按照顺序调用：d20_1: …」），骰值一变就从该处打断这条消息的前缀，
       而历史记录排在它前面 —— 每轮白烧约 6K tokens 的未命中。这里在每块渲染后
       把骰池段剪出来集中到尾部易变区（setvar 副作用已在宏渲染时发生，纯文本搬移安全）。 */
    function hoistDiceBlock(text) {
      var t = String(text || ""), moved = "";
      /* 循环搬移：模板里同一段骰池可能出现多处（主模板 + 位置卡等），全部剪到尾部 */
      var guard = 0;
      while (guard++ < 16) {
        var start = t.indexOf("依此按照顺序调用：");
        if (start < 0) break;
        var re = /d\d+_\d+:\s*\d+/g, m, diceEnd = -1;
        while ((m = re.exec(t))) { if (m.index > start) diceEnd = m.index + m[0].length; }
        if (diceEnd <= start) break;
        moved += (moved ? "\n\n" : "") + t.slice(start, diceEnd);
        t = t.slice(0, start) + "（本回合骰值序列见文末「本回合骰值」区，按先后顺序取用）" + t.slice(diceEnd);
      }
      guard = 0;
      while (guard++ < 16) {
        var mstart = t.indexOf("[多骰组合]");
        if (mstart < 0) break;
        var re2 = /\d+d\d+_[A-Za-z]:[^\n]*/g, m2, mEnd = -1;
        while ((m2 = re2.exec(t))) { if (m2.index > mstart) mEnd = m2.index + m2[0].length; }
        if (mEnd <= mstart) break;
        moved += (moved ? "\n\n" : "") + t.slice(mstart, mEnd);
        t = t.slice(0, mstart) + "（多骰组合数值同样见文末，按名取用）" + t.slice(mEnd);
      }
      if (typeof console !== "undefined" && console.debug && moved) console.debug("[HOIST] moved " + moved.length + " chars, remains mark=" + (t.indexOf("依此按照顺序调用：") >= 0) + ", remainLen=" + t.length);
      return [t, moved];
    }
    var hoisted = "";
    /* 预扫范围：世界书注入候选 + 预设自定义块（两处都可能藏 setvar 定义） */
    uniqueEntries.forEach(function (u) { macroPrescan(u.entry && u.entry.content); });
    prompts.forEach(function (p) { if (p && isOn(p.identifier)) macroPrescan(p.content); });
    var wiTextCache = null;
    var wiDropped = 0;
    /* EJS：条目里的 <% getvar('stat_data.世界.日期') %> 之类必须渲染，否则模型看到的
       是模板代码。模式由 settings.worldEjsMode 决定：render（默认，失败自动退回剥离）/
       strip / off（旧行为）。统计进 ejsStats 便于排查。 */
    var worldEjsMode = options.worldEjs == null ? "render" : options.worldEjs;
    var ejsVars = extraVariables || variables || {};
    var wiEjs = { mode: worldEjsMode, total: 0, rendered: 0, stripped: 0, blocked: 0, failed: 0 };
    function entryText(entry) {
      var t = String(entry.content == null ? "" : entry.content);
      if (ST.EJS && ST.EJS.hasEjs(t)) {
        wiEjs.total++;
        var r = ST.EJS.apply(t, ejsVars, worldEjsMode);
        if (r.rendered) wiEjs.rendered++;
        else if (r.blocked) wiEjs.blocked++;
        else if (r.error) wiEjs.failed++;
        else if (worldEjsMode !== "off") wiEjs.stripped++;
        t = r.text;
      }
      /* 世界书同样要跑宏：本卡 [骰子池] 有 70 处裸 {{roll 1d20}}（无 setvar 包裹），
         不处理就会把骰子宏原样交给模型。 */
      return macroApply(t);
    }
    function worldInfoText() {
      if (wiTextCache !== null) return wiTextCache;
      if (agentMode) { wiTextCache = ""; return wiTextCache; }   // agent 模式：预设里的世界书位一律留空
      var parts = [], used = 0;
      for (var i = 0; i < uniqueEntries.length; i++) {
        var t = entryText(uniqueEntries[i].entry);
        if (used + t.length > wiBudget) { wiDropped++; continue; }
        used += t.length;
        parts.push(t);
      }
      wiTextCache = parts.join("\n\n");
      return wiTextCache;
    }

    function resolve(identifier) {
      if (identifier === "worldInfoBefore" || identifier === "worldInfoAfter") {
        var wi = worldInfoText() || null;
        if (wi) {
          var pw = hoistDiceBlock(wi);
          if (pw[1]) { hoisted = hoisted ? hoisted + "\n\n" + pw[1] : pw[1]; }
        }
        return wi;
      }
      if (identifier === "charDescription") return preset.settings.character_description || null;
      if (identifier === "charPersonality") return preset.settings.character_personality || null;
      if (identifier === "scenario") return preset.settings.scenario || null;
      if (identifier === "personaDescription") return preset.settings.persona_description || null;
      if (identifier === "dialogueExamples") return preset.settings.dialogue_examples || null;
      if (identifier === "groupNudge") return preset.settings.group_nudge_prompt || null;
      if (identifier === "bias") return null;
      var custom = prompts.filter(function (p) { return p.identifier === identifier; })[0];
      if (custom && custom.content) return custom.content;
      var direct = preset.settings[identifier];
      if (typeof direct === "string" && direct.trim()) return direct;
      return null;
    }

    var assembled = [];
    var systemAcc = "";
    var hasChatHistory = false;

    promptOrder.forEach(function (item) {
      if (item.enabled === false) return;
      if (!isOn(item.identifier)) return;
      if (item.identifier === "chatHistory") {
        hasChatHistory = true;
        if (systemAcc) { assembled.push({ role: "system", content: systemAcc }); systemAcc = ""; }
        /* 编年史各卷：每卷独立一条 system 消息、只追加不改写 —— 旧卷字节稳定，前缀能持续复用。
           位置在「预设 system 之后、最近若干回合之前」，读起来也符合时间顺序。 */
        (options.compactionVolumes || []).forEach(function (v) { if (v) assembled.push({ role: "system", content: v }); });
        assembled = assembled.concat(recentHistory);
        return;
      }
      /* 叙述者段：钉在 COT 之前（世界身份之后）—— 属于稳定前缀，选完就不再变 */
      if (options.narratorText && options.narratorBefore && item.identifier === options.narratorBefore) {
        systemAcc += (systemAcc ? "\n\n" : "") + options.narratorText;
      }
      var raw = resolve(item.identifier);
      if (!raw) return;
      /* 走共享作用域（macroScope）—— 与 worldInfo 条目共用同一批 setvar/getvar 变量 */
      var content = macroApply(raw);
      var dicePair = hoistDiceBlock(content);
      if (dicePair[1]) { content = dicePair[0]; hoisted = hoisted ? hoisted + "\n\n" + dicePair[1] : dicePair[1]; }
      if (!content.trim()) return;
      var role = item.role || "system";
      if (role === "system") systemAcc += (systemAcc ? "\n\n" : "") + content;
      else {
        if (systemAcc) { assembled.push({ role: "system", content: systemAcc }); systemAcc = ""; }
        assembled.push({ role: role, content: content });
      }
    });

    /* ---- 易变内容（变量树 / 格式约定）：默认在 agent 模式下挪到「历史之后、用户输入之前」 ----
       理由：这两块每回合都变。若和稳定前缀（世界书/人设）拼在同一条 system 消息里，
       每回合都会把整段前缀打断，KV 缓存必定未命中。挪到尾部后，
       [世界书 + 稳定 system + 历史] 这一段逐字节不变 → 可以持续命中。 */
    var volatileToTail = options.volatileToTail === undefined ? agentMode : !!options.volatileToTail;
    /* agent 的「本轮新增条目」始终进尾部：它属于增量，放在尾部就不会打断已缓存的历史前缀 */
    /* 尾部易变区：记忆检索结果 → Agent 新增条目/规则契约 → 变量/格式。
       顺序有意为之：越靠后越"每回合都变"，越靠前越稳定 —— 变的东西集中在尾部才不会拖累前缀缓存。 */
    var volatileAcc = [options.memoryContext, options.agentTailInfo].filter(Boolean).join("\n\n");
    function pushVolatile(text) {
      if (!text) return;
      if (volatileToTail) volatileAcc += (volatileAcc ? "\n\n" : "") + text;
      else systemAcc += (systemAcc ? "\n\n" : "") + text;
    }
    pushVolatile(ST.formatVariablesForPrompt(variables || {}));
    if (extraVariables && Object.keys(extraVariables).length) {
      pushVolatile(ST.formatVariablesForPrompt(extraVariables));
    }
    /* 权威骰池：世界书 [判定规则] 规定「骰值必须由脚本给出，模型不得自编」。
       卡内由「战斗轮脚本」发骰，网页端没有该脚本，这里在每回合提示词尾部预掷一组骰值，
       要求模型按先后顺序取用，未用完的骰值作废 —— 这样检定结果有可审计的随机源。 */
    if (options.dicePool) pushVolatile(options.dicePool);
    if (hoisted) pushVolatile(hoisted);
    if (options.turnClosing) pushVolatile(options.turnClosing);
    if (options.ledgerDigest) pushVolatile(options.ledgerDigest);
    if (systemAcc) assembled.unshift({ role: "system", content: systemAcc });
    /* agent 注入块恒定钉在 messages[0]：世界书在前、聊天记录在后，且位置不随预设变化，
       这样跨轮次的前缀保持稳定，KV 缓存才能命中。 */
    if (options.agentWorldInfo) assembled.unshift({ role: "system", content: options.agentWorldInfo });
    if (!hasChatHistory) {
      (options.compactionVolumes || []).forEach(function (v) { if (v) assembled.push({ role: "system", content: v }); });
      assembled = assembled.concat(recentHistory);
    }
    if (volatileAcc) assembled.push({ role: "system", content: volatileAcc });
    // 按当前动作补齐首轮协议，兼容代理缓存与普通检索，不重复注入。
    if (ST.cardContext) {
      const context = ST.cardContext(lorebooks, ejsVars, userInput, assembled, entryText);
      if (context) assembled.push({ role: "system", content: context });
    }
    assembled.push({ role: "user", content: userInput });

    var systemPrompt = assembled.filter(function (m) { return m.role === "system"; }).map(function (m) { return m.content; }).join("\n\n");
    return {
      messages: assembled,
      matchedEntries: uniqueEntries,
      systemPrompt: systemPrompt,
      worldInfoUsed: uniqueEntries.length - wiDropped,
      worldInfoDropped: wiDropped,
      worldInfoChars: (wiTextCache || "").length,
      worldEjs: wiEjs,
      macros: macroStats,
      agentMode: agentMode,
      agentWorldInfoChars: (options.agentWorldInfo || "").length
    };
  };
})(window.ST);
