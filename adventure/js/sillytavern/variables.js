/* ============================================================
   SillyTavern Web — 变量系统工具
   对照 tavernlike@3.0.0 templates/react/sillytavern/variables.ts
   含 v3：事件聚合 aggregateEvents / 应用到聊天 applyParsedToChat
   ============================================================ */
(function (ST) {
  "use strict";

  ST.USER_ROLE = "user";

  /* 兼容旧的 <var name="hp" value="80" /> 语法 */
  ST.extractVariables = function (text) {
    var updates = {};
    var regex = /<var\s+name="([^"]+)"\s+value="([^"]+)"\s*\/?>/g;
    var m;
    while ((m = regex.exec(text)) !== null) {
      var name = m[1];
      var rawValue = m[2];
      var num = Number(rawValue);
      updates[name] = Number.isNaN(num) ? rawValue : num;
    }
    var cleanedText = text.replace(regex, "").replace(/\n{2,}/g, "\n").trim();
    return { cleanedText: cleanedText, updates: updates };
  };

  ST.mergeVariables = function (base, updates) {
    return Object.assign({}, base || {}, updates || {});
  };

  /* 阶段性思维链 / 作者注：<!-- … -->（可跨行、可未闭合）与 <thinking>/<think> 块
     —— 一律从「要显示给玩家的文本」里剥离，绝不渲染出来。 */
  ST.stripThoughts = function (text) {
    return String(text == null ? "" : text)
      .replace(/<!--[\s\S]*?(?:-->|$)/g, "")
      .replace(/<(thinking|think|思维链)>[\s\S]*?(?:<\/\1>|$)/g, "")
      /* 元剧场（用户决定不保留）与防截断免责声明：一律不给玩家看 */
      .replace(/<(元剧场|disclaimer)>[\s\S]*?<\/\1>/g, "");
  };

  ST.formatVariablesForPrompt = function (variables) {
    var entries = Object.entries(variables || {});
    if (!entries.length) return "";
    var lines = entries.map(function (kv) {
      return kv[0] + ": " + (typeof kv[1] === "object" ? JSON.stringify(kv[1]) : kv[1]);
    });
    return "[当前状态]\n" + lines.join("\n");
  };

  ST.truncateChatAt = function (chat, index, variables) {
    var truncated = chat.messages.slice(0, index);
    var restored = variables != null ? variables : (truncated.length ? truncated[truncated.length - 1].variables : {}) || {};
    return Object.assign({}, chat, { messages: truncated, variables: restored, updatedAt: Date.now() });
  };

  ST.branchChat = function (source, index, options) {
    return {
      id: ST.uuid(),
      name: options.name,
      messages: source.messages.slice(0, index + 1).map(function (m) { return Object.assign({}, m); }),
      characterName: source.characterName,
      userName: source.userName,
      presetId: options.presetId,
      lorebookIds: (options.lorebookIds || []).slice(),
      variables: options.variables != null ? options.variables : (source.messages[index].variables || {}),
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
  };

  /* ---------- 角色技能合并：变量为真源，且必须「可删」 ----------
     曾经的写法是只往 p.skills 里 assign、从不移除，于是玩家删掉一条之后
     界面纹丝不动（下一帧又被灌回来）。现在改成重建：
       · 创建器点选的（没有 _fromVars 标记）保留
       · 上一轮由变量灌入的（_fromVars）先清掉
       · 再按当前变量重建
       · 最后按墓碑表 _删除技艺 剔除（挡住创建器那批，也挡住手滑重灌） */
  ST.mergeSkillMap = function (ac, prevSkills) {
    var out = {};
    var del = (ac && ac._删除技艺 && typeof ac._删除技艺 === "object") ? ac._删除技艺 : null;
    Object.keys(prevSkills || {}).forEach(function (nm) {
      var sk = prevSkills[nm];
      if (sk && !sk._fromVars) out[nm] = sk;
    });
    var map = (ac && ac.角色技能 && typeof ac.角色技能 === "object") ? ac.角色技能 : null;
    if (map) {
      Object.keys(map).forEach(function (nm) {
        if (!nm || nm.charAt(0) === "_" || nm.charAt(0) === "$") return;
        if (del && del[nm]) return;
        var sk = map[nm];
        if (sk == null) return;
        if (typeof sk === "string") { out[nm] = { 等级: 1, 描述: sk, 来源: "叙事", _fromVars: true }; return; }
        if (typeof sk !== "object") return;
        out[nm] = {
          等级: Number(sk.等级) || 1,
          描述: String(sk.说明 || sk.描述 || ""),
          来源: String(sk.来源 || "叙事"),
          _fromVars: true
        };
      });
    }
    if (del) Object.keys(del).forEach(function (nm) { delete out[nm]; });
    return out;
  };

  /* ---------- v3：事件聚合 ---------- */
  /* 世界书里的「面板」标签：一场战斗可能连出三个 enemy_data，所以按数组收集，
     不能像 unknown 那样用对象键覆盖（覆盖后只剩最后一个敌人）。 */
  ST.PANEL_TAGS = [
    "enemy_data", "npc_data", "summon_data", "contract_data", "cluster_data", "ally_data",
    "检定结算", "生产结算", "战争结算", "死亡结算", "回溯结算", "档案清算",
    "游戏数据面板", "game_data", "小剧场", "dream_parallel_event"
  ];
  /* 直接丢弃、不给玩家看：防截断免责声明；元剧场（用户决定不保留，改由「穹顶旁观者」叙述者承担） */
  /* 吞掉：防截断声明 / 元剧场（用户决定不保留）/ 原卡状态栏变量块 / 时空条（已并入 COT 首行） */
  ST.DROP_TAGS = ["disclaimer", "元剧场", "status_current_variables", "time_bar"];

  ST.replaceStoryPanels = function (text, visit) {
    const tags = ST.PANEL_TAGS.concat("战斗结算").join("|");
    return String(text).replace(new RegExp("<(" + tags + ")>([\\s\\S]*?)</\\1>", "g"),
      (all, tag, raw) => visit(tag, raw));
  };

  ST.aggregateEvents = function (events) {
    var parsed = { thinking: "", maintext: "", options: [], sum: "", varsRaw: "", varsCommands: { merge: {} }, unknown: {}, panels: {}, panelOrder: [] };
    // 保留多段正文间的结算顺序。正文外的首尾面板沿用独立区域。
    const bodies = events.filter(e => e.type === "tag-close" && e.tag === "maintext");
    const lastBody = bodies[bodies.length - 1];
    let inside = false;
    function remember(tag, raw) {
      parsed.unknown[tag] = [parsed.unknown[tag], raw].filter(Boolean).join("\n");
    }
    events.forEach(function (ev) {
      if (ev.type === "tag-close") {
        if (ev.tag === "maintext") {
          inside = ev !== lastBody;
          parsed.maintext += (parsed.maintext ? "\n" : "") + ev.full;
          ST.replaceStoryPanels(ev.full, (tag, raw) => remember(tag, raw));
          return;
        }
        if (inside && (ev.tag === "战斗结算" || ST.PANEL_TAGS.includes(ev.tag))) {
          parsed.maintext += "\n<" + ev.tag + ">" + ev.full + "</" + ev.tag + ">";
          remember(ev.tag, ev.full);
          return;
        }
        if (ev.tag === "thinking" || ev.tag === "think" || ev.tag === "思维链") parsed.thinking = ev.full;
        else if (ev.tag === "sum") parsed.sum = ev.full;
        else if (ev.tag === "vars") { parsed.varsRaw = ev.full; parsed.varsCommands = ST.parseVarsBlock(ev.full); }
        else if (ev.tag === "option") { /* option-line 单独累积 */ }
        else if (ev.tag === "选项栏") {
          /* 原卡用 <选项栏> 包选项行；既然给了就收到选项里，别白丢 */
          String(ev.full || "").split(/\r?\n/).forEach(function (ln) {
            var s = String(ln || "").replace(/^\s*(?:[A-Za-z][.、)]|[-*•])\s*/, "").trim();
            if (s) parsed.options.push(s);
          });
        }
        else if (ev.tag === "战斗结算") {
          parsed.unknown[ev.tag] = [parsed.unknown[ev.tag], ev.full].filter(Boolean).join("\n");
        }
        else if (ST.DROP_TAGS.indexOf(ev.tag) >= 0) { /* 吞掉，不落任何字段 */ }
        else if (ST.PANEL_TAGS.indexOf(ev.tag) >= 0) {
          (parsed.panels[ev.tag] = parsed.panels[ev.tag] || []).push(ev.full);
          parsed.panelOrder.push(ev.tag);
          /* 兼容旧读取方（战斗结算 / 奥义演出 走 unknown） */
          if (!(ev.tag in parsed.unknown)) parsed.unknown[ev.tag] = ev.full;
        } else parsed.unknown[ev.tag] = ev.full;
      } else if (ev.type === "option-line") {
        /* 空行 / 纯空白不成为选项（否则首栏会渲染成空白卡片） */
        if (String(ev.line || "").trim()) parsed.options.push(ev.line);
      }
    });
    return parsed;
  };

  ST.applyParsedToChat = function (current, parsed) {
    var next = ST.applyVarsPatch(current || {}, parsed.varsCommands);
    return { nextVariables: next, snapshot: ST.clone(next) };
  };

  /* maintext 兜底提取：模型省略 <maintext> 标签时，从原始输出中把正文剥出来。
     实测格式（DeepSeek 真跑）：思维链裸文本 + </thinking> + 裸正文 + <Analysis>…<JSONPatch>…</UpdateVariable> 等功能段。
     规则：取 </thinking> 之后（没有闭合则用全文），剔除已识别的功能标签段与残余标签行，
     剩余文本含实质内容（≥40 字）才作为正文 —— 宁可空也不把思维链误当正文。 */
  ST.extractFallbackMaintext = function (content) {
    var s = String(content || "");
    if (!s.trim()) return "";
    var cut = -1, cutLen = 0;
    ["</thinking>", "</think>", "</思维链>"].forEach(function (tag) {
      var i = s.indexOf(tag);
      if (i >= 0 && (cut < 0 || i < cut)) { cut = i; cutLen = tag.length; }
    });
    var body = cut >= 0 ? s.slice(cut + cutLen) : s;
    /* 剔除功能标签段（含内容） */
    body = body
      .replace(/<Analysis>[\s\S]*?<\/Analysis>/g, "")
      .replace(/<JSONPatch>[\s\S]*?<\/JSONPatch>/g, "")
      .replace(/<UpdateVariable>[\s\S]*?<\/UpdateVariable>/g, "")
      .replace(/<UpdateVariable>[\s\S]*$/g, "")
      .replace(/<Analysis>[\s\S]*$/g, "")
      .replace(/<(章节|location_card|scene|sum|option|vars|thinking|think|思维链|enemy_data|npc_data|summon_data|contract_data|cluster_data|ally_data|检定结算|生产结算|战争结算|死亡结算|回溯结算|档案清算|游戏数据面板|game_data|小剧场|元剧场|dream_parallel_event|disclaimer|战斗结算|奥义演出|UpdateVariable)[^>]*>[\s\S]*?<\/\1[^>]*>/g, "")
      .replace(/<(章节|location_card|检定结算|scene|Analysis|JSONPatch|UpdateVariable|maintext|thinking|think|思维链|option|sum|vars)[^>]*>/g, "")
      .replace(/<\/?(?!br|b|i|em|strong|span|p\b)[a-zA-Z_\u4e00-\u9fa5][^>\n]{0,50}>/g, "");
    /* 再剥一层：未闭合的 <UpdateVariable> / <JSONPatch> / <Analysis> 与裸 JSONPatch 数组 */
    body = body
      .replace(/<\/?(UpdateVariable|Analysis|JSONPatch|思维链|thinking|think)[^>]*>/g, "")
      .replace(/<UpdateVariable>[\s\S]*$/g, "")
      .replace(/<Analysis>[\s\S]*$/g, "")
      .replace(/<JSONPatch>[\s\S]*$/g, "")
      .replace(/^\s*\[\s*\{\s*"op"\s*:[\s\S]*$/m, "");
    body = body.trim();
    /* 思维链特征未闭合的情况：剩余文本以流程段开头且再无其他段落 → 放弃 */
    if (!body || body.length < 40) return "";
    if (/^【(时空|第[零一二三四五六七八九]+步)/.test(body) && !/\n\s*[^\n【]/.test(body.slice(30))) return "";
    return body;
  };

  /* 裸 COT 剥离：模型有时不用 <思维链> 标签，直接把七步协议整段裸写在正文前
     （实测：以「【时空】时期: …」开头，逐段【第零步·时空锚定】…【第七步·剧情判断与收尾】，
     末尾接真正的叙述正文）。这里按行切分：COT 段与正文段分开，COT 部分交给折叠区显示。
     返回 { cot, body }。纯函数，不依赖 DOM。 */
  var COT_HEAD = /^【(时空|第[零一二三四五六七八九]+步)/;
  var COT_META = /^(时期|时间|地点|模式|user规则|语言|视角|字数|预算|难度|额外要求|上下文|状态|资源|世界|人物|任务|战斗前数据|检定取值|历史情节|未收尾|关键信息|意图|来源|校验|裁决|防全知|防超游|NPC自主|内心话|阳光向基准|文风|防八股自查|衔接|剧情|气泡|更新|收尾|动作|判定|结果)[:：]/;
  ST.splitCotAndBody = function (text) {
    var s = String(text || "");
    if (!s.trim()) return { cot: "", body: "" };
    /* 没有 COT 特征：整段就是正文 */
    if (s.indexOf("【时空】") < 0 && !/【第[零一二三四五六七]步/.test(s)) return { cot: "", body: s.trim() };
    var lines = s.split("\n");
    var cot = [], body = [];
    var inBody = false;
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i], t = ln.trim();
      if (inBody) { body.push(ln); continue; }
      if (!t) { cot.push(ln); continue; }                       /* COT 内的空行 */
      if (COT_HEAD.test(t) || COT_META.test(t)) { cot.push(ln); continue; }
      /* 已在 COT 结构里出现过标题行，且这一行既非标题也非键值 → 正文开始 */
      if (cot.some(function (x) { return COT_HEAD.test(x.trim()); })) {
        inBody = true; body.push(ln); continue;
      }
      cot.push(ln);
    }
    var bodyText = body.join("\n").trim();
    var cotText = cot.join("\n").trim();
    /* 正文太短（可能整段都是 COT）→ 视为无正文 */
    if (bodyText.length < 20) bodyText = "";
    return { cot: cotText, body: bodyText };
  };

  /* 行内骰子宏：模型在正文里写 {{roll 1d20}} / {{roll 2d6+3}}，显示时掷出真值。
     —— 与提示词侧不同：这里求的是「模型写出来的宏」，所以必须落库固定，
     否则每次重绘都会变数字。返回 { text, results: [{ expr, total, breakdown }] }。 */
  ST.rollInlineMacros = function (text) {
    var s0 = String(text == null ? "" : text);
    if (s0.indexOf("{{") < 0) return { text: s0, results: [] };
    var results = [];
    var out = s0.replace(/\{\{\s*roll\s+([^}]+?)\s*\}\}/gi, function (whole, spec) {
      var m = /^\s*(\d{0,3})\s*[dD]\s*(\d{1,5})\s*(?:([+\-])\s*(\d{1,6}))?\s*$/.exec(String(spec || ""));
      if (!m) return whole;
      var n = m[1] ? parseInt(m[1], 10) : 1;
      var faces = parseInt(m[2], 10);
      var mod = m[4] ? (m[3] === "-" ? -1 : 1) * parseInt(m[4], 10) : 0;
      if (n < 1 || n > 100 || faces < 1) return whole;
      var dice = [];
      for (var i = 0; i < n; i++) dice.push(1 + Math.floor(Math.random() * faces));
      var total = dice.reduce(function (a, b) { return a + b; }, 0) + mod;
      var expr = String(spec || "").trim();
      results.push({ expr: expr, total: total, dice: dice, mod: mod });
      return String(total);
    });
    return { text: out, results: results };
  };

  /* 把流式事件累加为渲染态（对应 useStreamParser.applyEvents） */
  ST.applyStreamEvents = function (prev, events) {
    var next = Object.assign({}, prev);
    next.options = (prev.options || []).slice();
    events.forEach(function (ev) {
      if (ev.type === "tag-chunk") {
        if (ev.tag === "maintext") next.maintext += ev.chunk;
        else if (ev.tag === "thinking" || ev.tag === "think" || ev.tag === "思维链") next.thinking += ev.chunk;
        else if (ev.tag === "sum") next.sum += ev.chunk;
        else if (ev.tag === "vars") next.varsRaw += ev.chunk;
        else if (ev.tag === "UpdateVariable") next.updateVariable = (next.updateVariable || "") + ev.chunk;
      } else if (ev.type === "option-line") {
        if (String(ev.line || "").trim()) next.options.push(ev.line);
      } else if (ev.type === "raw") {
        next.raw = (next.raw || "") + ev.chunk;
      }
    });
    return next;
  };

  /* ---------- v3.1：初始变量树（照搬世界书 [initvar] 初始化变量 + [313] 脚本托管字段） ---------- */  ST.initialStatData = function () {
    return {
      世界: {
        日期: "圣光历1497年1月1日", 时间: "清晨", 天气: "晴",
        当前位置: "", 当前地点: "",
        世界见闻: { 世界概况: "", 动态新闻: {} },
        四传奇羁绊: { 艾莉卡: 0, 莉莉丝: 0, 科里维坦: 0, 伊利亚: 0 },
        四传奇觉醒: { 艾莉卡: false, 莉莉丝: false, 科里维坦: false, 伊利亚: false },
        地图: { 当前区域: "阿尔比恩王国 · 南部乡野", 地点: {}, 路线: {} },
        /* 休息结算（剧情驱动）：叙事里真的休息了，模型把 类型 写成 短休/长休/祈祷，
           引擎结算后清空。次数上限由 rules-engine 的 settleRest 管，这里只存状态。
           面板不再提供免费恢复按钮 —— 点一下就满没有意义。 */
        恢复: { 类型: "", 说明: "", 计日: "", 短休次数: 0, 祈祷次数: 0, 长休次数: 0 },
        /* 剧情内叙述者：叙事里出现「另一个讲述者」（说书人/亡魂/场外看客）时由模型写入，
           临时覆盖设置里选的叙述者；离场把 临时 置空即还原。$flags 禁写，所以挂在这里。 */
        叙述者: { 当前: "", 临时: "", 来源: "" },
        /* 追踪记录：流水账（照搬源码「产业结算脚本·自动记账」的字段）
           { 记录ID: { 时间, 类型, 金额, 物品, 数量, 余额, 说明 } }
           源码规定此表由脚本托管、AI 全面禁写；网页端由 rules-engine 补记。 */
        追踪记录: {}
      },
      主角: {
        基础信息: {
          姓名: "",
          种族: "人类", 种族修正: "任两项属性+1；适应力(全属性检定+1)；创建多2技能点。",
          性别: "", 年龄: 0,
          /* 信仰：源码「神明/信仰神术控制器」按此字段从术式库截取该神术式。
             无信仰一律留空字符串，绝不给默认神明。 */
          信仰: "", 信仰简述: "", 战斗方式: "",
          魔力回路: { 品阶: "无回路", 描述: "无法感知魔力，完全无法施法。MP上限强制为0，不能成为任何魔法/神术类职业。" },
          资质: { 等级: "平庸", 描述: "常人资质，进步平稳。经验获取效率 100%", 经验获取效率: 100 }
        },
        等阶: "普通",
        防御值: 10,
        基础属性: { 力量: 10, 敏捷: 10, 体质: 10, 智力: 10, 感知: 10, 魅力: 10, 未分配点数: 0 },
        基础状态: {
          HP: { 当前: 0, 最大: 0 }, MP: { 当前: 0, 最大: 0 }, SP: { 当前: 0, 最大: 0 },
          /* 信仰之池：神术系职业的施术资源（源码【体系·神术】的池，落到施术者身上记 当前/最大）。
             非神术系一律 0/0；神术消耗此池，不再消耗 MP。 */
          信仰之池: { 当前: 0, 最大: 0 },
          自身状态: {},
          经验值: { 当前: 0, 基础获取: 0, 升级所需: 200 },
          职业信息: {},
          冒险者等级: "F", 总等级: 1, 待分配职业等级: 0
        },
        资产与能力: { 货币: 0, 装备栏: {}, 物品栏: {}, 角色技能: {}, 魔法栏: {}, 神术栏: {}, 加护: {}, 权能: {}, 奥义: {} },
        任务: {}
      },
      英灵: { 名称: "", 残响之力: 0, 状态: "沉睡" },
      /* 家族 / 产业：源码 [mvu_update] 变量更新规则里的两套根容器，路径为 /家族、/产业。
         家族成员不可 remove（死亡改 存亡），产业不可 remove（失去改 状态=停业）。 */
      /* 公账：源码 /家族 只有 谱系说明+成员，公账为本项目新增（属新增字段，可空）；
         培养期的「每期投入」优先从这里扣，不足再扣主角钱包。 */
      家族: { 谱系说明: "", 公账: 0, 成员: {} },
      产业: {},
      主要NPC: {}, 同伴: {}, 敌人: {}, 召唤物: {}, 契约兽: {},
      /* 主线：阶段式目标（不是预设章节）——由叙事引擎按剧情确立与推进 */
      主线: { 阶段: "", 目标: "", 进度: "", 已完成: [] },
      迷宫状态: { 当前迷宫: "", 当前层: 0, 已发现: {} },
      $flags: { lastLocation: "", 紧张度: { 当前值: 35, 等级: "暗流期", 上次触发事件: "" }, 年龄成长: 0 }
    };
  };

  /* 平铺键 → Schema 树路径 映射（兼容旧 <vars> / 开场白 initvar 平铺键，双轨一致） */
  var FLAT_TO_TREE = {
    "HP": ["主角", "基础状态", "HP", "当前"], "HP上限": ["主角", "基础状态", "HP", "最大"],
    "MP": ["主角", "基础状态", "MP", "当前"], "MP上限": ["主角", "基础状态", "MP", "最大"],
    "SP": ["主角", "基础状态", "SP", "当前"], "SP上限": ["主角", "基础状态", "SP", "最大"],
    "信仰之池": ["主角", "基础状态", "信仰之池", "当前"], "信仰之池上限": ["主角", "基础状态", "信仰之池", "最大"],
    "信仰": ["主角", "基础信息", "信仰"],
    "经验值": ["主角", "基础状态", "经验值", "当前"], "升级所需": ["主角", "基础状态", "经验值", "升级所需"],
    "金钱": ["主角", "资产与能力", "货币"],
    "等级": ["主角", "基础状态", "总等级"], "冒险者等级": ["主角", "基础状态", "冒险者等级"], "等阶": ["主角", "等阶"],
    "英灵": ["英灵", "名称"], "残响之力": ["英灵", "残响之力"], "契约度": ["英灵", "契约度"],
    "日期": ["世界", "日期"], "时间": ["世界", "时间"], "天气": ["世界", "天气"],
    "当前地点": ["世界", "当前地点"], "当前区域": ["世界", "当前位置"],
    "紧张度": ["$flags", "紧张度", "当前值"], "紧张度等级": ["$flags", "紧张度", "等级"],
    "四传奇羁绊": ["世界", "四传奇羁绊"],
    "加护": ["主角", "资产与能力", "加护"], "魔力回路": ["主角", "基础信息", "魔力回路", "品阶"]
  };
  ST.flatToStatData = function (flat) {
    var out = {};
    Object.keys(flat || {}).forEach(function (k) {
      var path = FLAT_TO_TREE[k];
      if (!path) return;
      var cur = out;
      for (var i = 0; i < path.length - 1; i++) {
        if (cur[path[i]] == null || typeof cur[path[i]] !== "object") cur[path[i]] = {};
        cur = cur[path[i]];
      }
      cur[path[path.length - 1]] = flat[k];
    });
    return out;
  };

  /* ---------- v3.1：<UpdateVariable>（照搬世界书 [mvu_update] 变量输出格式） ----------
     格式：<UpdateVariable><Analysis>…</Analysis><JSONPatch>[ … ]</JSONPatch></UpdateVariable>
     操作：replace / delta / insert / remove / move（JSON Patch RFC 6902 子集 + delta）
     铁律：`_` 开头字段只读；`$flags` 系统托管禁写（照搬变量更新规则） */
  ST.parseUpdateVariable = function (raw) {
    var text = String(raw == null ? "" : raw);
    var analysis = "";
    var am = text.match(/<Analysis>([\s\S]*?)<\/Analysis>/i);
    if (am) analysis = am[1].trim();
    var ops = [];
    var jm = text.match(/<JSONPatch>([\s\S]*?)<\/JSONPatch>/i);
    if (jm) {
      try {
        var arr = JSON.parse(jm[1].trim());
        if (Array.isArray(arr)) ops = arr.filter(function (op) { return op && typeof op === "object" && op.op; });
      } catch (e) { /* 坏 JSON：丢弃补丁，正文照常渲染 */ }
    }
    return { analysis: analysis, ops: ops };
  };

  ST.applyJsonPatch = function (root, ops) {
    var doc = ST.clone(root) || {};
    var rejected = [];
    function unescapeKey(s) { return String(s).replace(/~1/g, "/").replace(/~0/g, "~"); }
    function keys(path) {
      var p = String(path == null ? "" : path);
      if (p.charAt(0) !== "/") return null; // 路径必须以 / 开头
      return p.split("/").slice(1).map(unescapeKey);
    }
    function isReadonly(ks) {
      return ks.some(function (k) { return k.charAt(0) === "_" || k === "$flags"; });
    }
    /* 引擎锚点：这三处一改，账就会静默算错（改了还不报错的那种），所以硬拦。
         · /世界/追踪记录            引擎自己补记，AI 再写 = 重复记账
         · /产业/{产业名}/上次结算    改成未来日期 → 该产业永久不再结算
         · /家族/成员/{姓名}/培养计划/上次结算  同上，孩子永远不长大
       其余数值（每期收益、状态、身份、好感度、经验）一律放行 ——
       那些改动本身就是剧情，引擎会照新值重算。 */
    function isEngineAnchor(ks) {
      if (ks.length >= 2 && ks[0] === "世界" && ks[1] === "追踪记录") return true;
      if (ks[0] === "产业" && ks.length >= 3 && ks[ks.length - 1] === "上次结算") return true;
      if (ks[0] === "家族" && ks[1] === "成员" && ks.indexOf("培养计划") >= 0 && ks[ks.length - 1] === "上次结算") return true;
      return false;
    }
    function getParent(ks) {
      var cur = doc;
      for (var i = 0; i < ks.length - 1; i++) {
        if (cur == null || typeof cur !== "object") return undefined;
        cur = cur[ks[i]];
      }
      return cur;
    }
    (ops || []).forEach(function (op, idx) {
      var ks = op.path != null ? keys(op.path) : null;
      if (!ks || !ks.length) { rejected.push({ idx: idx, op: op.op, why: "bad path" }); return; }
      if (isReadonly(ks)) { rejected.push({ idx: idx, op: op.op, why: "readonly field", path: op.path }); return; }
      if (isEngineAnchor(ks)) {
        rejected.push({ idx: idx, op: op.op, why: "engine anchor", path: op.path });
        if (ST.pushAgentLog) ST.pushAgentLog("warn", "拒绝写入 " + op.path + "（引擎锚点，由结算脚本托管）", 0);
        return;
      }
      var parent = getParent(ks);
      var last = ks[ks.length - 1];
      if (parent == null || typeof parent !== "object") { rejected.push({ idx: idx, op: op.op, why: "parent missing" }); return; }
      try {
        if (op.op === "replace") {
          parent[last] = op.value;
        } else if (op.op === "delta") {
          var cur = parent[last];
          var d = Number(op.value);
          if (typeof cur !== "number" || isNaN(d)) throw new Error("delta needs number target");
          parent[last] = cur + d;
        } else if (op.op === "insert") {
          if (Array.isArray(parent)) {
            if (last === "-") parent.push(op.value);
            else {
              var i = Number(last);
              if (isNaN(i) || i < 0 || i > parent.length) throw new Error("bad array index");
              parent.splice(i, 0, op.value);
            }
          } else parent[last] = op.value;
        } else if (op.op === "remove") {
          if (Array.isArray(parent)) parent.splice(Number(last), 1);
          else delete parent[last];
        } else if (op.op === "move") {
          var fk = keys(op.from);
          if (!fk || !fk.length) throw new Error("bad from path");
          var fp = getParent(fk);
          var fl = fk[fk.length - 1];
          var val = fp ? fp[fl] : undefined;
          if (Array.isArray(fp)) fp.splice(Number(fl), 1); else if (fp) delete fp[fl];
          if (Array.isArray(parent)) {
            if (last === "-") parent.push(val); else parent.splice(Number(last), 0, val);
          } else parent[last] = val;
        } else {
          rejected.push({ idx: idx, op: op.op, why: "unsupported op" });
        }
      } catch (e) {
        rejected.push({ idx: idx, op: op.op, why: String((e && e.message) || e) });
      }
    });
    return { root: doc, rejected: rejected };
  };
})(window.ST);
