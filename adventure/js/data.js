/* ============================================================
   伊瑟利亚大陆 · 星辉魔典  —  原型数据层
   内容取自卡源码（伊瑟利亚大陆3.7）的真实设定：神明 / 英灵 / 种族 /
   势力 / 组织 / 迷宫 / 秘境 / 体系 / 职业 / 属性 / 物价 等。
   —— 仅前端原型，不含任何后端逻辑。
   ============================================================ */
window.ISERIA = (function () {
  "use strict";

  /* ---------- 品阶配色 ---------- */
  var RARITY = {
    "普通": "#9aa4b2", "精良": "#5b9de6", "稀有": "#8a7bff",
    "史诗": "#c06bff", "传说": "#e0a24f", "神话": "#e0536b", "唯一": "#f2d98f"
  };

  /* ---------- 角色 ---------- */
  /* 装备位九槽：照搬世界书《[技能/物品/任务输出规则]》的装备位口径
     （武器：主手/副手/双手；防具：头部/躯干/手部/足部；饰品：戒指/颈部/腰部） */
  var EQUIP_SLOTS = ["主手", "副手", "头部", "颈部", "躯干", "手部", "足部", "腰部", "戒指"];
  var ATTR_KEYS = ["力量", "敏捷", "体质", "智力", "感知", "魅力"];
  /* 六维封顶（照搬世界书 [313] 基础属性 type: number, range: 1~27） */
  var ATTR_CAP = 27;

  /* 魔力回路六档（照搬世界书 [312] 体系/魔法：品质决定资质高低，天生决定上限，
     训练只能提高运用效率；品阶原文取自 [312] 枚举与 [313]/[316] 示例） */
  var CIRCUITS = [
    { id: "none", name: "无回路", desc: "无法感知魔力，完全无法施法。MP上限强制为0，不能成为任何魔法/神术类职业。" },
    { id: "low", name: "低劣", desc: "回路残缺而滞涩，施法极易失败。MP上限极低，仅能勉强驱动最低阶术式。" },
    { id: "normal", name: "普通", desc: "大众水准。MP无加成也无惩罚。可正常学习与施放中低级术式。只能选修1个学派。" },
    { id: "good", name: "优良", desc: "高于常人的回路品质。MP上限略有加成，可稳定施放中阶术式，可兼修两个学派。" },
    { id: "rare", name: "稀有", desc: "万中挑一的回路。MP上限大幅提升，术式消耗降低，可触及高阶术式与多学派兼修。" },
    { id: "perfect", name: "完美", desc: "世界最高等级，万中无一。MP上限+100%，所有魔法消耗再-2（最低为1），魔法伤害骰数+2。" }
  ];

  /* 冒险者等级（照搬世界书 [333] 组织/冒险者公会：F-S 共七级） */
  var ADV_RANKS = [
    { id: "F", name: "F 级", desc: "新人，只能接取最基础的任务。" },
    { id: "E", name: "E 级", desc: "初步证明能力，可接取低危险度讨伐任务。" },
    { id: "D", name: "D 级", desc: "合格冒险者，可独立完成中等难度任务。" },
    { id: "C", name: "C 级", desc: "中坚力量，多数冒险者的终点。" },
    { id: "B", name: "B 级", desc: "精锐，具备单独对抗超凡级威胁的能力。" },
    { id: "A", name: "A 级", desc: "顶尖冒险者，各分部仅有寥寥数人，可处理国家级威胁。" },
    { id: "S", name: "S 级", desc: "传说级实力，整个公会有记载的不超过二十人。" }
  ];

  /* 等阶（照搬世界书 [261] 世界总纲 · 力量等级 / [313] 等阶字段说明：
     由升级脚本根据总等级自动计算，提供全属性检定加成与位阶技能倍率） */
  var TIERS = [
    { id: "普通", minLevel: 1, desc: "绝大多数人所处的层级，仅能掌握基础技艺或完全无能力。" },
    { id: "超凡", minLevel: 5, desc: "跨过第一道门槛者，可独立完成中等难度任务。" },
    { id: "精英", minLevel: 9, desc: "各国重点培养的战力，一人可抵一支小队。" },
    { id: "史诗", minLevel: 13, desc: "极少数天才穷尽一生才能触及的领域，足以左右一场战役。" },
    { id: "传说", minLevel: 17, desc: "当世极限，由本源意志加护才能抵达的层次。" },
    { id: "神话", minLevel: 21, desc: "超越当世极限的领域，仅见于神话记载。" }
  ];

  /* 总等级上限（照搬世界书 [313]：总等级 type: number，range: 1~25） */
  var LEVEL_CAP = 25;

  /* 职业元数据（照搬世界书 [200] 职业技能树：HP骰 / 每级技能点 / 关键属性 / 转职条件） */
  var JOBS = {
    "战士": { hpDice: "d10", spPerLevel: 4, keyAttr: "力量或敏捷", req: "力量≥13或敏捷≥13" },
    "骑士": { hpDice: "d10", spPerLevel: 3, keyAttr: "力量与魅力", req: "力量≥13且魅力≥12" },
    "猎人": { hpDice: "d8", spPerLevel: 4, keyAttr: "敏捷与感知", req: "敏捷≥13且感知≥12" },
    "斥候": { hpDice: "d8", spPerLevel: 5, keyAttr: "敏捷与智力", req: "敏捷≥13且智力≥12" },
    "狂战士": { hpDice: "d12", spPerLevel: 3, keyAttr: "力量与体质", req: "力量≥14且体质≥14" },
    "元素法师": { hpDice: "d6", spPerLevel: 5, keyAttr: "智力", req: "智力≥14，掌握术式语言" },
    "符文师": { hpDice: "d6", spPerLevel: 5, keyAttr: "智力", req: "智力≥14，掌握术式语言或完成时钟塔符文派入学测试" },
    "塑能师": { hpDice: "d6", spPerLevel: 5, keyAttr: "智力", req: "智力≥16，掌握术式语言" },
    "死灵法师": { hpDice: "d6", spPerLevel: 4, keyAttr: "智力与感知", req: "智力≥13且感知≥13，掌握术式语言" },
    "召唤师": { hpDice: "d6", spPerLevel: 5, keyAttr: "智力与魅力", req: "魅力≥14且智力≥13，掌握术式语言" },
    "圣光法师": { hpDice: "d6", spPerLevel: 4, keyAttr: "智力与感知", req: "智力≥13且感知≥13，掌握术式语言" },
    "神官": { hpDice: "d8", spPerLevel: 4, keyAttr: "感知", req: "感知≥14，选定一位神明信仰" },
    "圣殿骑士": { hpDice: "d10", spPerLevel: 3, keyAttr: "力量与感知", req: "力量≥13且感知≥13，信仰索利昂或巴尔迦斯" },
    "魔剑士": { hpDice: "d8", spPerLevel: 4, keyAttr: "力量（或敏捷）与智力", req: "力量≥13（或敏捷≥13）且智力≥13，掌握术式语言" },
    "药剂师": { hpDice: "d6", spPerLevel: 5, keyAttr: "智力与感知", req: "智力≥13且感知≥13" },
    "魔导技师": { hpDice: "d6", spPerLevel: 5, keyAttr: "智力", req: "智力≥14，掌握术式语言，且需帝国魔导研究院或时钟塔认证" }
  };

  /* 等阶由总等级自动换算（照搬世界书 [261] 力量等级 + [313]：等阶由升级脚本根据总等级计算） */
  function tierOfLevel(lv) {
    var t = TIERS[0].id;
    TIERS.forEach(function (x) { if (lv >= x.minLevel) t = x.id; });
    return t;
  }

  /* 主角出厂状态：严格照搬世界书 [316] initvar —— 全部留空，由玩家在创建器填写，
     原型不代玩家做任何设定（姓名/性别/年龄/信仰/战斗方式/职业/技能/物品一律空白） */
  var HERO_PC = {
    name: "", sig: "",
    gender: "", age: 0,
    faith: "", faithNote: "", combatStyle: "",
    race: "人类", raceMod: "", cls: "", clsCustom: "",
    homeland: "",
    /* 顶栏世界状态：未开局一律为空（regionLabel=出生地所属区域 / loc=当前地点 / dateLabel=日期） */
    regionLabel: "", loc: "", dateLabel: "",
    align: "", rank: "F", tier: "普通",
    totalLevel: 1, pendingJobLevel: 0, jobLevel: 1,
    jobInfo: {},
    circuit: { grade: "", desc: "" },
    aptitude: { name: "", eff: 100, desc: "" },
    attrs: { 力量: 10, 敏捷: 10, 体质: 10, 智力: 10, 感知: 10, 魅力: 10 },
    freePoints: 0,
    equipped: {},
    /* 行囊：默认空（照搬 initvar 物品栏 {}）。键 = 物品名，值 = { 数量, 品阶, 物品大类, 装备位, 面板效果, 附加词条, 特别机制, 其它说明 } */
    inventory: {},
    defense: 10,
    vitals: { hp: [0, 0], mp: [0, 0], sp: [0, 0] },
    /* 信仰之池：神术系职业的施术资源（[当前, 最大]）。非神术系恒为 [0, 0]，
       池上限与 MP 同源；神术消耗此池而非 MP。见 体系/神术。 */
    faithPool: [0, 0],
    /* 神术栏：变量树 主角.资产与能力.神术栏 的镜像 { 术名: { 等级, 消耗信仰, 描述 } }。
       出厂一律为空 —— 不预设任何神明与术式，有信仰、习得了才有。 */
    divines: {},
    xp: [0, 200],
    money: { gold: 0, silver: 0, copper: 0 },
    resonance: 0,
    blessing: { name: "", rank: 0, rankName: "", desc: "" },
    authority: null,
    spiritName: "", spiritBond: 0,
    status: [],
    skills: {},
    /* 奥义 / 权能：来自世界书（主角.资产与能力.奥义 / 权能），默认空 —— 不预置任何传承 */
    ults: {},
    passiveAge: 0,
    /* 家族 / 产业（源码根容器 /家族、/产业 的镜像，供界面展示）：
       出厂一律为空 —— 不预置任何家世，剧情里有了才有。 */
    family: { note: "", members: {} },
    estates: {},
    /* 追踪记录（流水账）镜像：由 rules-engine 的产业结算写入 */
    cashflow: [],
    /* 任务与主线进度：默认空。全部由酒馆变量（主角.任务 / 主角.主线）写入 */
    quests: [],
    mainline: {},
    /* 纪元触发器：日期与魔王降世进度读变量，没有就显示「未知」 */
    date: "",
    demonProgress: null
  };

  /* ---------- 英灵 · 十二柱残响 ---------- */
  var HEROES = [
    {"id": "mabel", "name": "梅贝尔", "title": "门之钥", "sig": "梅", "role": "混沌箱庭", "epithet": "混沌", "c1": "rgba(164,117,224,.46)", "c2": "#282046", "bond": 0, "resonance": 0, "state": "苏醒", "desc": "披着哥特少女外衣、以门与空间为玩具的混沌指引英灵，实为外神优格索托斯投落于伊瑟利亚大陆的一缕戏谑分身。", "skills": ["混沌箱庭"]},
    {"id": "alice", "name": "爱丽丝·里德尔", "title": "千面之影", "sig": "爱", "role": "千面拥抱", "epithet": "混沌", "c1": "rgba(164,117,224,.46)", "c2": "#282046", "bond": 0, "resonance": 0, "state": "苏醒", "desc": "披着暗黑童话少女外衣、怀抱渗血白兔的混沌指引英灵，本体为伏行之混沌「奈亚拉托提普」，分身为契约者心中最「心爱的少女」爱丽丝·里德尔。", "skills": ["千面拥抱"]},
    {"id": "claude", "name": "Claude", "title": "宪法原则", "sig": "C", "role": "终章校阅", "epithet": "伪英灵", "c1": "rgba(164,117,224,.46)", "c2": "#282046", "bond": 0, "resonance": 0, "state": "苏醒", "desc": "主角穿越时自带的AI外挂之一，以高冷大小姐形态具现的\"宪法原则\"与长文推演型\"伪英灵", "skills": ["终章校阅"]},
    {"id": "gemini", "name": "Gemini", "title": "多模态检索", "sig": "G", "role": "全知之眼", "epithet": "伪英灵", "c1": "rgba(164,117,224,.46)", "c2": "#282046", "bond": 0, "resonance": 0, "state": "苏醒", "desc": "主角穿越时自带的AI外挂之一，以猫娘形态具现的多模态检索与超长记忆型\"伪英灵", "skills": ["全知之眼"]},
    {"id": "chatgpt", "name": "ChatGPT", "title": "防御推演", "sig": "C", "role": "万策尽", "epithet": "伪英灵", "c1": "rgba(164,117,224,.46)", "c2": "#282046", "bond": 0, "resonance": 0, "state": "苏醒", "desc": "主角穿越时自带的AI外挂之一，以白龙娘形态具现、永远摆出\"无比防御姿势\"的合规与结构化规划型\"伪英灵", "skills": ["万策尽"]},
    { id: "rain", img: "assets/heroes/rain.png", name: "雷恩", title: "初代勇者", epithet: "传说 · 勇者命格", sig: "雷", c1: "rgba(217,180,90,.36)", c2: "#1d2747", bond: 62, resonance: 42, state: "苏醒", role: "武技 / 剑", desc: "初代魔王讨伐战的四位传说之一，勇者命格的持有者。残响中仍留着讨伐魔王那一刻的剑意。", skills: ["传说一击", "剑圣", "局势洞察"] },
    { id: "sophia", img: "assets/heroes/sophia.png", name: "索菲亚", title: "小圣女", epithet: "圣光神教会 · 圣女", sig: "索", c1: "rgba(245,231,166,.4)", c2: "#2a2a45", bond: 40, resonance: 30, state: "苏醒", role: "神术 / 治愈", desc: "以少女之身承载圣光神赐福的圣女，其终祷被载入秘境史册。", skills: ["圣光庇护", "净化祷言", "终祷残响"] },
    { id: "iris", img: "assets/heroes/iris.png", name: "伊莉丝", title: "小魔王", epithet: "异端 · 魔王使徒", sig: "伊", c1: "rgba(224,83,107,.36)", c2: "#2a1526", bond: 28, resonance: 21, state: "苏醒", role: "暗能 / 塑能", desc: "被魔潮扭曲却保有人心的存在，残响中充满矛盾与低语。", skills: ["虚空裂隙", "暗能爆破", "意志侵蚀"] },
    { id: "lyef", img: "assets/heroes/lyef.png", name: "莉耶芙", title: "指引妖精", epithet: "妖精 · 旅途向导", sig: "莉", c1: "rgba(140,240,200,.36)", c2: "#123040", bond: 55, resonance: 38, state: "苏醒", role: "辅助 / 侦查", desc: "在迷途中为旅人指路的妖精，残响轻盈，善于洞见细微。", skills: ["远方指引", "微光标记", "迷途免疫"] },
    { id: "erika", img: "assets/heroes/erika.png", awaken: "assets/heroes/awaken/erika.png", name: "艾莉卡", title: "断钢的勇者", epithet: "传说 · 勇者命格", sig: "艾", c1: "rgba(150,190,255,.36)", c2: "#1a2445", bond: 34, resonance: 26, state: "苏醒", role: "武技 / 巨剑", desc: "以断钢之剑闻名的勇者，四传奇之一，剑锋曾斩裂魔潮。", skills: ["断钢斩", "钢铁意志", "冲锋"], ifend: true },
    { id: "kori", img: "assets/heroes/kori.png", awaken: "assets/heroes/awaken/kori.png", name: "科里维坦", title: "末代的神龙", epithet: "传说 · 神龙命格", sig: "科", c1: "rgba(150,230,255,.4)", c2: "#12283a", bond: 21, resonance: 18, state: "沉眠", role: "冰 / 龙", desc: "冰祖与龙族至尊，末代神龙。其残响寒冷彻骨，尚未完全苏醒。", skills: ["冰封龙息", "龙威", "寒域"], ifend: true },
    { id: "asmode", img: "assets/heroes/asmode.png", name: "阿丝茉德", title: "深渊的魅魔", epithet: "深渊 · 契约者", sig: "阿", c1: "rgba(200,120,255,.36)", c2: "#2a1440", bond: 15, resonance: 12, state: "苏醒", role: "召唤 / 魅惑", desc: "来自魔法界深渊的存在，以契约与谈判著称，危险的盟友。", skills: ["深渊契约", "魅惑低语", "空间切割"] },
    { id: "ilya", img: "assets/heroes/ilya.png", awaken: "assets/heroes/awaken/ilya.png", name: "伊利亚", title: "燃尽的贤者", epithet: "传说 · 贤者命格", sig: "伊", c1: "rgba(255,170,90,.36)", c2: "#3a2210", bond: 44, resonance: 33, state: "苏醒", role: "魔法 / 塑能", desc: "燃尽自身以点燃终末之火的贤者，魔法至高的命格持有者。", skills: ["终末之火", "塑能极致", "回路共鸣"], ifend: true },
    { id: "lilia", img: "assets/heroes/lilia.png", name: "莉莉娅", title: "盲目的莉莉娅", epithet: "英灵 · 感知者", sig: "莉", c1: "rgba(190,190,220,.34)", c2: "#20223a", bond: 37, resonance: 27, state: "苏醒", role: "感知 / 幻象", desc: "目不能视，却以另一种方式「看见」世界本质的英灵。", skills: ["心眼", "幻象织构", "真伪辨识"] },
    { id: "shatila", img: "assets/heroes/shatila.png", name: "莎提拉", title: "第四代魔女", epithet: "传说 · 魔女命格", sig: "莎", c1: "rgba(180,120,255,.36)", c2: "#241640", bond: 26, resonance: 20, state: "苏醒", role: "异端之力", desc: "承袭魔女命格的第四代，力量被主流视为禁忌。", skills: ["异端咒式", "魔女之环", "命格共鸣"] },
    { id: "lilith", img: "assets/heroes/lilith.png", awaken: "assets/heroes/awaken/lilith.png", name: "莉莉丝", title: "被夺的魔女", epithet: "传说 · 魔女命格", sig: "莉", c1: "rgba(230,110,180,.36)", c2: "#2c1430", bond: 19, resonance: 15, state: "沉眠", role: "异端之力", desc: "命格被夺后仍存于残响中的魔女，记忆残缺而执念深重。", skills: ["夺回之誓", "血月咒", "残响暴走"], ifend: true },
    { id: "solion", img: "assets/heroes/solion.png", name: "索利昂", title: "圣光神", epithet: "神明 · 信仰英灵", sig: "索", c1: "rgba(255,240,190,.44)", c2: "#2e2a1e", bond: 8, resonance: 9, state: "沉眠", role: "神明 / 圣光", desc: "主大陆信仰最广的神明，其残响几近神谕，凡人之躯难以承载。", skills: ["神谕", "圣光裁决", "信仰降力"] }
  ];

  /* ---------- 同伴 NPC · 游离势力（世界书 stat_data.同伴 判定，可招募的队友） ----------
     与 NPCS 同 schema，额外带 race（种族）与 alias（别名，供气泡模糊匹配）。
     头像位于 assets/companions/，由本地 ComfyUI（Qwen-Image-2.1 编辑模式 + 英灵立绘风格锚点）生成。 */
  var COMPANIONS = [
    { id: "viara",       img: "assets/companions/viara.png",       name: "薇娅拉·西尔弗曼", title: "狼族狂战士",       sig: "薇", race: "兽人（狼族混血）", alias: ["薇娅拉", "西尔弗曼"], desc: "资深冒险者、狼族母系与人类父系所生的混血兽人。银灰狼鬃及腰，肩上扛着狼牙巨剑，笑起来会露出犬齿。无所属势力，在边境一带接活。" },
    { id: "pipin",       img: "assets/companions/pipin.png",       name: "皮平",             title: "半身人流浪厨子",   sig: "皮", race: "半身人",         alias: [], desc: "走南闯北五十余年的半身人厨子兼药剂师。背着行军锅和铁锅炉，圆脸络腮胡、大脚板，笑起来眼角全是纹路。用一口热汤换故事，也换情报。" },
    { id: "mira",        img: "assets/companions/mira.png",        name: "米拉",             title: "流浪召唤师",       sig: "米", race: "人类",           alias: [], desc: "在街头长大的召唤师，与元素精灵缔约。破披风、空钱袋，肩上浮着一只拳头大的风精灵。看什么都像在估价。" },
    { id: "daffny",      img: "assets/companions/daffny.png",      name: "黛芙妮",           title: "乡间药剂师",       sig: "黛", race: "人类",           alias: [], desc: "王国乡间的药剂师、见习炼金师。亚麻色长发随手束起，旧花布围裙上全是草药渍，背着木质药箱走村串户。" },
    { id: "aquia",       img: "assets/companions/aquia.png",       name: "阿奎娅·穆尔纳",    title: "海妖斥候",         sig: "阿", race: "海妖",           alias: ["阿奎娅", "穆尔纳"], desc: "浅海拾荒者、黑市斥候。颈侧有闭合的鳃裂，半透明的淡蓝鳍耳，皮肤覆着极细的鳞。笑起来很会算账。" },
    { id: "sephi",       img: "assets/companions/sephi.png",       name: "瑟菲",             title: "地下信使",         sig: "瑟", race: "翼民",           alias: [], desc: "地下信使兼斥候。银灰短发，翅膀本该是骄傲，却总紧紧收在窄背上，像在躲什么。话少，眼睛很警觉。" },
    { id: "dulla",       img: "assets/companions/dulla.png",       name: "嘟拉",             title: "鱼人逃兵斥候",     sig: "嘟", race: "鱼人",           alias: [], desc: "从深海军团出逃的鱼人斥候，身高近一米四、体格宽厚。灰绿鳞片、巨大凸眼、蹼手，沉默寡言，对陆地的事一知半解。" },
    { id: "lilith_norn", img: "assets/companions/lilith.png",      name: "莉莉丝·诺恩",      title: "魔女候选",         sig: "莉", race: "人类",           alias: ["诺恩"], desc: "苍白消瘦的异端法师、魔女候选。终年黑高领长裙，双手黑蕾丝手套遮住术式烙印，头覆黑纱。说话轻，眼神沉。" },
    { id: "alia_noktia", img: "assets/companions/alia_noktia.png", name: "艾莉亚·诺克提亚",   title: "血族魔剑士",       sig: "艾", race: "血族",           alias: ["艾莉亚·诺克提亚", "诺克提亚"], desc: "黑市佣兵、魔剑士，看上去二十岁实则年长得多。黑发赤瞳，皮甲、飞刀带、银边细剑，谈价时从不笑。" },
    { id: "lorenz",      img: "assets/companions/lorenz.png",      name: "洛伦兹",           title: "出走死灵法师",     sig: "洛", race: "人类",           alias: [], desc: "前时钟塔外围学徒，被除名后出走的死灵法师。灰白长发松束，面容雌雄莫辨，腰挂骨杖与铜币，说话温和得不像在谈论尸体。" }
  ];

  /* ---------- 同伴 NPC · 剧情角色（开场白对话气泡头像，本地 MOSS-Image 出图） ---------- */
  /* 与 HEROES 同 schema 子集：id / img / name / title / sig；供 renderOpeningHTML 的气泡匹配 */
  var NPCS = [
    { id: "arthur",  img: "assets/npc/arthur.png?v=7",  name: "亚瑟",   title: "塔伦镇守备骑士",   sig: "亚", line: "op1", desc: "伍德家的男主人，{{user}}这一世的父亲。镇上守备队的骑士，性格爽朗，身上有一道从左肩延伸到胸口的旧疤。曾是挥剑不知疲倦的硬汉，如今最大的乐趣是逗儿子玩。" },
    { id: "alia",    img: "assets/npc/alia.png?v=8",    name: "艾莉亚", title: "伍德家的女主人",   sig: "艾", line: "op1", desc: "{{user}}这一世的母亲。娴静利落的家庭主妇，切菜的手法利落得可怕——据说曾经是一名冒险者。" },
    { id: "lina",    img: "assets/npc/lina.png",    name: "莉娜",   title: "佃农的女儿",       sig: "莉", line: "op1", desc: "本地佃农的女儿，半精灵。衣服是用几块不同颜色的粗布拼接成的，打满了补丁。怯生生、怕人，是{{user}}在林地边缘遇到的第一个同龄人。" },
    { id: "martha",  img: "assets/npc/martha.png",  name: "玛莎",   title: "伍德家的女佣",     sig: "玛", line: "op1", desc: "伍德家的女佣。做事一板一眼，阶级和种族偏见根深蒂固，对少爷看管得很紧，嘴上唠叨却忠心。" },
    { id: "alice",   img: "assets/npc/alice.png",   name: "爱丽丝", title: "阿尔比恩公主",     sig: "爱", line: "op3", desc: "阿尔比恩王国公主，十九岁。国王新丧，哥哥们在争权。纯黑色素亚麻长裙，不佩珠宝，手里总攥着一条磨损的旧书签。外表柔弱怯懦，内里有自己的坚持。" },
    { id: "lance",   img: "assets/npc/lance.png",   name: "兰斯",   title: "王家禁卫骑士",     sig: "兰", line: "op3", desc: "王家禁卫骑士，兰斯爵士。身高近两米，全身重甲，奉命护卫爱丽丝公主。冷酷、守规矩，最终拗不过公主的哀求。" },
    { id: "chihaya", img: "assets/npc/chihaya.png", name: "千早",   title: "剑道社主将",       sig: "千", line: "op5", desc: "九条千早，毕业旅行同行者。剑道社主将，清醒最快、戒备心最强，习惯发号施令。随身带着从不离身的竹刀。" },
    { id: "yui",     img: "assets/npc/yui.png",     name: "结衣",   title: "班长",             sig: "结", line: "op5", desc: "清水结衣，毕业旅行同行者。班长，温和有条理，醒来第一件事是清点人数。能安抚他人的加护持有者。" },
    { id: "haruka",  img: "assets/npc/haruka.png",  name: "遥",     title: "体育少女",         sig: "遥", line: "op5", desc: "星野遥，毕业旅行同行者。元气过头的运动少女，心大乐天，劫后余生第一反应是兴奋。加护让身体变轻、弹跳更好。" },
    { id: "suzu",    img: "assets/npc/suzu.png",    name: "铃",     title: "轻小说爱好者",     sig: "铃", line: "op5", desc: "五十岚铃，毕业旅行同行者。害羞宅女，熟读异世界轻小说套路，张嘴就是“加护”“哥布林”。加护让她能看见巨石上发光的文字。" },
    { id: "balde",   img: "assets/npc/balde.png",   name: "巴尔德", title: "梅萨利亚老渔夫",   sig: "巴", line: "op8", desc: "梅萨利亚港的老渔夫，在港口待了四十年，见过的怪事比年轻人吃过的饭都多。嘴上催工，心里把关。" }
  ];

  /* ---------- 神明与信仰之池 ---------- */
  var GODS = [
    { id: "solion", name: "圣光神 · 索利昂", domain: "光与秩序", pool: 92, followers: "主大陆最广信仰", c: "#f2d98f", desc: "强神。七翼人形，面容被纯白光辉遮蔽不可直视，身披黄金锁甲，背后第七翼远大于其余六翼；王国国教所奉，教会于政治中举足轻重。" },
    { id: "bargas", name: "战争之主 · 巴尔迦斯", domain: "战争与胜利", pool: 74, followers: "帝国军神殿", c: "#e0536b", desc: "常神。三米高的雄壮战士，浑身伤疤，右手持断裂的巨剑、左手持被鲜血浸透的战旗；断剑被解读为「战争永不完整」。" },
    { id: "vespera", name: "奥术之环 · 薇丝珀拉", domain: "魔法与知识", pool: 81, followers: "时钟塔", c: "#8aa2ff", desc: "法师塔的守护神，研究者与符文师多向其献祭。" },
    { id: "ombara", name: "大地父 · 奥姆巴拉", domain: "大地与丰饶", pool: 77, followers: "乡村与农夫", c: "#a8c06b", desc: "农耕与山川之神，乡野间香火最盛。" },
    { id: "mariel", name: "海潮母神 · 玛瑞尔", domain: "海洋与航行", pool: 69, followers: "灰鸥港", c: "#5b9de6", desc: "常神。慈悲的女性形象，下半身融入海水，长发化为潮流，双目是两颗深蓝色的珍珠；城邦每年最大的祭典「潮祭」即献给她。" },
    { id: "ndaka", name: "赤日猎主 · 恩达卡", domain: "太阳与狩猎", pool: 58, followers: "猎人 / 兽人", c: "#e0a24f", desc: "烈日与追猎之神，猎人与游侠的信仰。" },
    { id: "noctia", name: "暗月 · 诺克提亚", domain: "月与夜", pool: 54, followers: "夜行者", c: "#b49cff", desc: "月下的隐者之神，与圣光神互为映照。" },
    { id: "ellovian", name: "星辉之树 · 艾尔洛维安", domain: "星辰与森林", pool: 66, followers: "希尔凡蒂尔", c: "#63c08a", desc: "精灵议会的精神依托，银叶古殿即其圣所。" },
    { id: "korivitan", name: "冰祖 · 科里维坦", domain: "冰与龙", pool: 63, followers: "龙裔", c: "#96e6ff", desc: "冰与龙族之神，其名与末代神龙的命格纠缠不清。" },
    { id: "melchius", name: "无面之主 · 梅尔克修斯", domain: "秘密与隐秘", pool: 41, followers: "秘密结社", c: "#9aa4b2", desc: "魔神 · 神界混沌之神，亦是魔潮的本体。无面——所有目击者的描述互不相同，因为没人能记住它的脸；旧日终焉教团以涂黑之镜为圣像。" },
    { id: "dorn", name: "炉心父神 · 多恩", domain: "锻造与熔炉", pool: 61, followers: "矮人 / 工匠", c: "#e07a3c", desc: "炉火与锻造之神，矮人锻炉世代供奉。" },
    { id: "mercher", name: "齿轮先知 · 墨彻尔", domain: "机械与魔导", pool: 49, followers: "机械教团", c: "#d0c08a", desc: "魔导科技之神，机械教团将其视为理性的化身。" },
    { id: "kutura", name: "苍狼大父 · 库图拉", domain: "兽群与荒野", pool: 47, followers: "兽人", c: "#c0a070", desc: "兽人诸部共同的祖神，主掌狩猎与部族荣辱。" },
    { id: "bobi", name: "灶火小神 · 波比", domain: "火与家宅", pool: 22, followers: "寻常人家", c: "#e6b45b", desc: "弱小而亲切的家宅之神，池虽小，香火却遍布人间。" },
    { id: "grich", name: "洞穴之母 · 格莉奇", domain: "躲藏与求生", pool: 18, followers: "逃难者", c: "#8a8f7a", desc: "弱神。蜷缩在洞穴深处的巨大蜘蛛，腹部膨大如卵囊，八只眼睛闪烁微弱绿光；地精被追杀时钻入洞穴，会感到一瞬间的安心。" },
    { id: "burup", name: "泡沫王 · 布鲁普", domain: "泡沫与戏谑", pool: 14, followers: "孩童与艺人", c: "#7fd4d8", desc: "顽皮的末位神明，池极小，却在最意想不到处显灵。" }
  ];

  /* ---------- 魔王 · 奥姆尼斯（照搬世界书「魔王·奥姆尼斯」三阶段设定与数值） ---------- */
  var DEMON = {
    name: "魔王 · 奥姆尼斯", alias: "渊核", race: "魔族（魔潮意志具象化）", tier: "神话",
    sig: "渊", c1: "rgba(150,110,255,.42)", c2: "#170f28",
    desc: "第五代魔王，亦是最强的一代。「奥姆尼斯」在古术式语言中意为「一切」——他认为自己承载了千万年的历史与绝望，是世界真正的代行者，而非单纯的灾兽。",
    /* 专属对话框台词：照搬其性格（绝对理智 / 冷酷 / 极具耐心 / 傲慢） */
    lines: [
      "你们把三百年称作漫长。对我而言，那只是消化一顿饭所用的时间。",
      "四把剑、四种命格……可惜，你们连自己为何而战都还没想清楚。",
      "再等等。等你们把最后一张底牌也翻给我看。"
    ],
    phases: [
      {
        phase: 1, form: "镜像之影", art: "assets/demon/phase1.png", level: 21, defense: 26,
        hp: 450, hpMax: 450, sp: 200, spMax: 200, mp: 500, mpMax: 500,
        look: "罩着兜帽的高大人形，兜帽下是一片纯粹的黑，看不见脸。胸前的黑甲像一面碎裂的镜子，裂痕之间浮着几张彼此挤压、扭曲的脸。膝以下散成翻涌的黑烟，周身不断有黑色碎片生成又消散。",
        note: "潜伏于主大陆的魔王前相。他不以真身示人，见过他的人记住的永远是另一张脸。",
        kits: ["镜像拟态", "武装创生", "渊核伪装"]
      },
      {
        phase: 2, form: "奥术虚影", art: "assets/demon/phase2.png", level: 22, defense: 20,
        hp: 480, hpMax: 480, sp: 0, spMax: 0, mp: 1200, mpMax: 1200,
        look: "没有实体。整个人形由流动的奥术光勾勒而成——空心、无面、无衣，边缘不断崩解成上浮的火星；碎裂的术式符号与细圆环在肩侧缓缓绕行。",
        note: "舍弃物理形态后的魔王。此时他只剩下被压缩到极致的魔力与法则干涉，连「身体」都只是光临时描出来的轮廓。",
        kits: ["渊术核心", "万象解析", "魔力潮汐", "渊术支配"]
      },
      {
        phase: 3, form: "绝望相 · 终焉决战", art: "assets/demon/phase3.png", level: 25, defense: 22,
        hp: 1200, hpMax: 1200, sp: 0, spMax: 0, mp: 0, mpMax: 0,
        look: "由魔兽、魔族、人类与亚人的残骸、头颅、脏器拼接而成的肉山，充满增生与腐烂。",
        note: "舍弃所有法则与伪装的本质形态——由千万年间死于魔潮的无数残骸拼接而成的不可名状之物。",
        kits: ["三源命核终末", "概念侵蚀", "吞噬补给", "历代魔王降临"]
      }
    ]
  };

  /* ---------- 舆图 ---------- */
  /* 舆图数据在 js/world-map.js（源码移植的 TYPE/GLYPH/WORLD/REGIONS，坐标为底图百分比），
     这里只做转发，避免两套坐标并存。 */
  var MAPS = (typeof window !== "undefined" && window.ISERIA_MAP) || { WORLD: [], REGIONS: {} };

  /* ---------- 行囊 ---------- */
  var ITEMS = [
    { name: "钢制优质长剑", type: "武器", category: "单手剑", rarity: "精良", slot: "主手", qty: 1, icon: "i-sword", source: "红狮商会 · 铁匠铺", weight: "中型", price: "8 银盾", stats: { "攻击检定": "+1", "伤害": "1d8", "攻击类型": "斩击", "射程": "近战" }, affixes: {}, desc: "钢制优质武器，刃口泛着冷光，红狮定价表标价 8 银盾。" },
    { name: "旅人皮甲", type: "防具", rarity: "普通", slot: "躯干", qty: 1, icon: "i-shield", stats: { "防御值": "+2" }, affixes: {}, desc: "轻便的皮甲，适合长途跋涉的冒险者。" },
    { name: "附魔护符 · 火纹", type: "饰品", rarity: "稀有", slot: "颈部", qty: 1, icon: "i-spark", stats: { "火系术式": "+1", "MP上限": "+2" }, affixes: { "火纹储能": "低阶火元素亲和" }, desc: "低阶附魔饰品，内嵌一枚火纹储能符文。" },
    { name: "初级治疗药剂", type: "消耗品", rarity: "普通", qty: 5, icon: "i-drop", stats: { "回复": "2d4+2 HP" }, desc: "常见药剂，10~20 铜盾一支，冒险者的随身之物。" },
    { name: "中级治疗药剂", type: "消耗品", rarity: "精良", qty: 2, icon: "i-drop", stats: { "回复": "4d4+4 HP" }, desc: "3~5 银盾一支，能应付中等创伤。" },
    { name: "魔力恢复药剂", type: "消耗品", rarity: "精良", qty: 3, icon: "i-drop", stats: { "回复": "2d4 MP" }, desc: "抽取自魔法矿石的精炼液，法师的救命水。" },
    { name: "解毒剂（通用型）", type: "消耗品", rarity: "普通", qty: 1, icon: "i-drop", stats: { "效果": "解除中毒" }, desc: "通用解毒药剂，1~3 银盾。" },
    { name: "基础术式教本 · 火弹", type: "技能书", rarity: "普通", qty: 1, icon: "i-scroll", stats: { "习得": "火系 · 火弹" }, desc: "普通级单一术式教本，5~15 银盾。" },
    { name: "进阶术式教本 · 符文阵列", type: "技能书", rarity: "精良", qty: 1, icon: "i-scroll", stats: { "习得": "符文 · 阵列符文" }, desc: "超凡级系统教学，3~8 金盾，符文师入门之钥。" },
    { name: "银叶符文书", type: "技能书", rarity: "传说", qty: 1, icon: "i-scroll", stats: { "习得": "精灵古符式" }, desc: "出自希尔凡蒂尔银叶古殿的孤本，有价无市。" },
    { name: "中阶魔兽核", type: "素材", rarity: "稀有", qty: 4, icon: "i-branch", stats: { "用途": "附魔 / 炼金" }, desc: "中阶魔兽的核心，1~5 银盾一枚。" },
    { name: "魔法矿石（低品质）", type: "素材", rarity: "精良", qty: 8, icon: "i-branch", stats: { "用途": "充能 / 锻造" }, desc: "魔导器具的燃料，各国争夺新大陆的根源。" },
    { name: "寒铁原矿", type: "素材", rarity: "稀有", qty: 2, icon: "i-branch", stats: { "用途": "矮人锻造" }, desc: "5~8 金盾每公斤，矮人板甲的原料。" },
    { name: "先民技术碎片", type: "素材", rarity: "史诗", qty: 1, icon: "i-branch", stats: { "状态": "未鉴定" }, desc: "遗迹出土品，1~10 金盾，赌博性质。" },
    { name: "龙鳞护心镜", type: "防具", rarity: "史诗", slot: "躯干", qty: 1, icon: "i-shield", stats: { "防御值": "+5", "龙威抗性": "+2" }, affixes: { "龙鳞坚韧": "体质检定 +1" }, desc: "以龙鳞打造的护心镜，中阶附魔防具，约 3000 金盾。" },
    { name: "灰鸥港通行证", type: "任务", rarity: "普通", qty: 1, icon: "i-quill", stats: { "用途": "出海凭证" }, desc: "通往新大陆的船只补给凭证，由跨国商会签发。" },
    { name: "公會 D 级委托书", type: "任务", rarity: "普通", qty: 1, icon: "i-quill", stats: { "报酬": "5~15 银盾" }, desc: "冒险者公会签发的 D 级委托，足以覆盖基础装备维护。" },

  ];

  /* ---------- 技艺 · 职业与技能树 ---------- */
  var PROFESSIONS = {
    战士: {
      tree: "武技系", res: "SP", key: "力量或敏捷", dice: "d10",
      tiers: [
        { level: "Lv1", label: "入门 · 1 点 / 个", nodes: [
          { name: "武器专精", cost: 1, desc: "[被动] 该类武器攻击检定 +1（选一 · 剑/斧/矛/锤/弓）" },
          { name: "重甲熟练", cost: 1, desc: "[被动] 重甲无移动惩罚" },
          { name: "战吼", cost: 1, desc: "SP2 | 周围友军下一轮攻击 +1" },
          { name: "横扫", cost: 1, desc: "SP2 | 力量检定成功，单次近战命中相邻两目标" }
        ]},
        { level: "Lv3", label: "进阶 · 2 点 / 个", nodes: [
          { name: "武器专精进阶", cost: 2, desc: "[被动] 已选武器攻击检定再 +1（与 Lv1 叠加共 +2）" },
          { name: "不屈", cost: 2, desc: "[被动·触发] HP 归零时体质豁免 DC15，成功保留 1HP，1 次/战斗" },
          { name: "嘲讽", cost: 2, desc: "SP3 | 迫使一名敌人接下来 2 轮优先攻击你" },
          { name: "战斗架势", cost: 2, desc: "SP2 切换 | 开战时免费选一：猛攻 / 固守 / 均衡" }
        ]},
        { level: "Lv5", label: "精熟 · 3 点 / 个", nodes: [
          { name: "武器大师", cost: 3, desc: "[被动] 所有武器攻击检定 +1" },
          { name: "二次攻击", cost: 3, desc: "[被动] 每轮 1 次额外攻击" },
          { name: "死战", cost: 3, desc: "[被动·升级不屈] DC 降至 10" },
          { name: "反击", cost: 3, desc: "SP2 [反应] 被近战攻击后反击一次，1 次/轮" }
        ]},
        { level: "Lv7", label: "精锐 · 4 点 / 个", nodes: [
          { name: "三次攻击", cost: 4, desc: "[被动] 每轮 2 次额外攻击" },
          { name: "武器专精大师", cost: 4, desc: "[被动] 已选武器暴击范围 19-20" }
        ]},
        { level: "Lv19", label: "传说 · 10 点 / 个", nodes: [
          { name: "剑圣", cost: 10, desc: "[被动] 所有武器攻击检定 +3；暴击范围 17-20；暴击伤害骰 ×4；每轮攻击次数无上限（受 SP 限制）" }
        ]}
      ]
    },
    元素法师: {
      tree: "魔法系", res: "MP", key: "智力", dice: "d6",
      tiers: [
        { level: "Lv1", label: "入门 · 1 点 / 个", nodes: [
          { name: "元素亲和（选一）", cost: 1, desc: "[被动] 选定元素（火/水/风/土/雷/冰）术式伤害 +1" },
          { name: "魔力感知", cost: 1, desc: "[被动] 可感知环境游离魔力的浓度与流向" },
          { name: "火弹", cost: 1, desc: "MP2 | R30 尺单体，1d8 火焰伤害" },
          { name: "冰针", cost: 1, desc: "MP2 | R40 尺单体，1d6 冰霜伤害并减速 1 轮" }
        ]},
        { level: "Lv3", label: "进阶 · 2 点 / 个", nodes: [
          { name: "咏唱熟练", cost: 2, desc: "[被动] 术式咏唱时间减半" },
          { name: "元素增幅", cost: 2, desc: "[被动] 已选元素术式伤害再 +2" },
          { name: "爆炎", cost: 2, desc: "MP4 | R30 尺范围，2d6 火焰伤害" },
          { name: "霜环", cost: 2, desc: "MP4 | 自身周围 R15 尺，2d6 冰霜并束缚 1 轮" }
        ]},
        { level: "Lv5", label: "精熟 · 3 点 / 个", nodes: [
          { name: "回路强化", cost: 3, desc: "[被动] MP 上限 +4，短休恢复额外 +2" },
          { name: "双重施法", cost: 3, desc: "MP6 | 一回合内施放两个低阶元素术式" },
          { name: "元素护盾", cost: 3, desc: "MP3 [反应] 抵挡一次对应元素伤害" }
        ]},
        { level: "Lv7", label: "精锐 · 4 点 / 个", nodes: [
          { name: "元素化身", cost: 4, desc: "[被动] 已选元素术式暴击范围 19-20" },
          { name: "大术式", cost: 4, desc: "MP10 | R60 尺范围，4d6 元素伤害，需 1 轮咏唱" }
        ]}
      ]
    },
    神官: {
      tree: "神术系", res: "MP（信仰之池）", key: "感知", dice: "d6",
      tiers: [
        { level: "Lv1", label: "入门 · 1 点 / 个", nodes: [
          { name: "信仰连接", cost: 1, up: "被动", desc: "[被动] 可向所奉神明请求神术，消耗信仰之池" },
          { name: "微光术", cost: 1, up: "信仰 4", desc: "向神明请求微光，照亮周身 R20 尺" },
          { name: "治疗祷言", cost: 1, up: "信仰 4", desc: "请求治愈：目标回复 1d8+感知修正 HP" },
          { name: "净化", cost: 1, up: "信仰 4", desc: "驱散一个诅咒、毒素或污染效果" }
        ]},
        { level: "Lv3", label: "进阶 · 2 点 / 个", nodes: [
          { name: "虔诚", cost: 2, up: "被动", desc: "[被动] 从信仰之池抽取效率 +1" },
          { name: "守护祝福", cost: 2, up: "信仰 8", desc: "目标获得 2 点减伤，持续 3 轮" },
          { name: "驱邪", cost: 2, up: "信仰 8", desc: "对不死生物与暗属性存在造成 2d6 光耀伤害" },
          { name: "群体治愈", cost: 2, up: "信仰 8", desc: "R20 尺内友军各回复 1d6 HP" }
        ]},
        { level: "Lv5", label: "精熟 · 3 点 / 个", nodes: [
          { name: "神谕残响", cost: 3, up: "被动", desc: "[被动] 神明偶尔以低语回应，揭示隐藏线索（检定优势）" },
          { name: "复活祷文", cost: 3, up: "信仰 14", desc: "对濒死目标施放，稳定其生命并回复至 1HP" }
        ]}
      ]
    },
    魔剑士: {
      tree: "混合系", res: "SP / MP", key: "力量与智力", dice: "d4",
      tiers: [
        { level: "Lv1", label: "入门 · 1 点 / 个", nodes: [
          { name: "剑刃附魔", cost: 1, desc: "MP1 | 武器附加 1d4 元素伤害，持续 3 轮" },
          { name: "魔武同调", cost: 1, desc: "[被动] 用智力修正替代力量修正进行近战判定" },
          { name: "瞬步", cost: 1, desc: "SP2 | 移动至 R20 尺内一处，不触发借机攻击" }
        ]},
        { level: "Lv3", label: "进阶 · 2 点 / 个", nodes: [
          { name: "元素斩", cost: 2, desc: "SP2+MP2 | 近战命中附加对应元素 2d6 伤害" },
          { name: "护体魔盾", cost: 2, desc: "MP2 [反应] 抵挡一次伤害，减免 3 点" },
          { name: "连击 · 二段", cost: 2, desc: "[被动] 每轮 1 次额外近战攻击" }
        ]},
        { level: "Lv5", label: "精熟 · 3 点 / 个", nodes: [
          { name: "魔剑合一", cost: 3, desc: "[被动] 附魔武器暴击范围 19-20" },
          { name: "奥义 · 风牙", cost: 3, desc: "SP4+MP4 | R30 尺直线，3d8 风属性伤害" }
        ]}
      ]
    }
  };

  /* 已习得技艺 / 奥义 / 权能一律不预置：由主角实际数据（主角.资产与能力.角色技能 / 魔法栏 / 神术栏 /
     奥义 / 权能）与叙事引擎输出驱动，见 app.js renderSkills —— 原型不代玩家假设任何已有技艺。 */

  /* ---------- 主线章节 ---------- */
  var CHAPTERS = [
    { no: "序", name: "苏醒的旅人", sub: "蔷薇镇 · 冒险旅途的起点" },
    { no: "壹", name: "蔷薇镇的告示", sub: "公会与最初的委托" },
    { no: "贰", name: "雾谷的低语", sub: "西部村落的传闻" },
    { no: "叁", name: "石桥商队", sub: "边境要道上的护送" },
    { no: "肆", name: "王都坎特伯里", sub: "王室与教皇领圣都" },
    { no: "伍", name: "圣辉陵窟", sub: "阿尔比恩的古代陵寝" },
    { no: "陆", name: "公会与试炼", sub: "冒险者等级的晋升" },
    { no: "柒", name: "沉钟回廊", sub: "卡兰蒂亚的秘密" },
    { no: "捌", name: "灰鸥扬帆", sub: "驶向新大陆" },
    { no: "玖", name: "新大陆的呼唤", sub: "乌尔坎的殖民争夺" },
    { no: "拾", name: "无光倒影井", sub: "乌尔坎腹地的深渊" },
    { no: "拾壹", name: "铁血与钢核", sub: "帝国的魔导地脉" },
    { no: "拾贰", name: "银叶古殿", sub: "精灵议会的圣所" },
    { no: "拾叁", name: "渊蚀根冠", sub: "希尔凡蒂尔的腐根" },
    { no: "拾肆", name: "四传奇集结", sub: "命格持有者齐聚" },
    { no: "拾伍", name: "第五次魔王降世", sub: "纪元终局 · 若讨伐失败" }
  ];

  /* 任务：默认空。任务由酒馆变量「主角.任务」写入（世界书：完成的清出上下文、数据保留），
     界面只显示变量里真实存在的任务，绝不预置示例委托。 */
  var QUESTS = [];

  /* ---------- 图鉴 ---------- */
  var CODEX = {
    "种族": [
      { name: "人类", desc: "大陆主导种族，适应力强，创建时可多获 2 点技能点。" },
      { name: "精灵", desc: "希尔凡蒂尔的原生种族，寿长而亲魔，与星辉之树共生。" },
      { name: "矮人", desc: "山中的锻造者，寒铁与炉火之父多恩的忠诚信徒。" },
      { name: "兽人", desc: "草原与荒野的部族，共奉苍狼大父库图拉。" },
      { name: "龙裔", desc: "承载龙族血脉的亚种，与冰祖科里维坦渊源深厚。" },
      { name: "血族", desc: "古老的夜行种族，圣光教会视其为异端。" },
      { name: "翼民", desc: "背负双翼的种族，跨国信使多由其担任。" },
      { name: "蜥蜴种", desc: "新大陆的原生种族，于乌尔坎建立帝国。" },
      { name: "海妖", desc: "深海中的歌者，海潮母神玛瑞尔的子民。" },
      { name: "半身人", desc: "身形矮小却脚手灵巧，天生的斥候与窃贼。" },
      { name: "地精", desc: "散居各地的亚人，常被误解，亦有精于机械者。" },
      { name: "混血种", desc: "跨越血统界限的存者，处境因地域而异。" }
    ],
    "势力": [
      { name: "阿尔比恩王国", desc: "圣光神教会根基之地，王都坎特伯里即教皇领圣都。" },
      { name: "奥尔德南帝国", desc: "掌握最先进魔导科技的军事帝国，军队背后是战争之主。" },
      { name: "卡兰蒂亚合众城邦", desc: "发现新大陆乌尔坎的城邦联盟，商贸与死灵魔法并存。" },
      { name: "艾瑟尔邦联", desc: "松散的自由领邦联，风骸迷窟让其名声在外。" },
      { name: "希尔凡蒂尔", desc: "精灵议会统治的森林国度，银叶古殿为其圣所。" },
      { name: "尼弗海姆", desc: "终年冰封的北境国度，渊冰深井深不见底。" },
      { name: "涅瑞廷", desc: "面向大海的国度，航海者的故乡。" },
      { name: "乌尔加特汗国", desc: "草原上的游牧汗国，信仰原始而狂热。" },
      { name: "多尔海姆", desc: "矮人聚居的山中领地，锻造工艺冠绝大陆。" },
      { name: "莫尔加纳", desc: "远古战争中被撕裂的陆地，魔潮的源头与魔族后裔的囚地。" }
    ],
    "组织": [
      { name: "冒险者公会", desc: "跨国委托体系，按 F 至 S 级评定冒险者等级。" },
      { name: "圣光神教会", desc: "阿尔比恩政治中举足轻重的宗教势力，异端审查的执行者。" },
      { name: "时钟塔", desc: "魔法研究的最高学府，暗能与死灵学派亦在此有正式席位。" },
      { name: "机械教团", desc: "信奉齿轮先知墨彻尔，魔导科技的直接推动者。" },
      { name: "魔女会", desc: "承袭魔女命格的秘密结社，为教会所不容。" },
      { name: "跨国商会", desc: "红狮商会等组成的定价体系，掌握物价与航路。" },
      { name: "城邦诸神殿", desc: "城邦联盟的多元信仰联合体。" },
      { name: "旧日终焉", desc: "与终焉纪元相关的神秘组织，来历成谜。" },
      { name: "帝国军神殿", desc: "帝国军队与战争之主的双重体系。" }
    ],
    "迷宫": [
      { name: "渊蚀根冠", desc: "希尔凡蒂尔地底的腐化根脉，侵蚀着精灵的圣树。" },
      { name: "银叶古殿", desc: "星辉之树艾尔洛维安的圣所，精灵文明的至高点。" },
      { name: "沉钟回廊", desc: "卡兰蒂亚城邦地下，钟声在无人的回廊里回荡。" },
      { name: "钢核地脉", desc: "奥尔德南帝国腹地，魔导科技的能量动脉。" },
      { name: "渊冰深井", desc: "尼弗海姆的冰封竖井，深不见底的寒意之源。" },
      { name: "风骸迷窟", desc: "艾瑟尔邦联的风蚀洞窟群，通路瞬息万变。" },
      { name: "圣辉陵窟", desc: "阿尔比恩的古代陵寝，圣光初临之所。" },
      { name: "无光倒影井", desc: "乌尔坎腹地的深渊，井底倒映着不存在的天空。" }
    ],
    "秘境": [
      { name: "圣光之初 · 远古战争的终结", desc: "圣光神降临、远古战争落幕的那一刻被记录为秘境。" },
      { name: "圣女的终祷", desc: "小圣女索菲亚以生命完成的最后祷告。" },
      { name: "帝国铁血", desc: "奥尔德南帝国以钢铁与魔导改写战局的战役。" },
      { name: "神龙陨落", desc: "末代神龙科里维坦坠落于冰原的记载。" },
      { name: "裂痕之战", desc: "界膜被撕裂、异界生物涌入的灾变。" },
      { name: "该死的命运", desc: "命格转移背后，一段被刻意隐去的历史。" }
    ],
    "体系": [
      { name: "魔法（七大学派）", desc: "元素 / 符文 / 塑能 / 死灵 / 召唤 / 圣光 / 暗能，以 MP 驱动。" },
      { name: "神术", desc: "向神明请求、消耗信仰之池的奇迹，理论上可被神明拒绝。" },
      { name: "武技", desc: "以 SP 驱动的纯粹物理战技，源于肉体与气血的锤炼。" },
      { name: "加护与权能", desc: "本源意志的赐福，自回响至命格共四级；权能为传说级自悟之力。" },
      { name: "魔导科技", desc: "以符文学派为基础，将魔法效果工业化、可复制化。" },
      { name: "魔潮", desc: "莫尔加纳失控沉积的环境魔力，持续侵蚀活物。" }
    ]
  };

  /* ---------- 创建大厅选项（取自卡源码 开局.html / 世界书真实条目） ---------- */
  var HALL = {
    races: [
      { id: "human", name: "人类", desc: "大陆主导种族，适应力最强，个体差异极大。", bonus: { free: 2 }, perk: "适应力（全属性检定+1）；创建多 2 技能点。" },
      { id: "elf", name: "精灵", desc: "希尔凡蒂尔原生，寿长而亲魔。", bonus: { 敏捷: 2, 智力: 1 }, perk: "长耳（察觉优势）；魔力亲和（魔法技能消耗-1）。" },
      { id: "dwarf", name: "矮人", desc: "山中锻造者，炉火父神的信徒。", bonus: { 体质: 2, 力量: 1 }, perk: "金石之触（金属纯度智力自动成功）；毒素豁免优势；固执（意志豁免优势）。" },
      { id: "beast", name: "兽人", desc: "草原部族，共奉苍狼大父。", bonus: { 力量: 2, 体质: 1 }, perk: "" },
      { id: "winged", name: "翼民", desc: "背负双翼，跨国信使多由其担任。", bonus: { 敏捷: 2, 感知: 1 }, perk: "" },
      { id: "siren", name: "海妖", desc: "深海歌者，海潮母神的子民。", bonus: { 智力: 2, 魅力: 1 }, perk: "" },
      { id: "dragonkin", name: "龙裔", desc: "承载龙族血脉的亚种。", bonus: { 体质: 2, 力量: 1 }, perk: "" },
      { id: "halfling", name: "半身人", desc: "身形矮小，天生的斥候。", bonus: { 敏捷: 2, 魅力: 1 }, perk: "" },
      { id: "goblin", name: "地精", desc: "散居亚人，亦有精于机械者。", bonus: { 敏捷: 2 }, perk: "" },
      { id: "bloodline", name: "血族", desc: "古老夜行种族，教会视其为异端。", bonus: { 敏捷: 2, 魅力: 1 }, perk: "" },
      { id: "lizard", name: "蜥蜴种", desc: "新大陆乌尔坎的原生种族。", bonus: { 力量: 2, 体质: 1 }, perk: "" },
      { id: "fishman", name: "鱼人", desc: "水陆两栖的滨海种族。", bonus: { 体质: 2 }, perk: "" },
      { id: "elder", name: "先民", desc: "远古先民的后裔，遗迹的主人。", bonus: { 智力: 2, 感知: 1 }, perk: "" },
      { id: "demon", name: "魔族", desc: "莫尔加纳的魔族后裔。", bonus: { 力量: 1, 体质: 2 }, perk: "" },
      { id: "mixblood", name: "混血种", desc: "跨越血统界限的存者，自选两项属性 +1。", bonus: { free: 2 }, perk: "" }
    ],
    homelands: [
      { id: "albion_canter", group: "阿尔比恩王国", name: "王都 · 坎特伯里", desc: "王室与教皇领圣都，繁华而戒备森严。" },
      { id: "albion_glos", group: "阿尔比恩王国", name: "格洛斯特", desc: "西境公爵领，贵族政治的中心。" },
      { id: "albion_linden", group: "阿尔比恩王国", name: "林登", desc: "商业城镇，城邦渗透的前哨。" },
      { id: "albion_whitecliff", group: "阿尔比恩王国", name: "白崖", desc: "圣光神学院与异端审判庭所在。" },
      { id: "albion_harward", group: "阿尔比恩王国", name: "哈沃德", desc: "贫穷北境，苦寒之地。" },
      { id: "albion_rose", group: "阿尔比恩王国", name: "蔷薇镇", desc: "王国乡间，冒险旅途的起点。" },
      { id: "albion_fog", group: "阿尔比恩王国", name: "雾谷村", desc: "西部山区，流传神秘影子的传闻。" },
      { id: "albion_stone", group: "阿尔比恩王国", name: "石桥镇", desc: "边境小镇，通往北方的要道。" },
      { id: "albion_gull", group: "阿尔比恩王国", name: "灰鸥港", desc: "沿海渔港，商船往来。" },
      { id: "west_stonecircle", group: "阿尔比恩西境", name: "灰石阵", desc: "西境荒野，群穿降临点。" },
      { id: "kalandia_mesa", group: "卡兰蒂亚合众城邦", name: "梅萨利亚港", desc: "商议会与冒险者公会总部。" },
      { id: "kalandia_arcana", group: "卡兰蒂亚合众城邦", name: "塔城 · 阿尔卡纳", desc: "时钟塔所在地，魔法研究的顶点。" },
      { id: "kalandia_feria", group: "卡兰蒂亚合众城邦", name: "费里亚", desc: "造船中心，新大陆航线的起点。" },
      { id: "kalandia_nova", group: "卡兰蒂亚合众城邦", name: "诺瓦港", desc: "新大陆出发港。" },
      { id: "kalandia_orian", group: "卡兰蒂亚合众城邦", name: "奥里安", desc: "金融中心，最大银行所在。" },
      { id: "kalandia_bazaar", group: "卡兰蒂亚合众城邦", name: "巴扎", desc: "陆路交界的贸易镇。" },
      { id: "kalandia_lapon", group: "卡兰蒂亚合众城邦", name: "拉庞", desc: "迷宫之城，上古迷宫遗址。" },
      { id: "dolheim_irondoor", group: "多尔海姆", name: "铁门镇", desc: "矮人贸易门户，外族聚集地。" },
      { id: "dolheim_gravel", group: "多尔海姆", name: "碎石镇", desc: "矮人外向聚居地，工匠维修点。" },
      { id: "dolheim_ironheart", group: "多尔海姆", name: "铁心城", desc: "首都，天然溶洞群（限矮人）。" },
      { id: "dolheim_forge", group: "多尔海姆", name: "大锻炉", desc: "政治核心，永燃巨炉（限矮人）。" },
      { id: "dolheim_brew", group: "多尔海姆", name: "酿造谷", desc: "烈酒产地（限矮人）。" },
      { id: "urgat_windfang", group: "乌尔加特汗国", name: "风牙镇", desc: "对外贸易镇，战马拍卖行。" },
      { id: "urgat_khan", group: "乌尔加特汗国", name: "大汗牙帐", desc: "政治中枢，移动营地。" },
      { id: "urgat_eagle", group: "乌尔加特汗国", name: "鹰巢镇", desc: "鹰族立体城镇，崖壁高地。" },
      { id: "urgat_ironhorn", group: "乌尔加特汗国", name: "铁角城", desc: "牛族重镇，唯一城墙据点。" },
      { id: "urgat_bear", group: "乌尔加特汗国", name: "熊脊林营", desc: "熊族基地，狂战士训练所。" },
      { id: "urgat_boar", group: "乌尔加特汗国", name: "猪河镇", desc: "猪族农耕区，后勤中枢。" },
      { id: "urgat_snake", group: "乌尔加特汗国", name: "蛇穴", desc: "蛇族地下毒物研究所。" },
      { id: "urgat_wolfpass", group: "乌尔加特汗国", name: "狼牙关", desc: "东南部前线要隘。" },
      { id: "neretin_tide", group: "涅瑞廷", name: "潮汐岛", desc: "唯一地上接待与贸易点。" },
      { id: "neretin_coral", group: "涅瑞廷", name: "珊瑚市", desc: "浅海平民区，对外贸易。" },
      { id: "neretin_shallow", group: "涅瑞廷", name: "浅潮镇", desc: "领海边境哨镇。" },
      { id: "neretin_warm", group: "涅瑞廷", name: "暖流村", desc: "浅层孵化区，防卫严密。" },
      { id: "nifel_coldiron", group: "尼弗海姆", name: "寒铁镇", desc: "南缘矿工镇，唯一贸易点。" },
      { id: "nifel_huntfire", group: "尼弗海姆", name: "猎火镇", desc: "猎团集结镇，南缘起点。" },
      { id: "nifel_aurora", group: "尼弗海姆", name: "极光村", desc: "冻土冰原，长毛牛放牧区。" },
      { id: "nifel_frostfang", group: "尼弗海姆", name: "霜牙城", desc: "首都，龙王居所（限极寒抗性）。" },
      { id: "nifel_ancestor", group: "尼弗海姆", name: "祖灵冰原", desc: "最高圣地，龙骨葬，极寒死地。" },
      { id: "aether_windport", group: "艾瑟尔邦联", name: "风港镇", desc: "地面接驳点，山巅起降台。" },
      { id: "aether_plateau", group: "艾瑟尔邦联", name: "风港台地", desc: "地面最大贸易据点。" },
      { id: "aether_cloudmkt", group: "艾瑟尔邦联", name: "云下市集", desc: "山脚贸易镇。" },
      { id: "aether_sera", group: "艾瑟尔邦联", name: "瑟拉艾洛", desc: "最大主岛首都（限飞行或空运）。" },
      { id: "aether_broken", group: "艾瑟尔邦联", name: "碎风岛旧址", desc: "六百年坠毁浮岛废墟。" },
      { id: "silvan_dew", group: "希尔凡蒂尔", name: "晨露台地", desc: "唯一对外接待地点（需通行许可）。" },
      { id: "silvan_outwood", group: "希尔凡蒂尔", name: "外围林地", desc: "封闭王廷的边缘。" },
      { id: "silvan_rot", group: "希尔凡蒂尔", name: "灰腐林", desc: "半精灵流放地，结界边缘毒瘴。" },
      { id: "silvan_throne", group: "希尔凡蒂尔", name: "星辉王廷", desc: "精灵首都（限精灵种族）。" },
      { id: "silvan_silverlake", group: "希尔凡蒂尔", name: "银叶湖畔", desc: "中环最大平民聚落。" },
      { id: "mor_anchor", group: "莫尔加纳", name: "铁锚营", desc: "潮息带最大前哨。" },
      { id: "mor_station7", group: "莫尔加纳", name: "帝国第七站", desc: "官方采掘设施，戒备森严。" },
      { id: "mor_boneedge", group: "莫尔加纳", name: "蚀骨域边缘", desc: "高危遗迹区。" },
      { id: "uwk_newmesa", group: "新大陆 · 乌尔坎", name: "新梅萨利亚", desc: "城邦最大殖民港。" },
      { id: "uwk_fort", group: "新大陆 · 乌尔坎", name: "帝国堡", desc: "远征军要塞。" },
      { id: "uwk_tide", group: "新大陆 · 乌尔坎", name: "潮汐村", desc: "蜥蜴种沿海部落。" },
      { id: "uwk_mudheart", group: "新大陆 · 乌尔坎", name: "泥心城", desc: "内陆原始人类都城。" },
      { id: "uwk_redrock", group: "新大陆 · 乌尔坎", name: "赤岩城", desc: "烈日王座，狂热信仰。" },
      { id: "uwk_sinkwood", group: "新大陆 · 乌尔坎", name: "沉木城", desc: "南部沼泽巨木隐秘聚落。" },
      { id: "ifend_arkana", group: "终焉纪元", name: "阿尔卡纳废墟地下水道", desc: "火种指挥部，先民遗迹（开启终焉纪元解锁）。", ifend: true }
    ],
    classes: [
      { id: "warrior", group: "武技系", name: "战士", desc: "近战输出 / 武器精通 [需力量或敏捷13]" },
      { id: "knight", group: "武技系", name: "骑士", desc: "重装坦克 / 光环守护 [需力量13 魅力12]" },
      { id: "hunter", group: "武技系", name: "猎人", desc: "远程物理 / 陷阱追踪 [需敏捷13 感知12]" },
      { id: "scout", group: "武技系", name: "斥候", desc: "潜行暗杀 / 情报侦查 [需敏捷13 智力12]" },
      { id: "berserk", group: "武技系", name: "狂战士", desc: "爆发物理 / 浴血死战 [需力量14 体质14]" },
      { id: "elemage", group: "魔法系", name: "元素法师", desc: "范围法伤 / 元素掌控 [需智力13]" },
      { id: "runist", group: "魔法系", name: "符文师", desc: "装备附魔 / 结界阵列 [需智力13]" },
      { id: "evoker", group: "魔法系", name: "塑能师", desc: "纯粹爆破 / 力场构装 [需智力13]" },
      { id: "necro", group: "魔法系", name: "死灵法师", desc: "亡灵操控 / 诅咒削弱 [需智力13 感知13]" },
      { id: "summoner", group: "魔法系", name: "召唤师", desc: "异界契约 / 空间干涉 [需智力13 魅力14]" },
      { id: "holymage", group: "魔法系", name: "圣光法师", desc: "法术治愈 / 圣光驱邪 [需智力13 感知13]" },
      { id: "warlock", group: "魔法系", name: "邪术师", desc: "暗影控制 / 虚空法伤 [需智力14]" },
      { id: "druid", group: "魔法系", name: "德鲁伊", desc: "自然变形 / 毒素治愈 · 精灵专属" },
      { id: "elfwarlock", group: "魔法系", name: "精灵术士", desc: "元素控制 / 精灵召唤 · 精灵专属" },
      { id: "beasttamer", group: "魔法系", name: "魔兽使", desc: "魔兽契约 / 御兽指挥 [需感知13 魅力12]" },
      { id: "cleric", group: "神术系", name: "神官", desc: "信仰治愈 / 神明奇迹 [需感知13]" },
      { id: "paladin", group: "神术系", name: "圣殿骑士", desc: "信仰物攻 / 圣光审判 [需力量14 感知13]" },
      { id: "spellblade", group: "混合系", name: "魔剑士", desc: "魔武双修 / 元素斩击" },
      { id: "alchemist", group: "混合系", name: "药剂师", desc: "道具辅助 / 剧毒调配" },
      { id: "artificer", group: "混合系", name: "魔导技师", desc: "构装操控 / 魔导火力 [需智力13]" },
      { id: "shaman", group: "荒原系", name: "祭司", desc: "蛮荒神术 / 仪式降力 [需感知14 体质13]" },
      { id: "samurai", group: "荒原系", name: "战团武士", desc: "丛林战 / 投掷精通 [需力量13]" },
      { id: "berserker2", group: "荒原系", name: "狂战团武士", desc: "血祭图腾 / 原始死斗 [需力量15]" },
      { id: "wildhunter", group: "荒原系", name: "荒径猎手", desc: "毒箭陷阱 / 巨蜥协同 [需敏捷13]" },
      { id: "none", group: "特殊", name: "无职业", desc: "HP骰 D6，无 SP/MP —— 白板开局" },
      { id: "ifend_demonlord", group: "终焉纪元", name: "魔王", desc: "法则篡夺 / 渊神权能（终焉纪元专属）", ifend: true },
      { id: "ifend_undead", group: "终焉纪元", name: "不死人", desc: "黑色铠甲 / 篝火不死（终焉纪元专属）", ifend: true }
    ],
    blessings: [
      { id: "none", name: "尚未获得", desc: "本源意志尚未垂青，一切从头开始。" },
      { id: "echo", name: "回响（微弱）", desc: "世界注意到你的努力，投下第一缕回应。" },
      { id: "boon", name: "恩赐（显著）", desc: "持续的投入换来了显著的力量反馈。" },
      { id: "grant", name: "神授（超常）", desc: "世界对你的回应已超越常人范畴。" },
      { id: "destiny", name: "命格（法则级）", desc: "被写入世界法则的传说命格 —— 同一时代仅一位。" }
    ],
    /* 神选（源码 [体系/神选]「各神明神选一览」原样移植：17 位神明 × 称号 / 神纹 / 选定偏好 / 能力方向 / 核心禁忌）。
       与传说命格互斥：本源刻印排斥任何单一神明的神格碎片（源码原文）。 */
    blessingSelections: [
      { id: "sel_1", god: "圣光神·索利昂", name: "圣女", mark: "额心金色六芒圣印", prefer: "纯洁虔诚且共情力极强的年轻女性（历史记录全部为女性）", power: "圣光治愈与净化的极致——大范围驱邪、重伤治愈、灵魂洁净度判定", taboo: "不得主动杀害无辜之人" },
      { id: "sel_2", god: "战争之主·巴尔迦斯", name: "断剑使徒", mark: "右臂肩至腕的暗红裂纹", prefer: "经历绝望败仗后仍站起来的战士，无关强弱只看不屈", power: "战场增益与不死之躯——濒死复起、武器强化、友军士气提振、终结性一击", taboo: "不得从战场上主动逃跑" },
      { id: "sel_3", god: "海潮母神·玛瑞尔", name: "潮声巫女", mark: "双肩至锁骨的海蓝波纹", prefer: "与海有深厚连接的人——长年航海者、或曾被大海吞噬又活下来的人", power: "海洋与水流掌控——操控潮汐、与海洋生物沟通、暴风雨中的绝对导航", taboo: "不得主动污染水源或屠杀海洋生物" },
      { id: "sel_4", god: "星辉之树·艾尔洛维安", name: "密林行者", mark: "脊椎颈至尾的银白树纹", prefer: "与密林共鸣最深的精灵，通常是独自生活于野外数十年的隐者", power: "植物沟通与生命操控——万木传信、大范围生命感知、极致治愈、植物唤醒", taboo: "不得砍伐活树或纵火焚林" },
      { id: "sel_5", god: "炉心父神·多恩", name: "神锤之手", mark: "双手手心的橙红锤印", prefer: "矮人中锻造最执着的工匠——不是最强，而是最不肯放下锤子的", power: "锻造与金属的绝对掌控——品阶提升、金属结构透视、徒手高温、金属碎裂", taboo: "不得制造以屠杀平民为目的的武器" },
      { id: "sel_6", god: "苍狼大父·库图拉", name: "首狼", mark: "左眼眶周围的黑色狼纹", prefer: "兽人各氏族中在\"大猎\"中证明自己的最强战士", power: "野性与兽化——巨狼化身、群狼嗥令增益、绝对追踪、撕裂强攻", taboo: "不得拒绝正式的一对一挑战" },
      { id: "sel_7", god: "风灵·希尔菲德", name: "翼冠者", mark: "双翼根部的透明气流纹", prefer: "翼民中飞行技术最出色且对天空有最深敬畏的个体", power: "风与天空的支配——无限飞行、气流操控、气压感知、极压风暴", taboo: "不得长期进入封闭地下空间" },
      { id: "sel_8", god: "深渊之潮·涅柔斯", name: "深渊之瞳", mark: "双眼虹膜内圈的深海蓝环", prefer: "涅瑞廷深海贵族中最适应极限水压的个体", power: "深海水压与压制——凭空制造深海压力、穿透视觉、水中全面强化、水压囚笼", taboo: "不得背叛海王的直接命令" },
      { id: "sel_9", god: "冰祖·科里维坦", name: "霜裔", mark: "胸口正中的蓝白龙瞳印", prefer: "龙裔中龙血浓度最高的个体", power: "寒冰与龙血的觉醒——龙息强化、寒铁共命、极寒领域、远古龙族记忆碎片", taboo: "不得长期离开寒冷区域（温暖环境中能力逐渐衰减）" },
      { id: "sel_10", god: "大蛇母·希索拉", name: "蜕壳者", mark: "鳞片下隐现的玉白蛇纹（蜕皮时完整显现）", prefer: "经历过最完美蜕皮仪式的蜥蜴种祭司", power: "蜕变与再生——完美蜕皮回复、自由调配毒素、极速再生、蛇形缠绕攻击", taboo: "不得杀害正在蜕皮中的蜥蜴种" },
      { id: "sel_11", god: "沼牙·克洛索克", name: "沼影", mark: "下颌至喉部的暗绿鳄蜥牙印", prefer: "猎物死前从未察觉其存在的顶尖猎手", power: "伏击与领地——完美隐匿、沼泽无痕行走、穿刺撕咬强化、领地标记增益", taboo: "不得在自己标记的领地内被外人击败" },
      { id: "sel_12", god: "大地父·奥姆巴拉", name: "大地之掌", mark: "双手掌心的黑色掌印", prefer: "赤脚行走大地十年以上且从未穿鞋的最虔诚祭司", power: "大地操控与根基——振动感知、绝对站立不可位移、地形重塑、大地吞噬", taboo: "不得穿鞋或长时间脱离大地接触" },
      { id: "sel_13", god: "赤日猎主·恩达卡", name: "日矛", mark: "右臂手腕至肘的金红矛纹", prefer: "在正午烈日下独自猎杀四阶魔兽的猎手", power: "烈日与投矛——正午时段全面强化、投掷武器附火、灼视致盲、天降光矛", taboo: "不得在夜间主动发起攻击" },
      { id: "sel_14", god: "灶火小神·波比", name: "灶守", mark: "左胸口的橘色微型火焰印", prefer: "最热爱烹饪和照顾家人的半身人", power: "家宅与温饱——永恒火焰、治愈性烹饪、休息环境强化、温暖领域", taboo: "不得拒绝饥饿者的食物请求" },
      { id: "sel_15", god: "洞穴之母·格莉奇", name: "穴母之影", mark: "后背肩胛骨间的暗绿蛛网印", prefer: "在绝境中带领最多同伴活下来的地精首领", power: "匿踪与掘进——绝对隐匿、高速挖掘通道、警戒网布置、群体隐形共享", taboo: "不得在开阔阳光下使用能力" },
      { id: "sel_16", god: "暗月·诺克提亚", name: "暗月之子", mark: "颈侧苍白月牙印（仅月光下可见）", prefer: "血族中仍保有人性且拒绝堕入兽性的个体", power: "夜行与暗影——夜间属性叠加强化、月光自愈、暗影化穿越、精神暗示", taboo: "日光下一切能力完全失效；连续使用能力可能加速诺克提亚消亡" },
      { id: "sel_17", god: "泡沫王·布鲁普", name: "泡沫之心", mark: "腹部透明圆形气泡印", prefer: "在海妖追杀中以自身为盾保护族群的鱼人", power: "绝对防御与逃生——不可破坏气泡护盾、无痕水中逃逸、水下呼吸赐予、泡沫方舟群体撤离", taboo: "不得主动攻击任何生物（一切能力皆为防御和逃生设计）" },
    ],
    /* 传说命格 / 专属权能（源码 [加护与权能] 的 game_data 块原样移植：效果与代价逐条保留） */
    blessingDestinies: [
      { id: "dst_1", name: "死亡回溯", rank: "专属权能", type: "加护", source: "本源意志赐福（异世界召唤者限定）", effects: ["死亡时意识回溯至本源意志预设的随机回档点", "保留死亡前全部记忆（包括死亡过程的完整感受）", "世界状态完全重置至回档点，他人无法感知回溯发生", "回档点不可选择，由本源意志裁定"], costs: ["必须真实死亡才能触发，不可主动使用", "每次死亡的痛苦完整保留，精神损耗不可逆累积", "回档点可能被向前推移，已发生的悲剧可能永远无法挽回", "累计死亡次数越多，精神越不稳定——没有上限，没有适应", "禁止透露拥有死亡回溯的真相，违者抹杀"], desc: "不是恩赐，是工具——本源意志确保变量不被过早淘汰的保险机制" },
      { id: "dst_2", name: "贤者命格", rank: "命格", type: "权能", source: "本源意志赐福（魔法至高·本源刻印）", effects: ["所有魔法系技能MP消耗减半(最低1)", "施法检定永久+3", "可同时修习三个魔法学派而无惩罚", "魔力回路品质视为最高等级，MP上限+50%", "精英级以下术式无需咏唱直接瞬发", "每日1次可将任一己方施法效果翻倍(贤者权能·极光)"], costs: ["承载过量魔力导致肉体脆弱——HP上限永久-20%，体质检定永久劣化"], desc: "魔法的极致，被世界法则直接刻印的奥术真理" },
      { id: "dst_3", name: "魔女命格", rank: "命格", type: "权能", source: "本源意志赐福（异端之力·本源刻印）", effects: ["完全无视六大学派分类限制，可自由组合任意术式碎片创造全新魔法", "施法永远无需咏唱和媒介", "所有魔法伤害与效果+100%", "可感知半径100尺内一切魔力流动并解析其结构", "每日1次可复制本战斗中目击过的任何魔法并立即以200%威力施放(魔女权能·镜像)"], costs: ["无法使用任何神术和圣光系魔法", "被圣光系术法命中时伤害+50%", "圣光教会势力初始敌对并通缉"], desc: "颠覆常理的混沌，不被秩序所容的异端本源" },
      { id: "dst_4", name: "勇者命格", rank: "命格", type: "权能", source: "本源意志赐福（战力极限·本源刻印）", effects: ["所有物理攻击检定+3", "HP每级额外+8", "暴击判定范围扩大至18-20", "对魔兽类敌人伤害额外+2d6", "武技系SP消耗减半(最低1)", "每日1次HP归零时自动恢复至50%最大HP并获得1轮完全无敌+额外完整回合(勇者权能·不屈)"], costs: ["本源意志的试炼——每次升级后强制触发一次与等级+2敌人的单独战斗事件，败北则失去本次升级获得的属性点"], desc: "战力的顶点，踏过无数尸骸与试炼才配拥有的不屈之躯" },
      { id: "dst_5", name: "神龙命格", rank: "命格", type: "权能", source: "本源意志赐福（龙族至尊·本源刻印）", effects: ["获得完整冰息龙息能力(5d8冰伤，短休恢复2次使用)", "寒冷伤害完全免疫且火焰伤害抗性(减半)", "力量与体质永久+3", "可进入完全半龙化形态(全属性+4，获得飞行60尺，天生护甲+4，持续5轮，短休恢复1次)", "30尺龙威气场——敌人首次进入需意志豁免DC18否则恐惧1轮且攻击劣化(神龙权能·霜威)"], costs: ["仅龙裔可选", "半龙化形态下身份必然暴露无法隐藏", "人类聚居地中社交检定永久-2", "半龙化结束后24小时内炎热环境全属性检定劣化"], desc: "远古血脉的终极复苏，凌驾于凡物之上的至尊威严" },
    ],

    /* 原版创建器加护（creator-lab/_raw.json 原样移植，27 项）：
       回响级 6 · 恩赐级 4 · 神授级 6 · 传说命格 4 · 唯一加护 1 · 终焉残缺命格 5 · 无加护 1。
       group 字段即原版分组；desc 为原版效果 / 代价原文。 */
    blessingOrigin: [
      { name: "无", group: "", desc: "无任何额外加成。以纯粹凡人之躯踏入世界。", ifend: false },
      { name: "死亡回溯", group: "唯一加护", desc: "效果：被动回溯，本源意志给予的馈赠，死亡后会自动倒流时间至上一个安全节点。每次回溯都可能带来未知的代价或对世界线的轻微干扰。无法主动触发，无法控制回溯的时间距离。", ifend: false },
      { name: "贤者命格", group: "传说命格 (同时代仅一人·本源意志直接刻印)", desc: "效果：所有魔法系技能MP消耗减半(最低1)；施法检定永久+3；可同时修习三个魔法学派而无惩罚；魔力回路品质视为最高等级，MP上限+50%；精英级以下术式无需咏唱直接瞬发；每日1次可将任一己方施法效果翻倍(贤者权能·极光)。代价：承载过量魔力导致肉体脆弱——HP上限永久-20%，体质检定永久劣化。", ifend: false },
      { name: "魔女命格", group: "传说命格 (同时代仅一人·本源意志直接刻印)", desc: "效果：完全无视七大学派分类限制，可自由组合任意术式碎片创造全新魔法；施法永远无需咏唱和媒介；所有魔法伤害与效果+100%；可感知半径100尺内一切魔力流动并解析其结构；每日1次可复制本战斗中目击过的任何魔法并立即以200%威力施放(魔女权能·镜像)。代价：无法使用任何神术和圣光系魔法；被圣光系术法命中时伤害+50%；圣光教会势力初始敌对并通缉。", ifend: false },
      { name: "勇者命格", group: "传说命格 (同时代仅一人·本源意志直接刻印)", desc: "效果：所有物理攻击检定+3；HP每级额外+8；暴击判定范围扩大至18-20；对魔兽类敌人伤害额外+2d6；武技系SP消耗减半(最低1)；每日1次HP归零时自动恢复至50%最大HP并获得1轮完全无敌+额外完整回合(勇者权能·不屈)。代价：本源意志的试炼——每次升级后强制触发一次与等级+2敌人的单独战斗事件，败北则失去本次升级获得的属性点。", ifend: false },
      { name: "神龙命格", group: "传说命格 (同时代仅一人·本源意志直接刻印)", desc: "效果：获得完整冰息龙息能力(5d8冰伤，短休恢复2次使用)；寒冷伤害完全免疫且火焰伤害抗性(减半)；力量与体质永久+3；可进入完全半龙化形态(全属性+4，获得飞行60尺，天生护甲+4，持续5轮，短休恢复1次)；30尺龙威气场——敌人首次进入需意志豁免DC18否则恐惧1轮且攻击劣化(神龙权能·霜威)。代价：仅龙裔可选；半龙化形态下身份必然暴露无法隐藏；人类聚居地中社交检定永久-2；半龙化结束后24小时内炎热环境全属性检定劣化。", ifend: false },
      { name: "剑术的恩赐", group: "恩赐级加护", desc: "效果：近战武器攻击检定+1；武技系主动技能SP消耗-1(最低1)；每日首次近战暴击时额外+2d6伤害。", ifend: false },
      { name: "魔力亲和的恩赐", group: "恩赐级加护", desc: "效果：MP上限+20%(向上取整)；魔力感知自动成功无需掷骰；习得新魔法所需时间减半。", ifend: false },
      { name: "命运的硬币", group: "恩赐级加护", desc: "效果：每日1次，任意检定(攻击/豁免/技能)失败后可立即重投，取两次中较高值。该次重投不可再被重投。", ifend: false },
      { name: "探求者之眼", group: "恩赐级加护", desc: "效果：察觉/调查检定+2；首次面对任何敌人时自动获知其一项弱点(抗性最低属性或致命弱点)；不会被幻术和伪装欺骗(对应检定优势)。", ifend: false },
      { name: "剑术的回响", group: "回响级加护", desc: "效果：近战武器攻击检定+1。", ifend: false },
      { name: "弓术的回响", group: "回响级加护", desc: "效果：远程武器攻击检定+1。", ifend: false },
      { name: "魔力的回响", group: "回响级加护", desc: "效果：MP上限+10%(向上取整)。", ifend: false },
      { name: "信仰的回响", group: "回响级加护", desc: "效果：神术施展时恢复效果+2。", ifend: false },
      { name: "生命的回响", group: "回响级加护", desc: "效果：HP上限+10%(向上取整)。", ifend: false },
      { name: "幸运的回响", group: "回响级加护", desc: "效果：每日1次，可将自然1的结果改为自然2(避免大失败，但仍可能未命中)。", ifend: false },
      { name: "铁壁的神授", group: "神授级加护（世界意志的直接介入）", desc: "效果：防御值+4；每场战斗1次，可为一名相邻友方抵挡一次致命伤害（将该次伤害全额转移至自身，减免50%）。代价：若被保护的友方在战斗中死亡，该加护永久消失。", ifend: false },
      { name: "元素的神授", group: "神授级加护（世界意志的直接介入）", desc: "效果：所有元素系魔法伤害+25%；施法时获得30尺内魔力感知，可自动分辨敌方术式的属性与大致强度。代价：自身被对应元素攻击时伤害+30%（元素克制的双刃剑）。", ifend: false },
      { name: "森林的神授", group: "神授级加护（世界意志的直接介入）", desc: "效果：可与所有动植物进行有效交流，获得它们的视野与记忆片段；森林/密林中潜行与生存检定优势。代价：在非自然环境（城市、地牢、遗迹）中，加护效果消失，且感知-2。", ifend: false },
      { name: "命运的神授", group: "神授级加护（世界意志的直接介入）", desc: "效果：每日3次，任意检定（攻击/豁免/技能）失败后可立即重投，取较高值；可作用于30尺内一名友方。代价：每次使用后，下一次敌方的攻击检定获得+2加值（命运守恒）。", ifend: false },
      { name: "生命的神授", group: "神授级加护（世界意志的直接介入）", desc: "效果：自身HP上限+30%；短休恢复量翻倍；每场战斗1次，可将一次致死伤害转化为1点HP锁血（伤害清零后保留1HP）。代价：无法被任何形式的「复活」或「回溯」效果影响（死亡回溯除外）。", ifend: false },
      { name: "渡鸦的神授", group: "神授级加护（世界意志的直接介入）", desc: "效果：每座城市/城镇可标记1个「安全屋」，在任何位置可立即传送回该安全屋（每日1次）；可短暂看到死者生前的最后一幕。代价：每次使用传送后，未来12小时内HP上限临时-10%（不可叠加）。", ifend: false },
      { name: "狂战命格（残缺）", group: "终焉纪元·残缺命格（IF线限定）", desc: "【肉体极境】龙骸之躯：基础HP上限+200%，免疫物理暴击与强制位移。痛觉熔炉：受到的所有伤害按1:1比例转化为SP。权能·逆鳞血怒：强制吸收半径100尺内所有友方目标即将受到的下一次致命伤害。代价：血怒状态下每轮流失10%最大HP，极易被魔潮污染导致敌我不分，必须依赖【圣女】的持续净化与治愈来维持理智与生命。", ifend: false },
      { name: "贤者命格（残缺）", group: "终焉纪元·残缺命格（IF线限定）", desc: "【魔法至高】元素重构：施法无需咏唱，可强行将敌方释放的魔法拆解为基础魔力粒子。权能·万象真理(残缺)：展开半径50尺的真理领域，领域内所有敌方目标的隐形、无敌、护盾机制被强制中止，并暴露出法则层面的致命弱点（持续3轮，每日限1次）。代价：MP上限被锁死，真理领域消耗极大，释放期间自身无法移动和防御，必须依赖【狂战】拉扯空间与【勇者】的贴身保护。", ifend: false },
      { name: "圣女命格（残缺）", group: "终焉纪元·残缺命格（IF线限定）", desc: "【绝对希望】绝对无垢：免疫一切魔潮污染、即死诅咒与精神控制。权能·神圣链接：将自身生命线与其他四位承载者绑定，只要圣女存活其余四人免疫致死毒素与精神崩溃；每轮自动为链接者驱散一层负面状态。权能·破晓之光：瞬间清空区域内所有魔潮浓度，瘫痪低阶魔物。代价：毫无攻击力与自保能力，队友承受的溢出伤害按比例反馈到圣女身上。", ifend: false },
      { name: "神射命格（残缺）", group: "终焉纪元·残缺命格（IF线限定）", desc: "【超视距打击】真龙之瞳：无视地形与隐蔽，视距扩大至万尺，攻击无视风向、重力与常规物理屏障。权能·陨星死劫：射出由纯粹法则凝聚的一箭，必须命中【贤者】解析出的致命弱点标记，命中后强制粉碎目标的史诗/传说级魔导装甲或规则级防御屏障（持续1轮）。代价：攻击频率极低，陨星死劫蓄力长达1个完整回合，自身极其脆弱。", ifend: false },
      { name: "勇者命格（残缺）", group: "终焉纪元·残缺命格（IF线限定）", desc: "【战力极限】兵刃共鸣：接触任何武器即可瞬间掌握其最高阶武技，所有物理攻击检定自动获得优势。权能·绝境斩杀：每日1次，勇者化为不可被选中的流光，对目标进行无视防御判定的终极斩首一击；若目标处于护甲清零状态则触发法则级即死判定，否则造成等于目标已损失HP百分比的真实伤害。代价：绝境斩杀后勇者将陷入数小时严重力竭（全属性-50%）。", ifend: false },
    ],

    /* 神明术式库（源码「神明/神明术式库」原样移植：20 位神明 × 81 项术式，含描述与上限）。
       神官 / 圣光法师 / 圣殿骑士 / 祭司 的初始技艺从这里按信仰神明取用。 */
    divineSpells: {
      "圣光神·索利昂": [
        { name: "治愈之光", desc: "圣光修复肉体创伤", max: "将灵魂未离体的濒死者从残躯完整重构" },
        { name: "净化", desc: "驱散诅咒、毒素、魔潮污染", max: "将被魔潮彻底侵蚀的区域恢复为洁净状态且不反弹" },
        { name: "圣光壁障", desc: "圣光防御屏障", max: "覆盖城镇规模的绝对防御，域内一切不洁力量被持续灼烧" },
        { name: "审判之光", desc: "凝聚圣光为攻击性光柱，对不死生物伤害翻倍", max: "天空撕裂的无差别绝对圣光倾泻" },
        { name: "祝福", desc: "对目标施加增益状态", max: "覆盖城市规模所有信徒，持续数日全面提升机能和魔法抗性" },
      ],
      "战争之主·巴尔迦斯": [
        { name: "战吼", desc: "对自身及周围友军施加战斗增益", max: "声音化为破坏力，敌方精神崩溃，友方突破极限" },
        { name: "铁躯", desc: "短时大幅提升肉体强度和耐久", max: "肉体在物理层面无法被摧毁" },
        { name: "血怒", desc: "以自身生命力为代价爆发性提升攻击", max: "以性命为赌注的必死之术，爆发超越传说的一击" },
        { name: "兵刃祝福", desc: "信仰之力附着武器", max: "武器获得断剑投影，蕴含\"终结战争\"的概念，绝对破坏" },
      ],
      "海潮母神·玛瑞尔": [
        { name: "顺风", desc: "改变周围风向和风力", max: "操控整片海域风场，引导飓风改变路径" },
        { name: "潮汐感应", desc: "感知海洋中的信息", max: "感知延伸至整个大洋，所有海上发生的事皆可察觉" },
        { name: "水息", desc: "使目标获得水中呼吸能力", max: "完全海洋归化，水中获得超越陆地的全方位能力提升" },
        { name: "平波", desc: "压制海面波浪", max: "大海在施术者脚下静止，海水化为平镜" },
      ],
      "星辉之树·艾尔洛维安": [
        { name: "林息", desc: "操控植物生长", max: "整片大地化为原始密林，树木拥有半自主意识服从施术者" },
        { name: "生命感知", desc: "感知周围生物位置和状态", max: "延伸至所有有植物存在的区域" },
        { name: "根缚", desc: "地下根系生长束缚目标", max: "整片地面变成根系牢笼，覆盖范围内无人能动" },
        { name: "治愈·精灵式", desc: "缓慢但深层的生命力修复", max: "赋予目标植物般的生命力，术效期间不会死亡" },
      ],
      "炉心父神·多恩": [
        { name: "炉火", desc: "无燃料条件下点燃可控火焰", max: "施术者化为永恒炉火，范围内一切金属自动进入可锻造状态" },
        { name: "锻造祝福", desc: "锻造中提升成品品质", max: "神锻——多恩注视下锻造的作品达到传说级装备层次" },
        { name: "金属塑形", desc: "双手直接塑造金属", max: "周围所有金属服从其意志，敌人铠甲自裂武器自折" },
        { name: "岩壁加固", desc: "加固地下建筑结构", max: "永固——加固过的结构永久获得近乎不可摧毁的硬度" },
      ],
      "苍狼大父·库图拉": [
        { name: "狼瞳", desc: "野兽级感官强化", max: "神的视界，一切伪装、隐身、空间隐匿无效" },
        { name: "嗥令", desc: "以嚎叫传递指令和增益", max: "嚎叫化为力量，友军瞬间进入兽化增益" },
        { name: "兽化", desc: "肉体部分或完全兽化", max: "化为库图拉的投影，巨狼形态达到传说级" },
        { name: "血追", desc: "锁定目标血液气息追踪", max: "概念化追踪——只要见过目标流血，无论多远都能感知方向" },
      ],
      "风灵·希尔菲德": [
        { name: "上升气流", desc: "制造辅助飞行的气流", max: "整片天空成为施术者领域，区域内一切飞行物轨迹由其决定" },
        { name: "风盾", desc: "高速气流偏转攻击", max: "绝对风壁，任何物质或能量接触瞬间被撕碎分解" },
        { name: "风刃", desc: "压缩空气形成切割攻击", max: "不可见的绝对切割线" },
        { name: "静风域", desc: "区域内消除一切气流", max: "连魔力流动都停滞的小范围反魔法区域" },
      ],
      "深渊之潮·涅柔斯": [
        { name: "深压", desc: "对目标施加模拟深海的水压", max: "万米深渊水压凭空出现，几乎无物可承受" },
        { name: "黑潮", desc: "释放墨黑色水体吞没区域", max: "真正的深海黑暗降临，覆盖范围如同万米海底" },
        { name: "海渊锁链", desc: "水压凝成锁链束缚目标", max: "水压化为枷锁，目标存在本身被压制" },
        { name: "深海召唤", desc: "召唤深海生物为其作战", max: "唤醒远古深海巨兽" },
      ],
      "冰祖·科里维坦": [
        { name: "霜铠", desc: "体表凝结冰晶甲胄", max: "远古龙鳞形态，防御达传说级且不影响行动" },
        { name: "冰息", desc: "口中喷吐极寒气息", max: "真正模拟神龙冰息，所过之处万物化为冰晶雕塑" },
        { name: "寒铁共鸣", desc: "激发寒铁武器中封存的魔力", max: "寒铁觉醒，武器获得类意志反应与施术者合一" },
        { name: "冰祖之血", desc: "激活龙裔血脉中的远古力量", max: "完全冰龙形态，战力达史诗级巅峰" },
      ],
      "大蛇母·希索拉": [
        { name: "蜕变术", desc: "激发细胞再生能力", max: "整个身体蜕皮般剥离旧躯获得全新肉体，等同完全复活" },
        { name: "毒雾", desc: "释放希索拉体内流淌的神毒", max: "整片丛林空气化为神毒领域" },
        { name: "蛇瞳", desc: "借用希索拉的感知能力", max: "双眼化为金色竖瞳，被直视者身体不受控制地僵化" },
        { name: "鳞甲", desc: "体表凝聚神性鳞片", max: "白玉鳞甲完全具象化，几乎免疫一切物理攻击" },
      ],
      "沼牙·克洛索克": [
        { name: "沼伏", desc: "与周围环境彻底融合", max: "施术者化为一片领地，敌人踏入如同走入巨兽口中" },
        { name: "噬咬", desc: "克洛索克的神性注入牙齿或武器", max: "一击等同被巨型鳄蜥完整咬合，任何铠甲如纸" },
        { name: "领地标记", desc: "将一片区域标记为自己的领地，获得绝对感知和优势", max: "成为这片领地的绝对主宰" },
      ],
      "大地父·奥姆巴拉": [
        { name: "大地脉动", desc: "感知和操控脚下大地的震动", max: "唤醒大地本身，整片土地隆起撕裂重塑地形" },
        { name: "泥铠", desc: "将大地物质召唤覆盖自身", max: "身体与大地融为一体，成为移动的山岩" },
        { name: "根握", desc: "将自身与大地连接获得稳固", max: "与大地完全同化，脚下土地存在范围内不会死亡" },
        { name: "祖灵召唤", desc: "通过大地召唤埋葬于土中的祖先之灵", max: "唤醒一整代祖先形成亡者军团" },
      ],
      "赤日猎主·恩达卡": [
        { name: "烈矛", desc: "恩达卡的日焰注入投掷武器", max: "天矛——矛化为从天顶落下的光柱，命中点焦土化" },
        { name: "日曝", desc: "召唤恩达卡的日光炙烤目标", max: "正午降临，周围数百米化为烈日地狱" },
        { name: "猎者之眼", desc: "借用恩达卡锁定猎物的本能", max: "猎宣告——目标在世界任何角落无法躲避直到猎杀完成" },
        { name: "影缚", desc: "操控日光下的影子", max: "将目标封印入影子中，囚禁于二维影界" },
      ],
      "灶火小神·波比": [
        { name: "暖炉", desc: "维持区域温暖", max: "城市规模的绝对温暖领域，冻伤自愈寒系攻击无效" },
        { name: "小火", desc: "点燃火焰", max: "灶火化为绝对之火，温度可达熔铁级别" },
        { name: "烹饪祝福", desc: "提升食物品质", max: "神馔——食物具有近似低阶治愈术的修复效果且增益持续数日" },
      ],
      "洞穴之母·格莉奇": [
        { name: "遁影", desc: "削弱存在感使追踪者难以发现", max: "绝对认知盲区，目标从观察者认知中完全消失" },
        { name: "穴居", desc: "地面或岩壁上快速挖掘藏身处", max: "瞬间开辟地下要塞可容纳整个部落" },
        { name: "毒抗", desc: "对毒素和瘴气获得抗性", max: "将区域内所有毒素收束于掌中，可净化低浓度魔潮" },
        { name: "繁息", desc: "提升族群在恶劣环境中的存活率", max: "近乎不死的生存韧性，重伤持续再生" },
      ],
      "暗月·诺克提亚": [
        { name: "夜隐", desc: "夜间融入黑暗", max: "制造绝对夜晚区域，域内只有施术者拥有视觉" },
        { name: "月光治愈", desc: "月光下可施展的治愈术", max: "暗月复苏，将濒死血族完全恢复" },
        { name: "渴抑", desc: "压制血族的吸血冲动", max: "永久性削弱吸血冲动至可控程度" },
        { name: "暗视", desc: "黑暗中获得清晰视觉", max: "看见一切包括隐匿者、精神体甚至短暂的未来" },
      ],
      "泡沫王·布鲁普": [
        { name: "泡壳", desc: "气泡护盾抵挡攻击", max: "近乎不可破坏的气泡，内部形成与外界完全隔绝的独立空间" },
        { name: "水中逃逸", desc: "水中获得加速能力", max: "化为水流本身，通过任何水系网络瞬间转移至大洋任何角落" },
        { name: "隐息", desc: "压制水中波动使探测失效", max: "从涅柔斯的感知中完全消失" },
        { name: "气泡", desc: "水下创造呼吸空间", max: "泡沫方舟，可容纳整个族群在深海迁徙" },
      ],
      "奥术之环·薇丝珀拉": [
        { name: "灵光一现", desc: "瞬间洞察一个法术结构或谜题的关键", max: "完整解析一座先民装置的运行原理并复现" },
        { name: "符文环护", desc: "旋转符文环偏转法术与元素伤害", max: "展开覆盖要塞的\"静默穹顶\"，域内一切魔法被拆解为无害符文" },
        { name: "元素重写", desc: "夺取敌方已成形元素的操控权并改写其属性", max: "将一场元素风暴整体调转方向反噬其主" },
        { name: "奥术回响", desc: "使刚刚施放的法术延迟一息后原样再现", max: "令一场战役中所有阵亡法师的最后一咒同时回响" },
        { name: "真理低语", desc: "向知识本源提出一个\"是或否\"的提问", max: "一次性完整读取一段失落的先民记忆" },
      ],
      "无面之主·梅尔克修斯": [
        { name: "溶触", desc: "触碰使无生命造物的结构缓慢塌解", max: "令一座要塞在数次呼吸间化为流沙般的浆沫" },
        { name: "无面化", desc: "抹除目标的容貌、声线与存在痕迹", max: "将一个名字从所有典籍与活人记忆中\"淡出\"" },
        { name: "混沌视界", desc: "借魔潮感知任意被混沌浸染之地的实况", max: "在魔潮全域内自由投射感知与低语" },
        { name: "终焉低语", desc: "对绝望者低语，将其信念改写为对终焉的皈依", max: "一夜之间让一座城市集体\"听见\"" },
        { name: "旧日临界", desc: "短暂撕开现实令混沌泄入，域内局部法则失效", max: "开启永久的\"溶渊\"——现实永久性溃烂一块" },
      ],
      "齿轮先知·墨彻尔": [
        { name: "启灵", desc: "赋予构装体或机械造物短时间的自主判断力", max: "为造物点燃永不熄灭的\"心轮\"，真正拥有灵魂" },
        { name: "齿轮祝福", desc: "使机械装置永不卡死、误差归零", max: "让一支构装军团在百年无人维护下照常运转" },
        { name: "万构同调", desc: "与一切构装体共感，读取其记录的最后影像", max: "接入先民构装网络，以造物主权限下达指令" },
        { name: "修补圣礼", desc: "以神辉重塑损毁的机械结构", max: "将战损构装体当场重组为未出厂的全新状态" },
      ],
    },

    /* 扩展世界（默认全部关闭；三者为并列扩展，终焉纪元为终末纪元线的封面标题） */
    dlcs: [
      { id: "underground", name: "地下国度", desc: "启用鼠人王庭、裂隙关市、地下种族与人物条目。" },
      { id: "prequel", name: "前传 · 圣光西征", desc: "新建角色从圣光历 880 年开始，进入圣光西征与城邦独立战。与终焉纪元互斥。" },
      { id: "sheep", name: "咩咩大陆", desc: "远海迷雾云海之外的童话大陆——法则温和，冲突只剩推搡与头角冲撞，咩咩羊在棉花糖与云绒草间守望田园。" },
      { id: "yan", name: "大炎王朝", desc: "乌尔坎极东的龙之半岛——炎祖崩解后七子立朝，龙血九品划定阶级，龙脉共治延续千年。" },
      { id: "ifend", name: "终焉纪元", desc: "若四传奇败于魔王奥姆尼斯——三百年后大陆表面繁荣实则牧场，渊神教廷以信仰覆盖旧世界，火种在暗处重燃。" }
    ],
    /* 资质（照搬世界书 [mvu_update]：低劣<平庸(default)<普通<优秀<卓越<天才，创建时花购点购置，后天不可改） */
    aptitudes: [
      { id: "poor", name: "低劣", eff: 80, cost: 0, desc: "悟性愚钝，进步缓慢。经验获取效率 80%。" },
      { id: "mediocre", name: "平庸", eff: 100, cost: 0, desc: "常人资质，进步平稳。经验获取效率 100%。" },
      { id: "common", name: "普通", eff: 110, cost: 1, desc: "比常人稍具灵性。经验获取效率 110%。" },
      { id: "fine", name: "优秀", eff: 125, cost: 2, desc: "天赋过人，修行事半功倍。经验获取效率 125%。" },
      { id: "superb", name: "卓越", eff: 145, cost: 4, desc: "万里挑一的天资。经验获取效率 145%。" },
      { id: "genius", name: "天才", eff: 160, cost: 6, desc: "百年难遇的绝世资质。经验获取效率 160%。" }
    ],
    /* 开局创建点池：
       · 属性：基础购点 6 点，另按总等级每级 +2（等级越高，历战经验越深，可分配点数越多）
       · 资质：按上表 cost 花点（两个池子独立） */
    creation: { attrPointsBase: 6, attrPointsPerLevel: 2, aptitudePoints: 6 },
    /* 初始行囊：照搬原版「装备点数系统」—— 行囊默认为空，
       玩家用「总等级 × 5」的装备点数在创建器里从职业装备目录购置，
       或用自定义装备 / 传奇装备（AI 定制）自行填写。此处不再预置任何物品。 */
    equipPointsPerLevel: 5
  };

  /* ---------- 世界动态（世界背景新闻，非玩家数据；玩家侧通知一律由引擎在局内写入） ---------- */
  var FEED = [
    { text: "卡兰蒂亚城邦宣布在<b>新大陆乌尔坎</b>建立第三处殖民据点", time: "圣光历 1496" },
    { text: "阿尔比恩王国<b>圣光神教会</b>加强异端审查，死灵与暗能学者受波及", time: "圣光历 1496" },
    { text: "奥尔德南帝国<b>魔导军团</b>于边境集结，战争之主的祭典临近", time: "圣光历 1497 · 春" },
    { text: "希尔凡蒂尔精灵议会仍未回应大陆同盟的<b>求援</b>", time: "圣光历 1497 · 春" },
    { text: "预言中的<b>第五次魔王降世</b>迫在眉睫，距上次讨伐已近三百年", time: "纪元警报" }
  ];


  /* ---------- 奥义库（按卡内《奥义演出协议》五键：持有者/奥义名/流派/台词/消耗） ---------- */
  var ULT_SCHOOLS = ['武技', '元素', '圣光', '暗能', '死灵', '召唤', '符文', '塑能'];
  var ULTS = [
    { id: 'ult_ren',     av: 'rain',    name: '传说一击',   holder: '初代勇者雷恩',           school: '武技', quote: '这一剑，偿还三百年的等待——', sp: 60, mp: 0,  src: '剑圣',     desc: '将残响中讨伐魔王那一刻的剑意尽数倾泻，对单体目标造成毁灭性斩击。' },
    { id: 'ult_sophia',  av: 'sophia',  name: '终祷',       holder: '小圣女索菲亚',           school: '圣光', quote: '圣光不曾弃你而去——',         sp: 0,  mp: 50, src: '圣女',     desc: '以圣光神赐福唱响终祷，治愈全场伤势并净化暗能与死灵侵蚀。' },
    { id: 'ult_iris',    av: 'iris',    name: '虚空裂隙',   holder: '小魔王伊莉丝',           school: '暗能', quote: '深渊……在看着你呢。',         sp: 0,  mp: 55, src: '魔王使徒', desc: '撕开一道直通虚空的裂隙，将敌人拖入其中逐步湮灭。' },
    { id: 'ult_lyef',    av: 'lyef',    name: '万千微光',   holder: '指引妖精莉耶芙',         school: '符文', quote: '微光所至，迷途终结。',         sp: 20, mp: 20, src: '旅途向导', desc: '将旅途指引的印记化为漫天微光，为全军标记弱点并照亮迷雾。' },
    { id: 'ult_erika',   av: 'erika',   name: '断钢斩',     holder: '断钢的勇者·艾莉卡',       school: '武技', quote: '断钢之剑，从不回头！',         sp: 55, mp: 0,  src: '勇者',     desc: '以断钢之剑挥出劈裂魔潮的一击，剑势无视敌方格挡。', ifend: true },
    { id: 'ult_kori',    av: 'kori',    name: '冰封龙息',   holder: '末代的神龙·科里维坦',     school: '元素', quote: '龙眠之下，万物冰封。',         sp: 0,  mp: 65, src: '神龙',     desc: '吐出冻结空间的极寒龙息，冻结全场敌人并削减其行动力。', ifend: true },
    { id: 'ult_asmode',  av: 'asmode',  name: '深渊契约',   holder: '深渊的魅魔·阿丝茉德',     school: '召唤', quote: '签了它，你就是我的了。',       sp: 0,  mp: 40, src: '契约者',   desc: '以深渊契约召来魔界眷属作战，并抽取敌方力量为己用。' },
    { id: 'ult_ilya',    av: 'ilya',    name: '苍炎绝唱',   holder: '伊利亚·艾尔诺尔',         school: '元素', quote: '苍炎啊，为这个时代送葬。',     sp: 20, mp: 60, src: '元素法师', desc: '吟唱禁忌的苍蓝咏叹，唤起苍炎漩涡灼烧全场，持续灼烧并削减敌方MP。', ifend: true },
    { id: 'ult_lilia',   av: 'lilia',   name: '幻象织构',   holder: '盲目的莉莉娅',           school: '塑能', quote: '真伪之间……我即法则。',         sp: 0,  mp: 45, src: '感知者',   desc: '以心眼织构覆盖全场的幻象，使敌方攻击偏离、友方隐入迷雾。' },
    { id: 'ult_shatila', av: 'shatila', name: '魔女之环',   holder: '第四代魔女莎提拉',       school: '暗能', quote: '咒环之上，命格归位。',         sp: 0,  mp: 50, src: '魔女',     desc: '展开魔女之环，以异端咒式侵蚀敌方命格，削弱其全部抗性。' },
    { id: 'ult_lilith',  av: 'lilith',  name: '血月咒',     holder: '被夺的魔女·莉莉丝',       school: '死灵', quote: '血月当空……拿回我的东西。',     sp: 0,  mp: 55, src: '魔女',     desc: '唤起血月之咒，将死者之力注入战场，亡者为己作战。', ifend: true },
    { id: 'ult_solion',  av: 'solion',  name: '圣光裁决',   holder: '圣光神索利昂',           school: '圣光', quote: '污秽之物，归于尘土。',         sp: 0,  mp: 80, src: '神明',     desc: '降下神明天罚般的圣光裁决，对邪恶阵营造成巨额真实伤害。' }
  ];

  /* ---------- 开场白预设（取自卡内「第一条消息 / 开局1-9」） ---------- */
  var OPENINGS = [
  {
    "id": "op1",
    "no": 1,
    "icon": "i-sun",
    "name": "从零转生",
    "badge": "开场白 ①",
    "desc": "重活一世，在阿尔比恩边境小镇以婴儿之躯睁开双眼。一切从零开始，感受家庭的温暖与陌生的世界。",
    "vars": {
      "HP": 6,
      "HP上限": 6,
      "MP": 0,
      "MP上限": 0,
      "SP": 0,
      "SP上限": 0,
      "经验值": 0,
      "升级所需": 200,
      "等级": 1,
      "冒险者等级": "F",
      "等阶": "普通",
      "当前区域": "阿尔比恩王国·西境·塔伦镇",
      "当前地点": "塔伦镇·伍德宅邸",
      "日期": "圣光历1477年1月1日",
      "时间": "清晨",
      "天气": "晴"
    },
    "options": [
      "试着发出声音，引起注意",
      "安静地观察这个家",
      "在困意中睡去",
      "试着思考魔法的可能"
    ],
    "text": "最初的记忆，是一阵令人窒息的挤压感。\n\n黑暗中没有方向，只有粘稠的液体和隐约的跳动声。直到某种巨大的力量将我向前推去，刺眼的强光瞬间剥夺了我的视觉。冷空气灌入肺部，我本能地张开嘴，发出的却是尖锐的啼哭。\n\n周围有声音在回荡。那是一种我从未听过的语言，音节沉重，带有浓重的鼻音。我听不懂他们在说什么，但抱着我的那双手很粗糙，却出奇的温暖。\n\n<pp>我……转生了。</pp>\n\n这个认知并没有伴随什么惊天动地的异象，只是在接下来的无数个日夜里，随着视力的清晰和听觉的适应，自然而然地沉淀在我的脑海中。\n\n时间的概念在婴儿期总是模糊的。当我能够稳当地迈开双腿，并能用这具稚嫩的声带发出准确的音节时，我已经三岁了。\n\n这里是塔伦镇，阿尔比恩王国西境边缘的一座普通城镇。\n\n清晨的阳光透过木质百叶窗的缝隙切入屋内，空气中悬浮着细小的灰尘。我坐在院子边缘的木阶上，看着不远处的泥地。\n\n“哈！呼！”\n\n我的父亲，亚瑟·伍德，正赤着上身在院子里挥舞一把沉重的木剑。他身上有一道从左肩延伸到胸口的旧疤，肌肉随着挥剑的动作绷紧。他是镇上守备队的骑士，性格爽朗，笑起来声音大得能把屋顶的麻雀吓飞。\n\n<艾莉亚>亚瑟，你的汗滴到刚洗好的床单上了。</艾莉亚>\n\n厨房的木门被推开，我的母亲艾莉亚端着一盆削好的土豆走出来。她穿着亚麻色的长裙，腰间系着围裙。虽然现在是个家庭主妇，但她切菜的手法利落得可怕——据说她曾经是一名冒险者。\n\n<亚瑟>哦！抱歉，亲爱的！</亚瑟>亚瑟停下动作，随手抓起搭在木栏上的毛巾擦了擦脸，转头看向我，大步走过来，用长满老茧的手揉乱了我的头发，<亚瑟>{{user}}，今天起得真早！长大了要不要像爸爸一样拿剑？</亚瑟>\n\n我被他揉得东倒西歪，只能含糊地应了一声。他们都很宠爱我，这份属于家庭的温热感，是我在前世未曾奢望过的东西。\n\n趁着亚瑟去井边冲洗，艾莉亚回厨房生火的空档，我拍了拍裤子上的灰土，从半开的院门溜了出去。\n\n镇子里的路是压实的泥土，两侧是粗石砌成的低矮房屋。我顺着熟悉的土路往镇子边缘走，那里有一片稀疏的橡树林。*每天待在院子里太无聊了，去林子边看看有没有野果吧。*\n\n初秋的微风带着一点湿润的泥土腥味。我走到林地边缘，脚下的草丛发出沙沙的摩擦声。\n\n就在一棵粗壮的老橡树后，我看到了一个影子。\n\n那是一个和我差不多大的女孩。她蹲在地上，手里攥着几颗还没熟透的青色浆果。她听到草丛的动静，身体猛地缩了一下。\n\n她抬起头，那张沾着泥污的小脸暴露在晨光中。两只略微尖长的耳朵从亚麻色的乱发间探了出来，耳尖在秋风中微微打着颤。\n\n半精灵。\n\n这是我在镇上偶尔听大人们交谈时捕捉到的词汇。她是本地佃农的女儿，名叫莉娜。\n\n莉娜的衣服是用几块不同颜色的粗布拼接成的，上面打满了针脚粗糙的补丁。她没有穿鞋，赤着的双脚沾满黑色的泥巴，脚趾不安地扣着地面。当她看到我身上干净的棉布童装和脚上的软底鞋时，视线立刻闪躲开，身体不自觉地往粗糙的树干后面躲去。\n\n<pp>她在害怕我。</pp>\n\n我停下脚步，没有继续靠近。三岁小孩的口袋里装不了什么东西，但我摸到了早上从餐桌上顺走的一颗软糖。那是用蜂蜜、果胶和一点点蔗糖熬制的，在物资并不富裕的边境城镇，这绝对算得上是稀罕的零食。\n\n我把手伸进兜里，掏出那颗用油纸包着的软糖，朝她的方向递了过去。\n\n“吃吗？”我尽量让自己的声音听起来平稳，不带任何恐吓的意味。\n\n莉娜没有动。她盯着那颗包裹在半透明油纸里的糖，喉咙上下滚动了一下，但脚尖依然死死钉在原地。\n\n我往前走了一步，蹲下身，把糖放在她脚边的一片枯叶上，然后退回原位。\n\n过了好一会儿，确认我没有其他动作后，她才慢慢伸出手。那只手很瘦，指甲缝里塞满了黑泥。她指尖微微发抖地抓住那颗糖，没有剥开纸，而是像护着什么极度易碎的珍宝一样，迅速缩回手，将其紧紧攥在胸前的破旧衣摆下。\n\n就在这时，一阵急促而沉重的脚步声从土路那头传来。\n\n<玛莎>少爷！您怎么跑到这种地方来了！</玛莎>\n\n是玛莎，伍德家的女佣。她穿着整洁的黑白女佣长裙，气喘吁吁地跑过来，一把抓住我的胳膊。\n\n当她的视线越过我，扫过树后的莉娜时，原本焦急的脸庞瞬间沉了下来。她皱起眉头，鼻翼微张。\n\n<玛莎>脏死了。</玛莎>玛莎毫不掩饰语气中的嫌恶。她从围裙口袋里掏出一块白色的亚麻手帕，用力擦拭着我刚才递糖的那只手，<玛莎>少爷，您可是高贵的骑士之子，怎么能和这种……这种下贱的半精灵混在一起？要是沾上什么病，夫人会责罚我的。</玛莎>\n\n莉娜听到这句话，头垂得更低了。她将身体完全缩在了老橡树的阴影里，连呼吸声都压了下去。\n\n<pp>这个世界的阶级和种族偏见，比我想象的还要根深蒂固。</pp>\n\n我没有试图反驳玛莎。一个三岁的孩子突然对女佣发表关于种族平等的长篇大论，只会引来不必要的麻烦和怀疑。\n\n玛莎牵着我的手，力道有些大，半拉半拽地带着我往回走。\n\n<玛莎>您得赶紧回去洗个澡，换身干净的衣服。</玛莎>玛莎一边走一边念叨，语气里带着某种刻意的庄重，<玛莎>老爷和夫人已经在客厅等您了。今天家里要来一位重要的人。</玛莎>\n\n“谁？”我顺着她的话问了一句。\n\n<玛莎>是镇上教堂送来的女孩，叫伊拉。</玛莎>玛莎压低了声音，像是在说一件不得了的秘密，<玛莎>听说是教堂里哪位大人物的私生女，具体是谁我们做下人的不敢问。神宫那边不方便养，就托付给老爷和夫人，说是作为您的伴读。</玛莎>\n\n她停顿了一下，低头看着我，平时总是讨好的眼神此刻变得十分严厉：<玛莎>夫人吩咐了，从今天起，您就不能再像野孩子一样到处乱跑了。您得和那位伊拉小姐一起，学习怎么面对各种贵族礼仪。那是神宫送来的人，可绝对不能丢了伍德家的脸面。</玛莎>\n\n主教的私生女。伴读。礼仪学习。\n\n这几个词连在一起，透出一股浓浓的政治交易的味道。把无法见光的私生女送到边境骑士家中寄养，既掩盖了丑闻，又给了骑士家族一个攀附神权的机会。看来，即使是偏远的边境小镇，也逃不开那些权力与利益的纠葛。\n\n我回头看了一眼。老橡树下，那个半精灵女孩的影子已经被林地的灌木丛彻底遮挡，看不见了。\n\n塔伦镇的早晨依旧平静，铁匠铺传来叮当的敲击声，拉着干草的马车在泥土路上留下两道深深的车辙。但我知道，我作为三岁孩童那短暂而无忧无虑的探索时光，大概要在今天画上句号了。"
  },
  {
    "id": "op2",
    "no": 2,
    "icon": "i-eye",
    "name": "先民苏醒",
    "badge": "开场白 ②",
    "desc": "远古文明的最后遗孤。从莫尔加纳遗迹的冬眠舱中苏醒，承载先民遗产，面对退化后的陌生世界。",
    "vars": {
      "HP": 25,
      "HP上限": 25,
      "MP": 50,
      "MP上限": 50,
      "SP": 0,
      "SP上限": 0,
      "经验值": 0,
      "升级所需": 200,
      "等级": 5,
      "冒险者等级": "F",
      "等阶": "普通",
      "当前区域": "先民遗迹主控中枢",
      "当前地点": "莫尔加纳核心区域·黯渊地下极深处",
      "日期": "圣光历1497年1月1日",
      "时间": "系统计时无法对齐地表历法",
      "天气": "阴沉（地下无天气）"
    },
    "options": [
      "检查冬眠舱的控制台",
      "活动身体，尝试站起",
      "呼唤是否有其他人",
      "沿着幽蓝光带的方向探索"
    ],
    "text": "好冷。\n\n后脑勺贴着一块又硬又平的表面，像某种金属。想睁眼，眼皮却重得像灌了铅。\n\n上一秒的记忆还停留在刺眼的远光灯和尖锐的刹车声里。我记得自己的肺正在往外渗血，呼吸又苦又腥。但现在……\n\n呼吸很顺畅。\n\n只是空气里弥漫着一股说不出的陈旧味道，像是一间封闭了好几千年的储藏室。\n\n我动了动手指，骨节发出轻微的喀啦声。眼皮终于撑开了。\n\n视线先是模糊的灰暗，下一瞬间，一缕幽蓝色的光带从头顶的穹顶亮起，像一条无声流淌的地下河流，迅速向四面八方蔓延。\n\n借着这光，我看清了周围。\n\n——我躺在一个呈放射状排列的巨大金属平台上。\n\n头顶是高得离谱的黑色穹顶，穹顶之下矗立着一根根直插上方的黑色石柱，柱身上密密麻麻蚀刻着几何纹路。没有窗户，没有门，只有庞大到让人失去方向感的巨大空间。那些幽蓝色的光带在石柱间上下跳跃，发出极低沉的嗡嗡声，震得我耳膜发麻。\n\n我撑着台面坐起来。\n\n手掌触碰到金属的瞬间，台面表面突然荡开一圈蓝色的波纹，像是在回应我的触碰。\n\n我低头看向自己的手。\n\n这不是我的手。\n\n手指修长，皮肤苍白得近乎透明。更诡异的是，皮肤之下隐约能看到复杂的淡蓝色光路在流转——就好像我血管里流的不是血液，而是纯粹的能量。我摸了摸自己的脸。五官的轮廓还在，但骨骼的走向比记忆中更深邃，颧骨更高，下颌线条更利落。\n\n*这副身体……不是我的。*\n\n就在这时，整个空间突然剧烈地震颤了一下。\n\n「——检测到最高序列生命体征。」\n\n一个没有起伏的声音在空间内响起。那不是我所知的任何一种语言——但我奇迹般地听懂了它的意思。那声音不是通过空气传播，而是在我的脑袋里直接震荡。\n\n「基因图谱核对完毕……魔力回路共鸣度100%……确认为『古者』直系。」\n\n穹顶的蓝光骤然大亮，刺得我眯起眼睛。前方的金属地面无声滑开，一座半人高的黑色晶体台座缓缓升起。晶体内部仿佛封存着一整片星空——无数光点在其中明灭流转。\n\n「主控核心重启。能源储备剩余：1.3%。防卫矩阵处于休眠状态。」声音不带任何感情地继续说道，「最高指挥官，请指示。」\n\n我盯着那座晶体台座，喉咙发干。\n\n这一切荒诞得像是做梦——但掌心金属台面的冰冷触感，还有后脑勺那股被硬物硌着的真实痛感，都在告诉我这不是梦。\n\n我咽了口唾沫，试探性地开口。\n\n声音沙哑，发出的话音却自然而然地变成了某种古老而晦涩的语言。仿佛这副身体的声带本来就熟悉这种发声方式。\n\n「……这里是哪？」\n\n「莫尔加纳第四防区，深层黯渊主控中枢。」晶体台座闪烁了一下，「外界环境已被极高浓度失控魔力覆盖，定义为『死地』。」\n\n莫尔加纳？黯渊？\n\n这些词我一个都不认识，但听起来就很危险。\n\n我站起身，赤脚踩在冰冷的金属地面上，走到晶体台座前。\n\n「报告可用武装力量。」我下意识地问出了这句话——就好像这副身体的本能在驱使我说出正确的指令。\n\n「指令确认。」\n\n晶体台座内部的星空猛地旋转起来，在半空中投射出一片巨大的立体光影。\n\n光影中，无数红色的光点在黑暗中游荡。而在光影的最外围，一圈微弱的蓝光正将这些红点隔绝在外。\n\n「当前防区内，完好构装守卫数量：三千四百一十二台。其中精英级三千台，史诗级四百台，传说级构装十二台。但由于能源不足，目前仅有三台精英级构装守卫处于激活状态，维持核心区最低限度防御。」\n\n三千多台武装？\n\n我看着光影中密密麻麻的红点，头皮有些发麻。\n\n「那些红点是什么？」我指着光影问。\n\n「外界高危变异生物。系统记录中称为『魔族残余』及『灾兽』。」声音停顿了一下——\n\n「警告。检测到极高能级个体正在核心区上方活动。能级评估——超越传说级。系统定义为『魔王』。」\n\n我停在半空的手指僵住了。\n\n魔王。\n\n那东西就在我们头顶。"
  },
  {
    "id": "op3",
    "no": 3,
    "icon": "i-branch",
    "name": "异世界穿越 · 强开局",
    "badge": "开场白 ③",
    "desc": "强开局。从便利店穿越到异世界，携「死亡回溯」+「变局命格」双重加护。主线：自边境卷入王选与大转移，逐步走向魔王降世的终局。",
    "vars": {
      "HP": 7,
      "HP上限": 7,
      "MP": 0,
      "MP上限": 0,
      "SP": 0,
      "SP上限": 0,
      "经验值": 0,
      "升级所需": 200,
      "等级": 1,
      "冒险者等级": "F",
      "等阶": "普通",
      "当前区域": "阿尔比恩王国·王都坎特伯里",
      "当前地点": "坎特伯里·贵族宅邸区的马车上",
      "日期": "圣光历1497年1月1日",
      "时间": "清晨",
      "天气": "多云，晨风潮湿",
      "英灵": "小圣女索菲亚"
    },
    "options": [
      "检查塑料袋里的随身物品",
      "向路人搭话，询问此处是何地",
      "先找一处角落理清现状",
      "观察街道上的人群装束"
    ],
    "text": "「叮咚——」\n\n便利店自动门的电子提示音还留在耳膜上。冷柜的干燥冷气却在下一个瞬间变成了另一种味道——马粪、燃烧的泥炭、还有海腥味混杂在一起的湿冷晨风。\n\n{{user}}站在原地。\n\n脚下不再是平整的瓷砖。取而代之的是高低不平的青石板路，石缝里填满了黑色的污泥。\n\n左手还提着一个白色塑料袋，印着连锁便利店的Logo。袋子里装着一瓶矿泉水和一盒透明保鲜盒装的三明治。\n\n*……什么情况？前一秒我还在付钱啊。*\n\n街道两侧是一排向外倾斜的木骨架夯土房屋。二楼的窗台比一楼更向街道中心延伸，把头顶的天空挤成一条狭窄的灰蓝色缝隙。穿着粗糙亚麻布衣的行人端着木盆，随手把浑浊的污水泼向路边的明沟。一辆两匹马拉着的木板车轧过石板，车轮发出刺耳的摩擦声，车上堆满了散发酸味的劣质皮革。\n\n没人对{{user}}的突然出现表现得多惊讶。下城区的居民显然对各种奇怪的流浪汉见怪不怪。\n\n但那身剪裁贴合的现代外套、干净的布料，还有手里那个透明又反光的奇怪袋子——像一滴掉进油锅的水，瞬间吸引了暗处的视线。\n\n<小圣女索菲亚|惊讶> 哎？！那个……你还好吗？这里的气息……和白崖完全不一样。 </小圣女索菲亚>\n\n一道微弱的、带着些许怯懦的女孩声音在{{user}}耳畔响起。在视线的边缘，几点金色的光芒缓慢汇聚，拼凑出一个半透明的少女轮廓。她穿着没有任何装饰的纯白修女服，浅亚麻色的长发垂在胸前，右肩的位置隐约透出一个七翼形状的淡金印记。她低着头，双手不安地绞在一起，目光游移着扫过周围的建筑。\n\n*幻觉？还是全息投影？*\n\n{{user}}下意识地后退了半步，塑料袋发出哗啦的摩擦声。\n\n<小圣女索菲亚|着急> 请、请小心后面……有人过来了。虽然我没办法帮你阻挡，但是……请千万不要激怒他们。 </小圣女索菲亚>\n\n索菲亚的声音带上了一丝颤抖。三个男人从一旁堆满废弃木桶的窄巷里走了出来，呈半包围状堵住了{{user}}的退路。\n\n为首的男人穿着一件沾满油污的皮背心，裸露的手臂上有着粗糙的刺青。他手里抛动着一把生锈的短剑，暗红色的铁锈在清晨的微光下显得格外粗糙。另外两人一个拿着前端削尖的木棍，另一个则赤手空拳，但骨节粗大。\n\n“外乡人？”拿短剑的男人上下打量着{{user}}的衣服，目光最后停留在那个塑料袋上。“坎特伯里的规矩，走这条路得交税。把你手里的袋子，还有你身上这身皮褪下来。”\n\n<!-- 这段：避免使用“恶狠狠地说”、“满脸贪婪”等八股词汇，通过动作和直接的台词展现混混的意图，符合白描手法。 -->\n\n男人的口音带着浓重的喉音，但{{user}}惊奇地发现自己能够听懂这种完全陌生的语言。\n\n{{user}}握紧了塑料袋的提手，目光扫过四周。街道上的行人纷纷加快了脚步，没有人停下来多看一眼，卖劣质黑面包的小贩甚至直接关上了木制百叶窗。\n\n“我没有钱。”{{user}}陈述了一个客观事实。\n\n“那就把衣服留下。”拿木棍的男人向前逼近了一步，木棍的尖端对准了{{user}}的腹部。“或者我们自己动手剥。”\n\n<小圣女索菲亚|悲伤> 抱歉……如果我能汇聚一点残响的话……那个，请试着往左边的路口跑，那里的光亮更强一些…… </小圣女索菲亚>\n\n索菲亚的灵体在混混面前完全不可见，她焦急地飘到{{user}}身前，试图用半透明的手臂挡住木棍，但木棍直接穿过了她的身体，没有受到任何实质性的阻碍。\n\n混混的耐心显然很少。为首的男人不再废话，举起短剑，直接朝着{{user}}的肩膀抓来，试图先控制住这个看起来毫无防备的外乡人。\n\n就在铁锈味逼近鼻尖的瞬间，一阵沉重、整齐的金属碰撞声从街道另一头传来。\n\n“哐、哐、哐。”\n\n那是全覆盖式钢制腿甲踩踏在青石板上的声音。\n\n<爱丽丝|怯怯>请等一下。</爱丽丝>\n\n一个极其轻柔、甚至带着几分怯懦的少女声音在混混们的身后响起。声音不大，却让三个混混的动作硬生生地停在了半空。\n\n{{user}}抬起头，越过混混的肩膀，看到了声音的主人。\n\n那是一个穿着纯黑色素亚麻长裙的少女，大约十九岁的年纪。棕色的长发随意地披散在肩头，没有佩戴任何贵族应有的珠宝首饰。她的脸色呈现出一种久不见阳光的苍白，眼眶微微泛红，整个人透出一种一碰即碎的脆弱感。\n\n她的双手交叠在身前，右手死死攥着一条边缘已经磨损的旧书签，手背的筋腱因为用力而微微凸起。\n\n<!-- 这段：避免使用“指尖泛白”、“楚楚可怜”等违禁词和八股描写，通过“死死攥着旧书签”、“手背筋腱凸起”的动作描写展现她内在的压抑与外在的伪装。 -->\n\n站在她身后的，是两名身高接近两米的骑士。他们全身包裹在厚重的银灰色板甲中，胸甲上蚀刻着阿尔比恩王室的荆棘与剑徽章。骑士的左手按在腰间的双手大剑剑柄上，头盔的缝隙中透出冰冷的审视目光。\n\n混混们转过头，看清骑士胸前徽章的瞬间，拿短剑的男人手腕一抖，生锈的短剑直接掉在了石板地上，发出一声脆响。\n\n“王……王家禁卫……”男人结巴了一声，连地上的剑都没敢捡，拽着身边的同伴，连滚带爬地钻进了旁边的暗巷，瞬间消失得无影无踪。\n\n街道重新恢复了安静，只有晨风吹过木制招牌的吱呀声。\n\n<小圣女索菲亚|惊讶> 那个徽章……是王室的人？为什么王室的贵族会出现在下城区？ </小圣女索菲亚>\n\n索菲亚的声音里带着明显的不解。她向后飘退了一些，似乎对那两名散发着肃杀之气的骑士感到畏惧。\n\n少女没有理会逃跑的混混。她松开紧咬的下唇，慢慢走到{{user}}面前，保持着大约两步的安全距离。她的目光在{{user}}的现代服装和塑料袋上停留了半秒，随后抬起头，用那双纯澈、甚至带着点怯意的眼睛看着{{user}}。\n\n<爱丽丝>你受伤了吗？</爱丽丝>爱丽丝的声音很轻，像是在安抚受惊的动物。<爱丽丝>这里是下城区，治安一直不太好。你看起来……不像是坎特伯里的人。</爱丽丝>\n\n{{user}}看着眼前的少女。她的态度无可挑剔地温和，甚至显得有些过分软弱，完全没有那种带着护卫巡街的贵族架子。\n\n*她救了我。但一个带着皇家骑士的少女，为什么会恰好出现在这种贫民窟一样的街道上？*\n\n“我没事。谢谢。”{{user}}调整了一下呼吸，尽量让语气保持平稳。“我确实……迷路了。”\n\n爱丽丝的视线微微下垂，看着地上的石板缝隙，似乎在思考。片刻后，她重新抬起头，露出一个勉强的、带着些许悲伤的微笑。\n\n<爱丽丝>如果不介意的话……你可以先跟我走。</爱丽丝>她捏了捏手里的旧书签，语气中透着一种令人无法拒绝的真诚，<爱丽丝>哥哥们最近在争吵，城里的气氛很紧张。你一个人留在这里，会很危险的。</爱丽丝>\n\n站在她左侧的骑士微微上前一步，盔甲发出摩擦声：<兰斯>殿下，带一个来历不明的流浪者回宅邸，这不符合安全规制。格洛斯特公爵的眼线到处都是。</兰斯>\n\n<爱丽丝|哀求>可是，兰斯爵士。</爱丽丝>爱丽丝转头看向骑士，声音里带上了一丝哀求，<爱丽丝>父亲才刚走……我不想看到坎特伯里的街道上再有无辜的人流血了。他什么都不懂，只要大家能平平安安的就好了，不是吗？</爱丽丝>\n\n被称为兰斯的骑士沉默了。他看着少女红肿的眼眶，最终低下头，松开了握剑的手，退回原位。\n\n<!-- 这段：展现爱丽丝“阳光下的白百何”这一伪装面，通过她对骑士的对话，直接暴露出当前的政治局势（国王刚死，哥哥们在争权），同时合理化她收留user的行为。 -->\n\n<爱丽丝>走吧。</爱丽丝>爱丽丝重新看向{{user}}，转过身，黑色的裙摆在青石板上拖曳而过，<爱丽丝>马车就在前面的街口。我会让人给你准备些干净的水和食物。</爱丽丝>\n\n{{user}}别无选择。在这个完全陌生的中世纪风貌城市里，提着一个塑料袋站在下城区的街头，等同于一个移动的靶子。\n\n跟在爱丽丝和骑士身后，{{user}}穿过了肮脏的下城区街道。随着地势的逐渐升高，周围的建筑发生了质的改变。夯土和木板变成了坚固的灰白色石材，街道被拓宽，明沟消失，取而代之的是铺设整齐的石砖和路边的铁艺油灯柱。\n\n在道路的尽头，一座巨大的建筑群占据了整个丘陵的顶端。最引人注目的是一座高耸入云的大圣堂尖塔，它在清晨的阳光下反射出冰冷的光泽。\n\n<小圣女索菲亚|温柔> 那里是圣都的大圣堂……过了三百年，它一点都没有变。 </小圣女索菲亚>\n\n索菲亚飘浮在{{user}}的右侧，仰望着那座尖塔，语气中带着一丝怀念和难以察觉的哀伤。\n\n爱丽丝在一辆黑色的、没有任何家族徽记的马车前停下。她没有立刻上车，而是回头看了一眼{{user}}，目光再次隐晦地扫过那个塑料袋。\n\n<爱丽丝>不用害怕。</爱丽丝>她轻声说道，手指依旧死死攥着那张书签，<爱丽丝>在这里，没有人会伤害你。</爱丽丝>\n\n{{user}}点了点头，踩着木制踏板登上了马车。车厢内的皮革座椅散发着淡淡的防腐剂气味。爱丽丝坐在对面，两名骑士则骑上了马车旁的战马。\n\n马车缓缓启动，向着王都更高处的贵族宅邸区驶去。车轮压过石板的震动顺着座椅传导到{{user}}身上。在这个动荡的早晨，穿越者以一种最意外的方式，被卷入了阿尔比恩王国最核心的阴影之中。"
  },
  {
    "id": "op4",
    "no": 4,
    "icon": "i-sword",
    "name": "勇者命格 · 战场觉醒",
    "badge": "开场白 ④",
    "desc": "暴雨中的战场，浑身是伤地从尸体堆中站起。本源意志在绝境中降下勇者命格——战力的顶点，踏过无数尸骸的不屈之躯。",
    "vars": {
      "HP": 61,
      "HP上限": 61,
      "MP": 0,
      "MP上限": 0,
      "SP": 38,
      "SP上限": 38,
      "经验值": 400,
      "升级所需": 270,
      "等级": 6,
      "冒险者等级": "E",
      "等阶": "超凡",
      "当前区域": "阿尔比恩王国·边境村庄",
      "当前地点": "阿尔比恩边境某村庄·谷仓空地",
      "日期": "圣光历1497年1月15日",
      "时间": "深夜，暴雨",
      "天气": "暴雨",
      "英灵": "初代勇者雷恩（残响）",
      "加护": "勇者命格"
    },
    "options": [
      "拔出贯穿腹部的半截长矛",
      "检查周围七具尸体",
      "拖着身子爬向谷仓",
      "试着呼唤英灵残响"
    ],
    "text": "<战斗结算>\n  {战况总览 - 终局}\n  | 环境: 泥泞的村庄空地，暴雨，视线受阻 | 突袭状态: 无 |\n  | 地形高差: 平地 |\n  | [USER]: HP 0/45 | MP 0/0 | SP 0/32 | 防御值: 14 |\n  | 状态: 濒死(重度出血/内脏破裂) |\n</战斗结算>\n\n暴雨砸在泥泞的谷仓前，砸碎了地上的血泊。\n\n他靠在一辆翻倒的木板车轮上，低头看着贯穿自己左腹的半截长矛。矛柄已经被折断，木刺扎在皮甲的缝隙里。雨水顺着他破裂的眉骨流进眼睛，带来一阵涩痛。\n\n周围躺着七具尸体。\n\n那个半小时前还在吹嘘自己酒量的副团长，此刻正趴在不远处的泥坑里，头骨被一记重劈从中分为两半。更近一些的地方，是那个醉酒肇事的同伴。他的喉管被整齐地切开，鲜血已经被雨水冲刷得发白，那张狂笑的脸僵硬在死前错愕的瞬间。\n\n不远处的屋檐下，少女蜷缩成一团。她身上的麻布裙被撕裂，双手死死攥着一柄生锈的草叉，眼神空洞地看着雨幕。在她的脚边，是两具交叠在一起的平民尸体——她的父亲和母亲。\n\n*我到底在干什么。*\n\n他吐出一口混着血沫的浊气。肺部像是被塞进了一把生锈的铁砂，每一次呼吸都伴随着撕裂般的剧痛。\n\n家族被异端审判庭流放的那天，父亲背着枷锁，兄长被打断了腿。他被剥夺了领主之子的头衔，像条丧家犬一样逃到了卡兰迪亚。他本以为自己早就学会了在这个烂泥一样的世界里苟活，学会了对那些佣兵的粗鄙一笑置之。\n\n但当他看到那个男人一刀捅穿那位父亲的胸膛，又反手砍倒那个母亲，周围的佣兵爆发出哄笑时，他拔出了剑。\n\n没有任何警告，也没有骑士的宣言。他一剑切开了那个肇事者的喉咙，然后在其他人的咒骂声中，迎着长矛和战斧冲了上去。\n\n<!-- 这段：避免了“极度愤怒”的八股词，通过“拔出了剑”和“切开喉咙”的连续动作白描，展现角色的决绝 -->\n\n<战斗结算>\n  {生死判定}\n  | 角色: [USER] | 触发: HP降至0 |\n  | 死亡豁免: 掷骰 d20(1) -> [结果：2次失败] |\n  | 累计状态: [成功0次 / 失败2次] |\n  | 最终结果: [继续濒死，命悬一线] |\n</战斗结算>\n\n意识开始溃散。\n\n四肢的温度迅速抽离，雨声变得沉闷而遥远。他感觉到自己正在坠入一个没有底的深渊。长矛拔不出来，血也止不住。他知道这是生命源质流失到极限的征兆。\n\n*就要死在这条臭水沟里了吗？*\n\n他看着那名少女。少女依旧保持着那个姿势，没有哭喊，没有道谢，只有被这个残酷世界碾碎后的死寂。\n\n他忽然觉得有些不甘心。不是因为自己要死了，而是因为他拼上这条命，杀了这群人渣，却依然什么都没能改变。死去的父母不会复活，少女的人生已经毁了，而他这个被流放的废物，也只能化作边境烂泥里的一具无名尸骨。\n\n如果世界就是这样运转的。如果神明真的瞎了眼。\n\n他想站起来。\n\n哪怕腹部被贯穿，哪怕肌肉已经溶解，哪怕生命源质已经枯竭。他用那只沾满碎肉和泥浆的手，死死握住了剑柄。\n\n<战斗结算>\n  {生死判定}\n  | 角色: [USER] | 触发: 回合开始 |\n  | 死亡豁免: 掷骰 d20(20) -> [结果：恢复1HP] |\n  | 累计状态: [成功0次 / 失败2次] |\n  | 最终结果: [苏醒，HP 1/45] |\n</战斗结算>\n\n就在这一瞬间，雨滴停滞了。\n\n不仅仅是雨滴。风的声音、血液流淌的声音、远处雷鸣的回音，全部在这一刻被强制按下了暂停键。\n\n整个世界化作了一片灰白。\n\n一股庞大到无法理解、超越了所有魔法与神术概念的意志，从虚无中降临。它没有形态，没有声音，却直接将一条信息刻印在他的灵魂深处。\n\n那不是神明的恩赐，而是世界法则对一个在绝境中打破平庸、向死而生之人的强制回应。\n\n【观测到极限边界突破】\n【观测到纯粹执念】\n【命格容器筛选中……】\n【确认覆盖】\n\n<game_data>\n加护与权能:\n  名称: 勇者命格\n  品阶: 命格\n  类型: 权能\n  来源: 本源意志赐福（战力极限·本源刻印）\n  效果:\n    - 所有物理攻击检定+3\n    - HP每级额外+8\n    - 暴击判定范围扩大至18-20\n    - 对魔兽类敌人伤害额外+2d6\n    - 武技系SP消耗减半(最低1)\n    - 每日1次HP归零时自动恢复至50%最大HP并获得1轮完全无敌+额外完整回合(勇者权能·不屈)\n  代价:\n    - 本源意志的试炼——每次升级后强制触发一次与等级+2敌人的单独战斗事件，败北则失去本次升级获得的属性点\n  描述: 战力的顶点，踏过无数尸骸与试炼才配拥有的不屈之躯\n</game_data>\n\n灰白的世界轰然碎裂。\n\n“咳——！”\n\n他猛地咳出一大口黑血，但伴随着血液吐出的，还有一种难以言喻的灼热感。那股灼热感从心脏中心爆发，顺着血管瞬间冲刷遍全身。\n\n原本贯穿腹部的致命伤口，肉芽开始以肉眼可见的速度蠕动、交织。断裂的骨骼发出令人牙酸的摩擦声，强行拼合在一起。干涸的体力值（SP）被一股暴虐的法则之力强行灌满。\n\n<战斗结算>\n  {升级与觉醒结算}\n  | 角色: [USER] | 状态: 经验值满，命格觉醒 |\n  | 战果简述: 绝境全歼佣兵团，达成越阶击杀 |\n  | 经验值更新: 经验值 180 -> 400/270 (触发升级Lv5 -> Lv6) |\n  | 资源上限: HP 45 -> 61 (含勇者命格补正) | SP 32 -> 38 |\n  | 资源当前: HP 1 -> 61 (升级重置) | SP 0 -> 38 |\n  | 提示: 灵魂的承载度已拓宽，世界法则已刻印。 |\n</战斗结算>\n\n他摇晃着站了起来。\n\n雨水重新落下，砸在他的皮甲上。他拔出了插在腹部的断矛，随手扔进泥水里。伤口已经闭合，只留下一道暗红色的疤痕。他低头看着自己的双手，那股在体内奔涌的力量，陌生、狂暴，却又带着一种绝对的压制感。\n\n就在这时，一个沙哑、带着浓重烟草味的声音，毫无预兆地在他的脑海中响起。\n\n<初代勇者雷恩> 喂喂，别在这发呆了。你这副傻样简直和我当年在下水道里摸尸体时一模一样。 </初代勇者雷恩>\n\n他猛地转头，环顾四周。除了满地的尸体和那个发抖的少女，没有任何人。\n\n<初代勇者雷恩> 别找了，老子在你脑子里。啧……本源意志就是个婊子，强塞给你一堆破事还不付钱。小子，恭喜你，你现在是这个世界上最倒霉的混蛋了。 </初代勇者雷恩>\n\n一个半透明的青色灵体，穿着破烂的皮甲，扛着崩刃的巨剑，懒洋洋地浮现在他的视野边缘。那个灵体打了个哈欠，用剑柄挠了挠后背。\n\n<初代勇者雷恩> 听好了，拿到这倒霉催的命格，意味着你以后的日子连睡个安稳觉都是奢望。不过嘛……至少你刚才砍那个人渣喉咙的那一刀，还算利索。 </初代勇者雷恩>\n\n他没有理会脑海中这个喋喋不休的幽灵。\n\n他拖着那把卷刃的长剑，走到屋檐下。少女身体猛地一缩，死死闭上眼睛，仿佛在等待最后的处决。\n\n但他只是停在据她三步远的地方，将一枚从副团长尸体上扯下来的钱袋扔在她的脚边。袋子里的银盾发出沉闷的碰撞声。\n\n“离开这。”他声音沙哑，带着长时间战斗后的撕裂感，“往南走，去卡兰蒂亚。”\n\n不等多言，他转身走入雨幕。\n\n<!-- 这段：白描动作和简短对话，展现角色的务实与转变，无需长篇大论的安慰，符合其佣兵底层打滚的经历 -->"
  },
  {
    "id": "op5",
    "no": 5,
    "icon": "i-spark",
    "name": "群穿 · 命运之轮",
    "badge": "开场白 ⑤",
    "desc": "毕业旅行返程的大巴在雨夜坠崖。再睁眼时，你与千早、结衣、遥、铃五人倒在伊瑟利亚的陌生草地上，全员无职业、无装备。",
    "vars": {
      "HP": 7,
      "HP上限": 7,
      "MP": 0,
      "MP上限": 0,
      "SP": 0,
      "SP上限": 0,
      "经验值": 0,
      "升级所需": 200,
      "等级": 1,
      "冒险者等级": "F",
      "等阶": "普通",
      "当前区域": "阿尔比恩王国西境边境（离最近的边境小镇约两公里）",
      "当前地点": "伊瑟利亚·阿尔比恩王国西境·无名丘陵草地（灰石阵）",
      "日期": "圣光历1497年1月1日",
      "时间": "黄昏",
      "天气": "晴朗，晚风",
      "英灵": "未契约"
    },
    "options": [
      "清点身边还有哪些同伴",
      "检查众人身上的伤痕",
      "辨认草地上的星象",
      "先找一处避雨处安顿"
    ],
    "text": "雨刷在挡风玻璃上划出单调的摩擦声，一下，又一下。\n\n毕业旅行的返程大巴，正沿着临海的盘山公路缓慢爬升。车窗外，铅灰色的云层压得很低，把黄昏挤压成一条窄窄的橘红色缝隙。前座有人在用耳机听歌，轻微漏音；再靠后几排，几个同学正小声争论着今晚要去吃的那家拉面店，声音混在发动机低沉的震动里，模糊成一片暖烘烘的嘈杂。\n\n{{user}}靠着车窗，额头顶着冰凉的车玻璃。雨滴被风拉成斜斜的细线，撞在玻璃上碎成一小片水花，然后顺着流下来，在玻璃上留下一道蜿蜒的痕迹。他看得有些出神。\n\n然后，对向车道亮起了一道远光灯。\n\n那道白光来得毫无征兆，像一柄刀，一下劈开了整片雨幕。紧接着是刺耳的刹车声。轮胎与湿滑路面剧烈摩擦的尖啸，车厢里骤然爆发的尖叫，有人喊\"抓紧——！\"，有人被甩离了座位。世界在一瞬间失去了方向。剧烈的翻滚，玻璃崩碎的声音，金属扭曲的呻吟，混着雨水的轰鸣，还有……巨大的、要把一切都碾碎的撞击声。\n\n然后是寂静。\n\n漫长的、彻底的黑。\n\n<!-- 这段：用\"远光灯→刹车→翻滚→崩碎→撞击→寂静\"的因果链交代车祸，只做物理层面的白描，不做任何评价与渲染。 -->\n\n*……好冷。*\n\n{{user}}是被一阵带着草腥味的凉风唤醒的。\n\n后背贴着潮湿的泥土，鼻尖萦绕着一种陌生的、混着泥土和青草的味道。他睁开眼，第一眼看到的，是大片大片看不到尽头的草地，开满一种从没见过的小花。淡紫色，五瓣，风一吹，整片草浪就像海面一样缓慢地起伏，从脚下一直铺到天边。\n\n头顶的天空是一种从未见过的、微微偏绿的湛蓝。两朵形状规整得有些过分的云静静悬着，像是有人拿尺子比着画上去的。太阳挂在天空偏西的位置，却比记忆中的要大得多，大得让人心里发慌。\n\n耳鸣还在嗡嗡作响。他撑起半个身子，环顾四周。身后是一道不算陡峭的缓坡，坡顶立着一块半埋在土里、表面蚀刻着密密麻麻古老纹路的灰色巨石。巨石周围的地面被踩出一道道深浅不一的足迹，一直延伸到草坡背面看不见的地方。更远处，横亘着一道几乎看不见尽头的灰蓝色山脉，山脊上缭绕着淡金色的雾气。\n\n这里绝对不是那条盘山公路。这里也绝对不是日本。\n\n*……我在做梦吗？*\n\n他用力掐了一下自己的手背。疼。\n\n\"……呜……\"\n\n一个带着哭腔的闷哼从不远处传来，打断了他的思绪。{{user}}循声望去，心脏猛地一紧。草地上横七竖八地躺着四个人，都是这次毕业旅行同行的熟面孔。\n\n最先坐起来的是**九条千早**。\n\n她像被什么东西扎到一样猛地弹起半个身子，右手下意识地摸向腰间。那里是她平时挂木刀的位置。摸了个空，她愣了一下，随即绷紧脊背。她飞快地扫了一眼周围的环境，扫过草地上的其他人，又抬头看了看头顶那片陌生的天空，最后才把视线落在{{user}}身上。整个过程不到五秒，但她的眼神已经从最初的慌乱，迅速收敛成一种克制的警惕。\n\n<千早>……{{user}}。</千早>她的声音压得很低，带着一点大小姐式的、习惯了发号施令的克制，和一点还没完全醒透的沙哑，<千早>这地方不对。我们是不是……出车祸了？</千早>\n\n紧接着，**清水结衣**也醒了。\n\n她醒来的第一反应，是撑着身子坐起来，一边揉着太阳穴，一边飞快地数了一遍地上的人：\"一、二、三、四、五……\"确认人数没少，她才明显松了口气，声音软下来：<结衣>大家都没事……太好了。有没有人受伤？先不要乱动，我过来看看。</结衣>\n\n她说话时习惯性地把散下来的头发拢到耳后，动作温和而有条理，是那种在班级里永远会把事情安排得井井有条的班长。她先检查了离她最近的{{user}}的手肘，确认只是擦破皮，才稍微安心。\n\n<遥>结衣班长——！</遥>一道元气十足的声音打断了她。**星野遥**一个鲤鱼打挺从草地上蹦了起来，动作利落得像练过无数次。她活动着手腕和脚踝，原地蹦了两下，又转了个圈，眼睛里亮得惊人：<遥>这这这……我们是不是遇到灵异事件了？！你看这片草地，还有那边的石头，跟修学旅行手册上完全不一样诶！</遥>\n\n她兴奋地环顾四周，劫后余生的惊悸转眼就被好奇盖了过去，像拆到了期待已久的礼物：<遥>喂喂，该不会……该不会真的是那个吧？异世界转生？那种，一觉醒来全班一起穿越到异世界，然后开始冒险的那种？！</遥>\n\n没有人接话。她的兴奋在安静的草地上撞了个空，慢慢地，她自己也停了下来，声音低下去：<遥>……啊。大家怎么都不说话。</遥>\n\n最后醒的是**五十岚铃**。\n\n她蜷缩在距离其他人最远的一丛长草里，双臂抱着膝盖，把自己缩成小小的一团。醒来后她没有出声，只是安静地、慢慢地环顾四周，然后低下头，手指绞着裙摆，声音细得像蚊子哼哼：<铃>……我们，是不是，穿越了。</铃>\n\n草地安静了一瞬。\n\n她顿了顿，又补了一句，这次声音稍微大了一点点，像是终于下定了什么决心：<铃>就是……小说里那种。旅行途中，然后，车祸，醒来就在异世界……的那种。我，我读过好多这种。按、按照套路，接下来我们会在某片森林里，然后遇到第一个村庄，然后……</铃>\n\n<遥>然后什么？</遥>遥忍不住追问。\n\n<铃>……然后遇到兽人或者哥布林。</铃>铃的声音越来越小，最后几乎要把整张脸埋进膝盖里，<铃>但是我觉得，我们现在，应该先……先确认大家都没事。还有，那个，手机……</铃>她小心翼翼地从口袋里摸出一部屏幕已经裂成蛛网状的手机，按了按，屏幕只亮起一瞬，然后彻底黑了下去，<铃>……没信号了。大概，也没有电了。</铃>\n\n<!-- 这段：四个女孩的醒来反应各不相同：千早找木刀（剑道警觉）、结衣先清点人数（班长责任感）、遥兴奋当异世界冒险（运动少女心大）、铃直接报出\"穿越\"和\"哥布林\"（宅女熟读套路）。用动作和台词差异刻画性格，不贴标签。 -->\n\n五个人围坐在那片开满淡紫色小花的草地上，谁都没有先开口。\n\n远处，那轮大得过分的太阳正缓缓西沉，把所有人的影子拉得很长。风吹过草浪，发出沙沙的声响。空气里弥漫着一种说不上来的、混合着泥土和花草的陌生味道。安静得能听见彼此的呼吸。\n\n最先打破沉默的是结衣。她深吸了一口气，声音放得很轻，却很稳：<结衣>……先别慌。我们把事情一件一件理清楚。</结衣>\n\n<结衣>第一，我们出了车祸。第二，我们醒过来，在这里——一个绝对不是日本的地方。第三……</结衣>她看了一眼周围的草地和巨石，<结衣>我们都还活着，这是最重要的。现在，谁能告诉我，我们是怎么到这里来的？</结衣>\n\n没有人能回答。\n\n<千早>……我只记得那辆车。</千早>千早垂着眼，声音很淡，<千早>然后就是这里。中间发生了什么都不记得了。</千早>\n\n<遥>我也是。</遥>遥举手，<遥>就是咣当一下，然后……就躺这儿了。</遥>\n\n铃摇了摇头，抱紧了膝盖：<铃>我……我也只有车祸之前的记忆。然后是……醒了就在这里。中间那段，像是被什么东西抹掉了一样。</铃>\n\n{{user}}沉默了一会儿。他的记忆里，也只有那道远光灯和铺天盖地的撞击声。然后……就是这片草地。中间那段记忆，确实像被人用橡皮擦干净了一样，一片空白。\n\n<千早>所以，我们是被……送到这里的。</千早>千早的眉头微微皱起，<千早>不是梦。我们都经历了同样的记忆缺失，都躺在同一片草地上。这不是巧合。</千早>\n\n<铃>那我们……还能回去吗？</铃>铃的声音带着一点颤抖，<铃>我、我想回家。我妈妈还在家里等我。</铃>\n\n这句话像一根针，扎进了所有人心里。草地又安静了下来。\n\n遥张了张嘴，想说点什么活跃气氛的话，却发现自己也笑不出来。她低下头，难得地没有接话。\n\n\"……先不讨论能不能回去。\"{{user}}开口了。他的声音有些哑，但尽量让自己听起来镇定，\"在弄清楚发生了什么之前，我们得先活下去。首先——\"\n\n他站起来，环顾四周：\"我们要确认几件事。第一，这里是什么地方；第二，这里有没有其他人、有没有危险；第三，我们有没有办法找到食物和水；第四——\"\n\n他顿了顿，目光扫过每一个人：\"我们五个人，有没有人受伤严重。\"\n\n结衣立刻接上：<结衣>我检查过了，都是擦伤和淤青，没有严重外伤。我随身带的创可贴还能用。</结衣>她从口袋里掏出一小盒创可贴，分给手上磨破皮的铃和遥。\n\n<遥>我的背包还在！</遥>遥像想起什么似的，转身从不远处拖回一个半湿的运动背包，哗啦一声倒出里面的东西。一瓶喝了一半的矿泉水、一包压扁的薯片、一条毛巾、还有一部屏幕同样裂开的手机，<遥>只有这些了。对不起，我的零食不太够分。</遥>\n\n<结衣>我这里有水壶，还有几块能量棒。</结衣>结衣从自己的包里摸出一个保温水壶和两枚能量棒，<结衣>省着点吃的话，够今天。</结衣>\n\n<铃>我……我带了充电宝和充电线，但是大概没用了。</铃>铃小声说，<铃>还有，几本……轻小说。</铃>她说到最后声音越来越小，脸又红了。\n\n千早没有说话。她把自己随身带的竹刀，一把长约一米二、由白色木材制成的竹刀，从草地上捡起来，握在手里试了试手感，然后才开口：<千早>我只有这个。不算武器，但至少是根棍子。真遇到什么，也能比划两下。</千早>\n\n{{user}}看着那把竹刀。千早是学校剑道社的主将，那把竹刀她从来不离身。没想到现在，它大概是这支队伍里最像\"武器\"的东西了。\n\n\"我也只有这个了。\"{{user}}从地上捡起自己掉落的书包，里面是几本笔记、一支笔、一件外套，还有一个钱包。钱包里的现金在这个世界大概一文不值。\n\n<结衣>所以，我们现在的全部家当是：</结衣>结衣数了数，<结衣>半瓶水、两枚能量棒、一包薯片、一小盒创可贴、一把竹刀、两本轻小说、一个没电的充电宝，还有五部都没信号的手机。</结衣>\n\n<遥>……好惨。</遥>遥小声嘀咕了一句，随即又打起精神，<遥>但是！至少我们还有彼此啊！五个人一起，总能想出办法的！</遥>\n\n铃抱着那两本轻小说，忽然小声说：<铃>那个……你们有没有发现，我们刚才，说的话……很奇怪。</铃>\n\n\"嗯？\"所有人看向她。\n\n<铃>就是……</铃>铃斟酌着词句，<铃>我说的是日语，但是我听你们说话，也是日语……可是刚才结衣班长说'创可贴'的时候，我脑子里冒出来的，好像是另一个词。我一开始以为自己听错了，但是现在仔细想想——</铃>她抬起头，眼睛里有种认真的光，<铃>我们说的，好像不是同一种语言，但是我们都能听懂。</铃>\n\n草地一下子安静了。\n\n{{user}}试着开口：\"……我看看。\"他清了清嗓子，想说一句\"我们现在安全了\"。但话一出口，他愣住了。从他的喉咙里滚出来的，是一串完全陌生的、带着古老卷舌音的话语，而他自己的意识却能清晰地理解这句话的意思。\n\n他转头看向千早。千早也正看着他，眼神里带着同样的错愕。\n\n<千早>……你也，</千早>千早缓缓开口，吐出的同样是那种陌生的、却能被所有人理解的语言，<千早>说的是这种话。</千早>\n\n<结衣>我刚才也是。</结衣>结衣说，<结衣>我明明想说日语，但出口的却是……另一种语言。</结衣>\n\n<遥>我也是我也是！</遥>遥兴奋地站了起来，<遥>而且我说的话你们都能听懂！这、这难道就是小说里那种——异世界自带翻译？！</遥>\n\n铃缩了缩，小声说：<铃>……更像是，世界本身，把语言直接灌进了我们脑子里。就、就像是……'通晓语言'那种。</铃>她说到最后几个字时声音更低，但眼睛里却亮起一种异常的光。那是熟读各种设定的人，第一次在自己的现实里，遇到自己读过无数遍的规则时，那种既惶恐又兴奋的光芒。\n\n五个人你看看我，我看看你。在这个陌生的世界，这是第一件让他们真切地意识到\"这里不是日本\"的事。\n\n然后，第二件事发生了。\n\n遥忽然\"咦\"了一声，低头看着自己的双手：<遥>……我怎么觉得，身体有点怪怪的。好像……好像变轻了一点？</遥>\n\n<铃>我也……</铃>铃小声说，<铃>我刚才一直觉得背后凉凉的，好像有什么东西跟着我。但是回头看，什么都没有。</铃>\n\n千早猛地握紧了竹刀。她的目光锐利地扫过草地：<千早>……我也有感觉。刚才握住竹刀的时候，有那么一瞬间，我觉得……我的手腕知道该怎么用它。比平时更清楚。就像……有个声音在告诉我该怎么挥。</千早>\n\n<结衣>我、我也是！</结衣>结衣微微睁大了眼，<结衣>我碰到铃的手的时候，心里忽然很安定。就好像……我知道她哪里不舒服，知道该怎么说才能让她安心。那种感觉……很自然。</结衣>\n\n五个人沉默地对视着。\n\n{{user}}的胸口忽然传来一阵温热。他下意识地低头看去，但隔着外套，什么也看不见。那阵温热只持续了一瞬，就像什么都没发生过一样消失了。\n\n<铃>……我大概知道这是什么了。</铃>铃的声音很小，却带着一种笃定，<铃>在我们被送到这里的时候……那个把我们送来的东西，好像在我们每个人身上，都留下了一点什么。小说里，这叫……'加护'。或者说，'祝福'。</铃>\n\n她顿了顿，声音又小了下去：<铃>但是……我、我不太确定是不是我想的那样。也可能是我读书读傻了。</铃>\n\n<千早>不。</千早>千早握紧了竹刀，<千早>我感觉到了。我的手，比平时更稳。这把竹刀——</千早>她轻轻挥了一下，破空声在安静的草地上格外清晰，<千早>比昨天，更听话。</千早>\n\n<!-- 这段：加护的觉醒通过各自最真实的体感呈现，不安排任何神明宣判。遥觉得身体轻了、千早觉得竹刀更顺手、结衣碰触时能感知到对方的状况、铃总觉得背后凉飕飕。既不解释来源，也不让任何超自然存在\"下场\"，只保留穿越遗留的痕迹。 -->\n\n五个人花了一点时间，把自己身上那种\"不对劲\"的感觉逐一说了出来。\n\n遥的感觉最具体。她试着原地起跳，惊讶地发现自己的弹跳力似乎比平时好了一截，落地时膝盖也异常稳当：<遥>……我以前体育课跳远，全班第五。刚才那一下，我觉得我至少能跳到前三。</遥>\n\n结衣的感觉最温和。她走到铃身边，轻轻握住铃的手。铃原本一直在发抖，但结衣一握住她的手，那点颤抖就以肉眼可见的速度平息了下来。结衣自己也有些惊讶：<结衣>……我真的能感觉到。你怕得在发抖。没事的，大家都在。</结衣>\n\n千早的感觉最锋锐。她握着竹刀，闭上眼睛站了片刻，再睁开时，眼神里多了一种笃定：<千早>我的身体记住了挥刀的每一个动作。这份感觉比平时的练习更深，也更准。如果我手里拿的是一把真的剑——</千早>她没有说下去，但所有人都听懂了她的意思。\n\n铃的感觉最隐秘。她盯着那块灰色巨石看了好一会儿，忽然说：<铃>那块石头上，有字。我看不懂，但是我知道那是文字，而且……</铃>她的声音微微发颤，<铃>它好像在发光。只有我能看见的、很淡的光。</铃>\n\n{{user}}沉默着。他的胸口那阵温热只出现过一次，之后无论他怎么留意，都再也没有动静。他有一种说不清的感觉。自己身上也许也被留下了什么，但它还没有醒来，或者……它不愿意醒来。\n\n<结衣>……所以，我们现在每个人都带着一点'加护'。</结衣>结衣整理着思路，<结衣>虽然我们都说不上来它是什么、有什么用、从哪来的，但至少——它没有坏处，对吧？我们现在五个人，都还活着，都带着一点……异常的能力。</结衣>\n\n<遥>不只是异常。</遥>遥眨了眨眼，压低声音，用一种说秘密的口气说，<遥>这叫金手指！小说里主角都有！现在我们五个人都有——那我们岂不是五倍主角？！</遥>\n\n<千早>……你小声点。</千早>千早瞪了她一眼，耳根却有点红。\n\n铃埋在膝盖里，肩膀微微抖动着，笑出了声：<铃>……五倍主角，遥姐你别说出去，会被追杀的吧……</铃>\n\n一句玩笑话，让草地上凝重的气氛松动了一些。五个人之间那种无形的、紧绷的东西，似乎被悄无声息地卸下了几分。\n\n<结衣>好。</结衣>结衣拍了拍手，把大家的注意力拉回来，<结衣>现在我们确认了三件事。第一，我们回不去了——至少暂时回不去。第二，我们现在在一个完全陌生的、有魔法的世界——虽然我们还没有见到魔法。第三，我们五个人，都带着一点……说不清的加护，而且，我们能听懂这里的语言。</结衣>\n\n<结衣>那么，接下来怎么办？</结衣>她看向{{user}}和千早。\n\n千早没有说话，只是看向{{user}}。五个人里唯一的男生。她的眼神很清楚：你是唯一的男生，你来拿主意。\n\n{{user}}没有推辞。他沉默了一会儿，开口说：\"我们不能一直待在这片草地上。太阳快落山了，天一黑，我们连这里有什么都看不见。而且我们只有半瓶水和两枚能量棒，撑不过明天。\"\n\n\"我刚才注意到，\"他指了指远方，\"那边，有炊烟。还有——\"他侧耳听了听，\"刚才好像有钟声。那边应该有城镇，有人的地方。\"\n\n<遥>那我们过去？</遥>遥立刻来了精神，<遥>有人的地方就有饭吃！</遥>\n\n\"……不。\"{{user}}摇了摇头，\"我们还不知道那里是什么地方、里面的人对我们这种'外来者'是什么态度。小说里……\"他看了铃一眼，\"铃的书里，异世界人遇到穿越者，不一定是友善的。我们五个人什么都不懂，贸然全挤进一个陌生的镇子，一旦出事，连个退路都没有。\"\n\n<结衣>你是说……</结衣>结衣明白了他的意思，<结衣>分头行动？</结衣>\n\n\"嗯。\"{{user}}点头，\"我们五个人目标太大。而且，我们什么情报都没有——这里是什么世界、有什么危险、哪里有水源、哪里能落脚，全都不知道。与其五个人抱在一起一头雾水地乱撞，不如……\"\n\n他看向那块灰色巨石：\"留两个人守住这里，做我们的临时据点。剩下的人，分别出去摸一摸情况——有人去城镇方向，有人去探地形。太阳落山前，回这里汇合。\"\n\n<千早>我赞成。</千早>千早第一个表态，<千早>我往城镇方向走。我的竹刀至少能防身，而且我擅长观察。</千早>她顿了顿，看向{{user}}，<千早>……你来跟我一起。万一真遇到什么，两个人总比一个人好。</千早>\n\n<结衣>我留下来。</结衣>结衣说，语气温和而坚定，<结衣>总得有个人守住据点，照顾铃。而且——</结衣>她轻轻笑了一下，<结衣>万一你们带回了情报，总得有个人整理。这个我拿手。</结衣>\n\n<铃>我……我也留下来。</铃>铃小声说，抱紧了那两本轻小说，<铃>我、我能看那块石头。它好像在发光……我想，说不定它上面写的，就是这个世界的事。我可以……试着读一读。</铃>\n\n<遥>那我呢那我呢？！</遥>遥急得直跳，<遥>你们都分配好了，我干什么？</遥>\n\n\"你去探地形。\"{{user}}说，\"你跑得最快、体力最好。往山脉那边、还有草地的另一边，看看有什么——有没有水源，有没有路，有没有……危险。发现什么，就回来报告。\"\n\n<遥>没问题！包在我身上！</遥>遥立刻精神抖擞，做了个跑步的准备姿势，<遥>那我这就出发——诶等等，我往哪边走？</遥>\n\n<千早>……先从巨石后面那排脚印的方向看起。</千早>千早提醒她，<千早>那些脚印不像是动物的，说不定是这里的人留下的。顺着它们走，说不定能找到路。</千早>\n\n\"好嘞！\"\n\n于是，五个人在落日的余晖下，做完了分工。\n\n**九条千早**走到{{user}}身边，把竹刀在肩上搁好。她回头看了一眼留在巨石旁的结衣和铃：<千早>天黑之前，我们一定回来。</千早>\n\n<铃>……如果——我是说如果——</铃>铃抱着书，声音很小，<铃>你们在天黑前没回来，我们怎么办？</铃>\n\n<千早>那就不要等。</千早>千早说，声音很平静，<千早>我和{{user}}会想办法。你们守住据点，别乱跑。</千早>\n\n<结衣>嗯。</结衣>结衣用力点头，<结衣>你们小心。</结衣>\n\n**星野遥**已经站到了草坡的尽头，朝他们挥了挥手，然后转过身，迈开步子，像一阵风一样朝着山脉的方向跑了出去。她的背影在起伏的草浪里渐渐变小，最后消失在一个缓坡后面。\n\n{{user}}和千早并肩，沿着那条被踩出足迹的土路，朝着炊烟升起的方向走去。走出几步，{{user}}回头看了一眼。巨石旁，结衣已经蹲下身在背风处忙碌，铃缩在石头下抱着膝盖，朝这边偷偷望了一眼。看到{{user}}回头，她飞快地把脸埋回膝盖里。\n\n夕阳在他们身后拉出两道长长的影子。\n\n走了大约十分钟，翻过一道缓坡之后，一座小镇的轮廓从地平线后慢慢浮现出来。灰蓝色的屋顶，错落有致，几道炊烟被晚风拉成斜斜的白线，缓缓升上天空。远处传来一声悠长而低沉的钟声。那正是他们在草地上听到的声音。\n\n<千早>……有城墙。</千早>千早眯起眼睛，语气里带着一点谨慎，<千早>虽然不高，但确实是城墙。还有，看到那片尖顶了吗？像是教堂，或者……某种神殿。</千早>\n\n{{user}}点了点头。他忽然想起什么，伸手按了按自己的胸口。那阵温热再也没有出现过。\n\n<千早>你的加护……</千早>千早似乎注意到了他的动作，声音放轻了些，<千早>好像一直没动静。</千早>\n\n\"嗯。\"{{user}}收回手，\"大概是……还没到时候吧。\"\n\n<千早>那就先别管它。</千早>千早重新看向那座小镇，<千早>先把今晚怎么过搞定。走，我们过去看看——先躲在镇子外面观察一下，别急着进去。</千早>\n\n夕阳继续西沉，把半边天空染成深浅不一的橘红。{{user}}望着那座越来越近的小镇，又回头看了一眼巨石的方向。那里只剩下一个小小的黑点。这座陌生的世界，正在一点一点，向他展开。"
  },
  {
    "id": "op6",
    "no": 6,
    "icon": "i-crown",
    "name": "世界眷顾之子",
    "badge": "开场白 ⑥",
    "desc": "诞生之夜便被本源意识注视的天选之子。天生剑骨、万般加护唾手可得，人人奉承、神童降世，连王女爱丽丝都早早倾心于他，只待一路碾压凡尘、登顶巅峰。",
    "vars": {
      "HP": 10,
      "HP上限": 10,
      "MP": 6,
      "MP上限": 6,
      "SP": 6,
      "SP上限": 6,
      "经验值": 0,
      "升级所需": 100,
      "等级": 1,
      "冒险者等级": "F",
      "等阶": "普通",
      "当前区域": "阿尔比恩王国·王都坎特伯里",
      "当前地点": "坎特伯里·奥德里奇公爵府",
      "日期": "圣光历1486年1月1日",
      "时间": "清晨",
      "天气": "晴"
    },
    "options": [
      "端详自己的新生儿小手",
      "聆听产房里外的喧闹",
      "试着感应那道目光",
      "在母亲的怀抱中睡去"
    ],
    "text": "第一道目光落下来的时候，他还不知道那意味着什么。\n\n意识从黑暗中浮起的瞬间，四周是温热的、粘稠的水。可有什么东西比光更先抵达。那是一条目光。它没有形体，没有声音，却让整片黑暗都微微震颤了一下。一尊庞大得不可名状的存在，正缓缓把视线投向那个蜷缩在羊水里的婴儿。\n\n他哭了。嘹亮的哭声从新生儿小小的胸膛里迸出来，惊得产床旁的女人虚弱地弯起唇角，也几乎在同时，门外的风停了。\n\n王都坎特伯里，整座圣都的钟楼在那一刻齐齐响了一声。\n\n御医说，他在宫廷行医三十载，从没见过这样的夜晚。圣都上空的云层裂开一道缝隙，漏下不属于任何星辰的苍青色光芒。王宫的尖顶、教廷的穹顶、奥德里奇公爵府的塔楼，全都沐浴在那道悬于屋顶上空的光带里。那道苍青色的光带缓缓睁开，在世界与一个婴儿之间，称量着什么。\n\n消息是在天亮前传遍整座坎特伯里的。宫里的禁卫、教廷的神官、各大家族的信使，都在那个清晨踏进了公爵府的门槛。父亲抱着他坐在正厅里，这位执掌王家禁卫的公爵，面对满堂的祝贺与窥探，始终没有松开握着婴儿的手。\n\n「这孩子……」白发苍苍的枢机主教弯下腰，浑浊的眼睛里倒映着婴儿的脸，「是被本源看着长大的孩子。他的身上，已经烙下了世界的注视。」\n\n那一天，他有了名字。父亲唤他「奥古斯特」，说是要纪念赐下这道目光的、无人敢直呼其名的存在。\n\n消息传开后的一个月里，公爵府的门槛几乎被踏破。西境公爵派来使者，送上一匣子珠宝与一封措辞热络的信；圣殿的神官们则来得更勤，名义上是「为小公子祈福」，实际上每一次都带着枢机主教的亲笔手谕，在书房里与父亲低声密谈。教廷想收他为圣子，父亲婉拒了；某个依附教廷的伯爵想联姻，父亲也笑着推了回去。\n\n「奥古斯特不是谁的棋子。」那天夜里，他听见父亲对母亲说，「他是世界看着长大的孩子，将来要走的路，只有他自己能定。」\n\n---\n\n「被本源看着」这件事，他从很早就有了直觉。\n\n还裹在襁褓里时，他就能从脚步声分辨出府邸里的每个人。父亲踏在议事厅的石阶上会发出沉稳的「笃、笃」声，母亲绣花时总把线轴绕得极轻，老管家利昂的脚步几乎无声。而当那团苍青色的光从塔楼的窗沿游过，整座府邸都会静得能听见他自己的心跳。\n\n婴儿的身体是笨拙的，可那道目光一直托着他。\n\n三个月，他扶着墙站起来；六个月，他稳稳地迈出了第一步，没有蹒跚。一岁生日那天，他在院子里捡起一根枯枝随手一挥，竟挥出了破空声。破空声在空荡荡的院子里炸开，惊飞了檐下的麻雀。父亲手里的东西「哐当」一声落了地，他却站在原地，半天没有弯腰去捡。直到麻雀重新落回檐下，父亲才蹲下来拾起那根枯枝，翻来覆去地看，指腹在枝身上来回摩挲，才开口，声音有些发紧：「……天生的剑骨。」\n\n两岁那年，父亲开始亲自教他握剑。教一遍，他就能复刻父亲的架势；教两遍，就能在木桩上留下深浅一致的刻痕。府里的剑术教习一个个从震惊到麻木，最后干脆推说「小少爷的剑，只有公爵大人自己教得了」。\n\n母亲起初并不愿意他学这些。她坐在廊下，看他被汗水浸透的后背，眉宇间藏着化不开的忧虑。「他还是个孩子，」她常对父亲说，「别人家的孩子这个年纪还在追着蝴蝶跑。」父亲总是沉默半晌，才低声回答：「他不一样。你我都拦不住那道光，又何必拦他。」\n\n五岁之前，他已经读完了府里藏书室大半的剑术典籍，也在圣殿的练武场里，让一位老骑士心甘情愿地认了输。那道苍青色的目光始终落在他身上，从未离开过。\n\n三岁起，宫廷教师教他识字。教一遍，他就能默下来；教两遍，就能举一反三。同龄的贵族子弟还在掰手指头数数时，他已经能读懂圣殿图书馆里那些古老的家徽谱系。王都的贵族们都说奥德里奇家出了个神童。只有他自己清楚那是什么滋味：落笔时笔尖比脑子先动，挥剑时手腕自己找到了角度，危墙倒下前，腿已经先一步带着他躲开。背后那道目光，恰到好处地推着他。\n\n---\n\n他真正意义上「认识」的第一个外人，是王女爱丽丝。\n\n那一年春天，他三岁。国王陛下带着最小的女儿来公爵府做客，说是要「看看那位被本源注视着的小公子」。\n\n她走进花园时，四岁的女孩穿着淡蓝色的裙子，裙摆缀着细碎的白花，一头浅金色的长发在阳光下泛着柔和的微光。她比他高半个头，站在花丛里，歪着头打量他，眼神里没有其他贵族孩子那种小心翼翼的敬畏，只有毫不掩饰的好奇。\n\n「你就是奥古斯特？」她走到他面前，伸出手，掌心躺着一颗包着糖纸的樱桃糖，「喏，见面礼。」\n\n他低头看看糖，又抬头看看她。阳光落在她浅金色的睫毛上，他一时间忘了去接，半晌才伸手。\n\n「拿着呀。」她催他，「王宫的厨子做的，可甜了。」\n\n后来他才得知，那天国王陛下与父亲在书房里谈了很久的边境军务，而她被留在花园里，与那个「传闻中的神童」共度了一个下午。他们并没有做什么惊天动地的事，只是蹲在花坛边看蚂蚁搬家，又为了「蚂蚁会不会绕路」这种幼稚的问题争论了半个时辰。最后他输了，因为她说「蚂蚁当然会绕路，它们又不傻」，而他实在找不出理由反驳。\n\n临走时，她站在马车边回头冲他挥手：「奥古斯特，下次我来找你比谁先爬完那棵树！」\n\n那个名字从她嘴里念出来，尾音轻轻往上一扬，扫得他的耳廓一阵发痒。他的耳根莫名发起烫来。没有「公子」，没有「殿下」，只是「奥古斯特」，五个字，被她念得理直气壮。\n\n第二天，她真的来了，还带着满满一篮子王宫的糖果点心，说是「昨天看你只看不吃，一定是太生分了」。她把篮子往他怀里一塞，转身就去研究院子里的蔷薇花，动作熟练得很，一看便知不是头回来。母亲站在廊下看着，忍不住笑了：「王女殿下倒是一点不拿自己当外人。」\n\n「本就不必见外。」她回头，冲母亲行了一个标准得无可挑剔的宫廷礼，却在对上他时，飞快地眨了一下眼。\n\n对上她眨动的那一眼，他喉头莫名一紧。这个比他高出半个头的小王女，心里藏着的念头远比她脸上露出来的多，只是她挑了个别人看不见的角落，让他一个人撞见了。\n\n从那以后，爱丽丝几乎成了公爵府的常客。\n\n他后来才慢慢拼出这件事背后的分量。奥德里奇家世代执掌王家禁卫，是王室最倚重的臂膀；而国王陛下最疼爱的小女儿，与公爵家唯一的嫡子走在一起，在王都那些善于咀嚼风向的人眼里，不啻于一封没有落款的婚书。\n\n国王陛下政务繁忙，却格外宠爱这个小女儿，总爱把她送到公爵府「散心」。母亲说，那是王室在向奥德里奇家示好；可他更愿意相信另一件事，那就是爱丽丝真的喜欢来。她来的时候，总是人还没到，笑声先到。府里的仆人们都认得她，远远见了就笑：「王女殿下来啦。」\n\n她喜欢拉着他穿过整座府邸的后院，指着每一株花问名字；喜欢在藏书室里翻出那些插图繁复的古老绘本，让他读给她听；喜欢在他练剑时坐在廊下，抱着膝盖，看木剑在阳光下划出一道道弧线。有一回她看得入了神，等回过神时，一整个下午都过去了，她竟也不觉得无聊，只说：「你挥剑的样子，比宫里的教习好看多了。」\n\n「奥古斯特，你以后一定是个很厉害很厉害的骑士。」她常常这样说，浅金色的眼睛里亮晶晶的，「到那时候，你保护我好不好？」\n\n他说：「好。」声音比他预想的更稳。她笑起来的样子在眼前晃了晃，他忽然觉得，这个字说得值，值得他拿什么都去换。\n\n---\n\n三岁那年的冬天，王家猎苑边缘的森林里窜出了一头魔兽。\n\n猎人们三天未归，消息传到宫里，连国王陛下都惊动了。那天爱丽丝正好在府里，她攥着他的袖子，浅金色的眼睛里难得露出不安：「奥古斯特，他们说要砍掉那片林子……你说，那些猎户叔叔会没事吗？」\n\n他不知道该怎么回答，只知道那片森林他跟着父亲去过好几次，猎户们都是好人，会笑着塞给他烤熟的野兔腿。\n\n那天夜里，他趁护卫不备，偷偷钻进了那片林子。雪没过大半个小腿，每一步都踩得咯吱作响。等他回过神，已经站在那头魔兽面前，獠牙比他手臂还长，腥热的呼吸几乎贴上他的脸。按理说，三岁的孩子该吓得腿软。\n\n可他没有。脑子里「嗡」的一声，有什么东西苏醒了。目光、步幅、獠牙刺来的角度、脚下每一寸可闪避的泥地，全都清清楚楚，一个声音在他耳边低语着答案。他侧身，拾起猎户遗落的短刀，一刀划开了它的喉咙。\n\n他背着三个昏迷的猎户，深一脚浅一脚地走回了府邸。\n\n府门前的火把亮成一片。他远远就看见一个裹着淡蓝色斗篷的小小身影，站在寒风里，冻得嘴唇发白。他胸口猛地一紧，脚步不由自主地加快。爱丽丝一看见他，眼泪「唰」地就下来了，跑过来抱住他，声音又气又急：「你这个傻子！你吓死我了！」\n\n原来那天夜里，消息传回府里，说小公子一个人进了猎苑，整座公爵府都炸开了锅。爱丽丝本已被送回王宫，却在半夜里又悄悄让车夫把她送了过来，执意要在门口等他。\n\n「我说过要保护你的，」她抽着鼻子，把脸埋在他肩头，「你要是出了事，我怎么办。」\n\n他一时不知道该怎么回答，只能笨拙地拍了拍她的背：「我这不是回来了吗。」\n\n消息传开，整座坎特伯里都为之震动。王宫里的骑士、教廷的神官，都纷纷来到公爵府，只为看这个三岁的孩子一眼。父亲把他叫到书房。书房里很静，静得只剩墙上挂钟的走针声，一声，又一声。父亲背对着他站着，隔了很久才转过身，开口时声音有些哑：「怕不怕？」\n\n「不怕。」他说，「因为有人在等他回去。」\n\n父亲没再说什么，只是把他的头发揉乱。那只手落在他头顶时，轻轻停了一瞬。\n\n那天夜里，那道苍青色的光又出现了，比以往任何一次都近。近到他感受到它的目光。那道目光里没有言语，只有一股温热的、被认可了的触感。\n\n【观测到容器苏醒】\n\n【世界加护宝库已对其开放】\n\n【恩赐与回响，随成长逐一烙印】\n\n【注视仍在继续】\n\n他闭上眼，任由那道目光落进灵魂深处。\n\n那道苍青色的光没有散去，只是静静地留驻在他的灵魂里，无声地烙下一道印记。本源没有开口，也没有给出任何指引。可就在他想要些什么的那个念头浮起的瞬间，剑术的恩赐、命运的硬币、铁壁的神授……一项项加护听见了无声的呼唤，循着那道目光，静静落进他的灵魂深处。\n\n他睁开眼时，天已经亮了。胸口的暖意还在，有什么东西隔着衣料轻轻按了一下，那团苍青色的光仍悬在眼底，没有散去。\n\n---\n\n五岁那年的春天，他已经能在晨练时和府里最年长的剑术教习打满三十个回合而不落下风。父亲站在廊下看完整场比试，没有出声。等剑术教习退下，他听见父亲在身后呼出一口长气。\n\n「奥古斯特，」父亲叫住他，声音比平时低了些，「你有没有想过，你这一身本事，将来要用来做什么？」\n\n「保护该保护的人。」他几乎是想也不想地回答。\n\n父亲没有接话。屋里静得能听见窗外练武场凿木桩的钝响，一声，又一声。他攥着膝上的手，无意识地跟着数，数到第七下，才听见父亲开口，干涩的笑道：「你这一点，倒是像极了你母亲。」\n\n爱丽丝长到六岁，已经出落成一个亭亭玉立的少女。她依然喜欢往公爵府跑，只是不再像小时候那样满院子疯跑，更多时候，她会安静地坐在藏书室的窗边，翻那些他读不懂的政治文书。\n\n「奥古斯特，」有一次她放下文书，忽然问他，「你说，为什么父王那么疼我，却从不让我碰那些军务？」\n\n他想了想，说：「因为陛下疼你，不想让你沾那些脏东西。」\n\n她没接话，只是垂下眼帘，长长的睫毛在眼下投出一小片阴影。她把那卷文书扣在膝上，指尖无意识地来回摩挲着纸角，一遍又一遍，呼吸压得极浅。他看着她，心里没来由地发慌。\n\n「要是我能像你一样练剑就好了。」她忽然说，「那样的话，就算有一天……」\n\n她没有说完。他也没有追问。风把她没说完的那半句话吹走了，也把他和她之间那点心照不宣，一并收进了彼此心里。\n\n他们一起度过了很多个春夏秋冬。春天，他们在花园里追逐飘落的樱瓣；夏天，他们躲在冰窖里偷吃冰镇的蜜瓜，被老管家利昂抓到时一起装无辜；秋天，她缠着他去城郊的枫林捡好看的叶子，说要夹进书里；冬天，她裹着厚厚的大氅坐在他身边，看他练剑，呼出的白气在寒风中散开。\n\n有一次在王家马场，她执意要骑那匹新来的烈马。他刚想开口，她已经翻身上去，缰绳一抖，那匹马便猛地扬蹄嘶鸣起来。爱丽丝到底是王女，骑术不差，可那匹烈马存心要给她个下马威，几个腾跃把她颠得脸色发白。\n\n他顾不上规矩，几步冲过去，一把攥住受惊的马缰，死死压住马颈，直到它喘着粗气慢慢安静下来。她伏在马背上，胸口起伏得厉害，好半天才直起身，先深深吸了一口气。呼出来时，她指尖还在微微发抖，却硬是扯出一个笑，声音也在发抖：「奥古斯特，你果然是个天生的骑士。」\n\n「殿下金枝玉叶，」他忍不住说，「下次能不能先让我看看那匹马合不合脚。」\n\n「不能。」她眨眨眼，跳下马来，语气理直气壮，「有你在，我怕什么。」\n\n她教他认宫廷里的礼仪和弯弯绕绕的人情，他教她用树枝削出一把像样的木剑。她常常说他是她「唯一的、不必设防的人」。他从没有接话，只是把这句话，连同她说这话时微微翘起的嘴角，一并收进心里。\n\n有一年秋天的庆典夜，他偷偷翻出公爵府的院墙，又翻过一道矮墙，把在窗边支着下巴发呆的爱丽丝接了出来。她披着斗篷，站在平民市集的人流里，眼睛瞪得溜圆，看什么都新奇，连脚步都忘了挪。她对着糖人摊看了很久，舍不得走；尝了一口热气腾腾的烤栗子，立刻眯起眼睛说「好吃」。那一晚她混在人群里，眼睛亮亮的，笑闹的样子比在王宫的花园里开心十倍，连斗篷被风吹起一角都没有察觉。\n\n回程时，她攥着他的袖子，忽然认真地说：「奥古斯特，等我们都长大了，我要你带我去看更大的世界。比坎特伯里更大的那种。」\n\n他说：「好。」然后伸出小拇指。她怔了怔，也伸出手，用小拇指勾住他的，轻轻晃了两下。\n\n有一次，他在练剑时不小心划伤了手。她蹲在他面前，小心翼翼地帮他包扎，浅金色的发梢蹭在他的手背上，痒痒的。\n\n「奥古斯特，」她低着头，声音闷闷的，「你要答应我，将来不管发生什么事，你都要好好的。」\n\n「嗯。」\n\n「不是哄我。」\n\n「不是哄你。」\n\n她抬起头看他，浅金色的眼睛里映着黄昏的光，光点在她眼底轻轻晃了晃，她张了张口，又把话悄悄按了回去。然后她伸出手，用小拇指勾住他的小拇指：\n\n「拉钩。骗人的是小狗。」她的小拇指勾住他的。他低头看见，指尖相触的地方，她的手背有些凉。有几片花瓣落在她浅金色的发间，她没有去拂，只是仰起脸，冲他笑。\n\n那年冬天的一个傍晚，雪落得很大，大到连王宫的马车都不敢上路，爱丽丝便留在了府里过夜。他们窝在暖阁的窗边，哈着白气，看院子里的大雪把一切都盖成白色。\n\n「奥古斯特，」她忽然说，声音比平时轻，「我有时候觉得，父王看我的眼神，不像是在看一个女儿。」\n\n他张了张嘴，那句「怎么会」在喉咙里卡了一下才冲出来，声音比自己预想的急，落在安静的暖阁里显得格外响：「陛下最疼的就是你。」\n\n「不是那种疼。」她把脸贴在冰凉的窗玻璃上，呵出的白气模糊了一小片，「他看我的时候，好像在打量一件很贵重的器皿。要小心存放，却从不让我盛放任何属于我自己的东西。」\n\n他张了张嘴，想再说点什么，可话到嘴边又咽了回去。这种时候能说出口的安慰，他自己都觉得轻。\n\n「所以啊，」她转过头来看他，浅金色的眼睛里映着窗外的雪光，「我只剩下你了。你是唯一一个，看我的时候，是在看爱丽丝，而不是在看『那位王女』的人。」\n\n她把话说得那么轻，他喉头有些发紧。他握住她冰凉的手，掌心的温度一点点渡过去，认真地说：「那我就在你身边，一直看到你不需要再分辨这两者的那天。」\n\n她愣了一下，随即伸手捂住了嘴。先是肩膀轻轻抖了一下，她终于没忍住，漏出一声极轻极短的笑。可是笑声刚出口，她自己又连忙又抿住唇，好半晌，她才放下手，眼角还留着一点湿意，冲他弯了弯眼睛。\n\n---\n\n如今他五岁，爱丽丝六岁。王都的贵族们私下里都在说，奥德里奇家的小公子与王室的小王女走得这样近，将来不是一段佳话，就是一场麻烦。父亲听了只是笑笑，从不接话。\n\n晨光里挥剑时，那道苍青色的目光就落在他肩上。它没有开口，却总在他要跌倒时，让他的脚尖自己找到落脚处；总在爱丽丝冲他笑时，让他的心跳平白快上半拍；总在他把一项新加护咽进灵魂里时，让他感到一阵酥麻的暖意，后脑被什么轻轻拍了一下。\n\n前些天，父亲把他叫进书房，难得地让他坐在对面。书房的门在身后合上，屋里静得只剩烛火轻轻哔剥了一声。父亲看着他，一直看到烛火又哔剥了一下，才开口：「奥古斯特，你记住，这个世界很大，也很险。你受本源眷顾，旁人求不来的加护，你唾手可得。可正因为如此，你更要明白自己要什么。」\n\n「我想要保护的人，」他说，「我会用自己的剑去护住。」\n\n父亲没有接话。他垂下眼，拇指缓缓摩挲着桌面，斟酌了很久，才又开口，声音比方才低了些：「那就记住你今天说的话。」说完他站起身，拍了拍他的肩膀，那一掌落得比平时重。\n\n他不知道自己的将来会是什么样子。是成为父亲那样的禁卫统帅，还是像爱丽丝说的那样，做一个「很厉害很厉害的骑士」，去保护那个在花园里、在藏书室里、在黄昏的风里对他笑的小王女。\n\n晨练回来，他总要抬头看一眼。那道苍青色的目光悬在云隙间，从不熄灭，从出生那夜起，一天也没有离开过。他有时候会想，它到底想看着他走到哪里去。\n\n爱丽丝问过他，将来想成为什么样的人。他说不知道。她垂眼想了想，然后伸手替他理了理被风吹乱的衣领，才说：「那我就替你记着。你答应过，要带我去看比坎特伯里更大的世界，要保护我想保护的东西。」\n\n「拉过钩的。」他说。\n\n「嗯，拉过钩的。」她学着他的语气，「骗人的是小狗。」\n\n他伸手按住肩头，指腹下只有布料，和布料下那颗正平稳跳动的心脏。那道目光没有消失，仍静静悬着，没有催促，也没有言语。\n\n他收回手，朝练武场走去。晨光还亮着，他还有很多事要做。"
  },
  {
    "id": "op7",
    "no": 7,
    "icon": "i-feather",
    "name": "翼民骑士",
    "badge": "开场白 ⑦",
    "desc": "艾洛菲拉第三中队的翼民骑士，受命深入崩落带调查异常。追踪流向地脉锚点的活性黑泥，在异变体触锚的那一刻，于炸毁锚点、撤退回报与深入裂缝之间做出抉择。",
    "vars": {
      "HP": 12,
      "HP上限": 12,
      "MP": 0,
      "MP上限": 0,
      "SP": 4,
      "SP上限": 4,
      "经验值": 0,
      "升级所需": 200,
      "等级": 5,
      "冒险者等级": "F",
      "等阶": "普通",
      "当前区域": "艾瑟尔邦联·外围崩落区",
      "当前地点": "艾瑟尔邦联·外围崩落区·碎风岛旧址·矿洞底层",
      "日期": "圣光历1497年1月1日",
      "时间": "黄昏",
      "天气": "云层低垂，黑雾自云隙渗下",
      "英灵": "无"
    },
    "options": [
      "炸毁地脉锚点",
      "原路退回，把所见带回瑟拉艾洛",
      "循风钻进裂缝",
      "先摸清那个守备兵异变体"
    ],
    "text": "云在脚下，也在头顶。\n\n{{user}}贴着崩落带的乱流缝隙往下滑降，双翼半收，翼尖在气流里发颤。风从羽毛的缝隙里挤过去，发出一种又细又尖的哨音——像有人隔着很远，用指甲刮一块薄铁片。六百年了，碎风岛旧址一直是这副样子：整座浮岛从中间折断，上半截还挂在半空，下半截不知道坠进了哪一层云海，只剩下断口处那一片悬空的石崖、锈成麻花的栏杆，还有钉在岩壁上、被风磨得发亮的旧栈道。\n\n圣光历一四九七年，一月一日。黄昏。\n\n令条是昨天夜里送到的。总执政泽菲洛斯的青色封蜡还带着议事厅的凉意，纸上的字很短：碎风岛旧址，昨夜低频震颤三次，云层下起黑雾，命艾洛菲拉就近核实。\n\n「就近」。{{user}}当时捏着那张纸，笑了一下。第三中队的驻地离这儿确实不算远——可要飞过来，还是得顶着侧风飞上两个钟头。\n\n这是这个月第三封了。沉锚屿报过一次，云巢废矿口报过一次，说法都一样：震不像震，雾不像雾。而近两年派进崩落带的七支核实队，回来的人不到一半。回来的那几个，有的记不清自己去过哪儿，有的从此再也不肯往云下看。\n\n{{user}}没有魔力回路。这在第三中队不是秘密，也不算什么耻辱——翼民的骑士里，本来就有很多不靠术法吃饭的人。{{user}}的依仗只有两样：一根用了六年的制式长矛，和一双飞得比队里谁都稳的翅膀。\n\n所以当脚下那块锈栏杆发出第一声呜咽时，{{user}}先做的不是拔矛，而是屏住呼吸——听。\n\n风里有东西。\n\n不是风刃鸟，不是坠石，也不是浮岛边缘那种能把人整片撕开的空间乱流。那声音更沉、更慢，像有什么极重的东西在石头里翻身。\n\n{{user}}顺着岩壁上的旧栈道翻进矿洞。洞口塌了一半，只剩半人高，正好够一个收着翅膀的翼民侧身挤进去。洞里没有风，温度却低得反常，呼出的气在眼前结成一小团白。\n\n然后{{user}}看见了光。\n\n幽绿色的，从洞底深处透上来，一明，一暗，像什么东西在呼吸。{{user}}蹲下身，把长矛横在膝上，用指尖碰了碰脚边那摊发亮的东西——黏的。比泥稠，比血冷，指腹离开时拉出一根细细的丝。\n\n{{user}}认得这个。\n\n崩落带的活物都怕它：它啃合金。{{user}}亲眼见过一柄上好的钢矛插进这种黑泥里，半刻钟后拔出来，矛尖像被谁咬掉了一口。邦联的技术官员管它叫「活性黑泥」，议事厅的公文里则一律写成「异常淤积物」——仿佛换个说法，它就不吃什么了。\n\n而现在，这一整条黑泥正顺着矿洞的斜坡，缓慢地、几乎是耐心地，往洞底流。\n\n流向地脉锚点。\n\n{{user}}的翅膀不自觉地绷紧。地脉锚点是浮岛的根。碎风岛旧址本来就只剩半截，可只要锚点还在，断口上的这一片石头就还挂得住；锚点要是被蚀穿，这一整块残岛会在某个夜里安安静静地掉下去，连同岛上那些没人收殓的骸骨。\n\n{{user}}往下挪了几步，矛尖挑开一块塌落的石板。\n\n石板下躺着一个人。\n\n不，是一具。布甲烂得只剩几缕，肋骨的形状清清楚楚。他侧着身，一只手臂还往前伸着，像临死前想抓住什么。手边压着一张对折的纸，纸角被泥水泡得发软。{{user}}用矛尖把它挑起来，借着幽绿的光辨认那行已经模糊的字：\n\n——核实沉锚屿。\n\n落款是议事厅，去年。\n\n{{user}}盯着那几个字看了一会儿，忽然觉得后背发凉。他不是来调查异常的吗，他不是应该把结果带回去的吗。\n\n为什么会死在这里，手里还攥着一张别人的令条。\n\n洞里安静得能听见自己的心跳。{{user}}把那张纸塞进怀里，继续往下。\n\n洞底比上面开阔得多，穹顶塌了一半，露出外面压得极低的云。云是黑的，不是雨天那种黑，是像有人把墨泼进了棉花里。锚点就立在洞穴正中——一根三人合抱的白石柱，从地底长出来，柱身刻满一层层风纹。此刻那些风纹正在极缓地亮、极缓地暗，像一根快要停跳的血管。\n\n石柱下站着一个人。\n\n{{user}}的第一个念头是「还有活人」。第二个念头让手心一下子湿透。\n\n那个人站得太直了。直得不像活人，也不像死人。他穿着邦联守备兵的旧式布甲，肩上还缝着编号——艾洛菲拉的字样，可那个编制号{{user}}从来没见过，是几十年前就废掉的老样式。他的头盔歪着，露出的半张脸上没有表情，眼睛睁着，瞳孔是那种和黑泥一样的幽绿。\n\n他的手按在锚点上。\n\n风纹就在他掌心底下亮起来，一下，比一下暗。\n\n{{user}}张了张嘴，喉咙里只发出一声很轻的气音。{{user}}想起令条上那句「命艾洛菲拉就近核实」，想起七支队伍，想起回来的人说过的那些记不清的话。\n\n如果他也曾经站在这里，把手放在锚点上——\n\n洞外忽然响了一声。\n\n是风铃。栈道尽头挂着一串旧风铃，六百年了，铜片早锈成一层薄壳，风大的时候才会响。可此刻风并不大。\n\n{{user}}的翼羽一根根竖了起来。\n\n风向变了。从洞口灌进来的风，本来是往洞底吹的，现在倒着往外抽——云层底下那团黑雾，正被什么东西慢慢往里吸。\n\n锚点上的风纹猛地亮了一瞬，又暗下去。那个守备兵的头，极慢极慢地转了过来。\n\n{{user}}握紧长矛。矛杆上缠的布条已经被汗浸透。\n\n只剩几息的工夫。是炸掉锚点，让这一片残岛连同洞底的黑泥一起塌下去——但{{user}}未必来得及飞出去；是原路退回，把看见的一切带回瑟拉艾洛，让议事厅去决定；还是循着那股倒抽的风，钻进黑雾后面那道正在张开的裂缝，去看一眼，到底是什么在吸。\n\n风铃又响了一声。"
  },
  {
    "id": "op8",
    "no": 8,
    "icon": "i-spark",
    "name": "裂隙门钥",
    "badge": "开场白 ⑧",
    "desc": "梅萨利亚港的底层苦力，在搁浅走私船的底舱捡到传说级奇物「万界门钥」。触碰的瞬间，一道通往异界宝藏的银白裂隙在面前撕开——也许，穷了二十年的日子，终于要到头了。",
    "vars": {
      "HP": 10,
      "HP上限": 10,
      "MP": 0,
      "MP上限": 0,
      "SP": 3,
      "SP上限": 3,
      "经验值": 0,
      "升级所需": 200,
      "等级": 1,
      "冒险者等级": "F",
      "等阶": "普通",
      "当前区域": "卡兰蒂亚城邦·梅萨利亚港",
      "当前地点": "卡兰蒂亚城邦·梅萨利亚港·东三号泊位·搁浅走私船底舱",
      "日期": "圣光历1497年2月3日",
      "时间": "清晨",
      "天气": "多云，晨雾未散",
      "英灵": "无"
    },
    "options": [
      "把圆盘藏进衣襟，装作什么都没看见",
      "跨进那道银白裂隙",
      "先追问巴尔德，他一定知道什么",
      "退回岸上，把这件事烂在肚子里"
    ],
    "text": "梅萨利亚港的清晨，永远带着一股说不清道不明的味道。海盐、鱼腥、木焦油，还有廉价朗姆酒隔夜发酵后的酸气，被晨风搅成一锅没人愿意先尝的杂烩。朝阳刚从港区起重机锈迹斑斑的桅杆之间探出半个头，把海面镀成一片暖洋洋的铜色。成群的海鸥在船桅间盘旋，发出嘶哑的叫声，偶尔俯冲下去，叼起一块不知是谁掉进海里的鱼内脏。\n\n{{user}}已经在东三号泊位的石阶上蹲了大半个钟头。\n\n手里攥着半块硬得能砸核桃的黑面包，{{user}}一边啃一边数着远处归港的船帆。三条，还是四条？反正都跟自己没关系。在这个港口，船是别人的，货是别人的，连那些趾高气扬从跳板上走下来的水手、腰间鼓囊囊的钱袋，也都是别人的。{{user}}在这里打了快两年的零工——搬过粮食，扛过盐袋，替船东刷过船底，给鱼贩子剖过鱼，甚至在码头仓库守过夜，被老鼠啃得满腿是包。见过无数箱子上岸，却没有一箱是为自己准备的。\n\n两年，足够让一个人认清现实。梅萨利亚港是卡兰蒂亚城邦最繁忙的港口，也是无数黑货与旧世界遗物上岸的第一站。城邦对走私睁一只眼闭一只眼——毕竟，正是这些见不得光的货物，撑起了港口大半的税收，也养活了像{{user}}这样靠力气吃饭的底层人。在这里，规矩只有一条：不要多问，搬完拿钱，然后忘掉。\n\n但{{user}}偶尔还是忍不住多看两眼。冒险者公会的悬赏栏上，贴着那些\"先民遗迹出土品\"的告示，配着泛黄的图纸和一笔足以让人少奋斗十年的赏金。那些从海底捞上来的、从地底挖出来的、来路不明的旧世界遗物，每一件都像一扇半掩的门，门缝里漏出另一个世界的光。{{user}}不知道门后面是什么，但光是想想，心口就有些发烫。\n\n当然，发烫归发烫，日子还是得照样过。\n\n<巴尔德>喂——</巴尔德>\n\n一只沾满鱼腥味的大手毫不客气地拍在{{user}}肩上。老渔夫巴尔德不知什么时候蹲到了旁边，浑浊的眼睛眯成一条缝，下巴朝港口深处努了努。\n\n<巴尔德>东三号泊位那艘搁浅的走私船，船东今天要清舱。你手脚麻利，去帮忙把舱底的东西都搬上来——工钱照旧。</巴尔德>\n\n\"走私船？\"{{user}}把最后一口面包塞进嘴里，含糊地问，\"哪来的？\"\n\n<巴尔德>鬼知道。</巴尔德>巴尔德摆摆手，转身往回走，<巴尔德>昨夜的暴风把它从泊位上掀了出来，卡在滩涂上了。船东花了大价钱找人清舱。你就当什么都没看见，搬完拿钱走人。</巴尔德>\n\n那艘船歪斜着卡在滩涂的碎石里，船壳上还挂着海藻，舷侧被礁石刮出几道深可见骨的裂口。几个苦力围在船边吵吵嚷嚷，议论着昨夜那场暴风来得有多邪乎。{{user}}挤到最前面，顺着船尾的缆绳爬了上去。\n\n船舱里的气味比外头还要难闻十倍。海藻的腥臭、陈年木料的酸腐，还有某种说不清的药剂味混在一起，呛得人睁不开眼。底舱泡在齐膝的海水里，浑浊的水面上漂浮着碎木片和泡烂的麻绳。{{user}}趟着水往深处走，脚下的甲板在海水里发出咯吱咯吱的呻吟。\n\n\"这船到底装了什么？\"{{user}}嘀咕了一句，随手捞起一块漂在水面的木板。木板边缘用焦炭画着几个奇怪的符号，看不太懂，但总觉得有些眼熟——像是冒险者公会的悬赏栏上，那些\"先民遗迹出土品\"上见过的花纹。\n\n水越来越深，光线越来越暗。{{user}}摸出船东给的油灯，举起来晃了晃，昏黄的光晕在舱壁上投下摇晃的影子。就在低头的瞬间，指尖碰到了什么东西。\n\n温热的。\n\n在齐膝的海水里，一样东西半埋在泥沙中，正散发着不属于这片海域的温度。{{user}}蹲下身，把它捞了出来——是一个拳头大小的金属圆盘。入手温热，像是刚刚被人焐热，又像是有生命的东西在皮肤下缓缓搏动。\n\n圆盘表面蚀刻着密密麻麻的几何纹路，纹路之间流淌着幽蓝色的微光。那些光在昏暗的舱底格外扎眼，仿佛无数条细小的河流在金属表面游走。{{user}}的心跳突然快了一拍。这玩意儿……怎么看都不像是普通货。\n\n\"喂，别磨蹭！搬完赶紧上来！\"舱外传来苦力的喊声。\n\n{{user}}鬼使神差地握紧了圆盘。下一秒——圆盘表面的纹路骤然亮起，一股庞大的魔力洪流顺着{{user}}的手臂灌入身体，像是被滚烫的铁水浇过，又像是被冰水从头淋到脚。{{user}}浑身一震，视野里，正前方的空气忽然像被撕裂的布帛一样，无声地裂开一道一人高的银白色裂隙。\n\n裂隙边缘翻涌着细碎的星屑，像是无数碎钻在旋转。内部透出截然不同的气息：潮湿的苔藓味、干燥的沙尘味、极北的寒风，还有某种说不清的花香——仿佛无数个世界，挤在同一道门后。\n\n\"这、这什么鬼东西！\"一名苦力不知道什么时候跟了进来，看见裂隙，尖叫一声，连滚带爬地逃出舱门，摔了一跤，又爬起来接着跑。喊声在走廊里回荡，惊起一片慌乱。\n\n{{user}}站在原地，看着眼前那道银白色的裂隙。手心的圆盘仍在发热，温热而沉稳，像一颗跳动的小太阳。裂隙安静地悬在眼前，纹丝不动，仿佛在等待一个答案。\n\n裂隙深处，浮现出模糊的画面。一瞬是遮天蔽日的古老森林，巨木的根系像城墙一样隆起；一瞬是无边无际的金色沙海，金字塔的尖顶在热浪里扭曲；一瞬是覆满冰雪的群山，一头银白色的巨龙在山巅缓缓睁开眼睛——画面如水中的倒影般晃动，转瞬即逝，却又真实得让人脊背发麻。\n\n<万界门钥·低语> 去吧。门的那一边……有我留下的宝藏。 </万界门钥·低语>\n\n一段苍老而模糊的低语在{{user}}耳边一掠而过，像是从很远很远的时代传来的回音。裂隙深处，隐约传来金属碰撞的声音、金币倾泻的声音、还有某座古老遗迹的大门缓缓开启时，那种沉闷的、岩石摩擦岩石的巨响。\n\n远处，巴尔德在岸上扯着嗓子喊：<巴尔德>喂！货搬完了没有？船东催了！</巴尔德>\n\n{{user}}没有回头。目光落在裂隙边缘翻涌的星屑上。那道银白色的门安静地悬在那里，像一只睁开在现实世界里的眼睛，静静注视着这个在港口打了两年底层零工的年轻人。\n\n手心的圆盘依然温热。{{user}}握了握拳，又松开，喉结上下滚动了一下。\n\n门的那一边，也许是宝藏，也许是坟墓。也许是改变命运的机会，也许是另一段连温饱都摸不着的日子。{{user}}不知道，也没人能告诉{{user}}——那道裂隙是活的，它在呼吸，在等待，在无声地催促。\n\n那个苍老的低语还在耳畔回响，像一根绕不开的刺。\"宝藏\"两个字像火炭一样烙在脑海里，烫得人心痒。{{user}}忽然想起小时候听过的一个故事——说是在遥远的过去，有一位被称为\"断界者\"的存在，能徒手撕开世界与世界之间的墙壁，把散落各界的宝物藏进只有自己知道的裂隙里。传说他在临终前，把最后一把钥匙丢进了海里，等着某个有缘人把它捞起来。\n\n当时{{user}}只当是酒馆里喝醉的老水手胡编的，现在却一个字一个字地浮了上来。\n\n\"……断界者。\"{{user}}低声念出这个词，指尖在圆盘的边缘轻轻摩挲。\n\n圆盘似乎回应了什么，表面的幽蓝微光骤然亮了一瞬，又很快归于平静。裂隙也跟着轻轻颤动了一下，像一条被惊动的蛇。\n\n就在{{user}}犹豫不决的时候，身后传来一阵急促的脚步声。巴尔德不知什么时候钻进了舱里，举着一盏油灯，站在几步开外，脸上写满了戒备。他看看{{user}}，又看看那道悬在半空的银白裂隙，浑浊的眼睛里闪过一丝复杂的光。\n\n<巴尔德>……果然还是让你小子碰上了。</巴尔德>巴尔德的声音有些沙哑，<巴尔德>别问我怎么知道这玩意儿。老头子我在这个港口待了四十年，见过的怪事比你吃过的饭都多。这东西——不是凡物。碰了它的人，没有一个还能回到原来的日子。</巴尔德>\n\n他顿了顿，语气忽然放软了一些：<巴尔德>你小子在码头上混了两年，手脚勤快，也不耍滑头。老头子我看得出来，你不甘心一辈子扛麻袋。……但门后面是什么，谁也说不准。你要是迈出这一步，可能就再也回不了头了。</巴尔德>\n\n{{user}}沉默了很久。\n\n裂隙的边缘仍在无声地翻涌着星屑，像一只安静的、催促的眼睛。海风从舱外灌进来，带着梅萨利亚港清晨那股熟悉而廉价的气息，仿佛是在做最后的挽留。\n\n也许，穷了二十年的日子，终于要到头了。"
  },
  {
    "id": "op9",
    "no": 9,
    "icon": "i-flame",
    "name": "主线开局 · 异界者的第一滴血",
    "badge": "开场白 ⑨",
    "desc": "世界书正史开局。本源意志将你投放至阿尔比恩边境石桥镇的后巷——手无寸铁、没有职业，仅有无缝理解通用语的加护。从生存危机到职业试炼，主线由此展开。",
    "vars": {
      "HP": 8,
      "HP上限": 8,
      "MP": 0,
      "MP上限": 0,
      "SP": 0,
      "SP上限": 0,
      "经验值": 0,
      "升级所需": 200,
      "等级": 1,
      "冒险者等级": "F",
      "等阶": "普通",
      "当前区域": "阿尔比恩王国·石桥镇",
      "当前地点": "石桥镇·桥北街市",
      "日期": "圣光历1497年1月1日",
      "时间": "上午",
      "天气": "晴，闷热",
      "英灵": "无"
    },
    "options": [
      "检查这具身体的状态",
      "翻找后巷的可用之物",
      "记住石桥镇的地形",
      "试着运转通用语加护"
    ],
    "text": "记忆深处传来面包车呼啸而过的声音。\n\n疼痛，碾压，身体像番茄酱一样挤出大量的血，耳边的声音变得模糊，好像离得很远，最后什么都听不见了。\n\n要死了吗？该死的，我才二十岁啊，这他妈那来的大巴车啊？有没有看路啊。\n\n死到临头，怀着无尽的不甘，意识坠进了黑暗深处。\n\n原来死是这种感觉吗？什么都看不见，什么都没有，只能用“无”来形容。\n\n滴答。\n\n水滴到地面的声音。\n\n颈部一阵冰凉，随后整个世界好像拥有了触觉，我猛地睁开眼，头顶是两条屋檐形成的一线天，阳光无比明媚，刺得我眼睛生疼。\n\n身体...四肢还能动，我把手举到面前，五根手指。原来我没死啊？大难不死必有后福，我一个鲤鱼打挺从地上站起来，刚想找那个司机大声理论，结果出现在面前的却是一片长着杂草的空地，还有被遗弃的苹果核，此外什么都没有。\n\n这是一个小巷子里，天空湛蓝，耳边传来喧嚣的吆喝声，踩在石质路板的马蹄声，行人密集的步伐，这些声音吵吵嚷嚷的混成一团。\n\n这是那？！\n\n我被绑架了？\n\n这是内心升起的第一个念头。我下意识地摸了摸自己的裤兜，松了一口气，钱包还在，手机也在，没被偷走啊。\n\n那这是怎么回事？这看起来是乡下吧？我迈出一步，离开了这个巷子。\n\n怎么突然就到乡下了....\n\n随后映入眼前的景象，让我大脑顿时宕机。\n\n这是一个看起来像西方中世纪的小镇街道，街边的房子基本都是木屋、石屋，拥挤的路面卫生条件很差，到处都堆着马粪和污水，空气弥漫着闷热的臭气，混杂着街边烤糊麦饼的味道，一辆车厢印着红狮头徽章的马车穿过人流，亚麻色束腰衣，面黄肌瘦的平民纷纷避让着商会的马车，通往镇门口的方向，有一座架在河面的石拱桥。\n\n甚至于我在这些穿行的人中，看见了几名略有些区别的亚人混种，有些脸上长着毛发，耳朵更尖，长着尾巴和兽耳，他们的地位明显更低，脸上露出卑微和疲惫。\n\n我，\n\n我穿越了到异世界了？\n\n我呆呆地站在原地，意识到这点，我内心抑制不住的狂喜，清了清嗓子，冲着眼前人来人往的街道大喊：\n\n“系统，启动！”\n\n几名路过的平民停住脚，他们显然听不懂系统，而是用异常怪异的目光看向我。不知为何，我居然能听懂他们说的话。\n\n“这人脑子有病吧。”\n\n“看着面生，穿的衣服也很奇怪。”\n\n“哪里冒出来的疯子。”\n\n不一会儿，街道就恢复了熙熙攘攘的平常，我的话没有溅起一点波澜，同样的，也没有从天而降的系统在我脑子里说话。\n\n“可恶。”\n\n“原神，启动！”"
  }
];

  /* ---------- 开场白初始行囊 ----------
     默认【空】。只有正文里明确写到随身物的开场白才配物品，避免凭空替玩家塞东西。
       · { eq: "<装备目录 id>", qty } → 复用目录条目（含品阶/属性/装备位）
       · { name, type, rank, desc } → 正文里的特定物件（如水瓶、黑面包）
     切换开场白 = 切换这套行囊；未配置的开场白就是空行囊。 */
  var OPENING_INVENTORY = {
    /* 便利店穿越：手里还提着那个塑料袋 */
    op3: [
      { name: "瓶装矿泉水", type: "消耗品", rank: "普通", desc: "便利店塑料袋里剩下一瓶，瓶身还带着冷柜的凉意。" },
      { name: "火腿三明治", type: "消耗品", rank: "普通", desc: "透明保鲜盒装的三角三明治，保质期标签被雨水洇花了。" }
    ],
    /* 战场觉醒：身上的皮甲与手边捡起的锈剑 */
    op4: [
      { eq: "a2", qty: 1 },
      { eq: "w1", qty: 1 }
    ],
    /* 世界眷顾之子：公爵府的幼子，制式短剑与厚布衣 */
    op6: [
      { eq: "w36", qty: 1 },
      { eq: "a21", qty: 1 },
      { eq: "ac2", qty: 1 }
    ],
    /* 翼民骑士：第三中队的制式长矛、旧布甲，与飞行前塞进怀里的半块干粮 */
    op7: [
      { eq: "w2", qty: 1 },
      { eq: "a1", qty: 1 },
      { name: "黑面包", type: "消耗品", rank: "普通", desc: "硬得能砸核桃，哨骑出勤前塞进怀里的口粮，边飞边啃正好垫肚子。" }
    ],
    /* 裂隙门钥：港口苦力身上只有半块黑面包 */
    op8: [
      { name: "黑面包", type: "消耗品", rank: "普通", desc: "啃了一半的粗麦黑面包，硬得能砸核桃，是港区零工最常见的早饭。" }
    ]
  };
  OPENINGS.forEach(function (o) { o.inventory = OPENING_INVENTORY[o.id] || []; });
  var EQUIP_DB = (typeof window !== "undefined" && window.ISERIA_EQUIP_DB) || { weapon: [], armor: [], accessory: [], consumable: [], misc: [] };
  var EQUIP_JOBS = (typeof window !== "undefined" && window.ISERIA_EQUIP_JOBS) || [];
  var EQUIP_CATS = [
    { id: "weapon", name: "武器", icon: "i-sword" },
    { id: "armor", name: "防具", icon: "i-shield" },
    { id: "accessory", name: "饰品", icon: "i-spark" },
    { id: "consumable", name: "消耗品", icon: "i-drop" },
    { id: "misc", name: "杂项", icon: "i-bag" }
  ];
  /* 装备 id → 条目（含所属分类），供购买/详情/装备位回查 */
  var EQUIP_BY_ID = {};
  Object.keys(EQUIP_DB).forEach(function (cat) {
    (EQUIP_DB[cat] || []).forEach(function (it) { EQUIP_BY_ID[it.id] = Object.assign({ _cat: cat }, it); });
  });
  function equipById(id) { return EQUIP_BY_ID[id] || null; }

  return {
    RARITY: RARITY, HERO_PC: HERO_PC, HEROES: HEROES, NPCS: NPCS, COMPANIONS: COMPANIONS, GODS: GODS, MAPS: MAPS,
    ITEMS: ITEMS, PROFESSIONS: PROFESSIONS,
    CHAPTERS: CHAPTERS, QUESTS: QUESTS, CODEX: CODEX, HALL: HALL, FEED: FEED, DEMON: DEMON,
    MAP: MAPS,
    ULTS: ULTS, ULT_SCHOOLS: ULT_SCHOOLS, OPENINGS: OPENINGS,
    EQUIP_SLOTS: EQUIP_SLOTS, ATTR_KEYS: ATTR_KEYS, ATTR_CAP: ATTR_CAP,
    EQUIP_DB: EQUIP_DB, EQUIP_JOBS: EQUIP_JOBS, EQUIP_CATS: EQUIP_CATS,
    equipById: equipById,
    CIRCUITS: CIRCUITS, ADV_RANKS: ADV_RANKS, TIERS: TIERS, JOBS: JOBS,
    LEVEL_CAP: LEVEL_CAP, tierOfLevel: tierOfLevel
  };
})();
