/* ============================================================
   SillyTavern Web — 核心类型与常量（vanilla 移植版）
   对照 tavernlike@3.0.0 templates/react/sillytavern/types.ts
   ============================================================ */
window.ST = window.ST || {};
(function (ST) {
  "use strict";

  ST.VERSION = "3.0.0";

  /** 简易 UUID（file:// 下 crypto.randomUUID 可能缺失时的兜底） */
  ST.uuid = function () {
    try {
      if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    } catch (e) { /* ignore */ }
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0;
      var v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  };
  ST.clone = function (v) { return v == null ? v : JSON.parse(JSON.stringify(v)); };

  /* ---------- 默认标签 ---------- */
  ST.DEFAULT_TAGS = [
    "maintext", "option", "sum", "vars", "thinking", "think", "战斗结算", "奥义演出", "UpdateVariable", "思维链",
    /* 世界书面板协议：不登记就会被解析器当裸文本吐进正文（193 强制每场战斗输出 enemy_data） */
    "enemy_data", "npc_data", "summon_data", "contract_data", "cluster_data", "ally_data",
    "检定结算", "生产结算", "战争结算", "死亡结算", "回溯结算", "档案清算",
    "游戏数据面板", "game_data", "小剧场", "元剧场", "dream_parallel_event", "disclaimer",
    /* 原卡遗留：状态栏变量块 / 时空条 / 选项栏 —— 不登记同样会漏成裸文本 */
    "status_current_variables", "time_bar", "选项栏"
  ];
  // 战斗结算按不透明块缓存：卡内正则会把它的内容替换成整块内联 HTML，
  // 原样透传才能保证 <div> 等内部标记不丢，最终落进 parsed.unknown["战斗结算"]。
  // 奥义演出同理：五键 KV 需整块透传，落进 parsed.unknown["奥义演出"] 触发全屏演出
  // UpdateVariable 同理：内部含 <Analysis>/<JSONPatch> 子标签，整块透传后由 parseUpdateVariable 拆解
  // 各 *_data / *结算 / game_data 同理：内部满是 [键|值] 与 | 键: 值 |，任何逐字解析都可能误判，整块透传最稳
  ST.DEFAULT_OPAQUE_TAGS = [
    "thinking", "think", "思维链", "战斗结算", "奥义演出", "UpdateVariable",
    "enemy_data", "npc_data", "summon_data", "contract_data", "cluster_data", "ally_data",
    "检定结算", "生产结算", "战争结算", "死亡结算", "回溯结算", "档案清算",
    "游戏数据面板", "game_data", "小剧场", "元剧场", "dream_parallel_event", "disclaimer",
    "status_current_variables", "选项栏"
  ];
  /* 容器标签：内部其它标签一律原样保留（见 stream-parser 注释） */
  ST.DEFAULT_CONTAINER_TAGS = ["maintext"];
  /* 生效标签集 = 内置标签 ∪ 用户自定义：settings.customTags 是持久化旧值，
     旧存档里没有后加的内置标签（如「思维链」），直接取它会漏解析。 */
  ST.mergeTags = function (custom) {
    var out = (ST.DEFAULT_TAGS || []).slice();
    (custom || []).forEach(function (t) { if (t && out.indexOf(t) < 0) out.push(t); });
    return out;
  };

  ST.DEFAULT_FORMAT_PROMPT =
    "你必须严格按照以下 XML 标签格式输出回复，不要使用 Markdown 包裹：\n" +
    "<thinking>……</thinking>     ← 可选；内部任何字符都视为思考过程，不被解析\n" +
    "<maintext>……</maintext>     ← 必填；本回合的剧情正文，可多段，保留换行\n" +
    "<option>选项 A\n选项 B\n选项 C</option>              ← 必填；至少 2 项，每行一个\n" +
    "<sum>……</sum>               ← 必填；本回合一句话总结\n" +
    '<vars>{ "金钱": +10, "HP": 38 }</vars>   ← 选填；JSON 深合并\n' +
    "<战斗结算>遭遇战 · 敌人 ×N · 先攻/伤害/掉落逐行记录</战斗结算>   ← 选填；仅战斗回合输出，前端据此切入战斗界面\n" +
    "<UpdateVariable><Analysis>$(英文不超过80字的变量更新分析)</Analysis><JSONPatch>[ { \"op\": \"replace\", \"path\": \"/世界/日期\", \"value\": \"圣光历1497年1月2日\" }, { \"op\": \"delta\", \"path\": \"/主角/资产与能力/货币\", \"value\": -50 }, { \"op\": \"insert\", \"path\": \"/主角/资产与能力/物品栏/治疗药剂\", \"value\": { \"物品大类\": \"消耗品\", \"数量\": 2 } } ]</JSONPatch></UpdateVariable>   ← 必填；JSON Patch 操作（replace/delta/insert/remove/move），`_` 开头字段与 $flags 禁写";

  /* ---------- SillyTavern 兼容的 prompt_order ---------- */
  ST.DEFAULT_PROMPT_ORDER = [
    { identifier: "main", name: "Main Prompt", role: "system" },
    { identifier: "worldInfoBefore", name: "World Info (Before)", role: "system" },
    { identifier: "charDescription", name: "Character Description", role: "system" },
    { identifier: "charPersonality", name: "Character Personality", role: "system" },
    { identifier: "scenario", name: "Scenario", role: "system" },
    { identifier: "personaDescription", name: "Persona Description", role: "system" },
    { identifier: "dialogueExamples", name: "Dialogue Examples", role: "system" },
    { identifier: "chatHistory", name: "Chat History", role: "system" },
    { identifier: "worldInfoAfter", name: "World Info (After)", role: "system" },
    { identifier: "groupNudge", name: "Group Nudge", role: "system" }
  ];

  /* ---------- 默认设置 ---------- */
  ST.DEFAULT_SETTINGS = {
    api: {
      /* 默认留空：不预假设用户用哪家服务。任意 OpenAI 兼容端点都行，
         服务地址由用户在「设置 → 接口与模型」填写（填完自动拉模型列表）。 */
      baseUrl: "",
      apiKey: "",
      model: "",
      timeout: 60000,
      secondary: { enabled: false, baseUrl: "", apiKey: "", model: "", temperature: 0.3, maxTokens: 512 }
    },
    apiMode: "single",
    activePresetId: null,
    activeLorebookIds: [],
    userName: "旅人",
    characterName: "伊瑟利亚大陆",
    theme: "dark",
    language: "zh",
    autoSave: true,
    autoSaveInterval: 30,
    uiMode: "game",
    customTags: ST.DEFAULT_TAGS.slice(),
    formatPromptTemplate: ST.DEFAULT_FORMAT_PROMPT,
    /* 世界书条目里含 EJS 模板（本卡 127 条，如 <% getvar('stat_data.世界.日期') %>）：
         "render" = 用当前变量真渲染，失败/被拦截自动退回剥离（默认）
         "strip"  = 只剥掉模板，不执行模板代码
         "off"    = 原样注入（旧行为，模板代码会进提示词） */
    worldEjsMode: "render",
    thinkingDisplay: "fold",
    /* Agent 层默认值（行为以 agent.js 的 ST.AGENT_DEFAULTS 为准，这里让新装用户开箱就有一份） */
    agent: {
      enabled: false,
      write: true,
      model: "",
      temperature: 0.2,
      maxSteps: 4,
      injectBudget: 12000,
      readLimit: 1600,
      includeDisabled: true,
      ejsMode: "strip",
      excludeTitles: [],
      chunkChars: 2400,
      rulesMode: "auto",
      rulesContract: "off",
      rulesBudget: 9000,
      rulesMaxForReview: 8,
      /* 上下文压缩：固定回合数触发（off = 完全关闭，回到现状） */
      compaction: "turns",
      compactionEveryTurns: 20,
      compactionKeepTurns: 8,
      compactionMergeAt: 12,
      /* 长期记忆（L3 冷记忆）：默认纯关键词/实体检索，零 API 成本 */
      memory: "keyword",
      memoryTopK: 4,
      memoryMinScore: 1.6,
      memoryChunkChars: 360,
      sticky: true,
      review: true,
      reviewRetry: true,
      debug: false
    },
    /* 叙事偏好（预设策展，由 js/preset-profile.js 解释）
       style 留空 = 用该文件的「照卡默认」：王道向 / 江南 / 第三人称叙述者 / 转述 / 热血青少年 / 命轨之坪 */
    narrative: {
      /* 叙述者：风格的总载体（js/narrators.js）。camera = 原卡行为（沉默摄像机） */
      narrator: "world",
      style: {},
      toggles: {},
      output: { language: "简体中文", dialogue: "60%", minChars: 1200, maxChars: 2500, cotBudget: "MAX/满预算，2500及以上" },
      sampling: { temperature: 1.01, topP: 1, presencePenalty: 0.5, frequencyPenalty: 0, maxTokens: 8192 }
    }
  };

  /* ---------- 默认预设 ---------- */
  ST.createDefaultPreset = function () {
    return {
      name: "伊瑟利亚 · 默认预设",
      description: "SillyTavern 兼容的默认 OpenAI 预设",
      settings: {
        temp_openai: 0.85,
        freq_pen_openai: 0.2,
        pres_pen_openai: 0.2,
        top_p_openai: 0.95,
        top_k_openai: 0,
        openai_max_context: 8192,
        openai_max_tokens: 2048,
        stream_openai: true,
        chat_completion_source: "openai",
        openai_model: "deepseek-chat",
        main: "你是一部名为《伊瑟利亚大陆》的西幻扮演冒险卡的叙事引擎。以 {{char}} 的视角推进剧情，严格遵守输出标签格式。",
        nsfw: "",
        jailbreak: "",
        wi_format: "{0}",
        scenario_format: "",
        personality_format: "",
        prompts: [],
        prompt_order: ST.DEFAULT_PROMPT_ORDER.map(function (p) {
          return { identifier: p.identifier, name: p.name, role: p.role, enabled: true };
        })
      }
    };
  };
})(window.ST);
