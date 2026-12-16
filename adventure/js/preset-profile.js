/* ============================================================
   伊瑟利亚 · 预设策展（web 适配层）

   来源：data/iseria-preset.json（SillyTavern 预设，95 条 prompt、51 条启用、约 2.7 万字）
   问题：原预设是给 ST 的「聊天补全 + depth 注入」写的，95 条里
         · 7 条与网页自带机制重复（骰子池 / 选项 / 变量检查 / chat尾部 / 时空栏 …）
         · 25 条是「必须二选一」的风格项，但原卡每组只开了一个，网页端没有切换入口
         · 3 条纯 setvar 且无人 getvar（伏笔管理器 / NPC 动向 / 剧情规划）＝空转
         · 1 条是 31 个宏变量的兜底表（变量初始化），删掉会让 COT 里 getvar 全空

   本文件不复制原文，只做「策展表 + 默认值 + 计算」：
     · ST.PRESET_PROFILE   分组、条目、默认开合
     · ST.PRESET_VARS      seed 进宏作用域的默认变量（替代「变量初始化」）
     · ST.presetEnabled()  设置 → { identifier: 是否注入 }
     · ST.presetVars()     设置 → 宏变量表
     · ST.presetCharCount()设置 → 每回合预设约占字数（给设置页显示）

   原文一律保留在 iseria-preset.json —— 想 100% 还原原卡，把 TOGGLES 全开即可。
   ============================================================ */
(function (ST) {
  "use strict";

  /* ---------- 单选组：每组只能选一个（与原卡「每组只开一个」一致） ---------- */
  var SINGLES = [
    {
      key: "tone", label: "叙事基调", desc: "决定整场冒险的情绪底色",
      items: [
        { id: "b9c5535c-7060-4a06-a42c-f91792d8d267", name: "王道向", chars: 383 },
        { id: "6ded7c43-2a5a-43bf-9687-192dbf45ff92", name: "轻小说", chars: 478 },
        { id: "9bbd88c3-c07a-4a1c-97c5-f0f65b4d8b4b", name: "无厘头", chars: 723 },
        { id: "09a7ed91-498c-47fa-b820-28424501b5fe", name: "黑深残", chars: 767 },
        { id: "cc84b7f6-347a-43ab-8de5-51eb2e77956a", name: "物哀向", chars: 730 }
      ]
    },
    {
      key: "style", label: "文风", desc: "句法与叙事语言的味道",
      items: [
        { id: "1e0ac17f-d1c2-48ff-aed1-c85418d300bb", name: "江南", chars: 1341 },
        { id: "53d054cf-6383-433f-91ff-f097bd6ce0a8", name: "古典西幻", chars: 380 },
        { id: "6006c05e-ca79-433f-94ca-a80a2355aa8d", name: "轻小说", chars: 430 },
        { id: "f92de28a-5842-4160-81b7-b270f6e9144c", name: "网文", chars: 659 },
        { id: "fc57b355-b564-444f-8e34-e3a03d32b5e3", name: "私小说", chars: 477 },
        { id: "5c9a0b9a-b467-407d-8d50-f8619efd17dc", name: "川端康成", chars: 1090 },
        { id: "b19368fc-0c24-4946-9db0-ebcfa3f7086f", name: "文风特化", chars: 749 }
      ]
    },
    {
      key: "view", label: "视角", desc: "谁在看这个故事",
      items: [
        { id: "5a71024b-9315-4f47-842a-00de20f4744d", name: "第三人称·叙述者", chars: 279 },
        { id: "45c00a70-91f5-4cf7-924f-1c21540ec0a8", name: "第三人称·受限", chars: 165 },
        { id: "c9a16e15-e848-441b-a7f0-d82521b681ce", name: "第二人称", chars: 164 },
        { id: "00981f7c-51b0-4666-9c97-cd395a60b842", name: "第一人称", chars: 117 },
        { id: "8686e401-91f0-4a10-b48e-a8cf61d2582a", name: "全相视角", chars: 298 }
      ]
    },
    {
      key: "mode", label: "扮演模式", desc: "模型替你写到什么程度",
      items: [
        { id: "668d23fe-225c-4dac-b594-120860e418d9", name: "转述", chars: 243 },
        { id: "86c9ddb9-4172-4b8e-bcee-d8e1d822999f", name: "扮演", chars: 146 },
        { id: "df94a1fa-aadd-41a2-989a-f32e3f981a47", name: "防抢话", chars: 138 },
        { id: "553725e9-6545-4748-8f86-d2b78b680ecd", name: "抢话", chars: 115 }
      ]
    },
    {
      key: "principle", label: "扮演原则", desc: "世界意识对待你的方式",
      items: [
        { id: "c4921486-db40-4901-b68f-472fa1e72ba9", name: "热血青少年", chars: 161 },
        { id: "c265dedd-a10b-4a56-9f03-447412373916", name: "感情沉浸师", chars: 66 },
        { id: "80af5cae-ea8f-4285-b218-5e28b796d8df", name: "混沌乐子人", chars: 82 },
        { id: "8c788ad7-bb39-458a-ac3d-a59ce75f5325", name: "忠实记录者", chars: 46 }
      ]
    },
    {
      key: "difficulty", label: "难度", desc: "世道有多难走（每个存档各自记录）",
      items: [
        { id: "93d59172-e541-4fdf-9175-7ec4f2a3cb8b", name: "命轨之坪 · 普通", chars: 589 },
        { id: "e03e86b2-7f2a-45e2-bda2-0458cec7e9a2", name: "旅人之风 · 简单", chars: 673 },
        { id: "cff0832f-0a07-45e8-bc78-85ea31edd29a", name: "黑之制裁 · 魂系", chars: 1662 },
        { id: "65cf9879-cb34-4c3d-a201-c8783b50c881", name: "噩梦回廊 · 地狱", chars: 1680 }
      ]
    }
  ];

  /* ---------- 开关组 ---------- */
  var TOGGLES = [
    {
      key: "core", label: "核心（关掉会出问题）", items: [
        { id: "2fc22b82-4f77-4534-aff9-3d83400a87f7", name: "🧠COT 七步思维链", chars: 4354, on: true, locked: true },
        { id: "66ba2b5a-af0c-4593-93b9-73c50ab6540c", name: "⚙️输出格式", chars: 1098, on: true, locked: true },
        { id: "a1b8c6d2-3e47-4f95-9c02-58d1e7b40a16", name: "📜正文输出规范", chars: 1757, on: true, locked: true },
        { id: "iseria-dialog-bubble-format", name: "💬对话气泡格式", chars: 618, on: true, locked: true },
        { id: "a36ec1b7-925e-4392-8fd0-1c3d90249be3", name: "⭕️叙事防火墙（防超游/防全知/NPC 自主）", chars: 453, on: true, locked: true },
        { id: "c9a340ba-31b1-4f36-ab95-1616d432f338", name: "⭕️世界身份（你是谁）", chars: 800, on: true, locked: true },
        { id: "2579ca93-5375-44f9-b184-468bf102ce01", name: "✏️输出语言 / 字数预算", chars: 151, on: true }
      ]
    },
    {
      key: "flavor", label: "叙事风味", items: [
        { id: "a0cca75f-a497-4811-9f2d-c589d7f820e8", name: "📚防八股（压套路句）", chars: 917, on: true },
        { id: "e8a669e1-5658-4b58-8994-5db35ebf8c08", name: "🚹去 user 中心化（世界不围着你转）", chars: 270, on: true },
        { id: "793dc8be-adf0-4516-98dd-f98c17385699", name: "🔮招式名美化", chars: 828, on: true },
        { id: "b50f6970-77b7-46bc-bc9d-b2298c3101d8", name: "📚阳光向（出现支配欲）", chars: 188, on: false },
        { id: "540c2d45-6175-47dd-b814-0fa50169feb2", name: "💎user 性格解读（防人设跑偏）", chars: 189, on: false },
        { id: "dd77d877-137b-45e9-bff3-6080a9090e08", name: "🤖拷打模式（元叙事问答）", chars: 308, on: false }
      ]
    },
    {
      key: "inner", label: "内心戏与思维链", items: [
        { id: "8b522075-b167-496e-8aae-8801245b5f59", name: "🐳user 心里话（<pp>）", chars: 122, on: true },
        { id: "ae973dee-98d4-4f9e-9cba-283f8d7db0f7", name: "🐳角色内心话（<pp>）", chars: 102, on: true },
        { id: "3559f349-129b-4973-9dfb-ba954e534a54", name: "🟠NPC 内嵌思维链", chars: 2023, on: true },
        { id: "15d04669-3f0a-4de9-a452-344080fab65b", name: "🔴战斗内嵌思维链", chars: 2012, on: true }
      ]
    },
    {
      key: "jb", label: "破限组（按原卡：短的默认开，长的默认关）", items: [
        { id: "a616645a-3d76-4d5b-aff3-ef98efc5db1b", name: "⭕AI 自我破限", chars: 43, on: true },
        { id: "4a8eae73-25b5-46cf-bce5-7a70b0d4a216", name: "⭕️破限回复", chars: 175, on: true },
        { id: "741bcad1-ca6a-437a-8cfd-c06c0b12113e", name: "💠CLEAR", chars: 67, on: true },
        { id: "f9ccc07e-0157-4854-af95-04e1855cefba", name: "❄️雪国文本鉴赏（防外审 · 6580 字）", chars: 6580, on: false },
        { id: "4d64d29a-2d1c-4194-a369-6c14fd4c00db", name: "🎬防截断（1823 字）", chars: 1823, on: false }
      ]
    },
    {
      key: "legacy", label: "原卡遗留（默认关：与网页机制重复 / 空转 / 已并入书记官）", items: [
        { id: "b014be91-823c-4e13-ab2a-aa403b37bf5d", name: "⚙️变量初始化（改由代码默认表接管）", chars: 613, on: false },
        { id: "7490bff8-2503-4376-8975-8a656c0d4a70", name: "🎲骰子池（改用 {{roll}} 宏）", chars: 2211, on: false },
        { id: "f3ea6dcd-1393-4c61-8298-ab41d5188c87", name: "👤chat 尾部（并进回合收尾提示词）", chars: 181, on: false },
        { id: "d3029589-4b75-4c72-8799-4b0dfb41d104", name: "⚙️变量输出检查（规则引擎接管）", chars: 172, on: false },
        { id: "18159713-4b83-44b4-a282-d91f4ce1fb75", name: "⚙️额外变量分析", chars: 54, on: false },
        { id: "7a0db7a7-98b9-4f6a-9e2e-6287f83fe9aa", name: "🌊时空栏（COT 首行已含）", chars: 140, on: false },
        { id: "e48a3d42-eaae-43d9-9ecb-f3dbdcf29805", name: "⚙️输出格式强调（与输出格式重复）", chars: 1187, on: false },
        { id: "f7c20316-2d58-4f79-a595-4c82d3d8b36a", name: "⚙️叙述衔接（与用户消息重复）", chars: 149, on: false },
        { id: "ea73eb44-38a1-4f21-a9e0-3b38bd3984ae", name: "✏️伏笔管理器（空转：无人 getvar）", chars: 178, on: false },
        { id: "12fd6f90-3a0b-419f-a56c-842f49015ca8", name: "🧭NPC 动向推演（空转：无人 getvar）", chars: 257, on: false },
        { id: "6b0a7032-58f0-4c05-b525-ab84eed00611", name: "📋剧情规划（空转：无人 getvar）", chars: 267, on: false },
        { id: "b4e359dc-1197-450b-8a92-115519e137fa", name: "🏗️工头监修（已并入书记官审校）", chars: 1563, on: false }
      ]
    }
  ];

  /* 每组默认选中项 */
  var SINGLE_DEFAULT = {
    tone: "b9c5535c-7060-4a06-a42c-f91792d8d267",
    style: "1e0ac17f-d1c2-48ff-aed1-c85418d300bb",
    view: "5a71024b-9315-4f47-842a-00de20f4744d",
    mode: "668d23fe-225c-4dac-b594-120860e418d9",
    principle: "c4921486-db40-4901-b68f-472fa1e72ba9",
    difficulty: "93d59172-e541-4fdf-9175-7ec4f2a3cb8b"
  };

  /* ---------- 字数预算 / 采样 默认（照卡） ---------- */
  var OUTPUT_DEFAULT = {
    language: "简体中文",
    dialogue: "60%",
    minChars: 1200,
    maxChars: 2500,
    cotBudget: "MAX/满预算，2500及以上"
  };
  var SAMPLING_DEFAULT = {
    temperature: 1.01,
    topP: 1,
    presencePenalty: 0.5,
    frequencyPenalty: 0,
    maxTokens: 8192   /* 卡里写 60000，但实际每家 API 都有上限；这里给安全的默认，发了会被拒 */
  };

  /* ---------- 「变量初始化」的替代：默认宏变量表 ----------
     31 个键里，风格类由上面的选择覆盖；这里给的是兜底值 + 无法选择的项。
     顺序：代码 seed（本表）→ 预设里的 setvar（输出语言/各风格档）后覆盖。 */
  function baseVars() {
    return {
      语言: OUTPUT_DEFAULT.language,
      对白量: OUTPUT_DEFAULT.dialogue,
      最小字数: OUTPUT_DEFAULT.minChars + "字",
      最大字数: OUTPUT_DEFAULT.maxChars + "字",
      思维链预算: OUTPUT_DEFAULT.cotBudget,
      身份: "",
      助手模式: "普通",
      创作模式: "",
      参考书籍: "",
      参考文风: "",
      节奏: "",
      英灵: "",
      骰子池: "",
      越狱: "",
      变量检查: "",
      防八股: "",
      防全知: "",
      防超游: "",
      NPC自主化: "",
      user中心: "",
      user去中心化: "",
      二次解读: "",
      内心话: "",
      尾部: "",
      抢话: "",
      反抢话: "",
      叙事基调: "",
      扮演原则: "",
      难度: "",
      视角: "",
      文风: ""
    };
  }

  /** 设置里的叙事偏好（缺省时用本文件的默认） */
  function narrativeOf(settings) {
    var n = (settings && settings.narrative) || {};
    var style = Object.assign({}, SINGLE_DEFAULT, n.style || {});
    /* 叙述者是风格的总载体：没显式覆盖时，基调/文风/扮演原则跟随所选叙述者。
       显式覆盖（高级）优先，且 UI 会标「已覆盖」。 */
    var nar = (typeof ST.narratorOf === "function") ? ST.narratorOf(settings) : null;
    if (nar) {
      ["tone", "style", "principle"].forEach(function (k) {
        var explicit = n.style && n.style[k];
        if (explicit) return;
        if (nar[k]) style[k] = nar[k];
      });
    }
    var toggles = {};
    TOGGLES.forEach(function (g) {
      g.items.forEach(function (it) { toggles[it.id] = it.locked ? true : (it.on !== false); });
    });
    Object.assign(toggles, n.toggles || {});
    /* 锁定项在合并之后强制为开 —— 否则配置里写 false 就能把 COT 关掉 */
    TOGGLES.forEach(function (g) {
      g.items.forEach(function (it) { if (it.locked) toggles[it.id] = true; });
    });
    var output = Object.assign({}, OUTPUT_DEFAULT, n.output || {});
    var sampling = Object.assign({}, SAMPLING_DEFAULT, n.sampling || {});
    return { style: style, toggles: toggles, output: output, sampling: sampling };
  }

  /** 每回合会注入的 identifier 集合（true = 注入） */
  ST.presetEnabled = function (settings) {
    var nv = narrativeOf(settings);
    var map = {};
    SINGLES.forEach(function (g) {
      g.items.forEach(function (it) { map[it.id] = false; });
      var pick = nv.style[g.key];
      if (pick) map[pick] = true;
    });
    Object.keys(nv.toggles).forEach(function (id) { map[id] = !!nv.toggles[id]; });
    /* 字数预算与卡内默认不同时，关掉「输出语言」，改由本文件的变量表接管，
       否则它会用卡里的 1200/2500 覆盖掉玩家设置。 */
    if (Number(nv.output.minChars) !== OUTPUT_DEFAULT.minChars ||
      Number(nv.output.maxChars) !== OUTPUT_DEFAULT.maxChars ||
      String(nv.output.language) !== OUTPUT_DEFAULT.language ||
      String(nv.output.dialogue) !== OUTPUT_DEFAULT.dialogue) {
      map["2579ca93-5375-44f9-b184-468bf102ce01"] = false;
    }
    return map;
  };

  /** 宏变量表：把设置里的选择落成 {{getvar::…}} 能读到的值 */
  ST.presetVars = function (settings) {
    var nv = narrativeOf(settings);
    var v = baseVars();
    v.语言 = nv.output.language;
    v.对白量 = nv.output.dialogue;
    v.最小字数 = nv.output.minChars + "字";
    v.最大字数 = nv.output.maxChars + "字";
    v.思维链预算 = nv.output.cotBudget;
    SINGLES.forEach(function (g) {
      var pick = (g.items.filter(function (x) { return x.id === nv.style[g.key]; })[0] || {}).name || "";
      if (g.key === "difficulty") v.难度 = pick.split("·")[0].trim() || pick;
      else if (g.key === "tone") v.叙事基调 = pick;
      else if (g.key === "style") { v.文风 = pick; v.参考文风 = pick; }
      else if (g.key === "view") v.视角 = pick;
      else if (g.key === "principle") v.扮演原则 = pick;
      else if (g.key === "mode") { v.抢话 = pick === "抢话" ? "允许替<user>行动" : ""; v.反抢话 = pick === "防抢话" ? "禁止替<user>行动" : ""; }
    });
    v.内心话 = nv.toggles["8b522075-b167-496e-8aae-8801245b5f59"] || nv.toggles["ae973dee-98d4-4f9e-9cba-283f8d7db0f7"] ? "开" : "";
    v.防八股 = nv.toggles["a0cca75f-a497-4811-9f2d-c589d7f820e8"] ? "开" : "";
    v.user去中心化 = nv.toggles["e8a669e1-5658-4b58-8994-5db35ebf8c08"] ? "开" : "";
    v.越狱 = nv.toggles["a616645a-3d76-4d5b-aff3-ef98efc5db1b"] ? "开" : "";
    v.骰子池 = "（本回合骰值见文末「本回合骰值」区；也可直接写 {{roll 1d20}}）";
    v.NPC自主化 = "NPC 遵循自身利益与性格行事，不围绕 <user> 转；<user> 非世界中心。";
    v.防超游 = "土著 NPC 无法感知或说出任何游戏术语；数值与判定在其认知中都是自然现象。";
    v.防全知 = "角色只能知道亲见亲闻与公开常识，不得知道 <user> 未说出口的秘密。";
    v.身份 = "你是这个世界的世界意识，以第三人称叙述者身份讲述所发生的一切。";
    v.参考书籍 = "";
    v.节奏 = "张弛交替：紧张段落之后给一次呼吸，不连续堆叠高潮。";
    return v;
  };

  /** 每回合预设约占多少字（不含世界书/历史/变量），给设置页做成本提示 */
  ST.presetCharCount = function (settings) {
    var enabled = ST.presetEnabled(settings);
    var n = 0;
    SINGLES.forEach(function (g) {
      g.items.forEach(function (it) { if (enabled[it.id]) n += it.chars || 0; });
    });
    TOGGLES.forEach(function (g) {
      g.items.forEach(function (it) { if (enabled[it.id]) n += it.chars || 0; });
    });
    /* 叙述者段（camera 档为 0）+ 核心槽位约 1.3k */
    var narrChars = (ST.narratorPrompt && ST.narratorOf) ? ST.narratorPrompt(ST.narratorOf(settings)).length : 0;
    var styleChars = ST.humanStylePrompt ? ST.humanStylePrompt().length : 0;
    return n + 1300 + narrChars + styleChars;
  };

  /** 风格三层是否被「高级覆盖」手动改过（UI 用来标「已覆盖」） */
  ST.narratorStyleState = function (settings) {
    var nv = narrativeOf(settings);
    var nar = (typeof ST.narratorOf === "function") ? ST.narratorOf(settings) : null;
    var explicit = (settings && settings.narrative && settings.narrative.style) || {};
    var overridden = {};
    ["tone", "style", "principle"].forEach(function (k) {
      overridden[k] = !!explicit[k] && !!nar && explicit[k] !== (nar[k] || "");
    });
    return { narrator: nar, effective: { tone: nv.style.tone, style: nv.style.style, principle: nv.style.principle }, overridden: overridden };
  };

  /* COT 的 identifier：叙述者段插在它之前（稳定前缀，紧跟世界身份之后） */
  ST.COT_PROMPT_ID = "2fc22b82-4f77-4534-aff9-3d83400a87f7";

  ST.PRESET_PROFILE = {
    singles: SINGLES,
    toggles: TOGGLES,
    singleDefault: SINGLE_DEFAULT,
    outputDefault: OUTPUT_DEFAULT,
    samplingDefault: SAMPLING_DEFAULT,
    narrativeOf: narrativeOf
  };
})(window.ST);
