// @ts-nocheck
// ============================================================================
// 伊瑟利亚大陆 3.9 · 破损古卷演武台 & 蒙特卡洛战力平衡模拟器（PVE 竞技场 v3.3）
//
// 核心架构：
//   1. 护眼清晰无衬线排版 + 可视化表单构筑工坊 + 文本批量粘贴双模式（装备 / 12种战术招式 / ✧奥义 / ❖权能 / ⚖法则）
//   2. 规则原子（Effect DSL）+ 自然语言语义解析器：真正理解「多次复活」「反伤」「减伤」「领域真伤」「吸血」「霸体」「斩杀」等规则
//   3. 完整多阶段 BOSS 变身引擎：魔王·奥姆尼斯一阶段(450) → 二阶段(480+50%重启复活) → 三阶段绝望相(2500) 自动无缝切换
//   4. 9 大角色战术定位 + 可自定义排序行动优先级链 + 角色独立集火目标 + 12 种战术功能招式真实结算
//   5. 真实酒馆存档同步：一键识别 stat_data 主角装备栏/技能栏/魔法/神术/奥义/权能/等阶/等级与全部同伴
// ============================================================================
(async function () {
  'use strict';
  if (document.readyState !== 'complete') {
    await new Promise(r => window.addEventListener('load', r, { once: true }));
  }

  const pdoc = (window.parent && window.parent.document) || document;
  const pwin = (window.parent && window.parent.window) || window;
  try { if (typeof pwin.__iseriaArenaCleanup === 'function') pwin.__iseriaArenaCleanup(); } catch (_ce) {}
  try { pdoc.querySelectorAll('#arx-fab, #arx-backdrop, #arx-style-v3').forEach(el => el.remove()); } catch (_ce) {}

  // ── 1. 加载全量世界书数据库 ──
  const DB_CACHE_KEY = 'iseria_pve_db_v3_9';
  const DB_MIRRORS = [
    './scripts/pve_roster_db.js',
    'https://cdn.jsdelivr.net/gh/ayunsama/iseria-ui@main/scripts/pve_roster_db.js',
    'https://fastly.jsdelivr.net/gh/ayunsama/iseria-ui@main/scripts/pve_roster_db.js',
    'https://testingcf.jsdelivr.net/gh/ayunsama/iseria-ui@main/scripts/pve_roster_db.js',
    'https://raw.githubusercontent.com/ayunsama/iseria-ui/main/scripts/pve_roster_db.js',
  ];

  async function ensurePveDatabase() {
    if (pwin.__ISERIA_PVE_DB__ || window.__ISERIA_PVE_DB__) {
      return pwin.__ISERIA_PVE_DB__ || window.__ISERIA_PVE_DB__;
    }
    try {
      localStorage.removeItem('iseria_pve_db_v3');
      localStorage.removeItem('iseria_pve_db_v3_1');
      localStorage.removeItem('iseria_pve_db_v3_2');
      localStorage.removeItem('iseria_pve_db_v3_5');
      localStorage.removeItem('iseria_pve_db_v3_6');
      localStorage.removeItem('iseria_pve_db_v3_7');
      localStorage.removeItem('iseria_pve_db_v3_8');
      const cached = localStorage.getItem(DB_CACHE_KEY);
      if (cached && cached.length > 5000) {
        (0, eval)(cached);
        if (pwin.__ISERIA_PVE_DB__ || window.__ISERIA_PVE_DB__) {
          return pwin.__ISERIA_PVE_DB__ || window.__ISERIA_PVE_DB__;
        }
      }
    } catch (_e) {}
    for (const url of DB_MIRRORS) {
      try {
        const res = await fetch(url + '?t=' + Date.now(), { cache: 'no-store' });
        if (!res.ok) continue;
        const code = await res.text();
        if (!code.includes('__ISERIA_PVE_DB__')) continue;
        try { localStorage.setItem(DB_CACHE_KEY, code); } catch (_le) {}
        (0, eval)(code);
        if (pwin.__ISERIA_PVE_DB__ || window.__ISERIA_PVE_DB__) {
          return pwin.__ISERIA_PVE_DB__ || window.__ISERIA_PVE_DB__;
        }
      } catch (_e) {}
    }
    return { version: 'fallback', stats: { totalEntities: 0, bossCount: 0, beastCount: 0, charCount: 0 }, roster: [], equipments: [], skills: [] };
  }

  const DB = await ensurePveDatabase();

  // ── 2. 常量表、战术定义与奥义/权能/法则效果积木定义 ──
  const RANK_TABLE = {
    '普通': { bonus: 0, mult: 1.0, color: '#6b5b45' },
    '超凡': { bonus: 1, mult: 1.2, color: '#3b6a7a' },
    '精英': { bonus: 2, mult: 1.5, color: '#3a6e47' },
    '史诗': { bonus: 3, mult: 1.8, color: '#7a3e8a' },
    '传说': { bonus: 4, mult: 2.2, color: '#a86918' },
    '神话': { bonus: 5, mult: 2.8, color: '#9e2622' },
  };
  const RANK_LIST = Object.keys(RANK_TABLE);
  const ATTR_LIST = ['力量', '敏捷', '体质', '智力', '感知', '魅力'];
  const ATTR_SHORT = { '力': '力量', '敏': '敏捷', '体': '体质', '智': '智力', '感': '感知', '魅': '魅力' };
  const TACTIC_STEP_META = {
    summon:   { label: '🕯 召唤契约/铺场', desc: '满足固定轮数周期且在场未达上限时召唤随从' },
    heal:     { label: '💚 救急治疗', desc: '有队友低于治疗血线时施放回血' },
    dispel:   { label: '💧 净化解控', desc: '有队友身中眩晕/破甲/毒燃时驱散' },
    defend:   { label: '🛡 防御/反击/护盾', desc: '维持嘲讽护盾、反击架势或群体壁垒' },
    support:  { label: '✦ 增益光环/回能', desc: '维持全队增伤防光环或补充蓝体' },
    control:  { label: '⛓ 控场/袭扰/挂毒', desc: '对未受控敌人施放眩晕、破甲致盲或毒燃' },
    ultimate: { label: '💥 奥义大招', desc: '按大招释放时机交出限次高伤奥义' },
    attack:   { label: '⚔ 主力输出/斩杀', desc: '按集火目标施放破盾斩杀或高伤连击' },
  };
  const DEFAULT_PRIORITY = ['summon', 'heal', 'dispel', 'defend', 'support', 'control', 'ultimate', 'attack'];
  const TARGET_POLICY_META = {
    inherit:       '跟随战场全局策略',
    lowestHp:      '优先集火残血（收割减员）',
    highestHp:     '优先压制高血主目标 / BOSS',
    highestThreat: '优先斩杀最高输出威胁',
    healerFirst:   '优先切敌方治疗 / 辅助后排',
    debuffedFirst: '优先追击已破甲 / 易伤目标',
  };
  const ULT_TIMING_META = {
    always:   '开局抢先爆发（有即放）',
    finisher: '敌方残血（<50%）斩杀释放',
    clutch:   '自身危急（<55%）绝境反打',
    round3:   '第 3 回合后稳健释放',
  };
  const TACTIC_META = {
    balanced:  { label: '⚖ 均衡实战', desc: '先救急与增益，再稳健控场输出', targetPolicy: 'inherit', healThreshold: 55, defendThreshold: 45, ultTiming: 'always', priority: ['heal', 'dispel', 'defend', 'support', 'control', 'ultimate', 'attack'] },
    attacker:  { label: '⚔ 强攻爆发', desc: '优先抢交奥义与高期望伤害压制', targetPolicy: 'highestThreat', healThreshold: 30, defendThreshold: 25, ultTiming: 'always', priority: ['ultimate', 'attack', 'control', 'support', 'defend', 'dispel', 'heal'] },
    assassin:  { label: '🗡 刺客切后', desc: '优先切敌方奶妈/脆皮，残血斩杀收割', targetPolicy: 'healerFirst', healThreshold: 30, defendThreshold: 30, ultTiming: 'finisher', priority: ['ultimate', 'attack', 'control', 'defend', 'dispel', 'support', 'heal'] },
    tank:      { label: '🛡 重装守御', desc: '优先嘲讽护盾与反击架势，残血替队友援护半伤', targetPolicy: 'highestThreat', healThreshold: 45, defendThreshold: 85, ultTiming: 'clutch', priority: ['defend', 'dispel', 'heal', 'control', 'support', 'ultimate', 'attack'] },
    healer:    { label: '💚 治疗续航', desc: '优先驱散解控与高线回血，其次群盾回能', targetPolicy: 'lowestHp', healThreshold: 78, defendThreshold: 60, ultTiming: 'clutch', priority: ['dispel', 'heal', 'defend', 'support', 'control', 'ultimate', 'attack'] },
    support:   { label: '✦ 战术辅助', desc: '优先全队增益光环、回能充能与群体护盾', targetPolicy: 'debuffedFirst', healThreshold: 65, defendThreshold: 55, ultTiming: 'round3', priority: ['support', 'dispel', 'heal', 'defend', 'control', 'ultimate', 'attack'] },
    harasser:  { label: '🕸 袭扰控场', desc: '优先硬控眩晕、破甲致盲与持续毒燃压制', targetPolicy: 'highestThreat', healThreshold: 40, defendThreshold: 40, ultTiming: 'always', priority: ['control', 'dispel', 'support', 'ultimate', 'attack', 'defend', 'heal'] },
    berserker: { label: '🔥 狂战血怒', desc: '半血以下进入血怒（增伤+30%），拼命换血反杀', targetPolicy: 'highestHp', healThreshold: 20, defendThreshold: 20, ultTiming: 'clutch', priority: ['ultimate', 'attack', 'summon', 'defend', 'control', 'support', 'dispel', 'heal'] },
    kiter:     { label: '🌪 游击消耗', desc: '优先挂持续毒燃与减速致盲，拉扯风筝消耗', targetPolicy: 'debuffedFirst', healThreshold: 50, defendThreshold: 55, ultTiming: 'round3', priority: ['summon', 'control', 'defend', 'attack', 'ultimate', 'support', 'dispel', 'heal'] },
    summoner:  { label: '🕯 召唤御灵', desc: '优先按固定轮数召唤随从铺场，配合护盾与控场消耗', targetPolicy: 'highestThreat', healThreshold: 55, defendThreshold: 50, ultTiming: 'round3', priority: ['summon', 'heal', 'dispel', 'support', 'defend', 'control', 'ultimate', 'attack'] },
  };
  function makeDefaultTacticPlan(tacticKey) {
    const meta = TACTIC_META[tacticKey] || TACTIC_META.balanced;
    return {
      priority: [...meta.priority],
      disabled: [],
      healThreshold: meta.healThreshold,
      defendThreshold: meta.defendThreshold,
      targetPolicy: meta.targetPolicy,
      ultTiming: meta.ultTiming,
    };
  }
  function normalizeTacticPlan(unit) {
    const base = makeDefaultTacticPlan(unit.tactic || 'balanced');
    const p = unit.tacticPlan;
    if (!p || typeof p !== 'object') return base;
    const valid = (Array.isArray(p.priority) ? p.priority : []).filter(k => TACTIC_STEP_META[k]);
    for (const k of DEFAULT_PRIORITY) if (!valid.includes(k)) valid.push(k);
    return {
      priority: valid,
      disabled: Array.isArray(p.disabled) ? p.disabled.filter(k => TACTIC_STEP_META[k]) : [],
      healThreshold: Math.min(95, Math.max(10, Number(p.healThreshold ?? base.healThreshold) || base.healThreshold)),
      defendThreshold: Math.min(95, Math.max(10, Number(p.defendThreshold ?? base.defendThreshold) || base.defendThreshold)),
      targetPolicy: TARGET_POLICY_META[p.targetPolicy] ? p.targetPolicy : base.targetPolicy,
      ultTiming: ULT_TIMING_META[p.ultTiming] ? p.ultTiming : base.ultTiming,
    };
  }
  /** 13 种真实可结算的战术功能招式类型（含召唤流） */
  const SKILL_ROLE_META = {
    attack:      { label: '⚔ 进攻输出', color: '#8e1f16', autoDefault: false, tip: '常规高伤直击、多段连击或范围爆发' },
    heal:        { label: '💚 治疗回血', color: '#1f6e38', autoDefault: true,  tip: '恢复单/多名受伤队友 HP' },
    defend:      { label: '🛡 防御/嘲讽护盾', color: '#2b5882', autoDefault: true,  tip: '自身获护盾+防御+4，嘲讽吸引火力并援护残血队友' },
    support:     { label: '✦ 辅助/全队增益', color: '#9a6b14', autoDefault: true,  tip: '全队防御+3、命中+2、伤害+20%并附赠护盾' },
    harass:      { label: '🕸 袭扰/破甲致盲', color: '#6b2c68', autoDefault: false, tip: '命中施加破甲(-3防)、致盲(-3命中)、虚弱(-20%伤)' },
    control:     { label: '⛓ 控制/眩晕冰冻', color: '#3b4f8c', autoDefault: false, tip: '命中使目标眩晕/冰冻跳过下轮（受霸体与递减保护）' },
    dispel:      { label: '💧 净化/驱散解控', color: '#1e7874', autoDefault: true,  tip: '清除友方全部负面/控制/毒燃并小额回血' },
    dot:         { label: '☠ 持续伤害/毒燃', color: '#5c2a4e', autoDefault: false, tip: '命中后附加3轮流血/灼烧/剧毒，每轮初无视护甲扣血' },
    counter:     { label: '⚡ 反击架势/招架', color: '#8a4c16', autoDefault: true,  tip: '2轮防御+2、减伤20%，每次受击自动反击60%伤害' },
    shield_ally: { label: '🔰 群体护盾/壁垒', color: '#2b6a6c', autoDefault: true,  tip: '为全队或低血队友施加高额吸收护盾' },
    restore:     { label: '🔋 蓝体回能/充能', color: '#2c6b3f', autoDefault: true,  tip: '为自身及资源最缺队友回复 MP 与 SP' },
    execute:     { label: '🗡 破盾斩杀/易伤', color: '#7a1414', autoDefault: false, tip: '无视护盾；目标<40%血时1.75倍斩杀并挂易伤(+25%受击)' },
    summon:      { label: '🕯 召唤契约/召唤物', color: '#5c3b8a', autoDefault: true,  tip: '按固定轮数或周期召唤独立随从单位入场作战（召唤物数值嵌套于技能内，支持下拉选预定模板）' },
  };
  /** 22 种从「普通」到「传说」全位阶梯队预定召唤物模板（亦支持直接引用世界书 168 实体） */
  const SUMMON_PRESETS = [
    // 普通级（一阶）
    { id: 'sm_skeleton_legion', name: '骷髅军团',       rank: '普通', hp: 38,  def: 12, dice: '1d8+2',  hit: 4, role: 'attacker', elem: 'dark',    triggerMode: 'every_n', triggerRound: 2, count: 3, maxActive: 6, duration: 4 },
    { id: 'sm_goblin_scout',    name: '哥布林袭扰斥候', rank: '普通', hp: 32,  def: 13, dice: '1d6+3',  hit: 5, role: 'harasser', elem: 'phys',    triggerMode: 'every_n', triggerRound: 2, count: 2, maxActive: 5, duration: 4 },
    { id: 'sm_wisp_healer',     name: '微光治愈妖精',   rank: '普通', hp: 34,  def: 13, dice: '2d6+3',  hit: 4, role: 'healer',   elem: 'holy',    triggerMode: 'every_n', triggerRound: 2, count: 1, maxActive: 3, duration: 4 },
    { id: 'sm_bone_hound',      name: '腐骨猎犬',       rank: '普通', hp: 42,  def: 13, dice: '1d8+3',  hit: 5, hits: 2, role: 'attacker', elem: 'dark', triggerMode: 'every_n', triggerRound: 2, count: 2, maxActive: 4, duration: 4 },
    // 超凡级（二阶）
    { id: 'sm_earth_sprite',    name: '土元素精灵',     rank: '超凡', hp: 78,  def: 16, dice: '2d6+4',  hit: 6, role: 'tank',     elem: 'earth',   triggerMode: 'every_n', triggerRound: 2, count: 1, maxActive: 3, duration: 5 },
    { id: 'sm_fire_sprite',     name: '火元素精灵',     rank: '超凡', hp: 62,  def: 14, dice: '2d8+4',  hit: 7, aoe: 2, role: 'attacker', elem: 'fire', triggerMode: 'every_n', triggerRound: 2, count: 2, maxActive: 4, duration: 4 },
    { id: 'sm_wind_sprite',     name: '风元素精灵',     rank: '超凡', hp: 58,  def: 16, dice: '2d6+4',  hit: 8, role: 'harasser', elem: 'wind',    triggerMode: 'every_n', triggerRound: 2, count: 1, maxActive: 3, duration: 4 },
    { id: 'sm_husk_decoy',      name: '残壳诱饵分身',   rank: '超凡', hp: 60,  def: 16, dice: '2d6+4',  hit: 7, role: 'tank',     elem: 'dark',    triggerMode: 'every_n', triggerRound: 2, count: 1, maxActive: 2, duration: 4 },
    { id: 'sm_star_sprite',     name: '星辉回能精灵',   rank: '超凡', hp: 68,  def: 15, dice: '2d8+8',  hit: 6, role: 'support',  elem: 'holy',    triggerMode: 'every_n', triggerRound: 3, count: 1, maxActive: 2, duration: 4 },
    // 精英级（三阶）
    { id: 'sm_undead_knight',   name: '深渊亡灵骑士',   rank: '精英', hp: 95,  def: 16, dice: '3d8+6',  hit: 9, role: 'attacker', elem: 'dark',    triggerMode: 'every_n', triggerRound: 2, count: 2, maxActive: 4, duration: 5 },
    { id: 'sm_fire_elem',       name: '烈焰元素卫士',   rank: '精英', hp: 105, def: 15, dice: '3d8+6',  hit: 9, aoe: 2, role: 'attacker', elem: 'fire', triggerMode: 'every_n', triggerRound: 3, count: 1, maxActive: 3, duration: 5 },
    { id: 'sm_shadow_wolf',     name: '深渊暗影魔狼',   rank: '精英', hp: 85,  def: 16, dice: '2d6+5',  hit: 9, hits: 2, role: 'harasser', elem: 'dark', triggerMode: 'every_n', triggerRound: 2, count: 2, maxActive: 4, duration: 4 },
    { id: 'sm_rift_beast',      name: '裂隙精英魔兽',   rank: '精英', hp: 110, def: 17, dice: '3d8+6',  hit: 10, role: 'attacker', elem: 'dark',   triggerMode: 'every_n', triggerRound: 2, count: 2, maxActive: 4, duration: 5 },
    { id: 'sm_arcane_turret',   name: '时钟塔魔导炮台', rank: '精英', hp: 78,  def: 16, dice: '3d10+5', hit: 12, auto: true, role: 'attacker', elem: 'thunder', triggerMode: 'every_n', triggerRound: 2, count: 1, maxActive: 3, duration: 4 },
    // 史诗级（四阶）
    { id: 'sm_lich_lord',       name: '大巫妖·骸骨领主', rank: '史诗', hp: 155, def: 18, dice: '4d10+8', hit: 12, aoe: 2, role: 'harasser', elem: 'dark', triggerMode: 'every_n', triggerRound: 3, count: 1, maxActive: 2, duration: 6 },
    { id: 'sm_lava_colossus',   name: '熔岩巨像领主',   rank: '史诗', hp: 210, def: 21, dice: '4d10+8', hit: 11, role: 'tank',     elem: 'fire',    triggerMode: 'every_n', triggerRound: 3, count: 1, maxActive: 2, duration: 6 },
    { id: 'sm_holy_angel',      name: '圣光炽天使',     rank: '史诗', hp: 135, def: 18, dice: '4d8+8',  hit: 11, role: 'healer',   elem: 'holy',    triggerMode: 'every_n', triggerRound: 3, count: 1, maxActive: 2, duration: 5 },
    { id: 'sm_frost_drake',     name: '远古冰霜幼龙',   rank: '史诗', hp: 165, def: 19, dice: '4d8+8',  hit: 12, aoe: 2, role: 'harasser', elem: 'ice', triggerMode: 'at_round', triggerRound: 3, count: 1, maxActive: 1, duration: 0 },
    { id: 'sm_bone_dragon',     name: '深渊骨龙',       rank: '史诗', hp: 195, def: 20, dice: '5d8+8',  hit: 12, aoe: 2, role: 'attacker', elem: 'dark', triggerMode: 'at_round', triggerRound: 3, count: 1, maxActive: 2, duration: 6 },
    // 传说级（五阶）
    { id: 'sm_death_emperor',   name: '不死帝王·死灵大君', rank: '传说', hp: 280, def: 22, dice: '6d10+12', hit: 15, aoe: 2, role: 'attacker', elem: 'dark', triggerMode: 'at_round', triggerRound: 3, count: 1, maxActive: 1, duration: 0 },
    { id: 'sm_elemental_titan', name: '元素君王·原初泰坦', rank: '传说', hp: 340, def: 24, dice: '6d10+10', hit: 14, aoe: 3, role: 'tank', elem: 'earth', triggerMode: 'at_round', triggerRound: 3, count: 1, maxActive: 1, duration: 0 },
    { id: 'sm_arch_seraph',     name: '天穹炽天使长',   rank: '传说', hp: 240, def: 21, dice: '5d10+12', hit: 14, aoe: 5, role: 'support',  elem: 'holy',    triggerMode: 'at_round', triggerRound: 2, count: 1, maxActive: 1, duration: 0 },
  ];
  function normalizeSummonSpec(raw, fallbackName) {
    const s = raw && typeof raw === 'object' ? raw : {};
    return {
      name: String(s.name || fallbackName || '契约召唤物').trim(),
      rank: RANK_TABLE[s.rank] ? s.rank : '精英',
      hp: Math.max(10, Number(s.hp) || 90),
      def: Math.max(8, Number(s.def) || 15),
      dice: String(s.dice || '3d8+5').trim(),
      hit: Number(s.hit ?? 8) || 8,
      hits: Math.max(1, Math.min(4, Number(s.hits) || 1)),
      aoe: Math.max(1, Math.min(4, Number(s.aoe) || 1)),
      auto: !!s.auto,
      role: TACTIC_META[s.role] ? s.role : 'attacker',
      elem: ELEM_META[s.elem] ? s.elem : 'phys',
      triggerMode: s.triggerMode === 'at_round' ? 'at_round' : 'every_n',
      triggerRound: Math.max(1, Math.min(30, Number(s.triggerRound) || 2)),
      count: Math.max(1, Math.min(4, Number(s.count) || 1)),
      maxActive: Math.max(1, Math.min(6, Number(s.maxActive) || 3)),
      duration: Math.max(0, Math.min(20, Number(s.duration ?? 4))),
    };
  }
  const RULE_TIER_META = {
    blessing: { label: '🕊 加护', color: '#1f6a5c', bg: 'rgba(34,126,108,.12)' },
    mechanic: { label: '⚙ 机制', color: '#8a5216', bg: 'rgba(168,105,24,.13)' },
    ougi:     { label: '✧ 奥义', color: '#8c3b18', bg: 'rgba(186,92,38,.12)' },
    power:    { label: '❖ 权能', color: '#642b78', bg: 'rgba(116,52,148,.12)' },
    law:      { label: '⚖ 法则', color: '#9e1c18', bg: 'rgba(176,34,26,.13)' },
  };
  /** 27 种引擎原生可执行规则原子（加护 / 机制 / 奥义 / 权能 / 法则通用积木） */
  const RULE_EFFECT_META = {
    cond_revive:     { label: '⚙ 共命机制（爆发/高频斩杀破重生）', p1: '单发斩杀伤害阈值', p2: '或单轮受击次数', d1: 80, d2: 4, fmt: r => `【机制】HP归零时若未达成「单次致命伤害 ≥ ${r.value || 80}」或「本轮累计受击 ≥ ${r.value2 || 4} 次」，则触发机制重生恢复 50% HP（最多 ${r.maxTriggers || 3} 次）；达标则直接破除机制斩杀` },
    revive:          { label: '♾ 死而复生 / 死亡回溯（多次复活）', p1: '复活次数', p2: '每次回血%', d1: 3, d2: 100, fmt: r => `${r.isRewind ? '死亡回溯复活' : '死亡时自动复活'} ${r.value || 1} 次（每次回 ${r.value2 || 50}% HP 并清减益${r.invulnTurns ? `，并获 ${r.invulnTurns} 轮完全无敌` : ''}${r.extraTurn ? ' + 立即额外完整回合' : ''}）` },
    extra_actions:   { label: '⚡ 多重行动 / 瞬发连动（每轮额外行动）', p1: '额外行动次数', p2: '', d1: 1, d2: 0, fmt: r => `每回合可执行额外 ${r.value || 1} 次完整动作（瞬发连动）` },
    dmg_cap_pct:     { label: '💠 绝对领域（单次受击上限%）', p1: '单次最大受击%', p2: '', d1: 25, d2: 0, fmt: r => `单次受击伤害不超过最大 HP 的 ${r.value || 25}%` },
    immortal_rounds: { label: '⏳ 限轮不死法则（N轮内杀不死）', p1: '不死轮数(N)', p2: '重构回血%', d1: 10, d2: 100, fmt: r => `前 ${r.value || 10} 回合内无论受多高伤害都不会死亡，触底立刻重构恢复 ${r.value2 || 100}% HP 再战` },
    reroll:          { label: '🎲 命运重投（未命中自动重投）', p1: '每场重投次数', p2: '', d1: 3, d2: 0, fmt: r => `攻击未命中或大失败时自动重投 d20 取高值（每场限 ${r.value || 1} 次）` },
    stat_amp:        { label: '🕊 本源增幅（伤害% / HP上限%）', p1: '伤害增幅%', p2: 'HP上限%', d1: 25, d2: 20, fmt: r => `${r.value ? `伤害 ${r.value > 0 ? '+' : ''}${r.value}%` : ''}${r.value && r.value2 ? ' · ' : ''}${r.value2 ? `HP上限 ${r.value2 > 0 ? '+' : ''}${r.value2}%` : ''}` || '基础增幅' },
    hit_def_amp:     { label: '✨ 技艺恩赐（常驻命中 / 防御）', p1: '命中 +N', p2: '防御 +M', d1: 2, d2: 2, fmt: r => `${r.value ? `命中 +${r.value}` : ''}${r.value && r.value2 ? ' · ' : ''}${r.value2 ? `防御 +${r.value2}` : ''}` || '常驻强化' },
    dmg_reduce:      { label: '🛡 绝对减伤（法则护体）', p1: '减伤百分比%', p2: '', d1: 25, d2: 0, fmt: r => `受到的所有伤害减免 ${r.value || 20}%` },
    reflect:         { label: '🪞 因果反伤（伤害返还）', p1: '反伤百分比%', p2: '', d1: 30, d2: 0, fmt: r => `受击时将 ${r.value || 25}% 伤害返还给攻击者` },
    true_dmg_aura:   { label: '🔥 领域灼烧（每轮真实伤害）', p1: '每轮群体真伤', p2: '', d1: 18, d2: 0, fmt: r => `每回合初对敌方全体造成 ${r.value || 15} 点真实伤害` },
    lifesteal:       { label: '🩸 掠夺生机（攻击吸血）', p1: '吸血百分比%', p2: '', d1: 25, d2: 0, fmt: r => `造成伤害的 ${r.value || 20}% 转化为自身 HP` },
    shield_regen:    { label: '💠 永恒壁垒（每轮护盾）', p1: '每轮护盾值', p2: '', d1: 30, d2: 0, fmt: r => `每回合初自动获得 ${r.value || 25} 点吸收护盾` },
    team_buff:       { label: '☀ 全队光环（攻防增幅）', p1: '全队防御+N', p2: '全队增伤%', d1: 3, d2: 20, fmt: r => `全队常驻防御 +${r.value || 2}、伤害 +${r.value2 || 15}%` },
    debuff_aura:     { label: '☠ 领域威压（压制敌方）', p1: '敌方防御-N', p2: '敌方命中-N', d1: 2, d2: 2, fmt: r => `敌方全体常驻防御 -${r.value || 2}、命中 -${r.value2 || 2}` },
    control_immune:  { label: '⚡ 法则霸体（免疫袭扰/控制）', p1: '生效(1)', p2: '', d1: 1, d2: 0, fmt: () => '免疫一切破甲、致盲、削弱、眩晕与控制效果' },
    crit_boost:      { label: '✦ 因果必暴（暴击扩域）', p1: '暴击阈值(如18)', p2: '', d1: 18, d2: 0, fmt: r => `所有攻击暴击范围扩大至 ${r.value || 18}-20` },
    execute:         { label: '⚰ 斩杀律令（残血即死/加伤）', p1: '残血阈值%', p2: '', d1: 25, d2: 0, fmt: r => `目标 HP ≤ ${r.value || 25}% 时伤害 ×1.5（≤ ${Math.floor((r.value || 25) / 2)}% 直接斩杀）` },
    burst_ult:       { label: '💥 权能爆发（领域一次性冲击）', p1: '每场次数', p2: '群体目标数', d1: 1, d2: 3, hasDice: true, fmt: r => `领域权能爆发 ${r.dice || '6d10+10'} 必中（群${r.value2 || 2}，限${r.value || 1}次）` },
    armor_pierce:    { label: '🗡 破甲贯通（无视防御值）', p1: '无视防御点', p2: '', d1: 4, d2: 0, fmt: r => `所有攻击无视目标 ${r.value || 4} 点防御值` },
    low_hp_enrage:   { label: '🔥 残血狂暴（低血增伤/加命中）', p1: '触发血线%', p2: '增伤百分比%', d1: 50, d2: 35, fmt: r => `自身 HP ≤ ${r.value || 50}% 时伤害 +${r.value2 || 35}%、命中 +2` },
    cost_reduce:     { label: '⚡ 节能回路（降耗 / 无视消耗）', p1: '降耗百分比%', p2: '', d1: 50, d2: 0, fmt: r => (r.value >= 100 ? '所有技能与法术无视 MP/SP 消耗' : `技能与法术 MP/SP 消耗降低 ${r.value || 50}%`) },
    team_regen:      { label: '💚 群体回春光环（全队每轮回血）', p1: '每轮回血量', p2: '', d1: 12, d2: 0, fmt: r => `每回合初为友方全体恢复 ${r.value || 12} 点 HP` },
    max_hp_shred:    { label: '💀 灵魂剥离（命中削减最大HP）', p1: '每次削减%', p2: '', d1: 8, d2: 0, fmt: r => `攻击命中削减目标 ${r.value || 8}% 最大 HP 上限（最低保留 40%）` },
    true_strike:     { label: '🎯 因果必中（攻击不可闪避）', p1: '生效(1)', p2: '', d1: 1, d2: 0, fmt: () => '所有常规攻击无视闪避检定，强制必中' },
    opening_fear:    { label: '👁 入场威压（龙威 / 位格压制）', p1: '持续轮数', p2: '', d1: 2, d2: 0, fmt: r => `开场震慑敌方全体，附加 ${r.value || 2} 轮破甲(-3防)与致盲(-3命中)` },
    self_regen:      { label: '🌿 急速再生（每轮自身回血）', p1: '每轮回血量', p2: '', d1: 15, d2: 0, fmt: r => `每回合初自身额外恢复 ${r.value || 15} 点 HP` },
  };
  /** 伊瑟利亚 3.9 全套官方本源加护可执行数据库（同步自开局.html 与 世界书/神明/加护与权能.yaml） */
  const OFFICIAL_BLESSINGS = [
    { group: '唯一加护', name: '死亡回溯', desc: '本源意志给予的命运回溯：战斗中死后自动时间倒流复活 3 次（每次满血 100% 重返并清除负面状态）。',
      atoms: [{ tier: 'blessing', name: '死亡回溯', effectType: 'revive', value: 3, value2: 100, isRewind: true, desc: '死后时间回溯满血复活 3 次并清负面' }] },
    { group: '传说命格', name: '勇者命格', desc: '物理命中+3、HP上限+35%、暴击范围扩大至18-20、每场1次归零复活50%HP（勇者权能·不屈）。',
      atoms: [
        { tier: 'blessing', name: '勇者命格·战躯', effectType: 'hit_def_amp', value: 3, value2: 2, desc: '攻击检定+3，防御+2' },
        { tier: 'blessing', name: '勇者命格·极锋', effectType: 'crit_boost', value: 18, value2: 0, desc: '暴击范围扩大至18-20' },
        { tier: 'blessing', name: '勇者命格·厚血', effectType: 'stat_amp', value: 15, value2: 35, desc: '伤害+15%、HP上限+35%' },
        { tier: 'blessing', name: '勇者权能·不屈', effectType: 'revive', value: 1, value2: 50, desc: 'HP归零时自动恢复50%最大HP' },
      ] },
    { group: '传说命格', name: '贤者命格', desc: '施法命中+3、伤害+30%、每轮生成45护盾（代价：HP上限-20%）。',
      atoms: [
        { tier: 'blessing', name: '贤者命格·真理', effectType: 'hit_def_amp', value: 3, value2: 0, desc: '施法检定永久+3' },
        { tier: 'blessing', name: '贤者命格·极光代价', effectType: 'stat_amp', value: 30, value2: -20, desc: '伤害+30%（代价：HP上限-20%）' },
        { tier: 'blessing', name: '贤者命格·魔力壁垒', effectType: 'shield_regen', value: 45, value2: 0, desc: '每轮自动生成45点护盾' },
      ] },
    { group: '传说命格', name: '魔女命格', desc: '无视学派限制，全魔法伤害+45%、命中+2，并附带1次必中「魔女权能·镜像」爆发。',
      atoms: [
        { tier: 'blessing', name: '魔女命格·异端', effectType: 'stat_amp', value: 45, value2: 0, desc: '全伤害+45%' },
        { tier: 'blessing', name: '魔女命格·魔流洞察', effectType: 'hit_def_amp', value: 2, value2: 0, desc: '攻击检定+2' },
        { tier: 'blessing', name: '魔女权能·镜像', effectType: 'burst_ult', value: 1, value2: 2, dice: '8d10+12', elem: 'dark', desc: '复制强化必中爆发' },
      ] },
    { group: '传说命格', name: '神龙命格', desc: '天生护甲+4、伤害减免25%、龙威压制敌方命中-2，并附带冰息爆发（5d8）。',
      atoms: [
        { tier: 'blessing', name: '神龙命格·龙鳞', effectType: 'hit_def_amp', value: 2, value2: 4, desc: '力量/命中+2、天生护甲+4' },
        { tier: 'blessing', name: '神龙命格·冰火抗性', effectType: 'dmg_reduce', value: 25, value2: 0, desc: '受到伤害减免25%' },
        { tier: 'blessing', name: '神龙权能·霜威', effectType: 'debuff_aura', value: 1, value2: 2, desc: '龙威气场压制敌方防御-1、命中-2' },
        { tier: 'blessing', name: '神龙命格·绝对冰息', effectType: 'burst_ult', value: 2, value2: 2, dice: '5d8+10', elem: 'ice', desc: '冰息龙息（每场2次）' },
      ] },
    { group: '神授级加护', name: '铁壁的神授', desc: '防御值+4、减伤20%，守护友方承受致命伤。',
      atoms: [
        { tier: 'blessing', name: '铁壁的神授·甲胄', effectType: 'hit_def_amp', value: 0, value2: 4, desc: '防御值+4' },
        { tier: 'blessing', name: '铁壁的神授·守护', effectType: 'dmg_reduce', value: 20, value2: 0, desc: '受到伤害减免20%' },
      ] },
    { group: '神授级加护', name: '元素的神授', desc: '所有元素伤害+25%，施法命中+2。',
      atoms: [
        { tier: 'blessing', name: '元素的神授·增幅', effectType: 'stat_amp', value: 25, value2: 0, desc: '元素伤害+25%' },
        { tier: 'blessing', name: '元素的神授·感知', effectType: 'hit_def_amp', value: 2, value2: 0, desc: '命中+2' },
      ] },
    { group: '神授级加护', name: '命运的神授', desc: '每场3次攻击未命中/大失败时立即重投 d20 取高值。',
      atoms: [{ tier: 'blessing', name: '命运的神授', effectType: 'reroll', value: 3, value2: 0, desc: '每场3次未命中自动重投' }] },
    { group: '神授级加护', name: '生命的神授', desc: 'HP上限+30%，每场1次致死锁血保留20%生命防止暴毙。',
      atoms: [
        { tier: 'blessing', name: '生命的神授·丰盈', effectType: 'stat_amp', value: 0, value2: 30, desc: 'HP上限+30%' },
        { tier: 'blessing', name: '生命的神授·锁血', effectType: 'revive', value: 1, value2: 20, desc: '每场1次致死锁血存活' },
      ] },
    { group: '神授级加护', name: '森林的神授', desc: '防御+2、每回合获得15点自然护盾保护。',
      atoms: [
        { tier: 'blessing', name: '森林的神授·灵动', effectType: 'hit_def_amp', value: 1, value2: 2, desc: '命中+1、防御+2' },
        { tier: 'blessing', name: '森林的神授·共生', effectType: 'shield_regen', value: 15, value2: 0, desc: '每轮15自然护盾' },
      ] },
    { group: '神授级加护', name: '渡鸦的神授', desc: '空间穿梭灵巧，防御+3、命中+2。',
      atoms: [{ tier: 'blessing', name: '渡鸦的神授', effectType: 'hit_def_amp', value: 2, value2: 3, desc: '命中+2、防御+3' }] },
    { group: '恩赐级加护', name: '剑术的恩赐', desc: '近战命中+1，暴击范围扩大至19-20。',
      atoms: [
        { tier: 'blessing', name: '剑术的恩赐·精准', effectType: 'hit_def_amp', value: 1, value2: 0, desc: '命中+1' },
        { tier: 'blessing', name: '剑术的恩赐·锐锋', effectType: 'crit_boost', value: 19, value2: 0, desc: '暴击范围19-20' },
      ] },
    { group: '恩赐级加护', name: '魔力亲和的恩赐', desc: '命中+1、伤害+12%。',
      atoms: [
        { tier: 'blessing', name: '魔力亲和·增幅', effectType: 'stat_amp', value: 12, value2: 0, desc: '法术效能+12%' },
        { tier: 'blessing', name: '魔力亲和·感应', effectType: 'hit_def_amp', value: 1, value2: 0, desc: '命中+1' },
      ] },
    { group: '恩赐级加护', name: '命运的硬币', desc: '每场1次攻击未命中时自动重投 d20 取较高值。',
      atoms: [{ tier: 'blessing', name: '命运的硬币', effectType: 'reroll', value: 1, value2: 0, desc: '每场1次厄运重投' }] },
    { group: '恩赐级加护', name: '探求者之眼', desc: '洞察敌方弱点，命中+2、伤害+10%。',
      atoms: [
        { tier: 'blessing', name: '探求者之眼·弱点', effectType: 'stat_amp', value: 10, value2: 0, desc: '弱点增伤+10%' },
        { tier: 'blessing', name: '探求者之眼·洞察', effectType: 'hit_def_amp', value: 2, value2: 0, desc: '命中+2' },
      ] },
    { group: '回响级加护', name: '剑术的回响', desc: '近战武器攻击检定+1。', atoms: [{ tier: 'blessing', name: '剑术的回响', effectType: 'hit_def_amp', value: 1, value2: 0, desc: '命中+1' }] },
    { group: '回响级加护', name: '弓术的回响', desc: '远程武器攻击检定+1。', atoms: [{ tier: 'blessing', name: '弓术的回响', effectType: 'hit_def_amp', value: 1, value2: 0, desc: '命中+1' }] },
    { group: '回响级加护', name: '生命的回响', desc: 'HP上限+10%。', atoms: [{ tier: 'blessing', name: '生命的回响', effectType: 'stat_amp', value: 0, value2: 10, desc: 'HP上限+10%' }] },
    { group: '回响级加护', name: '魔力的回响', desc: '魔力亲和微弱增幅，伤害+8%。', atoms: [{ tier: 'blessing', name: '魔力的回响', effectType: 'stat_amp', value: 8, value2: 0, desc: '法术伤害+8%' }] },
    { group: '回响级加护', name: '信仰的回响', desc: '圣光庇护，防御+1、每轮+8护盾。', atoms: [{ tier: 'blessing', name: '信仰的回响', effectType: 'shield_regen', value: 8, value2: 0, desc: '每轮+8圣光护盾' }] },
    { group: '回响级加护', name: '幸运的回响', desc: '每场1次避免大失败重投。', atoms: [{ tier: 'blessing', name: '幸运的回响', effectType: 'reroll', value: 1, value2: 0, desc: '每场1次重投' }] },
    { group: '终焉残缺命格', name: '狂战命格（残缺）', desc: '龙骸之躯：HP上限+150%、伤害+25%、免控霸体。',
      atoms: [
        { tier: 'blessing', name: '狂战命格·龙骸', effectType: 'stat_amp', value: 25, value2: 150, desc: 'HP上限+150%、伤害+25%' },
        { tier: 'blessing', name: '狂战命格·霸体', effectType: 'control_immune', value: 1, value2: 0, desc: '免疫控制与击退' },
      ] },
    { group: '终焉残缺命格', name: '圣女命格（残缺）', desc: '绝对无垢免控、全队防御+3与伤害+20%、每轮35圣光护盾。',
      atoms: [
        { tier: 'blessing', name: '圣女命格·无垢', effectType: 'control_immune', value: 1, value2: 0, desc: '免疫控制与污染' },
        { tier: 'blessing', name: '圣女命格·神圣链接', effectType: 'team_buff', value: 3, value2: 20, desc: '全队防+3、伤+20%' },
        { tier: 'blessing', name: '圣女命格·破晓盾', effectType: 'shield_regen', value: 35, value2: 0, desc: '每轮35护盾' },
      ] },
    { group: '终焉残缺命格', name: '勇者命格（残缺）', desc: '全物理命中+4、暴击18-20、25%残血斩杀律令。',
      atoms: [
        { tier: 'blessing', name: '勇者残缺·共鸣', effectType: 'hit_def_amp', value: 4, value2: 0, desc: '攻击检定+4' },
        { tier: 'blessing', name: '勇者残缺·绝境斩杀', effectType: 'execute', value: 25, value2: 0, desc: '25%残血斩杀律令' },
      ] },
  ];
  function findOfficialBlessing(nameOrText) {
    const s = String(nameOrText || '').trim();
    if (!s || s === '无' || s === '无加护') return null;
    return OFFICIAL_BLESSINGS.find(b => b.name === s || s.includes(b.name));
  }
  const ELEM_META = {
    phys:    { name: '物理', color: '#7c4728', stroke: '#8f3f25', icon: '⚔' },
    fire:    { name: '火焰', color: '#b53a1e', stroke: '#d64e24', icon: '🔥' },
    ice:     { name: '寒霜', color: '#2b6a88', stroke: '#3c8ab0', icon: '❄' },
    thunder: { name: '雷霆', color: '#9a7a14', stroke: '#c79e1c', icon: '⚡' },
    water:   { name: '水流', color: '#2a588a', stroke: '#3b73b0', icon: '💧' },
    wind:    { name: '疾风', color: '#2f6e55', stroke: '#419474', icon: '🌪' },
    earth:   { name: '岩土', color: '#6b5432', stroke: '#8c6e42', icon: '⛰' },
    holy:    { name: '圣光', color: '#a87d1a', stroke: '#d4a328', icon: '☀' },
    dark:    { name: '死蚀', color: '#5c284a', stroke: '#85366a', icon: '☠' },
  };

  function mulberry32(seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function attrMod(v) { const n = Number(v); return Number.isFinite(n) ? Math.floor((n - 10) / 2) : 0; }
  function getRankInfo(rankStr) {
    for (const k of RANK_LIST) if (String(rankStr || '').includes(k)) return { name: k, ...RANK_TABLE[k] };
    return { name: '普通', ...RANK_TABLE['普通'] };
  }
  function inferElem(text) {
    const t = String(text || '');
    if (/火|焰|炎|灼|熔/.test(t)) return 'fire';
    if (/冰|霜|冻|寒/.test(t)) return 'ice';
    if (/雷|电/.test(t)) return 'thunder';
    if (/水|潮|海|液/.test(t)) return 'water';
    if (/风|岚|气/.test(t)) return 'wind';
    if (/土|岩|地|震|石/.test(t)) return 'earth';
    if (/圣|光耀|净|神术|光/.test(t)) return 'holy';
    if (/死|蚀|暗|深渊|影|血|毒|腐/.test(t)) return 'dark';
    return 'phys';
  }
  function inferAttr(text, attrs) {
    const t = String(text || '');
    for (const full of ATTR_LIST) if (t.includes(full)) return full;
    for (const [sh, full] of Object.entries(ATTR_SHORT)) {
      if (new RegExp(`(?:^|[^\\u4e00-\\u9fa5])${sh}(?:$|[^\\u4e00-\\u9fa5])`).test(t)) return full;
    }
    if (/远程|弓|矢|穿刺|暗影|刺杀|飞刃/.test(t)) return '敏捷';
    if (/神术|圣光|光耀|信仰|祷|治愈|牧师/.test(t)) return '感知';
    if (/魔法|法术|元素|火焰|冰|雷|水|土|死灵|死蚀|塑能|奥术|精神|吐息|龙息/.test(t)) return '智力';
    if (/近战|斩击|挥砍|钝击|重击|物理|盾|锤|斧/.test(t)) return '力量';
    const best = Object.entries(attrs || {}).sort((a, b) => b[1] - a[1])[0];
    return best ? best[0] : '力量';
  }
  function diceAvg(expr) {
    const s = String(expr || '0').replace(/\s+/g, '');
    const dice = [...s.matchAll(/(\d*)[dD](\d+)/g)].reduce((acc, m) => acc + (m[1] ? parseInt(m[1], 10) : 1) * ((parseInt(m[2], 10) + 1) / 2), 0);
    const flat = [...s.replace(/(\d*)[dD](\d+)/g, '').matchAll(/[+-]?\d+/g)].reduce((acc, m) => acc + parseInt(m[0], 10), 0);
    return Math.max(0, dice + flat);
  }
  function rollDiceExpr(expr, isCrit, rng) {
    const s = String(expr || '1d6').replace(/\s+/g, '');
    let total = 0; const parts = [];
    const diceRe = /(\d*)[dD](\d+)/g; let m;
    while ((m = diceRe.exec(s)) !== null) {
      const cnt = Math.min(60, Math.max(1, m[1] ? parseInt(m[1], 10) : 1) * (isCrit ? 2 : 1));
      const faces = Math.max(2, parseInt(m[2], 10));
      const rolls = []; let sub = 0;
      for (let i = 0; i < cnt; i++) { const v = Math.floor(rng() * faces) + 1; rolls.push(v); sub += v; }
      total += sub; parts.push(`${cnt}d${faces}[${rolls.join(',')}]`);
    }
    let flatSum = 0;
    for (const fm of [...s.replace(/(\d*)[dD](\d+)/g, '').matchAll(/[+-]?\d+/g)]) flatSum += parseInt(fm[0], 10);
    total += flatSum;
    const detail = parts.join('+') + (flatSum > 0 ? `+${flatSum}` : flatSum < 0 ? `${flatSum}` : '');
    return { total: Math.max(0, total), detail: detail || String(total) };
  }

  /** 自然语言语义解析器：将中文法则/权能/奥义描述自动翻译为可执行的规则原子 */
  function parseRuleAtomsFromText(tier, name, desc) {
    const t = String(desc || '');
    const out = [];
    // 0. 优先匹配官方本源加护全量预设（仅在加护层级或纯加护名称时替换）
    const ob = findOfficialBlessing(name) || findOfficialBlessing(t);
    if (ob && (tier === 'blessing' || (!t.includes('减免') && !t.includes('护盾') && !t.includes('伤害')))) {
      return ob.atoms.map(a => ({ ...a }));
    }
    // 0.5 限轮不死法则（前N轮/回合内不会死亡 / 双方不死）
    if (/(?:轮|回合).*(?:不死|不会死|杀不死|无法死亡)|(?:不死|免死).*\d+\s*(?:轮|回合)|限轮不死/.test(t + name)) {
      const m = (t + name).match(/(\d+)\s*(?:轮|回合)/);
      out.push({
        tier, name, effectType: 'immortal_rounds',
        value: Math.min(50, Math.max(1, m ? parseInt(m[1], 10) : 10)),
        value2: 100, desc: t,
      });
    }
    // 0.8 条件重生 / 共命斩杀机制（如九头蛇：未被单次高伤或高频齐斩则重生）
    if (/同时斩杀|共命|切断.*头|单次.*(?:伤害|爆发).*斩杀|高频.*(?:伤害|连击).*杀死/.test(t + name)) {
      const dmgM = t.match(/(\d+)\s*点?(?:伤害|爆发)/);
      const hitM = t.match(/(\d+)\s*次/);
      out.push({
        tier: 'mechanic', name, effectType: 'cond_revive',
        value: dmgM ? Math.max(30, parseInt(dmgM[1], 10)) : 80,
        value2: hitM ? Math.max(2, parseInt(hitM[1], 10)) : 4,
        maxTriggers: 3, desc: t,
      });
    }
    // 1. 复活 / 死亡回溯 / 不死 / 重启（含复活后无敌与额外完整回合解析）
    if (!out.some(a => a.effectType === 'immortal_rounds' || a.effectType === 'cond_revive') && /复活|重生|重启|不死|归零.*恢复|死亡回溯|锁血/.test(t + name)) {
      const isRewind = /死亡回溯|时间倒流|回档/.test(t + name);
      const cntM = t.match(/(\d+)\s*次/) || (/(?:多次|反复)/.test(t) || isRewind ? [null, '3'] : [null, '1']);
      const pctM = t.match(/(\d+)\s*%/);
      const isFull = /满血|全部|100%/.test(t) || isRewind;
      const invM = t.match(/(\d+)\s*(?:轮|回合).*无敌|无敌\s*(\d+)\s*(?:轮|回合)/);
      const invulnTurns = invM ? Math.min(3, parseInt(invM[1] || invM[2], 10) || 1) : (/完全无敌|无敌/.test(t) ? 1 : 0);
      const extraTurn = /额外.*(?:完整)?回合|额外行动|立即行动/.test(t);
      out.push({
        tier, name, effectType: 'revive', isRewind, invulnTurns, extraTurn,
        value: Math.min(10, Math.max(1, parseInt(cntM[1], 10) || 1)),
        value2: isFull ? 100 : (pctM ? Math.min(100, Math.max(10, parseInt(pctM[1], 10))) : 50),
        desc: t,
      });
    }
    // 1.2 每轮额外行动 / 绝对领域单次受击封顶
    if (/每轮.*额外.*(?:释放|行动|两次|一次|次)/.test(t)) {
      const m = t.match(/额外.*?(?:释放|行动).*?([一二两12])\s*次/);
      const n = m ? (/[二两2]/.test(m[1]) ? 1 : 1) : 1;
      out.push({ tier, name, effectType: 'extra_actions', value: n, value2: 0, desc: t });
    }
    if (/单次受击不超过.*(\d+)\s*%|单次伤害上限.*(\d+)\s*%/.test(t)) {
      const m = t.match(/(\d+)\s*%/);
      out.push({ tier, name, effectType: 'dmg_cap_pct', value: Math.max(10, Math.min(60, m ? parseInt(m[1], 10) : 25)), value2: 0, desc: t });
    }
    // 1.5 命运重投
    if (/重投|避免大失败|命运的硬币|命运的神授/.test(t + name)) {
      const m = t.match(/(\d+)\s*次/);
      out.push({ tier, name, effectType: 'reroll', value: m ? Math.min(10, parseInt(m[1], 10)) : 1, value2: 0, desc: t });
    }
    // 2. 反伤
    if (/反弹|返还/.test(t)) {
      const m = t.match(/(\d+)\s*%/);
      out.push({ tier, name, effectType: 'reflect', value: m ? parseInt(m[1], 10) : 25, value2: 0, desc: t });
    }
    // 3. 减伤
    if (/(?:减免|减伤|抗性|降低)/.test(t) && /\d+\s*%/.test(t)) {
      const m = t.match(/(\d+)\s*%/);
      const val = Math.min(65, parseInt(m[1], 10));
      out.push({ tier, name, effectType: 'dmg_reduce', value: val, value2: 0, desc: t });
    } else if (/伤害减半|物理伤害减半/.test(t)) {
      out.push({ tier, name, effectType: 'dmg_reduce', value: 35, value2: 0, desc: t });
    }
    // 4. 吸血
    if (/吸血|转化.*HP|生命汲取/.test(t)) {
      const m = t.match(/(\d+)\s*%/);
      out.push({ tier, name, effectType: 'lifesteal', value: m ? parseInt(m[1], 10) : 20, value2: 0, desc: t });
    }
    // 5. 霸体/免疫控制
    if (/霸体|免疫.*(?:控制|打断|异常|心智|精神|恐惧|混乱|迷惑)/.test(t)) {
      out.push({ tier, name, effectType: 'control_immune', value: 1, value2: 0, desc: t });
    }
    // 6. 每轮护盾
    if (/护盾|壁垒/.test(t)) {
      const m = t.match(/(\d+)\s*(?:点)?(?:的)?(?:魔力|圣光)?护盾|护盾\s*\+?(\d+)|吸收\s*(\d+)/);
      out.push({ tier, name, effectType: 'shield_regen', value: Math.min(120, m ? parseInt(m[1] || m[2] || m[3], 10) : 30), value2: 0, desc: t });
    }
    // 7. 领域每轮真伤（兼容“真伤”，排除“吸收N点伤害的护盾”等防御语句）
    if (/(?:每轮|每回合).*(?:造成|降下|受到).*(?:伤害|真伤|暗蚀|灼烧|侵蚀)/.test(t) && !/吸收.*护盾|护盾.*吸收/.test(t)) {
      const dm = t.match(/(\d*[dD]\d+)/);
      const nm = t.match(/(\d+)\s*点/);
      out.push({ tier, name, effectType: 'true_dmg_aura', value: dm ? Math.round(diceAvg(dm[1])) : (nm ? parseInt(nm[1], 10) : 15), value2: 0, desc: t });
    }
    // 7.2 领域压制 / 位格压制 / 降防降命中
    if (/压制.*(?:防御|命中|低阶|位格|敌方)|敌方.*(?:防御|命中)\s*-\s*\d+/.test(t)) {
      out.push({ tier, name, effectType: 'debuff_aura', value: 2, value2: 2, desc: t });
    }
    // 7.3 破甲贯通（无视护甲 / 无视防御）
    if (/无视.*(?:护甲|防御)/.test(t)) {
      const m = t.match(/(\d+)\s*点?防御/);
      out.push({ tier, name, effectType: 'armor_pierce', value: m ? parseInt(m[1], 10) : (/一半/.test(t) ? 5 : 4), value2: 0, desc: t });
    }
    // 7.4 残血狂暴（HP低于N%增伤/狂暴）
    if (/(?:HP|生命)?(?:低于|小于|<|≤)\s*(\d+)\s*%.*(?:伤害|攻击|力量|暴走|狂暴|翻倍)/.test(t)) {
      const m = t.match(/(\d+)\s*%/);
      const pct = m ? parseInt(m[1], 10) : 50;
      const ampM = t.match(/\+\s*(\d+)\s*%/);
      out.push({ tier, name, effectType: 'low_hp_enrage', value: Math.min(70, Math.max(20, pct)), value2: ampM ? parseInt(ampM[1], 10) : 35, desc: t });
    }
    // 7.5 节能回路 / 无视消耗 / 消耗减半
    if (/(?:无视|免除).*(?:MP|SP)?消耗|(?:MP|SP)?消耗(?:减半|为0|降低)/.test(t)) {
      const isFree = /无视|免除|为0/.test(t);
      out.push({ tier, name, effectType: 'cost_reduce', value: isFree ? 100 : 50, value2: 0, desc: t });
    }
    // 7.6 群体回春光环 / 自身急速再生
    if (/(?:全队|友军|友方).*每轮.*(?:恢复|回)\s*(\d+)\s*HP/.test(t)) {
      const m = t.match(/(\d+)\s*HP/);
      out.push({ tier, name, effectType: 'team_regen', value: m ? parseInt(m[1], 10) : 12, value2: 0, desc: t });
    } else if (/(?:每轮|每回合).*(?:恢复|回)\s*(\d+)\s*HP/.test(t)) {
      const m = t.match(/(\d+)\s*HP/);
      out.push({ tier, name, effectType: 'self_regen', value: m ? parseInt(m[1], 10) : 15, value2: 0, desc: t });
    }
    // 7.7 灵魂剥离（削减最大HP上限）
    if (/(?:剥离|扣除|削减).*(?:最大HP|HP上限)/.test(t)) {
      out.push({ tier, name, effectType: 'max_hp_shred', value: 10, value2: 0, desc: t });
    }
    // 7.8 绝对必中
    if (/不可闪避|强制必中|所有攻击必中/.test(t)) {
      out.push({ tier, name, effectType: 'true_strike', value: 1, value2: 0, desc: t });
    }
    // 7.9 入场威压 / 龙威慑魂
    if (/(?:入场|进入战斗).*(?:恐惧|威压|震慑)|龙威/.test(t + name)) {
      out.push({ tier, name, effectType: 'opening_fear', value: 2, value2: 0, desc: t });
    }
    // 8. 暴击扩域
    if (/暴击(?:范围|阈值)?\s*(\d{2})/.test(t)) {
      const m = t.match(/暴击(?:范围|阈值)?\s*(\d{2})/);
      out.push({ tier, name, effectType: 'crit_boost', value: Math.max(15, Math.min(20, parseInt(m[1], 10))), value2: 0, desc: t });
    }
    // 9. 斩杀
    if (/斩杀|即死/.test(t)) {
      const m = t.match(/(\d+)\s*%/);
      out.push({ tier, name, effectType: 'execute', value: m ? parseInt(m[1], 10) : 25, value2: 0, desc: t });
    }
    // 10. 奥义主动爆发
    if (!out.length && (tier === 'ougi' || /\d+[dD]\d+/.test(t))) {
      const dm = t.match(/(\d+[dD]\d+(?:[+-]\d+)?)/);
      out.push({
        tier, name, effectType: 'burst_ult',
        value: 1, value2: /全体|范围|全员|锥形/.test(t) ? 3 : 1,
        dice: dm ? dm[1] : '6d10+10', elem: inferElem(name + t), desc: t,
      });
    }
    return out;
  }

  /** 从世界书角色原生 powers / laws / abilities 中自动提炼可执行权能与被动规则 */
  function inferNativeSpecialRules(tpl) {
    if (!tpl) return [];
    if (Array.isArray(tpl.specialRules) && tpl.specialRules.length) {
      return tpl.specialRules.map(r => ({ ...r }));
    }
    const out = [];
    const seen = new Set();
    const pushFrom = (arr, tier, allowBurst) => {
      for (const raw of (arr || [])) {
        const s = String(raw || '').trim();
        if (!s || s.length < 4) continue;
        const idx = s.search(/[:：]/);
        const rName = idx > 0 ? s.slice(0, idx).trim().slice(0, 20) : s.slice(0, 14);
        const rDesc = idx > 0 ? s.slice(idx + 1).trim() : s;
        const atoms = parseRuleAtomsFromText(tier, rName, rDesc).filter(a => allowBurst || a.effectType !== 'burst_ult');
        for (const a of atoms) {
          const key = `${a.effectType}:${a.value}:${a.value2}`;
          if (seen.has(key)) continue;
          seen.add(key);
          out.push(a);
        }
      }
    };
    const isMonster = (tpl.group || '').includes('魔物') || (tpl.group || '').includes('迷宫') || (tpl.group || '').includes('魔兽');
    pushFrom(tpl.laws, 'law', false);
    pushFrom(tpl.mechanics, 'mechanic', false);
    pushFrom(tpl.powers, isMonster ? 'mechanic' : 'power', false);
    pushFrom(tpl.abilities, isMonster ? 'mechanic' : 'power', false);
    return out;
  }

  // ── 2.1 装备 & 技能文本兼容解析（用于「粘贴导入」与酒馆存档同步）──
  function parseCustomEquipLine(rawLine) {
    let line = String(rawLine || '').trim();
    if (!line || /^#|^\/\//.test(line)) return null;
    const npcEqM = line.match(/^\[装备\s*\|\s*([^|\]]+)\|\s*([^|\]]+)\|\s*([^\]]*)\]$/);
    let slot = '双手', name = '', effect = '';
    if (npcEqM) { slot = npcEqM[1].trim(); name = npcEqM[2].trim(); effect = npcEqM[3].trim(); }
    else {
      const parts = line.split(/[|｜]/).map(s => s.trim());
      if (parts.length >= 3) { slot = parts[0] || '双手'; name = parts[1]; effect = parts.slice(2).join(' | '); }
      else if (parts.length === 2) { name = parts[0]; effect = parts[1]; }
      else { name = parts[0]; effect = parts[0]; }
    }
    const alreadyApplied = /\[已计入(?:面板|基础)?\]|已计入面板/.test(effect);
    const bonus = {};
    for (const ak of ATTR_LIST) { const m = effect.match(new RegExp(`${ak}\\s*([+-]?\\d+)`)); if (m) bonus[ak] = parseInt(m[1], 10); }
    const defM = effect.match(/(?:防御值|防御|护甲|AC)\s*([+-]?\d+)/i); if (defM) bonus.def = parseInt(defM[1], 10);
    const hpM = effect.match(/(?:HP上限|最大HP|生命上限|HP)\s*([+-]?\d+)/i); if (hpM) bonus.hp = parseInt(hpM[1], 10);
    const mpM = effect.match(/(?:MP上限|最大MP|魔力上限|MP)\s*([+-]?\d+)/i); if (mpM) bonus.mp = parseInt(mpM[1], 10);
    const spM = effect.match(/(?:SP上限|最大SP|体力上限|SP)\s*([+-]?\d+)/i); if (spM) bonus.sp = parseInt(spM[1], 10);
    const initM = effect.match(/(?:先攻修正|先攻)\s*([+-]?\d+)/); if (initM) bonus.init = parseInt(initM[1], 10);
    const hitM = effect.match(/(?:命中|攻击力|攻击)\s*([+-]?\d+)/); if (hitM) bonus.hit = parseInt(hitM[1], 10);
    const regenM = effect.match(/(?:每轮回|每回合回|再生)\s*\+?(\d+)/); if (regenM) bonus.regen = parseInt(regenM[1], 10);
    const critM = effect.match(/暴击(?:阈值|范围)?\s*(\d{2})/); if (critM) bonus.critMin = Math.max(15, Math.min(20, parseInt(critM[1], 10)));
    const flatDmgM = effect.match(/(?:基础伤害|额外伤害|伤害)\s*\+(\d+)(?!\s*[dD])/); if (flatDmgM) bonus.flatDmg = parseInt(flatDmgM[1], 10);
    const extraDice = [...effect.matchAll(/\+?\s*(\d*[dD]\d+)/g)].map(m => m[1]);
    if (extraDice.length) bonus.extraDice = extraDice.join('+');
    const elem = inferElem(name + ' ' + effect);
    if (elem !== 'phys') bonus.elem = elem;
    return { slot, name, effect, alreadyApplied, bonus };
  }
  function parseEquipText(text) { return String(text || '').split('\n').map(parseCustomEquipLine).filter(Boolean); }
  function formatEquipsToText(list) { return (list || []).map(e => `${e.slot || '双手'} | ${e.name} | ${e.effect || ''}`.trim()).join('\n'); }

  function parseCustomSkillLine(rawLine, attrs) {
    const line = String(rawLine || '').replace(/^\s*[-*•]\s*/, '').trim();
    if (!line || /^#|^\/\//.test(line)) return null;
    const parts = line.split(/[|｜]/).map(s => s.trim());
    const name = parts[0] || '自定义招式';
    const col1 = parts[1] || '', col2 = parts[2] || '', col3 = parts[3] || '';
    const rest = parts.slice(4).join(' | ');
    const fullText = parts.slice(1).join(' ');

    let role = 'attack';
    if (/召唤|唤醒|兽潮|诱饵分身|构装召唤/.test(name + col1 + rest)) role = 'summon';
    else if (/净化|驱散|解控|解除负面/.test(name + col1 + rest)) role = 'dispel';
    else if (/回能|充能|回蓝|回体|冥想|战意汲取/.test(name + col1 + rest)) role = 'restore';
    else if (/群盾|群体护盾|圣光壁垒|护盾壁垒/.test(name + col1 + rest)) role = 'shield_ally';
    else if (/反击|招架|架势|以逸待劳/.test(name + col1 + rest)) role = 'counter';
    else if (/眩晕|冰冻|冻结|石化|麻痹|控制|囚笼|束缚/.test(name + col1 + rest)) role = 'control';
    else if (/流血|剧毒|中毒|灼烧|燃烧|持续伤害|暗蚀|腐蚀/.test(name + col1 + rest)) role = 'dot';
    else if (/破盾|斩杀|处决|易伤|处刑/.test(name + col1 + rest)) role = 'execute';
    else if (/治疗|治愈|恢复|回血|愈合/.test(name + col1 + rest)) role = 'heal';
    else if (/嘲讽|守御|防御|壁垒|举盾|格挡|护盾/.test(name + col1 + rest)) role = 'defend';
    else if (/号令|鼓舞|辅助|光环|增益|祝福|强化/.test(name + col1 + rest)) role = 'support';
    else if (/袭扰|破甲|致盲|减速|削弱|封锁|恐惧|哀嚎|牵制/.test(name + col1 + rest)) role = 'harass';

    const attr = inferAttr(col1 + ' ' + rest, attrs);
    const auto = !!(SKILL_ROLE_META[role]?.autoDefault) || /自动|必中|无视闪避/.test(col2 + rest + col1);
    const hitM = (col2.match(/[+-]?\d+/) || fullText.match(/命中\s*([+-]?\d+)/));
    const hit = hitM ? parseInt(hitM[1] ?? hitM[0], 10) : 5;

    const diceTokens = [...(col3 || fullText).matchAll(/(\d*[dD]\d+(?:\s*[+-]\s*\d+)?)/g)].map(m => m[1].replace(/\s+/g, ''));
    const dice = diceTokens.length ? diceTokens.join('+') : (role === 'heal' ? '3d8+6' : role === 'defend' ? '2d8+12' : '2d6+4');

    const cost = {};
    const mpM = (rest + ' ' + col3 + ' ' + col1).match(/MP\s*[:：]?\s*(\d+)/i);
    const spM = (rest + ' ' + col3 + ' ' + col1).match(/SP\s*[:：]?\s*(\d+)/i);
    if (mpM) cost.MP = parseInt(mpM[1], 10);
    if (spM) cost.SP = parseInt(spM[1], 10);

    let hits = 1;
    const hitsM = fullText.match(/(?:连击|连射|连斩|次数|hits)\s*[×x*:]?\s*(\d+)/i);
    if (hitsM) hits = Math.min(6, Math.max(1, parseInt(hitsM[1], 10)));
    else if (/三连|三次/.test(fullText + name)) hits = 3;
    else if (/二连|双连|双重|两发|两次/.test(fullText + name)) hits = 2;

    let aoe = 1;
    const aoeM = fullText.match(/(?:群体|范围|目标数|aoe)\s*[×x*:]?\s*(\d+)/i);
    if (aoeM) aoe = Math.min(8, Math.max(1, parseInt(aoeM[1], 10)));
    else if (/锥形|半径|群体|范围|全体|全员|横扫|直线/.test(fullText + name)) aoe = (role === 'support' ? 5 : 2);

    const critM = fullText.match(/暴击(?:范围|阈值)?\s*(\d{2})/);
    const critMin = critM ? Math.max(15, Math.min(20, parseInt(critM[1], 10))) : 20;
    const isUltimate = /奥义|权能|大招|限1次|每场1次/.test(name + fullText);
    const elem = inferElem(name + ' ' + fullText);

    return {
      name: name.slice(0, 28), role, type: col1 || SKILL_ROLE_META[role].label,
      attr, hit, dice, cost, hits, aoe, auto, critMin, elem,
      isHeal: role === 'heal', healDice: role === 'heal' ? dice : '', isUltimate, eff: rest || col1,
    };
  }
  function parseSkillsText(text, attrs) { return String(text || '').split('\n').map(l => parseCustomSkillLine(l, attrs)).filter(Boolean); }
  function formatSkillToLine(a) {
    const roleZh = {
      attack: '进攻', heal: '治疗', defend: '防御护盾', support: '辅助增益', harass: '袭扰破甲',
      control: '控制眩晕', dispel: '净化驱散', dot: '持续毒燃', counter: '反击架势',
      shield_ally: '群体护盾', restore: '回能充能', execute: '破盾斩杀', summon: '召唤契约',
    }[a.role || 'attack'] || '进攻';
    const costStr = [a.cost?.SP ? `SP${a.cost.SP}` : '', a.cost?.MP ? `MP${a.cost.MP}` : ''].filter(Boolean).join(' ') || '无消耗';
    const tags = [roleZh];
    if (a.hits > 1) tags.push(`连击${a.hits}`);
    if (a.aoe > 1) tags.push(`群体${a.aoe}`);
    if (a.auto) tags.push('必中');
    if (a.critMin && a.critMin < 20) tags.push(`暴击${a.critMin}`);
    if (a.isUltimate) tags.push('奥义');
    if (a.elem && a.elem !== 'phys') tags.push((ELEM_META[a.elem] || {}).name || '');
    return `${a.name} | ${a.attr || '力量'} | ${a.auto ? '自动' : ((a.hit >= 0 ? '+' : '') + (a.hit || 0))} | ${a.dice || '1d8+2'} | ${costStr} | ${tags.join(' ')}`;
  }

  // ── 2.2 酒馆真实存档 stat_data 读取与主角/同伴识别器 ──
  function readLiveStatData() {
    try {
      const mvu = (typeof Mvu !== 'undefined' && Mvu) || (pwin && pwin.Mvu);
      if (mvu && typeof mvu.getMvuData === 'function') {
        const d = mvu.getMvuData({ type: 'message', message_id: 'latest' });
        if (d && d.stat_data && (d.stat_data['主角'] || d.stat_data['同伴'])) return d.stat_data;
      }
    } catch (_e) {}
    try {
      const gv = (typeof getVariables === 'function' && getVariables) || (pwin && pwin.getVariables);
      if (gv) {
        const vars = gv({ type: 'chat' }) || gv() || {};
        if (vars.stat_data && (vars.stat_data['主角'] || vars.stat_data['同伴'])) return vars.stat_data;
        if (vars['主角'] || vars['同伴']) return vars;
      }
    } catch (_e) {}
    try {
      const ctx = pwin.SillyTavern && pwin.SillyTavern.getContext && pwin.SillyTavern.getContext();
      const vars = ctx && ctx.chatMetadata && ctx.chatMetadata.variables;
      if (vars && vars.stat_data) return vars.stat_data;
    } catch (_e) {}
    return null;
  }

  function extractEquipsFromSlotObj(eqBar, markAlreadyApplied) {
    const out = [];
    if (!eqBar || typeof eqBar !== 'object') return out;
    for (const [slot, item] of Object.entries(eqBar)) {
      if (!item || typeof item !== 'object') continue;
      const itemName = String(item['物品名'] || item['名称'] || '').trim();
      if (!itemName) continue;
      const parts = [];
      if (item['面板效果'] && typeof item['面板效果'] === 'object') {
        for (const [k, v] of Object.entries(item['面板效果'])) {
          if (v !== '' && v !== null && v !== undefined) {
            const s = String(v).trim();
            parts.push(`${k}${/^[+-]/.test(s) ? s : '+' + s}`);
          }
        }
      } else if (typeof item['面板效果'] === 'string' && item['面板效果'].trim()) {
        parts.push(item['面板效果'].trim());
      }
      if (item['描述']) parts.push(String(item['描述']).trim());
      if (item['特别机制']) parts.push(String(item['特别机制']).trim());
      if (markAlreadyApplied) parts.push('[已计入基础]');
      const parsed = parseCustomEquipLine(`${slot} | ${itemName} | ${parts.join(', ')}`);
      if (parsed) out.push(parsed);
    }
    return out;
  }

  function extractSkillsFromDict(dict, kindLabel, attrs, rankHit) {
    const out = [];
    if (!dict || typeof dict !== 'object') return out;
    const entries = Array.isArray(dict)
      ? dict.map((val, i) => [String((val && (val['名称'] || val['技能名'])) || `${kindLabel}${i + 1}`), val])
      : Object.entries(dict);
    for (const [skName, val] of entries) {
      if (!skName) continue;
      const desc = typeof val === 'string'
        ? val
        : [val?.['描述'], val?.['效果'], val?.['消耗'], val?.['伤害'] ? `伤害${val['伤害']}` : '', val?.['治疗'] ? `治疗${val['治疗']}` : '', val?.['范围'] ? '范围' : ''].filter(Boolean).join(' ');
      const lv = (val && Number(val['等级'])) || 0;
      const mpCost = (val && Number(val['消耗MP'] || val['MP消耗'])) || 0;
      const spCost = (val && Number(val['消耗SP'] || val['SP消耗'])) || 0;
      const extraCost = [spCost ? `SP${spCost}` : '', mpCost ? `MP${mpCost}` : ''].filter(Boolean).join(' ');
      const fullDesc = `${kindLabel} ${extraCost} ${desc}`.trim();
      const hasDice = /\d*[dD]\d+/.test(desc);
      const isActiveKind = /魔法|神术|奥义|武技|攻击|防御|辅助|袭扰/.test(kindLabel) || /伤害|攻击|斩|刺|射|爆|轰|吐息|治疗|恢复|治愈|护盾|嘲讽|鼓舞|破甲/.test(skName + desc);
      if (!hasDice && !isActiveKind) continue;
      let fallbackDice = kindLabel === '奥义' ? '5d10+8' : lv >= 4 ? '3d8+5' : lv >= 2 ? '2d8+4' : '2d6+3';
      const diceM = [...desc.matchAll(/(\d*[dD]\d+(?:\s*[+-]\s*\d+)?)/g)].map(m => m[1].replace(/\s+/g, ''));
      const diceExpr = diceM.length ? diceM.join('+') : fallbackDice;
      const attr = inferAttr(`${kindLabel} ${skName} ${desc}`, attrs);
      const parsed = parseCustomSkillLine(`${skName} | ${attr} | +${rankHit} | ${diceExpr} | ${fullDesc}`, attrs);
      if (parsed) out.push(parsed);
    }
    return out;
  }

  function extractBlessingsFromRaw(raw) {
    const out = [];
    if (!raw) return out;
    if (typeof raw === 'string') {
      for (const seg of raw.split(/[、,，;；/|+]/).map(s => s.trim()).filter(Boolean)) {
        if (seg === '无' || seg === '无加护') continue;
        const ob = findOfficialBlessing(seg);
        if (ob) out.push(...ob.atoms.map(a => ({ ...a })));
        else out.push(...parseRuleAtomsFromText('blessing', seg, seg));
      }
      return out;
    }
    if (Array.isArray(raw)) {
      for (const item of raw) {
        if (typeof item === 'string') out.push(...extractBlessingsFromRaw(item));
        else if (item && typeof item === 'object') {
          const nm = String(item['名称'] || item['名字'] || '').trim();
          const ds = String(item['描述'] || item['效果'] || '').trim();
          const ob = findOfficialBlessing(nm) || findOfficialBlessing(ds);
          if (ob) out.push(...ob.atoms.map(a => ({ ...a })));
          else if (nm || ds) out.push(...parseRuleAtomsFromText('blessing', nm || '加护', ds || nm));
        }
      }
      return out;
    }
    if (typeof raw === 'object') {
      if (raw['名称'] || raw['效果'] || raw['描述']) {
        const nm = String(raw['名称'] || '加护').trim();
        const ds = String(raw['描述'] || raw['效果'] || '').trim();
        const ob = findOfficialBlessing(nm) || findOfficialBlessing(ds);
        if (ob) return ob.atoms.map(a => ({ ...a }));
        return parseRuleAtomsFromText('blessing', nm, ds || nm);
      }
      for (const [k, v] of Object.entries(raw)) {
        const ds = typeof v === 'string' ? v : String((v && (v['描述'] || v['效果'])) || '');
        const ob = findOfficialBlessing(k) || findOfficialBlessing(ds);
        if (ob) out.push(...ob.atoms.map(a => ({ ...a })));
        else out.push(...parseRuleAtomsFromText('blessing', k, ds || k));
      }
    }
    return out;
  }

  function extractSpecialRulesFromDict(dict, tier) {
    const rules = [];
    if (!dict || typeof dict !== 'object') return rules;
    const entries = Array.isArray(dict)
      ? dict.map((val, i) => [String((val && (val['名称'] || val['名字'])) || `规则${i + 1}`), val])
      : Object.entries(dict);
    for (const [name, val] of entries) {
      const desc = typeof val === 'string' ? val : String((val && (val['描述'] || val['效果'])) || '');
      const atoms = parseRuleAtomsFromText(tier, name, desc);
      rules.push(...atoms);
    }
    return rules;
  }

  function importUnitsFromStatData(sd) {
    const imported = [];
    if (!sd || typeof sd !== 'object') return imported;

    if (sd['主角'] && typeof sd['主角'] === 'object') {
      const mc = sd['主角'], info = mc['基础信息'] || {}, st = mc['基础状态'] || {}, assets = mc['资产与能力'] || {};
      let heroName = String(info['姓名'] || mc['姓名'] || '').trim();
      if (!heroName) { try { if (typeof getCurrentPersonaName === 'function') heroName = getCurrentPersonaName() || ''; } catch (_e) {} }
      if (!heroName) heroName = '主角';
      const rank = getRankInfo(mc['等阶'] || mc['位阶'] || '普通').name;
      const rk = RANK_TABLE[rank];
      const lv = Math.max(1, Number(st['总等级'] || mc['等级'] || 1));
      const attrs = {};
      for (const ak of ATTR_LIST) attrs[ak] = Number((mc['基础属性'] && mc['基础属性'][ak]) ?? 10) || 10;
      const hp = Math.max(1, Number(st['HP']?.['最大'] || st['HP']?.['当前'] || mc['最大生命值'] || mc['生命值'] || (20 + lv * 10)));
      const mp = Math.max(0, Number(st['MP']?.['最大'] || st['MP']?.['当前'] || mc['最大魔力值'] || mc['魔力值'] || 0));
      const sp = Math.max(0, Number(st['SP']?.['最大'] || st['SP']?.['当前'] || mc['最大体力值'] || mc['体力值'] || 0));
      const def = Math.max(5, Number(mc['防御值'] || (10 + attrMod(attrs.敏捷))));
      const equips = extractEquipsFromSlotObj(assets['装备栏'] || mc['装备栏'], true);
      const rankHit = Math.max(2, rk.bonus + Math.floor(lv / 2));
      const attacks = [
        ...extractSkillsFromDict(assets['角色技能'] || mc['技能栏'] || mc['角色技能'], '武技', attrs, rankHit),
        ...extractSkillsFromDict(assets['魔法栏'] || mc['魔法栏'], '魔法', attrs, rankHit),
        ...extractSkillsFromDict(assets['神术栏'] || mc['神术栏'], '神术', attrs, rankHit),
      ];
      const specialRules = [
        ...extractBlessingsFromRaw(info['加护'] || mc['加护'] || assets['加护']),
        ...extractSpecialRulesFromDict(assets['奥义'] || mc['奥义'], 'ougi'),
        ...extractSpecialRulesFromDict(assets['权能'] || mc['权能'], 'power'),
        ...extractSpecialRulesFromDict(assets['法则'] || mc['法则'], 'law'),
      ];
      if (!attacks.length) {
        const mainAttr = inferAttr('', attrs);
        attacks.push(parseCustomSkillLine(`武器普攻 | ${mainAttr} | +${rankHit} | 1d10+${Math.max(1, attrMod(attrs[mainAttr]))} | 无消耗`, attrs));
      }
      imported.push({
        sourceTag: '存档·主角', name: heroName, race: String(info['种族'] || '人类'),
        title: `主角 · ${Object.keys(st['职业信息'] || {}).join('/') || '冒险者'}`,
        rank, lv, hp, mp, sp, def, init: attrMod(attrs.敏捷), regen: 0, tactic: 'balanced',
        attrs, equips, attacks, specialRules, phases: [],
      });
    }

    for (const [grpKey, tag] of [['同伴', '存档·同伴'], ['契约兽', '存档·契约兽'], ['召唤物', '存档·召唤物']]) {
      const grp = sd[grpKey];
      if (!grp || typeof grp !== 'object') continue;
      for (const [cName, cObj] of Object.entries(grp)) {
        if (!cObj || typeof cObj !== 'object') continue;
        const st = cObj['基础状态'] || {};
        const rank = getRankInfo(cObj['等阶'] || cObj['位阶'] || '普通').name;
        const rk = RANK_TABLE[rank];
        const lv = Math.max(1, Number(st['总等级'] || cObj['等级'] || 1));
        const attrs = {};
        const rawAttrs = cObj['基础属性'] || cObj['属性'] || {};
        for (const ak of ATTR_LIST) attrs[ak] = Number(rawAttrs[ak] ?? 10) || 10;
        const hpObj = st['HP'] || cObj['HP'] || {};
        const mpObj = st['MP'] || cObj['MP'] || {};
        const spObj = st['SP'] || cObj['SP'] || {};
        const hp = Math.max(1, Number(hpObj['最大'] || hpObj['当前'] || cObj['最大生命值'] || cObj['生命值'] || (typeof hpObj === 'number' ? hpObj : 60)));
        const mp = Math.max(0, Number(mpObj['最大'] || mpObj['当前'] || cObj['最大魔力值'] || cObj['魔力值'] || (typeof mpObj === 'number' ? mpObj : 0)));
        const sp = Math.max(0, Number(spObj['最大'] || spObj['当前'] || cObj['最大体力值'] || cObj['体力值'] || (typeof spObj === 'number' ? spObj : 0)));
        const def = Math.max(5, Number(cObj['防御值'] || (10 + attrMod(attrs.敏捷))));
        const equips = extractEquipsFromSlotObj(cObj['装备栏'], true);
        const rankHit = Math.max(2, rk.bonus + Math.floor(lv / 2));
        const attacks = [
          ...extractSkillsFromDict(cObj['技能'] || cObj['角色技能'], '技能', attrs, rankHit),
          ...extractSkillsFromDict(cObj['魔法栏'], '魔法', attrs, rankHit),
          ...extractSkillsFromDict(cObj['神术栏'], '神术', attrs, rankHit),
        ];
        const specialRules = [
          ...extractBlessingsFromRaw(cObj['加护']),
          ...extractSpecialRulesFromDict(cObj['奥义'], 'ougi'),
          ...extractSpecialRulesFromDict(cObj['权能'], 'power'),
          ...extractSpecialRulesFromDict(cObj['法则'], 'law'),
        ];
        if (!attacks.length) {
          const wbHit = DB.roster.find(r => r.name === cName || r.name.startsWith(cName) || cName.startsWith(r.name));
          if (wbHit && wbHit.attacks && wbHit.attacks.length) {
            attacks.push(...wbHit.attacks.map(a => ({ ...a, cost: { ...(a.cost || {}) } })));
          } else {
            const mainAttr = inferAttr(String(cObj['身份'] || ''), attrs);
            attacks.push(parseCustomSkillLine(`标准攻击 | ${mainAttr} | +${rankHit} | 2d6+${Math.max(1, attrMod(attrs[mainAttr]))} | 无消耗`, attrs));
          }
        }
        const styleTxt = String(cObj['战斗方式'] || cObj['身份'] || '');
        const tactic = /治疗|辅助施法|牧师/.test(styleTxt) ? 'healer' : /防御|盾卫|保护|坦克/.test(styleTxt) ? 'tank' : /游击|牵制|袭扰/.test(styleTxt) ? 'harasser' : /辅助|指挥/.test(styleTxt) ? 'support' : 'balanced';
        imported.push({
          sourceTag: tag, name: cName, race: String(cObj['种族'] || '未知'), title: String(cObj['身份'] || grpKey),
          rank, lv, hp, mp, sp, def, init: attrMod(attrs.敏捷), regen: 0, tactic,
          attrs, equips, attacks, specialRules, phases: [],
        });
      }
    }
    return imported;
  }

  // ── 2.3 实战快照构建（融合装备 + 加护/奥义/权能/法则规则原子 + 多阶段状态）──
  function compileRulesSummary(specialRules) {
    const sum = {
      revivesLeft: 0, reviveHpPct: 0, isRewindRevive: false, reviveInvulnTurns: 0, reviveExtraTurn: false,
      condRevivesLeft: 0, condKillDmg: 0, condKillHits: 0,
      extraActions: 0, dmgCapPct: 0,
      immortalRounds: 0, immortalHpPct: 100,
      rerollsLeft: 0,
      selfDmgPct: 0, hpPctAmp: 0, hitAmp: 0, defAmp: 0,
      dmgReducePct: 0, reflectPct: 0, trueDmgAura: 0, lifestealPct: 0, shieldRegen: 0,
      teamDefAura: 0, teamDmgPctAura: 0, enemyDefDebuff: 0, enemyHitDebuff: 0,
      controlImmune: false, critMin: 20, executePct: 0,
      armorPierce: 0, enrageHpPct: 0, enrageDmgPct: 0, costReducePct: 0,
      teamRegen: 0, selfRegen: 0, maxHpShredPct: 0, trueStrike: false, openingFearTurns: 0,
      burstUlts: [],
    };
    for (const r of (specialRules || [])) {
      const v1 = Number(r.value) || 0;
      const v2 = Number(r.value2) || 0;
      switch (r.effectType) {
        case 'cond_revive':
          sum.condRevivesLeft += Math.max(1, Number(r.maxTriggers) || 3);
          sum.condKillDmg = Math.max(sum.condKillDmg, Math.max(20, v1 || 80));
          sum.condKillHits = Math.max(sum.condKillHits, Math.max(2, v2 || 4));
          break;
        case 'revive':
          sum.revivesLeft += Math.max(1, v1);
          sum.reviveHpPct = Math.max(sum.reviveHpPct, v2 || 50);
          if (r.isRewind || /死亡回溯/.test(r.name || '')) sum.isRewindRevive = true;
          if (r.invulnTurns) sum.reviveInvulnTurns = Math.max(sum.reviveInvulnTurns, Number(r.invulnTurns) || 1);
          if (r.extraTurn) sum.reviveExtraTurn = true;
          break;
        case 'extra_actions':
          sum.extraActions = Math.min(2, sum.extraActions + Math.max(1, v1));
          break;
        case 'dmg_cap_pct':
          sum.dmgCapPct = sum.dmgCapPct > 0 ? Math.min(sum.dmgCapPct, Math.max(10, v1 || 25)) : Math.max(10, v1 || 25);
          break;
        case 'immortal_rounds':
          sum.immortalRounds = Math.max(sum.immortalRounds, Math.max(1, v1));
          sum.immortalHpPct = Math.max(20, Math.min(100, v2 || 100));
          break;
        case 'reroll': sum.rerollsLeft += Math.max(1, v1); break;
        case 'stat_amp': sum.selfDmgPct += v1; sum.hpPctAmp += v2; break;
        case 'hit_def_amp': sum.hitAmp += v1; sum.defAmp += v2; break;
        case 'dmg_reduce': sum.dmgReducePct = Math.min(85, sum.dmgReducePct + v1); break;
        case 'reflect': sum.reflectPct = Math.min(80, sum.reflectPct + v1); break;
        case 'true_dmg_aura': sum.trueDmgAura += v1; break;
        case 'lifesteal': sum.lifestealPct = Math.min(80, sum.lifestealPct + v1); break;
        case 'shield_regen': sum.shieldRegen += v1; break;
        case 'team_buff': sum.teamDefAura += v1; sum.teamDmgPctAura += v2; break;
        case 'debuff_aura': sum.enemyDefDebuff += v1; sum.enemyHitDebuff += v2; break;
        case 'control_immune': sum.controlImmune = true; break;
        case 'crit_boost': sum.critMin = Math.min(sum.critMin, Math.max(15, v1 || 18)); break;
        case 'execute': sum.executePct = Math.max(sum.executePct, v1 || 25); break;
        case 'armor_pierce': sum.armorPierce += Math.max(1, v1 || 4); break;
        case 'low_hp_enrage':
          sum.enrageHpPct = Math.max(sum.enrageHpPct, v1 || 50);
          sum.enrageDmgPct += Math.max(10, v2 || 35);
          break;
        case 'cost_reduce': sum.costReducePct = Math.min(100, Math.max(sum.costReducePct, v1 || 50)); break;
        case 'team_regen': sum.teamRegen += Math.max(1, v1 || 12); break;
        case 'self_regen': sum.selfRegen += Math.max(1, v1 || 15); break;
        case 'max_hp_shred': sum.maxHpShredPct = Math.min(25, sum.maxHpShredPct + Math.max(2, v1 || 8)); break;
        case 'true_strike': sum.trueStrike = true; break;
        case 'opening_fear': sum.openingFearTurns = Math.max(sum.openingFearTurns, Math.max(1, v1 || 2)); break;
        case 'burst_ult':
          sum.burstUlts.push({
            name: '✦' + r.name, role: 'attack', type: RULE_TIER_META[r.tier]?.label || '奥义',
            attr: '力量', hit: 12, dice: r.dice || '6d10+10',
            cost: { MP: Number(r.costMp) || 0, SP: Number(r.costSp) || 0 },
            hits: 1, aoe: Math.max(1, v2 || 2), auto: true, critMin: 19,
            elem: r.elem || inferElem(r.name + (r.desc || '')),
            isUltimate: true, maxUses: Math.max(1, v1 || 1), usesLeft: Math.max(1, v1 || 1),
          });
          break;
      }
    }
    return sum;
  }

  function buildUnitSnapshot(unit) {
    const attrs = Object.assign({ 力量: 10, 敏捷: 10, 体质: 10, 智力: 10, 感知: 10, 魅力: 10 }, unit.attrs || {});
    let hp = Number(unit.hp) || 60;
    let mp = Number(unit.mp) || 0;
    let sp = Number(unit.sp) || 0;
    let def = Number(unit.def) || 12;
    let init = Number(unit.init) || attrMod(attrs.敏捷);
    let regen = Number(unit.regen) || 0;
    let eqHit = 0, eqFlatDmg = 0, eqCritMin = 20;
    const eqExtraDice = [];
    let eqElem = null;

    for (const eq of (unit.equips || [])) {
      const b = eq.bonus || {};
      if (!eq.alreadyApplied) {
        for (const ak of ATTR_LIST) if (b[ak]) attrs[ak] += b[ak];
        if (b.hp) hp += b.hp;
        if (b.mp) mp += b.mp;
        if (b.sp) sp += b.sp;
        if (b.def) def += b.def;
        if (b.init) init += b.init;
      }
      if (b.regen) regen += b.regen;
      if (b.hit) eqHit += b.hit;
      if (b.flatDmg) eqFlatDmg += b.flatDmg;
      if (b.critMin) eqCritMin = Math.min(eqCritMin, b.critMin);
      if (b.extraDice) eqExtraDice.push(b.extraDice);
      if (b.elem) eqElem = b.elem;
    }

    const rk = getRankInfo(unit.rank);
    const effectiveRules = (Array.isArray(unit.specialRules) && unit.specialRules.length)
      ? unit.specialRules
      : (unit._manualRulesCleared ? [] : inferNativeSpecialRules(unit));
    const rules = compileRulesSummary(effectiveRules);
    if (rules.hpPctAmp) hp = Math.max(10, Math.round(hp * (1 + rules.hpPctAmp / 100)));
    if (rules.defAmp) def = Math.max(5, def + rules.defAmp);
    const effCritMin = Math.min(eqCritMin, rules.critMin);

    const attacks = (unit.attacks || []).map(a => {
      let dice = a.dice || '1d8+2';
      const role = a.role || (a.isHeal ? 'heal' : 'attack');
      if (role === 'attack' || role === 'harass' || role === 'control' || role === 'dot' || role === 'execute') {
        if (eqFlatDmg) dice += `+${eqFlatDmg}`;
        if (eqExtraDice.length) dice += '+' + eqExtraDice.join('+');
      }
      return {
        ...a, role, isHeal: role === 'heal',
        hit: role === 'summon' ? 0 : ((Number(a.hit) || 0) + eqHit),
        dice: role === 'summon' ? '' : dice,
        critMin: Math.min(a.critMin || 20, effCritMin),
        elem: a.elem && a.elem !== 'phys' ? a.elem : (eqElem || a.elem || 'phys'),
        usesLeft: a.isUltimate ? Math.max(1, Number(a.maxUses) || 1) : 999,
        summon: role === 'summon' ? normalizeSummonSpec(a.summon, a.name) : undefined,
        _lastSummonRound: -999,
        _atRoundDone: false,
      };
    });
    // 仅当招式栏中不存在同名主动奥义时，才注入权能爆发（避免奥义在招式与权能两边重复）
    const existingUltNames = new Set(attacks.filter(a => a.isUltimate).map(a => a.name.replace(/^[✦✧❖]+\s*(?:奥义·)?/, '')));
    for (const bu of rules.burstUlts) {
      const cleanN = bu.name.replace(/^[✦✧❖]+\s*(?:奥义·)?/, '');
      if (!existingUltNames.has(cleanN)) attacks.push(bu);
    }
    if (!attacks.some(a => a.role === 'attack' || a.role === 'harass' || a.role === 'control' || a.role === 'dot' || a.role === 'execute')) {
      attacks.push({ name: '基础打击', role: 'attack', type: '物理', attr: '力量', hit: 3 + eqHit, dice: '1d8+2', cost: {}, hits: 1, aoe: 1, auto: false, critMin: effCritMin, elem: eqElem || 'phys', usesLeft: 999 });
    }

    const tacticPlan = normalizeTacticPlan(unit);
    return {
      uid: unit.uid, name: unit.name, side: unit.side,
      rank: rk.name, rankInfo: rk, lv: Number(unit.lv) || 1,
      race: unit.race || '人类', title: unit.title || '',
      tactic: unit.tactic || 'balanced',
      tacticPlan,
      hp, maxHp: hp, mp, maxMp: mp, sp, maxSp: sp,
      shield: rules.shieldRegen,
      def: def + (unit.tactic === 'kiter' ? 2 : 0),
      init, regen, attrs, attacks,
      equipHitBonus: eqHit,
      equipExtraDice: eqExtraDice.join('+'),
      specialRules: effectiveRules.map(r => ({ ...r })),
      rules,
      phaseIdx: 0,
      phases: (unit.phases || []).map(p => ({ ...p })),
      buffs: { defUp: 0, hitUp: 0, dmgPctUp: 0, taunt: 0, guard: 0, counter: 0, counterDmg: 0, ccImmune: 0 },
      debuffs: { armorBreak: 0, blind: 0, weaken: 0, stun: 0, vulnerable: 0, dotTurns: 0, dotDmg: 0 },
      stats: { dmgDealt: 0, dmgTaken: 0, healed: 0, hits: 0, misses: 0, crits: 0, revivesUsed: 0, immortalSaves: 0, rerollsUsed: 0, phasesCleared: 0 },
    };
  }

  /** 由技能嵌套的 summon 配置动态构建可独立作战的召唤物快照 */
  function buildSummonUnitSnapshot(owner, sk, seq, round) {
    const cfg = normalizeSummonSpec(sk.summon, sk.name);
    const rk = getRankInfo(cfg.rank);
    const attacks = [];
    if (cfg.role === 'healer') {
      attacks.push({ name: `${cfg.name}·愈合`, role: 'heal', type: '治疗', attr: '感知', hit: 0, dice: cfg.dice, cost: {}, hits: 1, aoe: 2, auto: true, elem: 'holy', isHeal: true, healDice: cfg.dice, usesLeft: 999 });
      attacks.push({ name: `${cfg.name}·光矢`, role: 'attack', type: '远程', attr: '感知', hit: cfg.hit, dice: '2d6+4', cost: {}, hits: 1, aoe: 1, auto: false, elem: 'holy', usesLeft: 999 });
    } else if (cfg.role === 'tank') {
      attacks.push({ name: `${cfg.name}·嘲讽守御`, role: 'defend', type: '防御护盾', attr: '体质', hit: 0, dice: '2d8+10', cost: {}, hits: 1, aoe: 1, auto: true, elem: cfg.elem, usesLeft: 999 });
      attacks.push({ name: `${cfg.name}·重撞`, role: 'attack', type: '近战', attr: '力量', hit: cfg.hit, dice: cfg.dice, cost: {}, hits: cfg.hits, aoe: cfg.aoe, auto: cfg.auto, elem: cfg.elem, usesLeft: 999 });
    } else if (cfg.role === 'support') {
      attacks.push({ name: `${cfg.name}·鼓舞光环`, role: 'support', type: '辅助增益', attr: '魅力', hit: 0, dice: cfg.dice, cost: {}, hits: 1, aoe: 5, auto: true, elem: 'holy', usesLeft: 999 });
      attacks.push({ name: `${cfg.name}·星辉充能`, role: 'restore', type: '回能充能', attr: '智力', hit: 0, dice: cfg.dice, cost: {}, hits: 1, aoe: 5, auto: true, elem: 'holy', usesLeft: 999 });
    } else if (cfg.role === 'harasser') {
      attacks.push({ name: `${cfg.name}·破甲袭扰`, role: 'harass', type: '袭扰破甲', attr: '敏捷', hit: cfg.hit, dice: cfg.dice, cost: {}, hits: cfg.hits, aoe: cfg.aoe, auto: cfg.auto, elem: cfg.elem, usesLeft: 999 });
    } else {
      attacks.push({ name: `${cfg.name}·猛攻`, role: 'attack', type: '进攻', attr: '力量', hit: cfg.hit, dice: cfg.dice, cost: {}, hits: cfg.hits, aoe: cfg.aoe, auto: cfg.auto, elem: cfg.elem, usesLeft: 999 });
    }
    const baseAttr = rk.bonus >= 3 ? 18 : rk.bonus >= 2 ? 16 : 14;
    return {
      uid: `sm_${owner.uid}_${round}_${seq}`,
      name: `🕯${cfg.name}#${seq}`,
      side: owner.side,
      isSummon: true,
      ownerUid: owner.uid,
      summonKey: `${owner.uid}:${sk.name}`,
      ttl: cfg.duration > 0 ? cfg.duration : 999,
      rank: rk.name, rankInfo: rk, lv: owner.lv,
      race: '召唤物', title: `${owner.name} 的召唤物`,
      tactic: cfg.role,
      tacticPlan: makeDefaultTacticPlan(cfg.role),
      hp: cfg.hp, maxHp: cfg.hp, mp: 60, maxMp: 60, sp: 60, maxSp: 60,
      shield: 0, def: cfg.def, init: owner.init - 1, regen: 0,
      attrs: { 力量: baseAttr, 敏捷: baseAttr, 体质: baseAttr, 智力: baseAttr, 感知: baseAttr, 魅力: 12 },
      attacks, equipHitBonus: 0, equipExtraDice: '',
      specialRules: [], rules: compileRulesSummary([]),
      phaseIdx: 0, phases: [],
      buffs: { defUp: 0, hitUp: 0, dmgPctUp: 0, taunt: 0, guard: 0, counter: 0, counterDmg: 0, ccImmune: 0 },
      debuffs: { armorBreak: 0, blind: 0, weaken: 0, stun: 0, vulnerable: 0, dotTurns: 0, dotDmg: 0 },
      stats: { dmgDealt: 0, dmgTaken: 0, healed: 0, hits: 0, misses: 0, crits: 0, revivesUsed: 0, immortalSaves: 0, rerollsUsed: 0, phasesCleared: 0 },
    };
  }

  /** 应用多阶段变身（如魔王奥姆尼斯 P1 → P2 → P3） */
  function applyNextPhase(u) {
    if (!u.phases || u.phaseIdx >= u.phases.length) return null;
    const next = u.phases[u.phaseIdx++];
    const rk = getRankInfo(next.rank || u.rank);
    u.name = next.name || u.name;
    u.rank = rk.name; u.rankInfo = rk;
    u.lv = next.lv || u.lv;
    u.hp = next.hp; u.maxHp = next.hp;
    u.mp = next.mp ?? u.mp; u.maxMp = u.mp;
    u.sp = next.sp ?? u.sp; u.maxSp = u.sp;
    u.def = next.def ?? u.def;
    u.init = next.init ?? u.init;
    u.regen = next.regen ?? 0;
    if (next.attrs) u.attrs = { ...u.attrs, ...next.attrs };
    if (next.attacks && next.attacks.length) {
      u.attacks = next.attacks.map(a => ({ ...a, role: a.role || (a.isHeal ? 'heal' : 'attack'), usesLeft: a.isUltimate ? 1 : 999 }));
    }
    u.specialRules = (next.specialRules || []).map(r => ({ ...r }));
    u.rules = compileRulesSummary(u.specialRules);
    for (const bu of u.rules.burstUlts) u.attacks.push(bu);
    u.shield = u.rules.shieldRegen;
    u.debuffs = { armorBreak: 0, blind: 0, weaken: 0, stun: 0, vulnerable: 0, dotTurns: 0, dotDmg: 0 };
    u.stats.phasesCleared++;
    return next;
  }

  /** 死亡拦截公共函数：优先触发【机制条件重生】→【复活/死亡回溯】→【多阶段变身】→【双方不死/限轮不死法则】 */
  function handleZeroHpIntercept(u, round, recordLog, events, globalImmortalRounds = 0, lethalDmg = 0) {
    let revived = false;
    let phaseSwitched = null;
    let immortalSaved = false;
    if (u.hp <= 0) {
      const inImmortalWindow = (globalImmortalRounds > 0 && round <= globalImmortalRounds)
        || (u.rules.immortalRounds > 0 && round <= u.rules.immortalRounds);

      if (u.rules.condRevivesLeft > 0) {
        const hitsThisRound = u._hitsTakenThisRound || 0;
        const mechBroken = (u.rules.condKillDmg > 0 && lethalDmg >= u.rules.condKillDmg)
          || (u.rules.condKillHits > 0 && hitsThisRound >= u.rules.condKillHits);
        if (mechBroken) {
          // 满足单发高爆发或本轮高频齐斩条件 → 机制破解，直接彻底击杀！
          u.rules.condRevivesLeft = 0;
          if (recordLog) {
            events.push({
              type: 'tactic_act', round, actorUid: u.uid, actorName: u.name, side: u.side, role: 'execute',
              skill: '⚙ 机制破解', detail: `满足斩杀条件（终结伤 ${lethalDmg}/${u.rules.condKillDmg} 或本轮受击 ${hitsThisRound}/${u.rules.condKillHits} 次），共命重生机制被彻底击破！`,
              shield: 0, hp: 0, maxHp: u.maxHp,
            });
          }
        } else {
          u.rules.condRevivesLeft--;
          u.stats.revivesUsed++;
          u.hp = Math.max(1, Math.round(u.maxHp * 0.5));
          u.debuffs = { armorBreak: 0, blind: 0, weaken: 0, stun: 0, vulnerable: 0, dotTurns: 0, dotDmg: 0 };
          revived = true;
          if (recordLog) {
            events.push({
              type: 'revive', round, actorUid: u.uid, actorName: u.name, side: u.side,
              hp: u.hp, maxHp: u.maxHp, left: u.rules.condRevivesLeft, isRewind: false, isMechanic: true,
              detail: `未达单发 ${u.rules.condKillDmg} 爆发或本轮 ${u.rules.condKillHits} 次高频齐斩，触发机制重生！`,
            });
          }
        }
      }

      if (u.hp <= 0 && u.rules.revivesLeft > 0) {
        u.rules.revivesLeft--;
        u.stats.revivesUsed++;
        u.hp = Math.max(1, Math.round(u.maxHp * ((u.rules.reviveHpPct || 50) / 100)));
        u.debuffs = { armorBreak: 0, blind: 0, weaken: 0, stun: 0, vulnerable: 0, dotTurns: 0, dotDmg: 0 };
        if (u.rules.reviveInvulnTurns > 0) {
          u.buffs.invulnTurns = Math.max(u.buffs.invulnTurns || 0, u.rules.reviveInvulnTurns);
        }
        if (u.rules.reviveExtraTurn) {
          u._grantExtraTurn = true;
        }
        revived = true;
        if (recordLog) {
          events.push({
            type: 'revive', round, actorUid: u.uid, actorName: u.name, side: u.side,
            hp: u.hp, maxHp: u.maxHp, left: u.rules.revivesLeft, isRewind: !!u.rules.isRewindRevive,
            invulnTurns: u.rules.reviveInvulnTurns || 0, extraTurn: !!u.rules.reviveExtraTurn,
          });
        }
      } else if (u.phases && u.phaseIdx < u.phases.length) {
        phaseSwitched = applyNextPhase(u);
        if (recordLog && phaseSwitched) {
          events.push({
            type: 'phase_shift', round, actorUid: u.uid, newName: u.name, side: u.side,
            phaseNum: phaseSwitched.phaseNum, hp: u.hp, maxHp: u.maxHp, def: u.def,
            announce: phaseSwitched.announce || `${u.name} 切换至第 ${phaseSwitched.phaseNum} 阶段！`,
          });
        }
      } else if (inImmortalWindow) {
        // 限轮不死 / 双方不死结界：记录被击破次数并立即满血重构继续厮杀
        u.stats.immortalSaves++;
        const pct = (u.rules.immortalRounds > 0 && round <= u.rules.immortalRounds) ? (u.rules.immortalHpPct || 100) : 100;
        u.hp = Math.max(1, Math.round(u.maxHp * (pct / 100)));
        u.debuffs = { armorBreak: 0, blind: 0, weaken: 0, stun: 0, vulnerable: 0, dotTurns: 0, dotDmg: 0 };
        immortalSaved = true;
        if (recordLog) {
          events.push({
            type: 'immortal_save', round, actorUid: u.uid, actorName: u.name, side: u.side,
            hp: u.hp, maxHp: u.maxHp, count: u.stats.immortalSaves,
            untilRound: Math.max(globalImmortalRounds || 0, u.rules.immortalRounds || 0),
          });
        }
      }
    }
    return { revived, phaseSwitched, immortalSaved };
  }

  /** 处理伤害落地（吸收护盾 → 坦克援护 → 减伤/反伤 → 复活/多阶段/不死结界） */
  function applyDamageWithMechanics(attacker, target, rawDmg, allAlliesOfTarget, round, recordLog, events, ignoreShield, globalImmortalRounds = 0) {
    // 0. 完全无敌状态拦截（如勇者权能·不屈复活后 1 轮完全无敌）
    if ((target.buffs.invulnTurns || 0) > 0) {
      return { finalDmg: 0, oldHp: target.hp, shieldAbsorbed: 0, guardedBy: null, executed: false, reflected: 0, counterDmg: 0, invulnBlocked: true, revived: false, phaseSwitched: null, immortalSaved: false };
    }
    let dmg = rawDmg;
    // 1. 绝境减伤法则/权能 + 反击架势20%减伤 + 易伤标记(+25%)
    if (target.debuffs.vulnerable > 0) {
      dmg = Math.round(dmg * 1.25);
    }
    const totalReducePct = Math.min(85, target.rules.dmgReducePct + (target.buffs.counter > 0 ? 20 : 0));
    if (totalReducePct > 0) {
      dmg = Math.max(1, Math.round(dmg * (1 - totalReducePct / 100)));
    }
    // 1.5 绝对领域单次受击上限（如贤者法则编制·绝对领域单次不超过最大HP的25%）
    if (target.rules.dmgCapPct > 0) {
      const cap = Math.max(1, Math.round(target.maxHp * target.rules.dmgCapPct / 100));
      if (dmg > cap) dmg = cap;
    }
    // 2. 重装坦克援护分担（队友残血 <50% 时，存活且处于守御态的同队 tank 替其分担减半伤害）
    let guardedBy = null;
    if (target.hp / target.maxHp < 0.5) {
      const tank = allAlliesOfTarget.find(a => a.uid !== target.uid && a.hp > 0 && a.tactic === 'tank' && (a.buffs.taunt > 0 || a.buffs.guard > 0));
      if (tank) {
        guardedBy = tank;
        dmg = Math.max(1, Math.round(dmg * 0.5));
      }
    }
    // 3. 斩杀律令判定
    let executed = false;
    if (attacker && attacker.rules.executePct > 0 && target.hp / target.maxHp <= attacker.rules.executePct / 100) {
      if (!target.rules.controlImmune && target.hp / target.maxHp <= attacker.rules.executePct / 200) {
        dmg = target.hp + target.shield;
        executed = true;
      } else {
        dmg = Math.round(dmg * 1.5);
      }
    }
    // 4. 护盾吸收
    let shieldAbsorbed = 0;
    if (!ignoreShield && target.shield > 0) {
      shieldAbsorbed = Math.min(target.shield, dmg);
      target.shield -= shieldAbsorbed;
      dmg -= shieldAbsorbed;
    }

    const oldHp = target.hp;
    target.hp = Math.max(0, target.hp - dmg);
    if (dmg > 0) target._hitsTakenThisRound = (target._hitsTakenThisRound || 0) + 1;
    target.stats.dmgTaken += dmg;
    if (attacker) attacker.stats.dmgDealt += dmg;

    // 5. 吸血权能/法则
    if (attacker && attacker.hp > 0 && attacker.rules.lifestealPct > 0 && dmg > 0) {
      const ls = Math.max(1, Math.round(dmg * attacker.rules.lifestealPct / 100));
      attacker.hp = Math.min(attacker.maxHp, attacker.hp + ls);
      attacker.stats.healed += ls;
    }

    // 6. 因果反伤权能/法则（反伤致死同样触发攻击者的复活法则/多阶段变身）
    let reflected = 0;
    if (attacker && attacker.hp > 0 && target.rules.reflectPct > 0 && dmg > 0) {
      reflected = Math.max(1, Math.round(dmg * target.rules.reflectPct / 100));
      attacker.hp = Math.max(0, attacker.hp - reflected);
      attacker.stats.dmgTaken += reflected;
      if (attacker.hp <= 0) handleZeroHpIntercept(attacker, round, recordLog, events, globalImmortalRounds);
    }

    // 6.5 反击架势自动招架反击（目标存活且处于 counter 架势时自动反击）
    let counterDmg = 0;
    if (attacker && attacker.hp > 0 && target.hp > 0 && target.buffs.counter > 0 && target.buffs.counterDmg > 0) {
      counterDmg = Math.max(1, Math.round(target.buffs.counterDmg));
      attacker.hp = Math.max(0, attacker.hp - counterDmg);
      attacker.stats.dmgTaken += counterDmg;
      target.stats.dmgDealt += counterDmg;
      if (attacker.hp <= 0) handleZeroHpIntercept(attacker, round, recordLog, events, globalImmortalRounds);
    }

    // 7. 受击者死亡拦截（传入终结单次伤害 dmg 以判定条件重生机制是否被击破）
    const { revived, phaseSwitched, immortalSaved } = handleZeroHpIntercept(target, round, recordLog, events, globalImmortalRounds, dmg);

    return { finalDmg: dmg, oldHp, shieldAbsorbed, guardedBy: guardedBy?.name || '', executed, reflected, counterDmg, revived, phaseSwitched, immortalSaved };
  }

  /** 确定性单场战斗模拟（含战术 AI、护盾/Buff/Debuff、加护/奥义/权能/法则、多阶段与双方不死死斗） */
  function simulateSingleBattle(sideAUnits, sideBUnits, options = {}) {
    const seed = options.seed || 1;
    const immortalRounds = Math.max(0, Math.min(50, Number(options.immortalRounds) || 0));
    const immortalFinish = options.immortalFinish || 'sudden_death'; // 'sudden_death' | 'score'
    const maxRounds = immortalRounds > 0 && immortalFinish === 'score'
      ? immortalRounds
      : Math.max(options.maxRounds || 40, immortalRounds + 25);
    const policy = options.targetPolicy || 'lowestHp';
    const recordLog = !!options.recordLog;
    const rng = mulberry32(seed);

    const teamA = sideAUnits.map(u => buildUnitSnapshot({ ...u, side: 'A' }));
    const teamB = sideBUnits.map(u => buildUnitSnapshot({ ...u, side: 'B' }));
    const all = [...teamA, ...teamB];
    const events = [];

    const initOrder = all.map(u => {
      const d20 = Math.floor(rng() * 20) + 1;
      const agiMod = attrMod(u.attrs.敏捷);
      return { u, d20, total: d20 + agiMod + u.rankInfo.bonus + (u.init - agiMod) };
    }).sort((a, b) => b.total - a.total || b.u.attrs.敏捷 - a.u.attrs.敏捷);

    if (recordLog) {
      events.push({ type: 'init', round: 0, order: initOrder.map(x => ({ uid: x.u.uid, name: x.u.name, side: x.u.side, total: x.total })), immortalRounds, immortalFinish });
    }
    // 开场入场威压 / 龙威慑魂结算（opening_fear）
    for (const u of all) {
      if (u.hp > 0 && u.rules.openingFearTurns > 0) {
        const foes0 = (u.side === 'A' ? teamB : teamA).filter(f => f.hp > 0 && !f.rules.controlImmune);
        for (const f of foes0) {
          f.debuffs.armorBreak = Math.max(f.debuffs.armorBreak, u.rules.openingFearTurns);
          f.debuffs.blind = Math.max(f.debuffs.blind, u.rules.openingFearTurns);
        }
        if (recordLog && foes0.length) {
          events.push({ type: 'tactic_act', round: 0, actorUid: u.uid, actorName: u.name, side: u.side, role: 'harass', skill: '入场威压/慑魂', detail: `开场震慑敌方 ${foes0.length} 名单位（破甲-3防、致盲-3命中，持续 ${u.rules.openingFearTurns} 轮）`, shield: u.shield, hp: u.hp, maxHp: u.maxHp });
        }
      }
    }

    const aliveOf = (side) => (side === 'A' ? teamA : teamB).filter(u => u.hp > 0);
    const getTeamAura = (side) => {
      const mates = aliveOf(side);
      const foes = aliveOf(side === 'A' ? 'B' : 'A');
      return {
        defAdd: mates.reduce((s, x) => s + x.rules.teamDefAura, 0) - foes.reduce((s, x) => s + x.rules.enemyDefDebuff, 0),
        dmgPct: mates.reduce((s, x) => s + x.rules.teamDmgPctAura, 0),
        hitSub: foes.reduce((s, x) => s + x.rules.enemyHitDebuff, 0),
      };
    };

    let round = 0, totalHits = 0, totalMisses = 0, totalCrits = 0, totalSummons = 0, summonSeq = 1;

    while (round < maxRounds && aliveOf('A').length > 0 && aliveOf('B').length > 0) {
      round++;
      if (recordLog) {
        events.push({ type: 'round_start', round, immortalActive: immortalRounds > 0 && round <= immortalRounds, immortalEndedNow: immortalRounds > 0 && round === immortalRounds + 1 });
      }

      // 回合初处理存在轮数到期的召唤物自动消散，并重置本轮受击计数（供高频破机制判定）
      for (const u of all) {
        u._hitsTakenThisRound = 0;
        if (u.isSummon && u.hp > 0 && u.ttl < 900) {
          u.ttl--;
          if (u.ttl <= 0) {
            u.hp = 0;
            if (recordLog) events.push({ type: 'summon_expire', round, actorUid: u.uid, actorName: u.name, side: u.side });
          }
        }
      }

      const roundQueue = initOrder.map(x => ({ u: x.u, isExtra: false }));
      for (let qi = 0; qi < roundQueue.length; qi++) {
        const entry = roundQueue[qi];
        const u = entry.u;
        if (u.hp <= 0) continue;
        const allies = aliveOf(u.side);
        const foes = aliveOf(u.side === 'A' ? 'B' : 'A');
        if (!foes.length) break;

        if (!entry.isExtra) {
          // 若角色拥有每轮额外行动权能（如贤者命格·真理刻印），紧随本次行动追加额外行动
          if (u.rules.extraActions > 0) {
            for (let ea = 0; ea < u.rules.extraActions; ea++) {
              roundQueue.splice(qi + 1, 0, { u, isExtra: true, extraReason: '额外瞬发行动' });
            }
          }
          // 递减自身 Buff/Debuff 回合（眩晕单独在行动前判定消耗）
          for (const k of ['defUp', 'hitUp', 'dmgPctUp', 'taunt', 'guard', 'counter', 'ccImmune', 'invulnTurns']) if (u.buffs[k] > 0) u.buffs[k]--;
          if (u.buffs.counter === 0) u.buffs.counterDmg = 0;
          for (const k of ['armorBreak', 'blind', 'weaken', 'vulnerable']) if (u.debuffs[k] > 0) u.debuffs[k]--;

          // 回合初持续毒燃/流血（DoT）结算（无视护甲）
          if (u.debuffs.dotTurns > 0 && u.debuffs.dotDmg > 0) {
            u.debuffs.dotTurns--;
            const dotAmt = u.debuffs.dotDmg;
            const dotRes = applyDamageWithMechanics(null, u, dotAmt, allies, round, recordLog, events, true, immortalRounds);
            if (recordLog) {
              events.push({ type: 'dot_tick', round, actorUid: u.uid, actorName: u.name, side: u.side, dmg: dotRes.finalDmg, hp: u.hp, maxHp: u.maxHp, leftTurns: u.debuffs.dotTurns });
            }
            if (u.debuffs.dotTurns === 0) u.debuffs.dotDmg = 0;
            if (u.hp <= 0) continue;
          }

          // 回合初再生（含自身规则再生）与群体回春光环、护盾壁垒
          const totalSelfRegen = (u.regen || 0) + (u.rules.selfRegen || 0);
          if (totalSelfRegen > 0 && u.hp < u.maxHp) {
            const oldHp = u.hp;
            u.hp = Math.min(u.maxHp, u.hp + totalSelfRegen);
            u.stats.healed += (u.hp - oldHp);
            if (recordLog) events.push({ type: 'regen', round, actorUid: u.uid, actorName: u.name, side: u.side, amount: u.hp - oldHp, hp: u.hp, maxHp: u.maxHp });
          }
          if (u.rules.teamRegen > 0) {
            for (const al of allies) {
              if (al.hp > 0 && al.hp < al.maxHp) {
                const oldA = al.hp;
                al.hp = Math.min(al.maxHp, al.hp + u.rules.teamRegen);
                u.stats.healed += (al.hp - oldA);
              }
            }
          }
          if (u.rules.shieldRegen > 0) {
            u.shield = Math.max(u.shield, u.rules.shieldRegen);
          }
          // 回合初领域每轮真伤
          if (u.rules.trueDmgAura > 0) {
            for (const f of foes) {
              if (f.hp <= 0) continue;
              const res = applyDamageWithMechanics(u, f, u.rules.trueDmgAura, foes, round, recordLog, events, false, immortalRounds);
              if (recordLog) {
                events.push({ type: 'aura_dmg', round, actorUid: u.uid, actorName: u.name, targetUid: f.uid, targetName: f.name, dmg: res.finalDmg, targetHp: f.hp, targetMaxHp: f.maxHp, defeated: f.hp <= 0 });
              }
              if (f._grantExtraTurn) {
                f._grantExtraTurn = false;
                roundQueue.splice(qi + 1, 0, { u: f, isExtra: true, extraReason: '不屈额外回合' });
              }
            }
            if (!aliveOf(u.side === 'A' ? 'B' : 'A').length) break;
          }
        }

        // 硬控眩晕/冰冻判定：跳过本回合行动并获得1轮控制递减免疫
        if (u.debuffs.stun > 0) {
          u.debuffs.stun--;
          u.buffs.ccImmune = 1;
          if (recordLog) {
            events.push({ type: 'tactic_act', round, actorUid: u.uid, actorName: u.name, side: u.side, role: 'control', skill: '眩晕/冰冻受控', detail: '本回合被控制无法行动（下轮获得短暂控制抗性）', shield: u.shield, hp: u.hp, maxHp: u.maxHp });
          }
          continue;
        }

        // 筛选可用技能（支持节能回路 cost_reduce）
        const costMult = Math.max(0, 1 - (u.rules.costReducePct || 0) / 100);
        const effCost = (val) => Math.floor((val || 0) * costMult);
        const usable = u.attacks.filter(a => (a.usesLeft > 0) && effCost(a.cost?.MP) <= u.mp && effCost(a.cost?.SP) <= u.sp);
        if (!usable.length) continue;

        const plan = u.tacticPlan || makeDefaultTacticPlan(u.tactic);
        const disabledSet = new Set(plan.disabled || []);
        const byRole = (r) => usable.filter(a => a.role === r);
        const summonSkills = byRole('summon');
        const healSkills = byRole('heal');
        const dispelSkills = byRole('dispel');
        const defSkills = byRole('defend');
        const counterSkills = byRole('counter');
        const shAllySkills = byRole('shield_ally');
        const supSkills = byRole('support');
        const restoreSkills = byRole('restore');
        const ctrlSkills = byRole('control');
        const harSkills = byRole('harass');
        const dotSkills = byRole('dot');
        const execSkills = byRole('execute');
        const ultSkills = usable.filter(a => a.isUltimate && ['attack', 'harass', 'control', 'dot', 'execute'].includes(a.role));
        const normalOffSkills = usable.filter(a => !a.isUltimate && ['attack', 'harass', 'control', 'dot', 'execute'].includes(a.role));
        const allOffSkills = usable.filter(a => ['attack', 'harass', 'control', 'dot', 'execute'].includes(a.role));

        const spendCost = (sk) => {
          if (sk.usesLeft < 999) sk.usesLeft--;
          u.mp = Math.max(0, u.mp - effCost(sk.cost?.MP));
          u.sp = Math.max(0, u.sp - effCost(sk.cost?.SP));
        };
        const unitThreat = (x) => {
          const bestD = Math.max(1, ...x.attacks.map(a => diceAvg(a.dice) * (a.hits || 1)));
          return bestD * x.rankInfo.mult;
        };
        const sortFoesByPolicy = (list, pol) => {
          const effPol = (!pol || pol === 'inherit') ? policy : pol;
          return [...list].sort((a, b) => {
            if (effPol === 'first') return 0;
            if (effPol === 'highestHp') return b.hp - a.hp;
            if (effPol === 'highestThreat') return unitThreat(b) - unitThreat(a);
            if (effPol === 'healerFirst') {
              const wa = (a.tactic === 'healer' || a.tactic === 'support') ? 0 : 1;
              const wb = (b.tactic === 'healer' || b.tactic === 'support') ? 0 : 1;
              return wa - wb || a.hp - b.hp;
            }
            if (effPol === 'debuffedFirst') {
              const da = (a.debuffs.armorBreak > 0 || a.debuffs.vulnerable > 0 || a.debuffs.dotTurns > 0) ? 0 : 1;
              const db = (b.debuffs.armorBreak > 0 || b.debuffs.vulnerable > 0 || b.debuffs.dotTurns > 0) ? 0 : 1;
              return da - db || a.hp - b.hp;
            }
            return a.hp - b.hp;
          });
        };

        // ── 按角色自定义【行动优先级链】逐项决策 ──
        let chosenSkill = null;
        let actedNonAttack = false;
        const healThr = (plan.healThreshold || 55) / 100;
        const defThr = (plan.defendThreshold || 45) / 100;

        for (const step of plan.priority) {
          if (disabledSet.has(step)) continue;

          if (step === 'summon' && summonSkills.length) {
            const readySummon = summonSkills.find(sk => {
              const cfg = normalizeSummonSpec(sk.summon, sk.name);
              const sKey = `${u.uid}:${sk.name}`;
              const activeCnt = aliveOf(u.side).filter(x => x.isSummon && x.summonKey === sKey).length;
              if (activeCnt >= cfg.maxActive) return false;
              if (cfg.triggerMode === 'at_round') {
                return !sk._atRoundDone && round >= cfg.triggerRound;
              }
              return sk._lastSummonRound < 0 || (round - sk._lastSummonRound) >= cfg.triggerRound;
            });
            if (readySummon) {
              const cfg = normalizeSummonSpec(readySummon.summon, readySummon.name);
              const sKey = `${u.uid}:${readySummon.name}`;
              const activeCnt = aliveOf(u.side).filter(x => x.isSummon && x.summonKey === sKey).length;
              const spawnCount = Math.min(cfg.count, cfg.maxActive - activeCnt);
              if (spawnCount > 0) {
                spendCost(readySummon);
                readySummon._lastSummonRound = round;
                if (cfg.triggerMode === 'at_round') readySummon._atRoundDone = true;
                const spawned = [];
                for (let si = 0; si < spawnCount; si++) {
                  const smUnit = buildSummonUnitSnapshot(u, readySummon, summonSeq++, round);
                  (u.side === 'A' ? teamA : teamB).push(smUnit);
                  all.push(smUnit);
                  initOrder.push({ u: smUnit, d20: 10, total: Math.max(1, smUnit.init + 10) });
                  totalSummons++;
                  spawned.push({ uid: smUnit.uid, name: smUnit.name, hp: smUnit.hp, maxHp: smUnit.maxHp, def: smUnit.def, rank: smUnit.rank, rankColor: smUnit.rankInfo.color, duration: cfg.duration });
                }
                if (recordLog) {
                  events.push({
                    type: 'summon_spawn', round, actorUid: u.uid, actorName: u.name, side: u.side,
                    skill: readySummon.name, spawned,
                    triggerTxt: cfg.triggerMode === 'at_round' ? `固定第${cfg.triggerRound}轮` : `每${cfg.triggerRound}轮`,
                  });
                }
                actedNonAttack = true; break;
              }
            }
          }

          if (step === 'heal' && healSkills.length) {
            const injured = allies.filter(a => a.hp / a.maxHp < healThr).sort((a, b) => (a.hp / a.maxHp) - (b.hp / b.maxHp));
            if (injured.length) {
              const sk = healSkills[0];
              spendCost(sk);
              const targets = sk.aoe > 1 ? injured.slice(0, sk.aoe) : [injured[0]];
              for (const t of targets) {
                const rolled = rollDiceExpr(sk.healDice || sk.dice, false, rng);
                const amt = Math.max(1, rolled.total + attrMod(u.attrs.感知));
                const oldHp = t.hp; t.hp = Math.min(t.maxHp, t.hp + amt);
                u.stats.healed += (t.hp - oldHp);
                if (recordLog) {
                  events.push({ type: 'heal', round, actorUid: u.uid, actorName: u.name, actorSide: u.side, targetUid: t.uid, targetName: t.name, targetSide: t.side, skill: sk.name, elem: 'holy', amount: t.hp - oldHp, actorMp: u.mp, actorSp: u.sp, targetHp: t.hp, targetMaxHp: t.maxHp });
                }
              }
              actedNonAttack = true; break;
            }
          }

          if (step === 'dispel' && dispelSkills.length) {
            const afflicted = allies.filter(a => a.debuffs.stun > 0 || a.debuffs.armorBreak > 0 || a.debuffs.blind > 0 || a.debuffs.weaken > 0 || a.debuffs.vulnerable > 0 || a.debuffs.dotTurns > 0);
            if (afflicted.length) {
              const sk = dispelSkills[0];
              spendCost(sk);
              const targets = sk.aoe > 1 ? afflicted.slice(0, sk.aoe) : [afflicted[0]];
              for (const t of targets) {
                t.debuffs = { armorBreak: 0, blind: 0, weaken: 0, stun: 0, vulnerable: 0, dotTurns: 0, dotDmg: 0 };
                const miniHeal = Math.max(4, Math.round(diceAvg(sk.dice || '2d6') * 0.6));
                const oldHp = t.hp; t.hp = Math.min(t.maxHp, t.hp + miniHeal);
                u.stats.healed += (t.hp - oldHp);
              }
              if (recordLog) {
                events.push({ type: 'tactic_act', round, actorUid: u.uid, actorName: u.name, side: u.side, role: 'dispel', skill: sk.name, detail: `净化 ${targets.map(x => x.name).join('、')} 全部异常与毒燃并回复少量 HP`, shield: u.shield, hp: u.hp, maxHp: u.maxHp });
              }
              actedNonAttack = true; break;
            }
          }

          if (step === 'defend') {
            const needDef = u.tactic === 'tank' || defThr >= 0.9 || (u.hp / u.maxHp < defThr);
            if (defSkills.length && needDef && u.buffs.taunt === 0) {
              const sk = defSkills[0];
              spendCost(sk);
              const rolled = rollDiceExpr(sk.dice || '2d8+12', false, rng);
              const sh = Math.max(10, Math.round(rolled.total * u.rankInfo.mult));
              u.shield += sh; u.buffs.defUp = 2; u.buffs.taunt = 2; u.buffs.guard = 2;
              if (recordLog) {
                events.push({ type: 'tactic_act', round, actorUid: u.uid, actorName: u.name, side: u.side, role: 'defend', skill: sk.name, detail: `获得 +${sh} 护盾、防御+4，嘲讽吸引火力并开启援护（2轮）`, shield: u.shield, hp: u.hp, maxHp: u.maxHp });
              }
              actedNonAttack = true; break;
            }
            if (counterSkills.length && needDef && u.buffs.counter === 0) {
              const sk = counterSkills[0];
              spendCost(sk);
              const cDmg = Math.max(6, Math.round(diceAvg(sk.dice || '2d8+5') * u.rankInfo.mult * 0.6));
              u.buffs.counter = 2; u.buffs.counterDmg = cDmg; u.buffs.defUp = Math.max(u.buffs.defUp, 2);
              if (recordLog) {
                events.push({ type: 'tactic_act', round, actorUid: u.uid, actorName: u.name, side: u.side, role: 'counter', skill: sk.name, detail: `进入反击架势（2轮：防御+2、减伤20%，每次受击自动反击约 ${cDmg} 伤）`, shield: u.shield, hp: u.hp, maxHp: u.maxHp });
              }
              actedNonAttack = true; break;
            }
            if (shAllySkills.length && allies.some(a => a.shield < 12 && a.hp / a.maxHp < Math.max(defThr, 0.75))) {
              const sk = shAllySkills[0];
              spendCost(sk);
              const rolled = rollDiceExpr(sk.dice || '3d8+10', false, rng);
              const sh = Math.max(12, Math.round(rolled.total * u.rankInfo.mult * 0.85));
              const targets = [...allies].sort((a, b) => (a.hp / a.maxHp) - (b.hp / b.maxHp)).slice(0, Math.max(2, sk.aoe || 5));
              for (const a of targets) a.shield += sh;
              if (recordLog) {
                events.push({ type: 'tactic_act', round, actorUid: u.uid, actorName: u.name, side: u.side, role: 'shield_ally', skill: sk.name, detail: `为 ${targets.map(x => x.name).join('、')} 施加 +${sh} 吸收护盾`, shield: u.shield, hp: u.hp, maxHp: u.maxHp });
              }
              actedNonAttack = true; break;
            }
          }

          if (step === 'support') {
            if (supSkills.length && allies.some(a => a.buffs.dmgPctUp === 0)) {
              const sk = supSkills[0];
              spendCost(sk);
              const sh = Math.max(8, Math.round(diceAvg(sk.dice || '1d8+8')));
              for (const a of allies.slice(0, sk.aoe || 5)) {
                a.buffs.defUp = Math.max(a.buffs.defUp, 2);
                a.buffs.hitUp = Math.max(a.buffs.hitUp, 2);
                a.buffs.dmgPctUp = Math.max(a.buffs.dmgPctUp, 2);
                a.shield += sh;
              }
              if (recordLog) {
                events.push({ type: 'tactic_act', round, actorUid: u.uid, actorName: u.name, side: u.side, role: 'support', skill: sk.name, detail: `全队获得防御+3、命中+2、伤害+20%与 +${sh} 护盾（2轮）`, shield: u.shield, hp: u.hp, maxHp: u.maxHp });
              }
              actedNonAttack = true; break;
            }
            if (restoreSkills.length && allies.some(a => (a.maxMp > 0 && a.mp / a.maxMp < 0.45) || (a.maxSp > 0 && a.sp / a.maxSp < 0.45))) {
              const sk = restoreSkills[0];
              spendCost(sk);
              const amt = Math.max(12, Math.round(diceAvg(sk.dice || '3d8+8')));
              const targets = allies.slice(0, Math.max(2, sk.aoe || 5));
              for (const a of targets) {
                if (a.maxMp > 0) a.mp = Math.min(a.maxMp, a.mp + amt);
                if (a.maxSp > 0) a.sp = Math.min(a.maxSp, a.sp + amt);
              }
              if (recordLog) {
                events.push({ type: 'tactic_act', round, actorUid: u.uid, actorName: u.name, side: u.side, role: 'restore', skill: sk.name, detail: `为 ${targets.map(x => x.name).join('、')} 充能恢复 +${amt} MP/SP`, shield: u.shield, hp: u.hp, maxHp: u.maxHp });
              }
              actedNonAttack = true; break;
            }
          }

          if (step === 'control') {
            if (ctrlSkills.length && foes.some(f => !f.rules.controlImmune && f.buffs.ccImmune === 0 && f.debuffs.stun === 0)) {
              chosenSkill = ctrlSkills[0]; break;
            }
            if (harSkills.length && foes.some(f => !f.rules.controlImmune && f.debuffs.armorBreak === 0)) {
              chosenSkill = harSkills[0]; break;
            }
            if (dotSkills.length && foes.some(f => f.debuffs.dotTurns === 0)) {
              chosenSkill = dotSkills[0]; break;
            }
          }

          if (step === 'ultimate' && ultSkills.length) {
            const tm = plan.ultTiming || 'always';
            const canUlt = tm === 'always'
              || (tm === 'finisher' && foes.some(f => f.hp / f.maxHp < 0.5))
              || (tm === 'clutch' && (u.hp / u.maxHp < 0.55 || allies.some(a => a.hp / a.maxHp < 0.4)))
              || (tm === 'round3' && round >= 3);
            if (canUlt) {
              chosenSkill = [...ultSkills].sort((a, b) => (diceAvg(b.dice) * (b.hits || 1) * Math.min(foes.length, b.aoe || 1)) - (diceAvg(a.dice) * (a.hits || 1) * Math.min(foes.length, a.aoe || 1)))[0];
              break;
            }
          }

          if (step === 'attack') {
            if (execSkills.length && foes.some(f => f.hp / f.maxHp < 0.45 || f.shield > 15)) {
              chosenSkill = execSkills[0]; break;
            }
            const pool = normalOffSkills.length ? normalOffSkills : allOffSkills;
            if (pool.length) {
              chosenSkill = [...pool].sort((a, b) => (diceAvg(b.dice) * (b.hits || 1) * Math.min(foes.length, b.aoe || 1)) - (diceAvg(a.dice) * (a.hits || 1) * Math.min(foes.length, a.aoe || 1)))[0];
              break;
            }
          }
        }
        if (actedNonAttack) continue;
        if (!chosenSkill) {
          const fallbackPool = allOffSkills.length ? allOffSkills : usable;
          chosenSkill = [...fallbackPool].sort((a, b) => (diceAvg(b.dice) * (b.hits || 1) * Math.min(foes.length, b.aoe || 1)) - (diceAvg(a.dice) * (a.hits || 1) * Math.min(foes.length, a.aoe || 1)))[0];
        }
        if (!chosenSkill) continue;

        spendCost(chosenSkill);

        // 目标选择：优先受嘲讽吸引（75%），其余按角色独立集火偏好排序
        const taunters = foes.filter(f => f.buffs.taunt > 0);
        let sortedFoes = sortFoesByPolicy(foes, plan.targetPolicy);
        if (taunters.length && chosenSkill.aoe <= 1 && rng() < 0.75) {
          sortedFoes = [taunters[0], ...sortedFoes.filter(f => f.uid !== taunters[0].uid)];
        }
        const targets = (chosenSkill.aoe > 1) ? sortedFoes.slice(0, chosenSkill.aoe) : [sortedFoes[0]];

        const myAura = getTeamAura(u.side);
        const foeAura = getTeamAura(u.side === 'A' ? 'B' : 'A');

        for (const t of targets) {
          const hits = chosenSkill.hits || 1;
          for (let k = 0; k < hits && t.hp > 0 && u.hp > 0; k++) {
            const statKey = chosenSkill.attr || '力量';
            const sMod = attrMod(u.attrs[statKey]);
            const isEnraged = u.rules.enrageHpPct > 0 && (u.hp / u.maxHp <= u.rules.enrageHpPct / 100);
            const effectiveHitBonus = (chosenSkill.hit || 0) + (u.rules.hitAmp || 0) + (isEnraged ? 2 : 0) + (u.buffs.hitUp > 0 ? 2 : 0) - (u.debuffs.blind > 0 ? 3 : 0) - myAura.hitSub;
            const effectiveDc = Math.max(5, t.def + (t.buffs.defUp > 0 ? 3 : 0) + (t.buffs.counter > 0 ? 2 : 0) - (t.debuffs.armorBreak > 0 ? 3 : 0) - (u.rules.armorPierce || 0) + foeAura.defAdd);
            let d20 = 20, hitTotal = 99, isHit = true, isCrit = false, isFumble = false, rerolled = false;

            if (!chosenSkill.auto && !u.rules.trueStrike) {
              d20 = Math.floor(rng() * 20) + 1;
              hitTotal = d20 + sMod + u.rankInfo.bonus + effectiveHitBonus;
              isFumble = d20 === 1;
              isCrit = d20 >= (chosenSkill.critMin || 20);
              isHit = !isFumble && (isCrit || hitTotal >= effectiveDc);
              // 命运加护重投（命运的神授 / 命运的硬币 / 幸运的回响）
              if (!isHit && u.rules.rerollsLeft > 0) {
                u.rules.rerollsLeft--;
                u.stats.rerollsUsed++;
                const d20b = Math.floor(rng() * 20) + 1;
                if (d20b > d20) d20 = d20b;
                hitTotal = d20 + sMod + u.rankInfo.bonus + effectiveHitBonus;
                isFumble = d20 === 1;
                isCrit = d20 >= (chosenSkill.critMin || 20);
                isHit = !isFumble && (isCrit || hitTotal >= effectiveDc);
                rerolled = true;
              }
            }

            if (!isHit) {
              u.stats.misses++; totalMisses++;
              if (recordLog) {
                events.push({
                  type: 'attack', round, actorUid: u.uid, actorName: u.name, actorSide: u.side,
                  targetUid: t.uid, targetName: t.name, targetSide: t.side,
                  skill: chosenSkill.name, elem: chosenSkill.elem || 'phys', auto: false,
                  d20, sMod, rankBonus: u.rankInfo.bonus, hitBonus: effectiveHitBonus, hitTotal, dc: effectiveDc,
                  isHit: false, isCrit: false, isFumble, dmg: 0, actorMp: u.mp, actorSp: u.sp,
                  targetHp: t.hp, targetMaxHp: t.maxHp, targetShield: t.shield, defeated: false,
                });
              }
              continue;
            }

            u.stats.hits++; totalHits++;
            if (isCrit) { u.stats.crits++; totalCrits++; }

            const rolled = rollDiceExpr(chosenSkill.dice, isCrit, rng);
            const berserkPct = (u.tactic === 'berserker' && u.hp / u.maxHp < 0.5) ? 30 : 0;
            const enragePct = isEnraged ? (u.rules.enrageDmgPct || 35) : 0;
            const execBonusMult = (chosenSkill.role === 'execute' && t.hp / t.maxHp < 0.4) ? 1.75 : 1.0;
            const dmgMult = u.rankInfo.mult * execBonusMult * (1 + (myAura.dmgPct + (u.rules.selfDmgPct || 0) + berserkPct + enragePct + (u.buffs.dmgPctUp > 0 ? 20 : 0) - (u.debuffs.weaken > 0 ? 20 : 0)) / 100);
            const rawDmg = Math.max(1, Math.round(rolled.total * dmgMult));

            // 灵魂剥离：命中削减目标最大 HP 上限（最低不低于原始基础值的 40%）
            if (u.rules.maxHpShredPct > 0 && t.hp > 0) {
              if (!t._origMaxHp) t._origMaxHp = t.maxHp;
              const floorHp = Math.max(10, Math.round(t._origMaxHp * 0.4));
              const shred = Math.max(1, Math.round(t._origMaxHp * (u.rules.maxHpShredPct / 100)));
              t.maxHp = Math.max(floorHp, t.maxHp - shred);
              if (t.hp > t.maxHp) t.hp = t.maxHp;
            }

            // 附加战术效果结算：袭扰 / 硬控眩晕 / 持续毒燃 / 破盾易伤
            let harassApplied = false, stunApplied = false, dotApplied = 0, vulnApplied = false;
            if (chosenSkill.role === 'harass' && !t.rules.controlImmune) {
              t.debuffs.armorBreak = 2; t.debuffs.blind = 2; t.debuffs.weaken = 2;
              harassApplied = true;
            } else if (chosenSkill.role === 'control' && !t.rules.controlImmune && t.buffs.ccImmune === 0) {
              t.debuffs.stun = 1;
              stunApplied = true;
            } else if (chosenSkill.role === 'dot') {
              const perTick = Math.max(4, Math.round(rawDmg * 0.42));
              t.debuffs.dotTurns = 3;
              t.debuffs.dotDmg = Math.max(t.debuffs.dotDmg, perTick);
              dotApplied = t.debuffs.dotDmg;
            } else if (chosenSkill.role === 'execute') {
              t.debuffs.vulnerable = 2;
              vulnApplied = true;
            }

            const ignoreShield = chosenSkill.role === 'execute' || /无视护盾/.test(chosenSkill.eff || '');
            const hitRes = applyDamageWithMechanics(u, t, rawDmg, aliveOf(t.side), round, recordLog, events, ignoreShield, immortalRounds);
            if (t._grantExtraTurn) {
              t._grantExtraTurn = false;
              roundQueue.splice(qi + 1, 0, { u: t, isExtra: true, extraReason: '不屈额外回合' });
            }

            if (recordLog) {
              events.push({
                type: 'attack', round, actorUid: u.uid, actorName: u.name, actorSide: u.side,
                targetUid: t.uid, targetName: t.name, targetSide: t.side,
                skill: chosenSkill.name, elem: chosenSkill.elem || 'phys', auto: !!chosenSkill.auto,
                d20, sMod, rankBonus: u.rankInfo.bonus, hitBonus: effectiveHitBonus, hitTotal, dc: effectiveDc,
                isHit: true, isCrit, isFumble: false, rerolled, dmg: hitRes.finalDmg, detail: rolled.detail, mult: u.rankInfo.mult,
                oldHp: hitRes.oldHp, targetHp: t.hp, targetMaxHp: t.maxHp, targetShield: t.shield,
                shieldAbsorbed: hitRes.shieldAbsorbed, guardedBy: hitRes.guardedBy, executed: hitRes.executed || execBonusMult > 1,
                reflected: hitRes.reflected, counterDmg: hitRes.counterDmg,
                harassApplied, stunApplied, dotApplied, vulnApplied,
                actorMp: u.mp, actorSp: u.sp, defeated: t.hp <= 0,
              });
            }
          }
        }
      }
    }

    const aAlive = aliveOf('A'), bAlive = aliveOf('B');
    const aDmg = teamA.reduce((s, u) => s + u.stats.dmgDealt, 0);
    const bDmg = teamB.reduce((s, u) => s + u.stats.dmgDealt, 0);
    const aImmortalSaves = teamA.reduce((s, u) => s + u.stats.immortalSaves, 0);
    const bImmortalSaves = teamB.reduce((s, u) => s + u.stats.immortalSaves, 0);
    let winner = aAlive.length && !bAlive.length ? 'A' : bAlive.length && !aAlive.length ? 'B' : 'draw';
    if (winner === 'draw' && immortalRounds > 0 && immortalFinish === 'score') {
      // 双方不死死斗打满规定轮数：按击破对方次数优先，其次按总输出判胜
      if (bImmortalSaves !== aImmortalSaves) winner = bImmortalSaves > aImmortalSaves ? 'A' : 'B';
      else if (aDmg !== bDmg) winner = aDmg > bDmg ? 'A' : 'B';
    }
    const aHpPct = teamA.reduce((s, u) => s + u.hp, 0) / Math.max(1, teamA.reduce((s, u) => s + u.maxHp, 0));
    const bHpPct = teamB.reduce((s, u) => s + u.hp, 0) / Math.max(1, teamB.reduce((s, u) => s + u.maxHp, 0));
    const totalRevives = all.reduce((s, u) => s + u.stats.revivesUsed, 0);
    const totalImmortalSaves = aImmortalSaves + bImmortalSaves;
    const totalRerolls = all.reduce((s, u) => s + u.stats.rerollsUsed, 0);
    const maxPhaseReached = Math.max(1, ...all.map(u => 1 + u.stats.phasesCleared));

    return {
      winner, round, aAlive: aAlive.length, bAlive: bAlive.length, aHpPct, bHpPct,
      aDmg, bDmg, aImmortalSaves, bImmortalSaves, totalImmortalSaves, totalRerolls, totalSummons,
      totalHits, totalMisses, totalCrits, totalRevives, maxPhaseReached, teamA, teamB, events,
    };
  }

  function runMonteCarlo(sideAUnits, sideBUnits, opts = {}) {
    const runs = Math.min(5000, Math.max(10, Number(opts.runs) || 500));
    const seed0 = Number(opts.seed) || 1;
    const t0 = performance.now();
    const stat = { A: 0, B: 0, draw: 0, roundsSum: 0, minRound: 999, maxRound: 0, aSurvSum: 0, bSurvSum: 0, aHpPctSum: 0, bHpPctSum: 0, aDprSum: 0, bDprSum: 0, hits: 0, misses: 0, crits: 0, revivesSum: 0, savesSum: 0, summonsSum: 0, maxPhaseSum: 0, roundBuckets: {} };
    for (let i = 0; i < runs; i++) {
      const r = simulateSingleBattle(sideAUnits, sideBUnits, {
        seed: seed0 + i * 7919, maxRounds: opts.maxRounds || 40,
        targetPolicy: opts.targetPolicy || 'lowestHp',
        immortalRounds: opts.immortalRounds || 0,
        immortalFinish: opts.immortalFinish || 'sudden_death',
        recordLog: false,
      });
      stat[r.winner]++; stat.roundsSum += r.round;
      if (r.round < stat.minRound) stat.minRound = r.round;
      if (r.round > stat.maxRound) stat.maxRound = r.round;
      const bKey = r.round <= 3 ? '1-3轮' : r.round <= 6 ? '4-6轮' : r.round <= 10 ? '7-10轮' : r.round <= 15 ? '11-15轮' : '16+轮';
      stat.roundBuckets[bKey] = (stat.roundBuckets[bKey] || 0) + 1;
      if (r.winner === 'A') { stat.aSurvSum += r.aAlive; stat.aHpPctSum += r.aHpPct; }
      if (r.winner === 'B') { stat.bSurvSum += r.bAlive; stat.bHpPctSum += r.bHpPct; }
      stat.aDprSum += r.aDmg / Math.max(1, r.round); stat.bDprSum += r.bDmg / Math.max(1, r.round);
      stat.hits += r.totalHits; stat.misses += r.totalMisses; stat.crits += r.totalCrits;
      stat.revivesSum += r.totalRevives; stat.savesSum += r.totalImmortalSaves; stat.summonsSum += r.totalSummons; stat.maxPhaseSum += r.maxPhaseReached;
    }
    const aRate = +(stat.A / runs * 100).toFixed(1), bRate = +(stat.B / runs * 100).toFixed(1), dRate = +(stat.draw / runs * 100).toFixed(1);
    const diff = Math.abs(aRate - bRate);
    let verdict = '黄金平衡 · 势均力敌';
    if (diff >= 60) verdict = aRate > bRate ? '甲阵营绝对碾压' : '乙阵营绝对碾压';
    else if (diff >= 30) verdict = aRate > bRate ? '甲阵营显著占优' : '乙阵营显著占优';
    else if (diff >= 12) verdict = aRate > bRate ? '甲阵营小幅领先' : '乙阵营小幅领先';
    return {
      runs, ms: Math.max(1, Math.round(performance.now() - t0)), aRate, bRate, dRate,
      avgRounds: +(stat.roundsSum / runs).toFixed(2), minRound: stat.minRound === 999 ? 0 : stat.minRound, maxRound: stat.maxRound,
      aAvgSurv: stat.A ? +(stat.aSurvSum / stat.A).toFixed(2) : 0, bAvgSurv: stat.B ? +(stat.bSurvSum / stat.B).toFixed(2) : 0,
      aWinHpPct: stat.A ? Math.round(stat.aHpPctSum / stat.A * 100) : 0, bWinHpPct: stat.B ? Math.round(stat.bHpPctSum / stat.B * 100) : 0,
      aDpr: +(stat.aDprSum / runs).toFixed(1), bDpr: +(stat.bDprSum / runs).toFixed(1),
      hitRate: (stat.hits + stat.misses) ? +(stat.hits / (stat.hits + stat.misses) * 100).toFixed(1) : 100,
      critRate: stat.hits ? +(stat.crits / stat.hits * 100).toFixed(1) : 0,
      avgRevives: +(stat.revivesSum / runs).toFixed(2), avgImmortalSaves: +(stat.savesSum / runs).toFixed(2), avgSummons: +(stat.summonsSum / runs).toFixed(2), avgMaxPhase: +(stat.maxPhaseSum / runs).toFixed(2),
      roundBuckets: stat.roundBuckets, verdict,
    };
  }

  try {
    const api = { DB, OFFICIAL_BLESSINGS, SUMMON_PRESETS, findOfficialBlessing, simulateSingleBattle, runMonteCarlo, buildUnitSnapshot, parseCustomEquipLine, parseEquipText, parseCustomSkillLine, parseSkillsText, parseRuleAtomsFromText, importUnitsFromStatData };
    window.__ISERIA_PVE_ENGINE__ = api;
    pwin.__ISERIA_PVE_ENGINE__ = api;
  } catch (_e) {}

  // ── 3. CSS（破损羊皮纸卷轴 + 护眼高可读无衬线字体 + 典籍微圆角烫金按钮 + 战术优先级编排）──
  const CSS = `
#arx-backdrop, #arx-backdrop *{ -webkit-tap-highlight-color:transparent; }
#arx-fab{ position:fixed; right:20px; bottom:86px; z-index:99988; width:56px; height:56px; cursor:pointer; user-select:none; display:flex; align-items:center; justify-content:center; filter:drop-shadow(0 6px 14px rgba(38,10,8,.58)); transition:transform .22s ease; }
#arx-fab:hover{ transform:scale(1.09) rotate(-4deg); }
#arx-fab svg{ width:56px; height:56px; display:block; }
#arx-backdrop{ position:fixed; inset:0; z-index:99992; display:none; align-items:center; justify-content:center; background:radial-gradient(circle at center, rgba(24,15,8,.76) 0%, rgba(10,6,3,.90) 100%); backdrop-filter:blur(3px); font-family:"Microsoft YaHei UI","Microsoft YaHei","PingFang SC","Hiragino Sans GB","Noto Sans SC",system-ui,-apple-system,sans-serif; -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility; color:#23160a; font-size:13px; }
#arx-backdrop.open{ display:flex; }
#arx-backdrop.arx-embedded{ position:relative; inset:auto; width:100%; height:100%; display:flex; background:transparent; backdrop-filter:none; z-index:1; }
#arx-backdrop.arx-embedded #arx-scroll-wrap{ width:100%; height:100%; animation:none; }
#arx-backdrop.arx-embedded .arx-roller{ display:none; }
#arx-backdrop.arx-embedded #arx-parchment{ clip-path:none; border-radius:0; }
#arx-backdrop.arx-embedded #arx-close{ display:none; }
#arx-scroll-wrap{ position:relative; width:min(1400px, 96vw); height:min(900px, 93vh); display:flex; align-items:stretch; justify-content:center; transform-origin:center center; animation:arxUnroll .55s cubic-bezier(.22,.82,.26,1) forwards; }
@keyframes arxUnroll{ 0%{ transform:scaleX(.06) scaleY(.94); opacity:.25; } 45%{ transform:scaleX(.62) scaleY(1.01); opacity:.92; } 100%{ transform:scaleX(1) scaleY(1); opacity:1; } }
.arx-roller{ flex:0 0 26px; position:relative; z-index:5; background:linear-gradient(90deg, #251509 0%, #5e3819 32%, #7c4c24 52%, #3d230e 84%, #1a0e06 100%); border-left:1px solid #160c04; border-right:1px solid #160c04; box-shadow:0 0 24px rgba(0,0,0,.72); }
.arx-roller::before, .arx-roller::after{ content:""; position:absolute; left:-5px; right:-5px; height:22px; background:linear-gradient(90deg, #5c3f14, #d4a84c 35%, #f2d58a 52%, #8e641d 82%, #4a310e); border:1px solid #2b1a07; border-radius:4px; box-shadow:0 3px 8px rgba(0,0,0,.55); }
.arx-roller::before{ top:-14px; } .arx-roller::after{ bottom:-14px; }
#arx-parchment{ flex:1 1 auto; min-width:0; position:relative; display:flex; flex-direction:column; background:radial-gradient(ellipse at 12% 14%, rgba(164,116,56,.22) 0%, transparent 45%), radial-gradient(ellipse at 88% 82%, rgba(132,78,34,.26) 0%, transparent 48%), radial-gradient(ellipse at 50% 50%, #f3e6c8 0%, #e7d4aa 68%, #cfb47e 100%); box-shadow:inset 0 0 72px rgba(92,54,18,.52), inset 0 0 18px rgba(56,28,8,.42); clip-path:polygon(0% 1.2%, 3% 0.3%, 7% 1.4%, 13% 0.4%, 21% 1.1%, 30% 0.2%, 41% 1.0%, 50% 0.3%, 62% 1.3%, 73% 0.4%, 84% 1.2%, 93% 0.3%, 100% 1.1%, 100% 98.7%, 95% 99.6%, 87% 98.5%, 77% 99.5%, 66% 98.8%, 55% 99.7%, 44% 98.6%, 33% 99.6%, 22% 98.8%, 12% 99.5%, 5% 98.6%, 0% 99.2%); overflow:hidden; }
#arx-parchment::before{ content:""; position:absolute; inset:0; pointer-events:none; z-index:1; background:linear-gradient(90deg, transparent 49.8%, rgba(92,58,24,.10) 50%, transparent 50.2%), linear-gradient(180deg, transparent 49.7%, rgba(92,58,24,.08) 50%, transparent 50.3%); }
#arx-parchment > :not(.arx-modal-mask){ position:relative; z-index:2; }
#arx-parchment *{ box-sizing:border-box; }
#arx-header{ flex:0 0 auto; display:flex; align-items:center; gap:10px; padding:12px 20px 10px; border-bottom:2px double #7c562c; background:linear-gradient(180deg, rgba(112,72,28,.16), rgba(112,72,28,.03)); flex-wrap:wrap; }
.arx-seal-mini{ width:34px; height:34px; flex:0 0 34px; display:flex; align-items:center; justify-content:center; background:radial-gradient(circle at 35% 32%, #c9382c, #7c1812 72%, #4a0c08); color:#f7dfb0; font-size:16px; font-weight:700; clip-path:polygon(18% 4%, 42% 0%, 66% 3%, 88% 12%, 98% 36%, 95% 65%, 86% 88%, 62% 98%, 35% 95%, 11% 86%, 2% 60%, 5% 28%); }
#arx-title{ font-size:18px; font-weight:800; letter-spacing:2px; color:#3b200c; }
#arx-title small{ display:block; font-size:11px; color:#73512c; font-weight:400; margin-top:1px; }
#arx-presets{ display:flex; gap:6px; flex-wrap:wrap; margin-left:auto; align-items:center; }
.arx-btn{ cursor:pointer; font-family:inherit; font-size:12px; font-weight:700; letter-spacing:.8px; padding:5px 12px; color:#3d230c; border:1px solid #7d592e; border-radius:3px; background:linear-gradient(180deg, #faf0d8 0%, #ead5a8 58%, #dec289 100%); box-shadow:inset 0 1px 0 rgba(255,250,235,.85), 0 2px 0 rgba(78,48,18,.34); transition:filter .15s, transform .08s; }
.arx-btn:hover{ filter:brightness(1.05); border-color:#5f3f19; }
.arx-btn:active{ transform:translateY(1px); }
.arx-btn.primary{ color:#fdf3dc; border-color:#5a130c; background:linear-gradient(180deg, #bd392a 0%, #8e1f16 62%, #6d150e 100%); box-shadow:inset 0 1px 0 rgba(255,196,170,.35), 0 2px 0 rgba(48,8,5,.48); }
.arx-btn.gold{ color:#2b1805; border-color:#7d5414; background:linear-gradient(180deg, #f3dc98 0%, #d4a644 62%, #b98728 100%); }
.arx-btn.jade{ color:#eef8f0; border-color:#1f4e32; background:linear-gradient(180deg, #3a7d52 0%, #265c3a 65%, #1c472c 100%); }
.arx-btn.purple{ color:#f8effc; border-color:#491f59; background:linear-gradient(180deg, #7f4399 0%, #5c2b73 65%, #441d56 100%); }
.arx-btn.sm{ padding:3px 8px; font-size:11px; }
#arx-body{ flex:1 1 auto; min-height:0; display:grid; grid-template-columns:295px 1fr 300px; gap:12px; padding:10px 18px 14px; overflow:hidden; }
.arx-col{ display:flex; flex-direction:column; min-height:0; overflow:hidden; border:1px solid rgba(114,78,38,.48); background:rgba(248,238,214,.46); box-shadow:inset 0 0 18px rgba(112,72,28,.12); }
.arx-col-head{ flex:0 0 auto; display:flex; align-items:center; justify-content:space-between; gap:4px; padding:7px 10px; border-bottom:1.5px solid #8a6234; background:linear-gradient(90deg, rgba(138,98,52,.18), rgba(138,98,52,.05)); font-weight:800; font-size:12.5px; letter-spacing:1.2px; color:#3e220d; }
.arx-col-body{ flex:1 1 auto; min-height:0; overflow-y:auto; padding:8px; display:flex; flex-direction:column; gap:7px; }
.arx-col-body::-webkit-scrollbar{ width:6px; } .arx-col-body::-webkit-scrollbar-thumb{ background:rgba(122,82,38,.45); }
.arx-unit-card{ position:relative; padding:8px 9px; border:1px solid #8c6638; border-left:4px solid #8c261c; background:linear-gradient(135deg, rgba(252,244,224,.92), rgba(235,216,178,.80)); box-shadow:2px 2px 0 rgba(72,44,16,.16); }
.arx-unit-card.side-b{ border-left-color:#294e6e; }
.arx-unit-top{ display:flex; align-items:center; justify-content:space-between; gap:4px; }
.arx-unit-name{ font-weight:800; font-size:12.5px; color:#2b1708; }
.arx-rank-stamp{ font-size:10px; font-weight:800; padding:1px 6px; color:#fdf5e2; border-radius:2px; white-space:nowrap; }
.arx-unit-meta{ font-size:11px; color:#6b4b28; margin-top:3px; line-height:1.45; }
.arx-unit-tags{ display:flex; flex-wrap:wrap; gap:3px; margin-top:4px; }
.arx-mini-tag{ font-size:10px; padding:1px 5px; border:1px solid rgba(122,82,38,.45); background:rgba(255,248,230,.85); color:#4a2b10; border-radius:2px; }
.arx-unit-ops{ display:flex; gap:5px; margin-top:6px; align-items:center; }
.arx-tactic-sel{ font-family:inherit; font-size:10.5px; padding:2px 4px; border:1px solid #8a6234; border-radius:2px; background:#fbf3df; color:#3b200c; flex:1; min-width:0; }
#arx-center{ display:flex; flex-direction:column; min-height:0; gap:8px; overflow:hidden; }
#arx-stage{ flex:0 0 255px; position:relative; overflow:hidden; border:2px double #7a5228; background:radial-gradient(circle at 50% 48%, rgba(255,246,222,.72) 0%, rgba(220,194,144,.64) 68%, rgba(168,128,74,.52) 100%); box-shadow:inset 0 0 36px rgba(96,58,18,.34); display:flex; flex-direction:column; justify-content:space-between; padding:10px 14px; }
#arx-stage.shake{ animation:arxShake .28s linear; }
@keyframes arxShake{ 0%,100%{ transform:translate(0,0); } 25%{ transform:translate(-6px, 3px); } 50%{ transform:translate(6px, -3px); } 75%{ transform:translate(-3px, -2px); } }
#arx-fx-svg{ position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:4; }
#arx-float-layer{ position:absolute; inset:0; pointer-events:none; z-index:6; overflow:hidden; }
.arx-float-num{ position:absolute; font-weight:900; font-size:17px; text-shadow:0 1px 0 #f8ebd0, 0 2px 6px rgba(0,0,0,.45); animation:arxFloatUp 1.05s ease-out forwards; white-space:nowrap; }
.arx-float-num.crit{ font-size:23px; color:#9e1410; }
.arx-float-num.miss{ font-size:13px; color:#5e4a32; font-style:italic; }
.arx-float-num.heal{ color:#1f6e38; }
.arx-float-num.phase{ font-size:18px; color:#7a1c8a; }
@keyframes arxFloatUp{ 0%{ transform:translate(-50%, 0) scale(.85); opacity:0; } 18%{ transform:translate(-50%, -10px) scale(1.12); opacity:1; } 100%{ transform:translate(-50%, -46px) scale(1); opacity:0; } }
.arx-stage-top{ display:flex; align-items:center; justify-content:space-between; font-size:12px; color:#5e3c1b; z-index:3; }
.arx-fighters{ flex:1 1 auto; display:grid; grid-template-columns:1fr 56px 1fr; align-items:center; gap:8px; z-index:3; }
.arx-side-col{ display:flex; flex-direction:column; gap:6px; max-height:188px; overflow-y:auto; }
.arx-vs-emblem{ text-align:center; font-size:19px; font-weight:900; color:#8c2218; border-top:1px solid #8a6234; border-bottom:1px solid #8a6234; padding:6px 0; }
.arx-token{ position:relative; padding:5px 8px; border:1px solid #7d592e; background:rgba(250,242,222,.92); transition:transform .16s ease, opacity .25s ease; }
.arx-token.lunge-a{ transform:translateX(20px) scale(1.03); } .arx-token.lunge-b{ transform:translateX(-20px) scale(1.03); }
.arx-token.hit-flash{ background:rgba(196,46,34,.28); border-color:#9e1810; }
.arx-token.dead{ opacity:.42; filter:grayscale(.85); text-decoration:line-through; }
.arx-tok-head{ display:flex; justify-content:space-between; font-size:11.5px; font-weight:800; color:#2b1708; gap:4px; }
.arx-bar-wrap{ height:8px; background:rgba(76,48,20,.18); border:1px solid rgba(92,58,24,.45); margin-top:3px; position:relative; }
.arx-bar-fill{ height:100%; transition:width .24s ease; }
.arx-bar-hp{ background:linear-gradient(90deg, #8e1f18, #c73c2e); }
.arx-bar-hp.side-b{ background:linear-gradient(90deg, #1f486e, #3673a8); }
.arx-mini-res{ display:flex; gap:6px; font-size:10px; color:#644625; margin-top:2px; flex-wrap:wrap; }
#arx-controls{ flex:0 0 auto; display:flex; align-items:center; gap:7px; flex-wrap:wrap; padding:7px 10px; border:1px solid rgba(114,78,38,.45); background:rgba(244,230,198,.66); }
#arx-controls select{ font-family:inherit; font-size:12px; padding:4px 7px; border-radius:2px; border:1px solid #8a6234; background:#fbf3df; color:#2d1a0b; }
#arx-bottom{ flex:1 1 auto; min-height:0; display:flex; flex-direction:column; border:1px solid rgba(114,78,38,.45); background:rgba(250,242,222,.62); overflow:hidden; }
#arx-tabs{ display:flex; border-bottom:1.5px solid #8a6234; background:rgba(138,98,52,.12); }
.arx-tab{ cursor:pointer; padding:6px 14px; font-size:12px; font-weight:800; letter-spacing:1.2px; color:#6a4926; border-right:1px solid rgba(138,98,52,.35); }
.arx-tab.active{ background:#f5e8ca; color:#8c2218; border-bottom:2px solid #8c2218; margin-bottom:-1.5px; }
#arx-log-pane, #arx-mc-pane{ flex:1 1 auto; min-height:0; overflow-y:auto; padding:10px 12px; font-size:12px; line-height:1.62; }
#arx-mc-pane{ display:none; }
.arx-log-round{ margin:8px 0 4px; padding:2px 8px; font-weight:800; color:#4f2d11; letter-spacing:1.5px; border-left:3px solid #8a5a24; background:rgba(138,98,52,.12); }
.arx-log-row{ padding:3px 0; border-bottom:1px dotted rgba(122,82,38,.28); }
.arx-log-row.crit{ color:#8e140e; font-weight:700; }
.arx-log-row.miss{ color:#6e5a42; }
.arx-log-row.heal{ color:#1f6435; }
.arx-log-row.tactic{ color:#274f78; }
.arx-log-row.phase{ background:rgba(122,28,138,.12); color:#5a146b; font-weight:900; padding:5px 8px; border-left:3px solid #7a1c8a; margin:4px 0; }
.arx-log-row.revive{ background:rgba(184,132,20,.16); color:#7c4e08; font-weight:800; padding:4px 8px; border-left:3px solid #b88414; }
.arx-log-row.kill{ background:rgba(158,32,24,.10); padding:3px 6px; font-weight:800; }
.arx-mc-banner{ display:flex; align-items:center; justify-content:space-between; padding:10px 12px; border:1.5px solid #7d592e; background:rgba(246,232,200,.85); margin-bottom:10px; }
.arx-stamp-verdict{ padding:4px 10px; border:2px solid #9e1c16; color:#9e1c16; font-weight:900; font-size:13px; letter-spacing:2px; transform:rotate(-2deg); }
.arx-balance-bar{ display:flex; height:22px; border:1.5px solid #5e3c1b; margin:8px 0; overflow:hidden; }
.arx-bal-a{ background:linear-gradient(90deg, #8e1f18, #bd3a2c); color:#fff6e0; font-size:11px; font-weight:800; display:flex; align-items:center; justify-content:center; }
.arx-bal-d{ background:#9a8564; color:#fff; font-size:10px; display:flex; align-items:center; justify-content:center; }
.arx-bal-b{ background:linear-gradient(90deg, #2b5a88, #1d3f61); color:#fff6e0; font-size:11px; font-weight:800; display:flex; align-items:center; justify-content:center; }
.arx-mc-grid{ display:grid; grid-template-columns:repeat(4, 1fr); gap:8px; margin:10px 0; }
.arx-mc-stat{ padding:7px 8px; border:1px solid #8c6638; background:rgba(252,245,228,.8); text-align:center; }
.arx-mc-stat b{ display:block; font-size:15px; color:#3d1f0a; margin-top:2px; }
.arx-mc-stat span{ font-size:10.5px; color:#6b4b28; }
.arx-hist-row{ display:flex; align-items:center; gap:8px; margin:4px 0; font-size:11.5px; }
.arx-hist-lbl{ width:56px; color:#5a3b1b; }
.arx-hist-track{ flex:1; height:12px; background:rgba(114,78,38,.14); border:1px solid rgba(114,78,38,.35); }
.arx-hist-fill{ height:100%; background:linear-gradient(90deg, #5e3819, #9a6028); }
.arx-search-box{ display:flex; flex-direction:column; gap:5px; padding:8px; border-bottom:1px solid rgba(122,82,38,.35); }
.arx-search-box input, .arx-search-box select{ width:100%; padding:5px 7px; font-family:inherit; font-size:12px; border:1px solid #8a6234; border-radius:2px; background:#fbf3df; color:#2b1708; }
.arx-roster-item{ padding:6px 8px; border:1px solid rgba(122,82,38,.38); background:rgba(252,245,228,.75); display:flex; flex-direction:column; gap:3px; }
.arx-roster-item:hover{ border-color:#8c2218; background:#fcf5e1; }

/* 构筑工坊多页签可视化表单 */
.arx-modal-mask{ position:absolute; inset:0; z-index:20; display:none; align-items:center; justify-content:center; background:rgba(24,14,6,.68); }
.arx-modal-mask.open{ display:flex; }
.arx-modal-box{ width:min(880px, 95%); max-height:91%; display:flex; flex-direction:column; background:linear-gradient(180deg, #f7ecd0, #e6d2a6); border:2px double #6e4820; border-radius:3px; box-shadow:0 16px 44px rgba(0,0,0,.62); }
.arx-ed-head{ padding:10px 16px; border-bottom:1.5px solid #8a6234; display:flex; justify-content:space-between; align-items:center; font-weight:800; font-size:15px; color:#3b1e0a; }
.arx-ed-tabs{ display:flex; border-bottom:1.5px solid #8a6234; background:rgba(138,98,52,.12); padding:0 12px; gap:4px; }
.arx-ed-tab{ cursor:pointer; padding:7px 14px; font-size:12px; font-weight:800; color:#6b4924; border:1px solid transparent; border-bottom:none; margin-top:4px; }
.arx-ed-tab.active{ background:#f7ecd0; color:#8e1f16; border-color:#8a6234; border-radius:3px 3px 0 0; margin-bottom:-1.5px; }
.arx-ed-body{ padding:12px 16px; overflow-y:auto; display:flex; flex-direction:column; gap:10px; font-size:12px; flex:1 1 auto; }
.arx-ed-grid{ display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:8px; }
.arx-ed-grid4{ display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:7px; }
.arx-ed-grid6{ display:grid; grid-template-columns:repeat(6, minmax(0, 1fr)); gap:6px; }
.arx-ed-field{ display:flex; flex-direction:column; gap:4px; min-width:0; }
.arx-ed-field label{ font-size:12px; color:#4f3314; font-weight:700; }
.arx-ed-field input, .arx-ed-field select, .arx-ed-textarea{ width:100%; max-width:100%; padding:6px 8px; font-family:inherit; font-size:12.5px; border:1px solid #8a6234; border-radius:3px; background:#fffaf0; color:#23160a; }
.arx-ed-textarea{ min-height:76px; resize:vertical; font-family:Consolas,"Cascadia Code","Microsoft YaHei UI",monospace; line-height:1.55; }
.arx-form-card{ padding:11px 13px; border:1px solid #8a6234; background:rgba(255,250,238,.82); border-radius:3px; display:flex; flex-direction:column; gap:9px; }
.arx-item-list{ display:flex; flex-direction:column; gap:6px; }
.arx-item-row{ display:flex; align-items:center; justify-content:space-between; gap:8px; padding:7px 10px; border:1px solid rgba(122,82,38,.45); background:rgba(255,250,238,.94); border-radius:3px; font-size:12.5px; }
.arx-prio-list{ display:flex; flex-direction:column; gap:5px; }
.arx-prio-row{ display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 9px; border:1px solid rgba(122,82,38,.42); background:#fffaf0; border-radius:3px; font-size:12.5px; }
.arx-prio-row.off{ opacity:.52; background:rgba(232,216,184,.55); }
.arx-prio-num{ display:inline-flex; align-items:center; justify-content:center; width:20px; height:20px; border-radius:3px; background:#8a5a24; color:#fff7e6; font-size:11px; font-weight:800; flex:0 0 20px; }
.arx-sub-input{ display:flex; flex-direction:column; gap:2px; flex:1; min-width:0; }
.arx-sub-input span{ font-size:10.5px; color:#6b4b28; line-height:1.1; }
.arx-rule-badge{ display:inline-block; font-size:11.5px; padding:2px 8px; border-radius:3px; background:#e7f3e8; border:1px solid #3c7d48; color:#1c5226; font-weight:700; margin-top:3px; }
.arx-ed-foot{ padding:10px 16px; border-top:1.5px solid #8a6234; display:flex; justify-content:flex-end; gap:8px; }
#arx-mob-nav{ display:none; flex:0 0 auto; border-top:1.5px solid #8a6234; background:linear-gradient(180deg, #efe0bc, #dec694); padding-bottom:env(safe-area-inset-bottom, 0px); }
.arx-mob-btn{ flex:1; border:none; background:transparent; font-family:inherit; font-size:12px; font-weight:700; color:#5a3b1b; padding:9px 4px; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:2px; border-top:2.5px solid transparent; }
.arx-mob-btn.active{ color:#8c1f16; background:rgba(255,248,230,.65); border-top-color:#8c1f16; }

#arx-backdrop { container: arx-view / inline-size; }
#arx-settings { display:contents; }
#arx-settings-toggle, #arx-compact-close, .arx-short { display:none; }
@media (max-width: 1060px){
  #arx-fab{ right:12px; bottom:calc(18px + env(safe-area-inset-bottom, 0px)); width:48px; height:48px; }
  #arx-fab svg{ width:48px; height:48px; }
  #arx-scroll-wrap{ width:100vw; height:100vh; height:100dvh; max-width:none; max-height:none; }
}
@container arx-view (max-width: 1060px){
  .arx-roller{ display:none; }
  #arx-parchment{ clip-path:none; box-shadow:inset 0 0 36px rgba(92,54,18,.38); }
  #arx-header{ padding:8px 10px 7px; gap:6px; }
  .arx-seal-mini{ width:28px; height:28px; flex:0 0 28px; font-size:13px; }
  #arx-title{ font-size:14.5px; letter-spacing:1px; flex:1; min-width:0; }
  #arx-title small{ display:none; }
  #arx-presets{ width:100%; margin-left:0; flex-wrap:nowrap; overflow-x:auto; -webkit-overflow-scrolling:touch; padding-bottom:2px; scrollbar-width:none; }
  #arx-presets::-webkit-scrollbar{ display:none; }
  #arx-presets .arx-btn{ flex:0 0 auto; white-space:nowrap; padding:5px 9px; font-size:11.5px; }
  #arx-mob-nav{ display:flex; }
  #arx-body{ display:flex; flex-direction:column; padding:6px 8px 8px; gap:6px; overflow:hidden; }
  #arx-body > .arx-col, #arx-body > #arx-center{ display:none; flex:1 1 auto; min-height:0; }
  #arx-backdrop[data-mob="stage"] #arx-center{ display:flex; }
  #arx-backdrop[data-mob="a"] #arx-col-a{ display:flex; }
  #arx-backdrop[data-mob="b"] #arx-col-b{ display:flex; }
  #arx-backdrop[data-mob="b"] #arx-list-b{ flex:1 1 auto !important; border-bottom:none !important; }
  #arx-backdrop[data-mob="b"] .arx-b-roster-part{ display:none !important; }
  #arx-backdrop[data-mob="roster"] #arx-col-b{ display:flex; }
  #arx-backdrop[data-mob="roster"] .arx-b-team-part{ display:none !important; }
  #arx-stage{ flex:0 0 185px; padding:6px 8px; }
  .arx-stage-top{ font-size:11px; gap:6px; }
  #arx-stage-seed{ display:none; }
  .arx-fighters{ grid-template-columns:minmax(0,1fr) 32px minmax(0,1fr); gap:4px; }
  .arx-vs-emblem{ font-size:13px; padding:4px 0; }
  .arx-side-col{ max-height:142px; gap:4px; }
  .arx-token{ padding:4px 6px; }
  .arx-tok-head{ font-size:10.5px; }
  .arx-mini-res{ font-size:9.5px; gap:4px; }
  #arx-controls{ padding:6px 8px; gap:5px; }
  #arx-controls .arx-btn, #arx-controls select{ min-height:30px; font-size:11.5px; padding:4px 8px; }
  .arx-tab{ padding:6px 10px; font-size:11.5px; flex:1; text-align:center; }
  #arx-log-pane, #arx-mc-pane{ padding:8px; font-size:12px; -webkit-overflow-scrolling:touch; }
  .arx-mc-banner{ flex-direction:column; align-items:flex-start; gap:6px; }
  .arx-mc-grid{ grid-template-columns:repeat(2, minmax(0, 1fr)); gap:6px; }
  .arx-modal-box{ width:98vw; max-height:94vh; max-height:94dvh; }
  .arx-ed-head{ padding:8px 12px; font-size:13.5px; }
  .arx-ed-tabs{ overflow-x:auto; flex-wrap:nowrap; -webkit-overflow-scrolling:touch; padding:0 8px; scrollbar-width:none; }
  .arx-ed-tabs::-webkit-scrollbar{ display:none; }
  .arx-ed-tab{ flex:0 0 auto; white-space:nowrap; padding:7px 10px; font-size:11.5px; }
  .arx-ed-body{ padding:10px; -webkit-overflow-scrolling:touch; }
  .arx-ed-grid, .arx-ed-grid4{ grid-template-columns:repeat(2, minmax(0, 1fr)); }
  .arx-ed-grid6{ grid-template-columns:repeat(3, minmax(0, 1fr)); }
  .arx-ed-field input, .arx-ed-field select{ font-size:13px; min-height:32px; }
  .arx-item-row, .arx-prio-row{ flex-wrap:wrap; }
  #arx-parchment { padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) 0 env(safe-area-inset-left,0px); box-sizing:border-box; }
  #arx-title { font-size:15px; line-height:1.4; }
  #arx-presets { flex-basis:100%; }
  #arx-close, .arx-long { display:none; }
  #arx-backdrop:not(.arx-embedded) #arx-compact-close, #arx-settings-toggle, .arx-short { display:block; }
  #arx-parchment button, .arx-ed-tab, .arx-tab { touch-action:manipulation; }
  #arx-parchment .arx-btn { min-width:40px; min-height:40px; font-size:13px; line-height:1.3; letter-spacing:0; }
  #arx-presets .arx-btn { min-height:36px; }
  #arx-mob-nav .arx-mob-btn { min-height:48px; min-width:0; padding:5px 1px; line-height:1.25; }
  #arx-center { overflow-y:auto; overscroll-behavior:contain; gap:6px; }
  #arx-stage { flex:0 0 clamp(172px,30dvh,260px); }
  .arx-fighters { min-height:0; grid-template-rows:minmax(0,1fr); }
  .arx-side-col { max-height:100%; min-width:0; }
  .arx-token, .arx-unit-card, .arx-roster-item { flex:none; overflow-wrap:anywhere; }
  .arx-tok-head { font-size:12px; flex-wrap:wrap; gap:2px; }
  .arx-mini-res { font-size:11px; }
  #arx-controls { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:6px; padding:6px; }
  #arx-controls .arx-btn { padding:4px 1px; width:100%; font-size:13px; }
  #arx-settings { display:none; grid-column:1/-1; grid-template-columns:repeat(3,minmax(0,1fr)); gap:5px; }
  #arx-settings-toggle[aria-expanded=true] + #arx-settings { display:grid; }
  #arx-settings select { width:100%; min-width:0; padding:4px; font-size:13px; min-height:38px; }
  #arx-settings > span { grid-column:1/-1; flex-wrap:wrap; min-width:0; }
  #arx-immortal-finish { flex:1 1 155px; }
  #arx-immortal-rounds, .arx-ed-field input, .arx-ed-field select, .arx-search-box input, .arx-search-box select { font-size:16px; min-height:40px; }
  #arx-bottom { flex:1 0 190px; overflow-wrap:anywhere; }
  #arx-tabs { flex:none; }
  .arx-tab { min-height:40px; display:grid; align-items:center; padding:6px 2px; font-size:12px; }
  #arx-log-pane, #arx-mc-pane { font-size:13px; }
  .arx-unit-name, .arx-roster-item b { font-size:14px !important; }
  .arx-unit-meta, .arx-roster-item > div:nth-child(2) { font-size:12px !important; }
  .arx-tactic-sel { min-height:40px; font-size:14px; }
  .arx-roster-item button { flex:1; }
  .arx-modal-mask { padding: max(6px,env(safe-area-inset-top)) 6px max(6px,env(safe-area-inset-bottom)); }
  .arx-modal-box { max-width:100%; max-height:100%; }
  .arx-ed-tabs, .arx-ed-head, .arx-ed-foot { flex:none; }
  .arx-ed-tab { min-height:40px; padding:10px; }
  .arx-ed-body { min-height:0; overflow-wrap:anywhere; }
  .arx-ed-body > * { flex-shrink:0; min-width:0; }
  .arx-ed-foot { padding:8px; }
  .arx-ed-foot button { flex:1; }
}
@container arx-view (max-width: 480px){
  #arx-stage{ flex:0 0 170px; }
  .arx-ed-grid, .arx-ed-grid4{ grid-template-columns:minmax(0, 1fr); }
  .arx-ed-field[style*="grid-column:span 2"]{ grid-column:span 1 !important; }
}
`;

  const styleEl = pdoc.createElement('style');
  styleEl.id = 'arx-style-v3';
  styleEl.textContent = pwin.CSS?.supports?.('container-type: inline-size')
    ? CSS : CSS.replaceAll('@container arx-view', '@media');
  pdoc.head.appendChild(styleEl);

  const fab = pdoc.createElement('div');
  fab.id = 'arx-fab';
  fab.title = '伊瑟利亚 · 破损古卷演武台 & 蒙特卡洛战力模拟器';
  if (window.__HUB_VER || (pwin && pwin.__HUB_VER)) fab.style.display = 'none';
  fab.innerHTML = `<svg viewBox="0 0 64 64"><defs><radialGradient id="arxWaxG" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#d44234"/><stop offset="65%" stop-color="#8c1c14"/><stop offset="100%" stop-color="#4e0c08"/></radialGradient></defs><path d="M32 3 C41 2, 50 7, 56 15 C61 23, 62 34, 58 44 C54 53, 45 60, 34 61 C23 62, 12 57, 7 48 C2 38, 3 25, 9 16 C15 7, 23 4, 32 3 Z" fill="url(#arxWaxG)" stroke="#3a0805" stroke-width="1.6"/><circle cx="32" cy="32" r="21" fill="none" stroke="#f0cd86" stroke-width="1.3" stroke-dasharray="3 2" opacity=".72"/><text x="32" y="40" text-anchor="middle" font-size="24" fill="#fae3b0" font-weight="bold">⚔</text></svg>`;
  pdoc.body.appendChild(fab);

  const backdrop = pdoc.createElement('div');
  backdrop.id = 'arx-backdrop';
  backdrop.setAttribute('data-mob', 'stage');
  backdrop.innerHTML = `
  <div id="arx-scroll-wrap">
    <div class="arx-roller"></div>
    <div id="arx-parchment">
      <div id="arx-header">
        <div class="arx-seal-mini">⚔</div>
        <div id="arx-title">伊瑟利亚演武古卷 · 蒙特卡洛战力司
          <small>全量世界书 ${DB.stats.totalEntities} 实体（含前传/终焉IF线/五代魔王）｜加护·权能·法则｜22种全阶召唤流｜自定义多阶段变身｜双方不死死斗</small>
        </div>
        <button type="button" class="arx-btn primary" id="arx-compact-close" aria-label="封卷">✕</button>
        <div id="arx-presets">
          <button class="arx-btn sm jade" id="arx-sync-save">📥 同步存档</button>
          <button class="arx-btn sm" id="arx-check-update" title="从仓库拉取最新数据库与演武台脚本并刷新缓存">🔄 检查更新</button>
          <button class="arx-btn sm" data-preset="dawn_vs_dragon">拂晓 vs 朽龙</button>
          <button class="arx-btn sm" data-preset="legends_post_vs_omnis">四传奇 vs 奥姆尼斯</button>
          <button class="arx-btn sm" data-preset="prequel_vs_iris">前传三代 vs 残壳伊莉丝</button>
          <button class="arx-btn sm" data-preset="if_team_vs_abyss">终焉小队 vs 渊神</button>
          <button class="arx-btn sm primary" id="arx-close">✕ 封卷</button>
        </div>
      </div>

      <div id="arx-body">
        <div class="arx-col" id="arx-col-a">
          <div class="arx-col-head"><span>⚔ 甲阵营（挑战方）</span><button class="arx-btn sm gold" id="arx-add-custom-a">＋ 自建</button></div>
          <div class="arx-col-body" id="arx-list-a"></div>
        </div>

        <div id="arx-center">
          <div id="arx-stage">
            <svg id="arx-fx-svg" viewBox="0 0 600 255" preserveAspectRatio="none"></svg>
            <div id="arx-float-layer"></div>
            <div class="arx-stage-top">
              <span id="arx-stage-round">待命 · 支持战术定位、奥义/权能/法则与魔王三阶段自动切换</span>
              <span id="arx-stage-seed">3.9 确定性法则引擎</span>
            </div>
            <div class="arx-fighters">
              <div class="arx-side-col" id="arx-tokens-a"></div>
              <div class="arx-vs-emblem">VS</div>
              <div class="arx-side-col" id="arx-tokens-b"></div>
            </div>
          </div>

          <div id="arx-controls">
            <button class="arx-btn primary" id="arx-run-live" title="▶ 破封演武（碰撞回放）"><span class="arx-long">▶ 破封演武（碰撞回放）</span><span class="arx-short">▶ 回放</span></button>
            <button class="arx-btn" id="arx-run-instant" title="⚡ 瞬时单场"><span class="arx-long">⚡ 瞬时单场</span><span class="arx-short">单场</span></button>
            <button class="arx-btn gold" id="arx-run-mc" title="🎲 蒙特卡洛压测"><span class="arx-long">🎲 蒙特卡洛压测</span><span class="arx-short">压测</span></button>
            <button type="button" class="arx-btn" id="arx-settings-toggle" aria-controls="arx-settings" aria-expanded="false">设置 ▾</button>
            <div id="arx-settings">
            <select id="arx-mc-runs" aria-label="压测场次"><option value="100">100 场</option><option value="500" selected>500 场</option><option value="1000">1000 场</option><option value="3000">3000 场</option></select>
            <select id="arx-policy"><option value="lowestHp" selected>集火残血</option><option value="highestHp">先打高血</option><option value="first">按顺位</option></select>
            <select id="arx-speed"><option value="420">1x 慢放</option><option value="220" selected>2x 标准</option><option value="90">4x 疾速</option></select>
            <span style="display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border:1px solid #8a6234;border-radius:3px;background:rgba(255,248,230,.85);font-size:12px;">
              <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;font-weight:700;color:#7a1c14;">
                <input type="checkbox" id="arx-immortal-on"> ⏳ 双方不死
              </label>
              <input type="number" id="arx-immortal-rounds" min="1" max="50" value="10" style="width:46px;padding:2px 4px;border:1px solid #8a6234;border-radius:2px;font-size:12px;background:#fffaf0;color:#23160a;" title="不死死斗持续轮数">
              <span>轮</span>
              <select id="arx-immortal-finish" style="padding:2px 4px;font-size:11.5px;">
                <option value="score">打满按击破/总伤判胜</option>
                <option value="sudden_death">满轮后解除不死决生死</option>
              </select>
            </span>
            </div>
          </div>

          <div id="arx-bottom">
            <div id="arx-tabs">
              <div class="arx-tab active" data-tab="log">📜 逐回合演武墨录</div>
              <div class="arx-tab" data-tab="mc">⚖ 蒙特卡洛战力天平</div>
            </div>
            <div id="arx-log-pane">等待开战…… 可点击任一角色「✎ 构筑工坊」可视化添加装备、招式、✧奥义、❖权能、⚖法则（如多次复活）并切换战术定位！</div>
            <div id="arx-mc-pane">尚未运行蒙特卡洛压测。请点击「🎲 蒙特卡洛压测」。</div>
          </div>
        </div>

        <div class="arx-col" id="arx-col-b">
          <div class="arx-col-head arx-b-team-part"><span>☠ 乙阵营（守擂/BOSS）</span><button class="arx-btn sm gold" id="arx-add-custom-b">＋ 自建</button></div>
          <div class="arx-col-body arx-b-team-part" style="flex:0 0 38%; border-bottom:1.5px double #8a6234;" id="arx-list-b"></div>
          <div class="arx-col-head arx-b-roster-part"><span>📚 世界书全量图鉴 (${DB.stats.totalEntities})</span></div>
          <div class="arx-search-box arx-b-roster-part">
            <input type="text" id="arx-search" placeholder="搜姓名/四传奇/奥姆尼斯/魔兽">
            <select id="arx-group-filter"></select>
          </div>
          <div class="arx-col-body arx-b-roster-part" id="arx-roster-list"></div>
        </div>
      </div>

      <div id="arx-mob-nav">
        <button class="arx-mob-btn active" type="button" data-mobnav="stage"><span>⚔</span><span>演武舞台</span></button>
        <button class="arx-mob-btn" type="button" data-mobnav="a"><span>🛡</span><span>甲阵营</span></button>
        <button class="arx-mob-btn" type="button" data-mobnav="b"><span>☠</span><span>乙阵营</span></button>
        <button class="arx-mob-btn" type="button" data-mobnav="roster"><span>📚</span><span>世界书图鉴</span></button>
      </div>

      <!-- 多页签可视化构筑工坊弹窗 -->
      <div class="arx-modal-mask" id="arx-editor-mask">
        <div class="arx-modal-box">
          <div class="arx-ed-head"><span id="arx-ed-title">✎ 自由构筑工坊</span><button class="arx-btn sm" id="arx-ed-cancel">✕</button></div>
          <div class="arx-ed-tabs" id="arx-ed-tabs">
            <div class="arx-ed-tab active" data-edtab="base">① 基础与战术</div>
            <div class="arx-ed-tab" data-edtab="equip">② ⚙ 装备工坊</div>
            <div class="arx-ed-tab" data-edtab="skill">③ ⚔ 技能与奥义招式</div>
            <div class="arx-ed-tab" data-edtab="rules">④ 🕊 加护 / ⚙ 机制 / ❖ 权能 / ⚖ 法则</div>
            <div class="arx-ed-tab" data-edtab="phases">⑤ 🔥 多阶段变身</div>
          </div>
          <div class="arx-ed-body" id="arx-ed-body"></div>
          <div class="arx-ed-foot">
            <button class="arx-btn" id="arx-ed-close2">取消</button>
            <button class="arx-btn primary" id="arx-ed-save">✦ 钤印生效</button>
          </div>
        </div>
      </div>

      <!-- 存档同步弹窗 -->
      <div class="arx-modal-mask" id="arx-sync-mask">
        <div class="arx-modal-box" style="width:min(740px, 92%);">
          <div class="arx-ed-head"><span>📥 同步酒馆当前存档（主角装备/技能/奥义/权能 + 同伴/契约兽）</span><button class="arx-btn sm" id="arx-sync-close">✕</button></div>
          <div class="arx-ed-body" id="arx-sync-body"></div>
          <div class="arx-ed-foot"><button class="arx-btn" id="arx-sync-close2">关闭</button></div>
        </div>
      </div>
    </div>
    <div class="arx-roller"></div>
  </div>`;
  pdoc.body.appendChild(backdrop);

  const $ = (sel) => backdrop.querySelector(sel);

  // ── 4. 状态与预设 ──
  let uidSeq = 1;
  const state = { sideA: [], sideB: [], playbackTimer: null, draft: null, draftTab: 'base' };

  function cloneRosterUnit(tpl, side) {
    return {
      uid: 'u_' + (uidSeq++), side,
      name: tpl.name, race: tpl.race || '人类', title: tpl.title || '',
      rank: tpl.rank || '精英', lv: tpl.lv || 10,
      hp: tpl.hp || 100, mp: tpl.mp || 50, sp: tpl.sp || 50,
      def: tpl.def || 15, init: tpl.init || 2, regen: tpl.regen || 0,
      tactic: tpl.tactic || 'balanced',
      attrs: Object.assign({ 力量: 14, 敏捷: 14, 体质: 14, 智力: 14, 感知: 14, 魅力: 12 }, tpl.attrs || {}),
      equips: (tpl.equips || []).map(e => ({ ...e, bonus: { ...(e.bonus || {}) } })),
      attacks: (tpl.attacks || []).map(a => ({ ...a, role: a.role || (a.isHeal ? 'heal' : 'attack'), cost: { ...(a.cost || {}) } })),
      specialRules: inferNativeSpecialRules(tpl),
      phases: (tpl.phases || []).map(p => ({ ...p })),
    };
  }

  function createCustomUnit(side) {
    const attrs = { 力量: 18, 敏捷: 16, 体质: 16, 智力: 16, 感知: 14, 魅力: 12 };
    return {
      uid: 'u_' + (uidSeq++), side,
      name: side === 'A' ? '不灭轮回勇者' : '自定义强敌',
      race: '人类', title: '自由构筑者', rank: '史诗', lv: 15,
      hp: 180, mp: 100, sp: 90, def: 19, init: 4, regen: 0, tactic: 'balanced',
      attrs,
      equips: parseEquipText('双手 | 赤焰斩舰剑 | 力量+4, 命中+3, 伤害+2d6火焰, 暴击19\n躯干 | 霜龙鳞片重铠 | 防御+4, HP+40, 再生+5'),
      attacks: parseSkillsText('重刃斩击 | 力量 | +6 | 2d8+5 | 无消耗 | 进攻\n炎风双重斩 | 力量 | +8 | 2d10+6 | SP8 | 进攻 连击2 火焰\n破绽袭扰 | 敏捷 | +7 | 2d6+4 | SP4 | 袭扰破甲 风\n✦奥义·炎风断界 | 力量 | 自动 | 7d10+12 | SP15 MP15 | 进攻 群体2 必中 奥义 火焰', attrs),
      specialRules: [
        { tier: 'law', name: '法则·不灭轮回', effectType: 'revive', value: 3, value2: 50, desc: '战斗中可复活3次，每次恢复50%生命并清除减益' },
      ],
      phases: [],
    };
  }

  function findByName(kw) { return DB.roster.find(r => r.name === kw) || DB.roster.find(r => r.name.includes(kw)); }

  function applyPreset(key) {
    stopPlayback();
    state.sideA = []; state.sideB = [];
    if (key === 'dawn_vs_dragon') {
      ['露易丝·维拉', '杜根·布莱索', '莱恩·希尔斯卡', '塞拉娜·沃克', '莉莉安·哈洛'].forEach(n => {
        const hit = findByName(n);
        if (hit) state.sideA.push(cloneRosterUnit(hit, 'A'));
      });
      const boss = findByName('朽龙');
      if (boss) state.sideB.push(cloneRosterUnit(boss, 'B'));
    } else if (key === 'hero_vs_boss') {
      state.sideA.push(createCustomUnit('A'));
      const boss = findByName('蚀甲') || findByName('朽龙');
      if (boss) state.sideB.push(cloneRosterUnit(boss, 'B'));
    } else if (key === 'legends_post_vs_omnis') {
      ['艾莉卡·冯·艾森（命格觉醒）', '伊利亚·艾尔诺尔（命格觉醒）', '莉莉丝·诺恩（命格觉醒）', '科里维坦·库尔德（命格觉醒）'].forEach(n => {
        const hit = findByName(n);
        if (hit) state.sideA.push(cloneRosterUnit(hit, 'A'));
      });
      const dk = findByName('第五代魔王·奥姆尼斯（三阶段完全体）') || findByName('奥姆尼斯');
      if (dk) state.sideB.push(cloneRosterUnit(dk, 'B'));
    } else if (key === 'prequel_vs_iris') {
      ['莱昂哈特·冯·韦斯特', '伊芙·卡斯特尔', '阿德里安·莫里斯', '瓦尔德拉', '克拉拉·索菲亚'].forEach(n => {
        const hit = findByName(n);
        if (hit) state.sideA.push(cloneRosterUnit(hit, 'A'));
      });
      const dk3 = findByName('三代魔王·残壳伊莉丝');
      if (dk3) state.sideB.push(cloneRosterUnit(dk3, 'B'));
    } else if (key === 'if_team_vs_abyss') {
      ['圣女·艾蕾亚', '勇者·凯尔', '贤者·希尔薇娅', '狂战·卡拉', '神射·菲恩'].forEach(n => {
        const hit = findByName(n);
        if (hit) state.sideA.push(cloneRosterUnit(hit, 'A'));
      });
      const ifOmn = findByName('终焉渊神·奥姆尼斯');
      if (ifOmn) state.sideB.push(cloneRosterUnit(ifOmn, 'B'));
    }
    renderAll();
  }

  // ── 5. 主界面的阵营卡片、舞台与图鉴渲染 ──
  function renderSideList(side) {
    const box = $(side === 'A' ? '#arx-list-a' : '#arx-list-b');
    const arr = side === 'A' ? state.sideA : state.sideB;
    if (!arr.length) {
      box.innerHTML = `<div style="padding:14px;text-align:center;color:#7a5b38;font-size:11.5px;">暂无参战单位<br>请从右侧世界书图鉴加入或点击「📥 同步存档队伍」</div>`;
      return;
    }
    box.innerHTML = arr.map(u => {
      const snap = buildUnitSnapshot(u);
      const tags = [];
      if (u.phases && u.phases.length) tags.push(`🔥 共${u.phases.length + 1}阶段`);
      if (snap.rules.revivesLeft > 0) tags.push(`♾ 复活×${snap.rules.revivesLeft}`);
      if (u.equips?.length) tags.push(`⚙ ${u.equips.length}装`);
      if (u.specialRules?.length) tags.push(`⚖ ${u.specialRules.length}规则`);
      return `
      <div class="arx-unit-card ${side === 'B' ? 'side-b' : ''}">
        <div class="arx-unit-top">
          <span class="arx-unit-name">${u.name}</span>
          <span class="arx-rank-stamp" style="background:${snap.rankInfo.color};">${snap.rank} Lv.${snap.lv}</span>
        </div>
        <div class="arx-unit-meta">
          HP ${snap.maxHp} · MP ${snap.maxMp} · SP ${snap.maxSp} · 防${snap.def} · 招式 ${snap.attacks.length}
        </div>
        ${tags.length ? `<div class="arx-unit-tags">${tags.map(t => `<span class="arx-mini-tag">${t}</span>`).join('')}</div>` : ''}
        <div class="arx-unit-ops">
          <select class="arx-tactic-sel" data-tactic="${side}:${u.uid}" title="切换该单位的战斗战术定位">
            ${Object.entries(TACTIC_META).map(([k, v]) => `<option value="${k}" ${(u.tactic || 'balanced') === k ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>
          <button class="arx-btn sm gold" data-edit="${side}:${u.uid}">✎ 工坊</button>
          <button class="arx-btn sm" data-del="${side}:${u.uid}">✕</button>
        </div>
      </div>`;
    }).join('');
  }

  function renderStageTokens(snapA, snapB) {
    const mk = (list, side) => list.map(u => {
      const pct = Math.max(0, Math.min(100, Math.round(u.hp / Math.max(1, u.maxHp) * 100)));
      const phaseBadge = u.phases?.length ? ` P${u.phaseIdx + 1}/${u.phases.length + 1}` : '';
      const revBadge = u.rules?.revivesLeft > 0 ? ` ♾×${u.rules.revivesLeft}` : '';
      return `
      <div class="arx-token ${u.hp <= 0 ? 'dead' : ''}" data-tok="${u.uid}">
        <div class="arx-tok-head">
          <span data-name-txt="${u.uid}">${u.name}<small style="color:${u.rankInfo.color};">[${u.rank}${phaseBadge}${revBadge}]</small></span>
          <span data-hp-txt="${u.uid}">${u.hp}/${u.maxHp}${u.shield > 0 ? ` (+🛡${u.shield})` : ''}</span>
        </div>
        <div class="arx-bar-wrap"><div class="arx-bar-fill arx-bar-hp ${side === 'B' ? 'side-b' : ''}" data-hp-bar="${u.uid}" style="width:${pct}%"></div></div>
        <div class="arx-mini-res">
          <span>防 ${u.def}</span>
          <span>${TACTIC_META[u.tactic || 'balanced']?.label || '均衡'}</span>
          <span data-mp-txt="${u.uid}">MP ${u.mp}</span>
          <span data-sp-txt="${u.uid}">SP ${u.sp}</span>
        </div>
      </div>`;
    }).join('');
    $('#arx-tokens-a').innerHTML = mk(snapA, 'A');
    $('#arx-tokens-b').innerHTML = mk(snapB, 'B');
  }

  function renderRoster() {
    const kw = ($('#arx-search').value || '').trim().toLowerCase();
    const grp = $('#arx-group-filter').value;
    const filtered = DB.roster.filter(r => (!grp || grp === 'ALL' || r.group === grp) && (!kw || (r.name + ' ' + r.group + ' ' + r.title + ' ' + r.faction + ' ' + r.rank).toLowerCase().includes(kw)));
    $('#arx-roster-list').innerHTML = filtered.slice(0, 90).map(r => {
      const rk = getRankInfo(r.rank);
      return `
      <div class="arx-roster-item">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
          <b style="font-size:12px;">${r.name}</b>
          <span class="arx-rank-stamp" style="background:${rk.color};">${r.rank} Lv.${r.lv}</span>
        </div>
        <div style="font-size:10.5px;color:#6b4b28;">${r.group} · HP ${r.hp}${r.phases?.length ? ` (共${r.phases.length + 1}阶段)` : ''} · 防${r.def}</div>
        <div style="display:flex;gap:5px;margin-top:2px;">
          <button class="arx-btn sm" data-add="A:${r.id}">＋ 甲方</button>
          <button class="arx-btn sm" data-add="B:${r.id}">＋ 乙方</button>
        </div>
      </div>`;
    }).join('') || '<div style="padding:12px;color:#7a5b38;text-align:center;">未匹配到对应实体</div>';
  }

  function renderAll() {
    renderSideList('A'); renderSideList('B');
    renderStageTokens(state.sideA.map(u => buildUnitSnapshot({ ...u, side: 'A' })), state.sideB.map(u => buildUnitSnapshot({ ...u, side: 'B' })));
  }

  const groups = [...new Set(DB.roster.map(r => r.group))];
  $('#arx-group-filter').innerHTML = `<option value="ALL">全部分组（${DB.roster.length}）</option>` + groups.map(g => `<option value="${g}">${g}（${DB.roster.filter(r => r.group === g).length}）</option>`).join('');

  // ── 6. 多页签可视化构筑工坊（表单创建 + 粘贴兼容）──
  function openEditor(side, uid) {
    const unit = (side === 'A' ? state.sideA : state.sideB).find(u => u.uid === uid);
    if (!unit) return;
    const copy = JSON.parse(JSON.stringify(unit));
    copy.tacticPlan = normalizeTacticPlan(copy);
    state.draft = { side, ref: unit, data: copy };
    state.draftTab = 'base';
    $('#arx-ed-title').textContent = `✎ 自由构筑工坊 · ${unit.name}`;
    renderEditorTab();
    $('#arx-editor-mask').classList.add('open');
  }

  function syncDraftBaseFromDom() {
    if (!state.draft || state.draftTab !== 'base') return;
    const d = state.draft.data;
    const g = (id) => $(id);
    if (g('#ed-name')) d.name = g('#ed-name').value.trim() || d.name;
    if (g('#ed-rank')) d.rank = g('#ed-rank').value;
    if (g('#ed-lv')) d.lv = Math.max(1, parseInt(g('#ed-lv').value, 10) || 1);
    if (g('#ed-tactic')) d.tactic = g('#ed-tactic').value;
    if (g('#ed-hp')) d.hp = Math.max(1, parseInt(g('#ed-hp').value, 10) || 10);
    if (g('#ed-mp')) d.mp = Math.max(0, parseInt(g('#ed-mp').value, 10) || 0);
    if (g('#ed-sp')) d.sp = Math.max(0, parseInt(g('#ed-sp').value, 10) || 0);
    if (g('#ed-def')) d.def = Math.max(5, parseInt(g('#ed-def').value, 10) || 10);
    if (g('#ed-init')) d.init = parseInt(g('#ed-init').value, 10) || 0;
    if (g('#ed-regen')) d.regen = Math.max(0, parseInt(g('#ed-regen').value, 10) || 0);
    backdrop.querySelectorAll('[data-ed-attr]').forEach(inp => {
      d.attrs[inp.dataset.edAttr] = Math.max(1, parseInt(inp.value, 10) || 10);
    });
    d.tacticPlan = normalizeTacticPlan(d);
    if (g('#ed-tp-target')) d.tacticPlan.targetPolicy = g('#ed-tp-target').value;
    if (g('#ed-tp-ult')) d.tacticPlan.ultTiming = g('#ed-tp-ult').value;
    if (g('#ed-tp-heal')) d.tacticPlan.healThreshold = Math.min(95, Math.max(10, parseInt(g('#ed-tp-heal').value, 10) || 55));
    if (g('#ed-tp-def')) d.tacticPlan.defendThreshold = Math.min(95, Math.max(10, parseInt(g('#ed-tp-def').value, 10) || 45));
  }

  function renderEditorTab() {
    if (!state.draft) return;
    const d = state.draft.data;
    d.tacticPlan = normalizeTacticPlan(d);
    backdrop.querySelectorAll('.arx-ed-tab').forEach(t => t.classList.toggle('active', t.dataset.edtab === state.draftTab));
    const body = $('#arx-ed-body');

    if (state.draftTab === 'base') {
      const tp = d.tacticPlan;
      const disSet = new Set(tp.disabled || []);
      body.innerHTML = `
        <div class="arx-ed-grid">
          <div class="arx-ed-field"><label>单位名称</label><input id="ed-name" value="${d.name}"></div>
          <div class="arx-ed-field"><label>位阶（命中加值 / 伤害倍率）</label><select id="ed-rank">${RANK_LIST.map(r => `<option value="${r}" ${d.rank === r ? 'selected' : ''}>${r}（+${RANK_TABLE[r].bonus} / ×${RANK_TABLE[r].mult}）</option>`).join('')}</select></div>
          <div class="arx-ed-field"><label>等级 Lv</label><input id="ed-lv" type="number" min="1" max="30" value="${d.lv}"></div>
          <div class="arx-ed-field"><label>基础最大 HP</label><input id="ed-hp" type="number" min="1" value="${d.hp}"></div>
          <div class="arx-ed-field"><label>基础最大 MP</label><input id="ed-mp" type="number" min="0" value="${d.mp}"></div>
          <div class="arx-ed-field"><label>基础最大 SP</label><input id="ed-sp" type="number" min="0" value="${d.sp}"></div>
          <div class="arx-ed-field"><label>基础防御值 DC</label><input id="ed-def" type="number" min="5" max="45" value="${d.def}"></div>
          <div class="arx-ed-field"><label>先攻修正</label><input id="ed-init" type="number" value="${d.init}"></div>
          <div class="arx-ed-field"><label>每回合再生 HP</label><input id="ed-regen" type="number" min="0" value="${d.regen || 0}"></div>
        </div>
        <div style="font-weight:800;color:#4a2b10;border-bottom:1px dashed #8a6234;padding-bottom:3px;">◆ 六维属性</div>
        <div class="arx-ed-grid6">
          ${ATTR_LIST.map(ak => `<div class="arx-ed-field"><label>${ak}</label><input data-ed-attr="${ak}" type="number" min="1" max="45" value="${d.attrs[ak] ?? 10}"></div>`).join('')}
        </div>

        <div class="arx-form-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <b style="color:#4a2b10;">🎯 角色战术定位 &amp; 行动优先级编排（AI 严格按此顺序与阈值决策）</b>
            <button class="arx-btn sm" type="button" id="ed-tp-reset">↺ 按当前定位重置优先级</button>
          </div>
          <div class="arx-ed-grid4">
            <div class="arx-ed-field" style="grid-column:span 2;"><label>角色战术定位（切换可自动填入默认优先级）</label>
              <select id="ed-tactic">${Object.entries(TACTIC_META).map(([k, v]) => `<option value="${k}" ${(d.tactic || 'balanced') === k ? 'selected' : ''}>${v.label} — ${v.desc}</option>`).join('')}</select>
            </div>
            <div class="arx-ed-field"><label>独立集火目标偏好</label>
              <select id="ed-tp-target">${Object.entries(TARGET_POLICY_META).map(([k, lbl]) => `<option value="${k}" ${tp.targetPolicy === k ? 'selected' : ''}>${lbl}</option>`).join('')}</select>
            </div>
            <div class="arx-ed-field"><label>奥义 / 大招释放时机</label>
              <select id="ed-tp-ult">${Object.entries(ULT_TIMING_META).map(([k, lbl]) => `<option value="${k}" ${tp.ultTiming === k ? 'selected' : ''}>${lbl}</option>`).join('')}</select>
            </div>
            <div class="arx-ed-field"><label>救急治疗触发血线（队友 HP &lt; %）</label><input id="ed-tp-heal" type="number" min="10" max="95" value="${tp.healThreshold}"></div>
            <div class="arx-ed-field"><label>防御/保命触发血线（自身 HP &lt; %）</label><input id="ed-tp-def" type="number" min="10" max="95" value="${tp.defendThreshold}"></div>
            <div class="arx-ed-field" style="grid-column:span 2;justify-content:flex-end;">
              <div style="font-size:11.5px;color:#5c3d1e;line-height:1.5;">提示：可上下移动下方 7 项行动顺序，取消勾选则跳过该行动类型（狂战半血+30%伤、游击防御+2）。</div>
            </div>
          </div>
          <div class="arx-prio-list">
            ${tp.priority.map((stepKey, idx) => {
              const sm = TACTIC_STEP_META[stepKey];
              const isOff = disSet.has(stepKey);
              return `
              <div class="arx-prio-row ${isOff ? 'off' : ''}">
                <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                  <span class="arx-prio-num">${idx + 1}</span>
                  <label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-weight:700;color:#2b1708;">
                    <input type="checkbox" data-tp-toggle="${stepKey}" ${isOff ? '' : 'checked'}> ${sm.label}
                  </label>
                  <span style="font-size:11.5px;color:#6b4b28;">${sm.desc}</span>
                </div>
                <div style="display:flex;gap:4px;flex:0 0 auto;">
                  <button class="arx-btn sm" type="button" data-tp-move="${idx}:-1" ${idx === 0 ? 'disabled' : ''}>↑</button>
                  <button class="arx-btn sm" type="button" data-tp-move="${idx}:1" ${idx === tp.priority.length - 1 ? 'disabled' : ''}>↓</button>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>`;

      $('#ed-tactic').addEventListener('change', () => {
        syncDraftBaseFromDom();
        d.tactic = $('#ed-tactic').value;
        d.tacticPlan = makeDefaultTacticPlan(d.tactic);
        renderEditorTab();
      });
      $('#ed-tp-reset').addEventListener('click', () => {
        syncDraftBaseFromDom();
        d.tacticPlan = makeDefaultTacticPlan(d.tactic);
        renderEditorTab();
      });
      body.querySelectorAll('[data-tp-toggle]').forEach(chk => chk.addEventListener('change', () => {
        syncDraftBaseFromDom();
        const k = chk.dataset.tpToggle;
        const set = new Set(d.tacticPlan.disabled || []);
        if (chk.checked) set.delete(k); else set.add(k);
        d.tacticPlan.disabled = [...set];
        renderEditorTab();
      }));
      body.querySelectorAll('[data-tp-move]').forEach(btn => btn.addEventListener('click', () => {
        syncDraftBaseFromDom();
        const [iStr, deltaStr] = btn.dataset.tpMove.split(':');
        const i = parseInt(iStr, 10), j = i + parseInt(deltaStr, 10);
        const arr = d.tacticPlan.priority;
        if (j >= 0 && j < arr.length) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          renderEditorTab();
        }
      }));
      return;
    }

    if (state.draftTab === 'equip') {
      body.innerHTML = `
        <div class="arx-form-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b style="color:#4a2b10;">＋ 可视化创建装备（填完即挂上，无需手打 | 分隔符）</b>
            <button class="arx-btn sm" type="button" id="ed-eq-toggle-paste">📋 批量粘贴模式</button>
          </div>
          <div class="arx-ed-grid4">
            <div class="arx-ed-field"><label>部位</label><select id="eqf-slot"><option>双手</option><option>躯干</option><option>头部</option><option>颈部</option><option>腿部</option><option>饰品</option></select></div>
            <div class="arx-ed-field"><label>装备名称</label><input id="eqf-name" placeholder="如：赤焰斩舰剑"></div>
            <div class="arx-ed-field"><label>附加伤害骰</label><input id="eqf-dice" placeholder="如：2d6（可空）"></div>
            <div class="arx-ed-field"><label>附魔元素</label><select id="eqf-elem">${Object.entries(ELEM_META).map(([k, v]) => `<option value="${k}">${v.icon} ${v.name}</option>`).join('')}</select></div>
            <div class="arx-ed-field"><label>防御 +N</label><input id="eqf-def" type="number" value="0"></div>
            <div class="arx-ed-field"><label>HP上限 +N</label><input id="eqf-hp" type="number" value="0"></div>
            <div class="arx-ed-field"><label>MP / SP +N</label><div style="display:flex;gap:4px;"><input id="eqf-mp" type="number" value="0" placeholder="MP"><input id="eqf-sp" type="number" value="0" placeholder="SP"></div></div>
            <div class="arx-ed-field"><label>命中 / 再生 / 暴击阈值</label><div style="display:flex;gap:4px;"><input id="eqf-hit" type="number" value="0" title="命中+N"><input id="eqf-regen" type="number" value="0" title="每轮再生"><input id="eqf-crit" type="number" value="20" min="15" max="20" title="暴击阈值"></div></div>
          </div>
          <div class="arx-ed-grid6">
            ${ATTR_LIST.map(ak => `<div class="arx-ed-field"><label>${ak}+</label><input data-eqf-attr="${ak}" type="number" value="0"></div>`).join('')}
          </div>
          <div style="display:flex;justify-content:flex-end;"><button class="arx-btn gold" type="button" id="eqf-add-btn">＋ 添加至装备栏</button></div>
        </div>

        <div id="ed-eq-paste-box" class="arx-form-card" style="display:none;">
          <b>📋 批量文本粘贴导入（兼容 <code>部位 | 装备名 | 效果</code> 与 <code>[装备|...]</code>）</b>
          <textarea class="arx-ed-textarea" id="ed-eq-paste-ta" placeholder="双手 | 赤焰斩舰剑 | 力量+4, 命中+3, 伤害+2d6火焰, 暴击19">${formatEquipsToText(d.equips)}</textarea>
          <div style="display:flex;justify-content:flex-end;"><button class="arx-btn sm primary" type="button" id="ed-eq-paste-apply">解析并替换装备栏</button></div>
        </div>

        <div style="font-weight:800;color:#4a2b10;">◆ 当前已装配（${d.equips.length} 件）</div>
        <div class="arx-item-list">
          ${d.equips.length ? d.equips.map((e, i) => `
            <div class="arx-item-row">
              <div><b>[${e.slot}] ${e.name}</b>${e.alreadyApplied ? ' <span style="display:inline-block;padding:1px 6px;border-radius:4px;font-size:11px;background:#efe2c8;color:#6b4b28;border:1px solid #cdb48a;">制式·已计入面板</span>' : ''} <small style="color:#6b4b28;">${e.effect || ''}</small></div>
              <button class="arx-btn sm" type="button" data-rm-eq="${i}">✕ 卸下</button>
            </div>`).join('') : '<div style="color:#7a5b38;">暂无额外装备（上方可随时锻造添加或批量粘贴）</div>'}
        </div>`;

      $('#ed-eq-toggle-paste').addEventListener('click', () => {
        const b = $('#ed-eq-paste-box'); b.style.display = b.style.display === 'none' ? 'flex' : 'none';
      });
      $('#ed-eq-paste-apply').addEventListener('click', () => {
        d.equips = parseEquipText($('#ed-eq-paste-ta').value); renderEditorTab();
      });
      $('#eqf-add-btn').addEventListener('click', () => {
        const name = ($('#eqf-name').value || '').trim() || '精锻装备';
        const slot = $('#eqf-slot').value;
        const bonus = {};
        const descParts = [];
        const addNum = (id, key, lbl) => { const v = parseInt($(id).value, 10) || 0; if (v) { bonus[key] = v; descParts.push(`${lbl}${v > 0 ? '+' : ''}${v}`); } };
        addNum('#eqf-def', 'def', '防御'); addNum('#eqf-hp', 'hp', 'HP'); addNum('#eqf-mp', 'mp', 'MP'); addNum('#eqf-sp', 'sp', 'SP');
        addNum('#eqf-hit', 'hit', '命中'); addNum('#eqf-regen', 'regen', '再生');
        const crit = parseInt($('#eqf-crit').value, 10) || 20;
        if (crit < 20) { bonus.critMin = crit; descParts.push(`暴击${crit}`); }
        backdrop.querySelectorAll('[data-eqf-attr]').forEach(inp => {
          const v = parseInt(inp.value, 10) || 0;
          if (v) { bonus[inp.dataset.eqfAttr] = v; descParts.push(`${inp.dataset.eqfAttr}+${v}`); }
        });
        const dice = ($('#eqf-dice').value || '').trim();
        const elem = $('#eqf-elem').value;
        if (dice) { bonus.extraDice = dice; descParts.push(`附加${dice}${ELEM_META[elem]?.name || ''}`); }
        if (elem && elem !== 'phys') bonus.elem = elem;
        d.equips.push({ slot, name, effect: descParts.join(', ') || '定制装备', alreadyApplied: false, bonus });
        renderEditorTab();
      });
      body.querySelectorAll('[data-rm-eq]').forEach(btn => btn.addEventListener('click', () => { d.equips.splice(parseInt(btn.dataset.rmEq, 10), 1); renderEditorTab(); }));
      return;
    }

    if (state.draftTab === 'skill') {
      const summonRanks = ['普通', '超凡', '精英', '史诗', '传说'];
      const presetGroupsHtml = summonRanks.map(rk => {
        const items = SUMMON_PRESETS.filter(p => p.rank === rk);
        if (!items.length) return '';
        return `<optgroup label="【${rk}级】预定召唤物（${items.length} 种）">${items.map(p => `<option value="pre:${p.id}">${p.name}（HP${p.hp} · 防${p.def} · ${p.dice} · ×${p.count}）</option>`).join('')}</optgroup>`;
      }).join('');
      const rosterSummonOpts = DB.roster.slice(0, 90).map(r => `<option value="wb:${r.id}">[世界书] ${r.name}（${r.rank} · HP${r.hp} · 防${r.def}）</option>`).join('');
      body.innerHTML = `
        <div class="arx-form-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b style="color:#4a2b10;">＋ 可视化创建主动技能 / 💥 主动奥义大招 / 🕯 召唤契约（共 13 种功能）</b>
            <button class="arx-btn sm" type="button" id="ed-sk-toggle-paste">📋 批量粘贴模式</button>
          </div>
          <div class="arx-ed-grid4">
            <div class="arx-ed-field"><label>招式名称</label><input id="skf-name" placeholder="如：亡者军团唤醒 / 终焉斩舰"></div>
            <div class="arx-ed-field"><label>战术功能类型（13 种）</label><select id="skf-role">${Object.entries(SKILL_ROLE_META).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}</select></div>
            <div class="arx-ed-field skf-non-summon"><label>主检定属性</label><select id="skf-attr">${ATTR_LIST.map(a => `<option value="${a}">${a}</option>`).join('')}</select></div>
            <div class="arx-ed-field"><label>元素类型</label><select id="skf-elem">${Object.entries(ELEM_META).map(([k, v]) => `<option value="${k}">${v.icon} ${v.name}</option>`).join('')}</select></div>
            <div class="arx-ed-field skf-non-summon"><label>伤害 / 治疗 / 护盾 / 充能骰</label><input id="skf-dice" value="2d8+5"></div>
            <div class="arx-ed-field skf-non-summon"><label>命中加值 +N</label><input id="skf-hit" type="number" value="6"></div>
            <div class="arx-ed-field"><label>资源消耗</label>
              <div style="display:flex;gap:5px;">
                <div class="arx-sub-input"><span>SP</span><input id="skf-sp" type="number" min="0" value="0"></div>
                <div class="arx-sub-input"><span>MP</span><input id="skf-mp" type="number" min="0" value="0"></div>
              </div>
            </div>
            <div class="arx-ed-field skf-non-summon"><label>连击 / 群体 / 暴击</label>
              <div style="display:flex;gap:5px;">
                <div class="arx-sub-input"><span>连击</span><input id="skf-hits" type="number" min="1" max="6" value="1"></div>
                <div class="arx-sub-input"><span>群体</span><input id="skf-aoe" type="number" min="1" max="8" value="1"></div>
                <div class="arx-sub-input"><span>暴击</span><input id="skf-crit" type="number" min="15" max="20" value="20"></div>
              </div>
            </div>
          </div>

          <div id="skf-summon-box" class="arx-form-card" style="display:none;border-left:4px solid #5c3b8a;background:rgba(243,235,252,.86);">
            <b style="color:#45266e;">🕯 嵌套召唤物配置（不造成直接伤害，所有战斗属性由召唤物独立结算｜普通→传说 22 种预定 + 世界书引用）</b>
            <div class="arx-ed-grid4">
              <div class="arx-ed-field" style="grid-column:span 2;"><label>快捷套用预定召唤物（按 普通→传说 分级）</label>
                <select id="smf-preset">
                  ${presetGroupsHtml}
                  <optgroup label="引用世界书图鉴单位数值">${rosterSummonOpts}</optgroup>
                </select>
              </div>
              <div class="arx-ed-field"><label>召唤触发方式</label>
                <select id="smf-tmode">
                  <option value="every_n">每 N 轮周期召唤（首轮可召）</option>
                  <option value="at_round">固定第 N 轮触发召唤</option>
                </select>
              </div>
              <div class="arx-ed-field"><label>周期 / 固定轮数 N</label><input id="smf-tround" type="number" min="1" max="30" value="2"></div>
              <div class="arx-ed-field"><label>召唤物名称</label><input id="smf-name" value="骷髅军团"></div>
              <div class="arx-ed-field"><label>召唤物位阶</label><select id="smf-rank">${RANK_LIST.map(r => `<option value="${r}" ${r === '普通' ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
              <div class="arx-ed-field"><label>召唤物定位</label>
                <select id="smf-role">
                  <option value="attacker">⚔ 强攻输出</option>
                  <option value="tank">🛡 重装嘲讽肉盾</option>
                  <option value="healer">💚 圣光治疗续航</option>
                  <option value="support">✦ 全队光环/回能</option>
                  <option value="harasser">🕸 破甲致盲袭扰</option>
                </select>
              </div>
              <div class="arx-ed-field"><label>每次数量 / 上限 / 持续轮(0常驻)</label>
                <div style="display:flex;gap:4px;">
                  <div class="arx-sub-input"><span>数量</span><input id="smf-cnt" type="number" min="1" max="4" value="3"></div>
                  <div class="arx-sub-input"><span>上限</span><input id="smf-max" type="number" min="1" max="6" value="6"></div>
                  <div class="arx-sub-input"><span>持续</span><input id="smf-dur" type="number" min="0" max="20" value="4"></div>
                </div>
              </div>
              <div class="arx-ed-field"><label>召唤物 HP</label><input id="smf-hp" type="number" min="10" value="38"></div>
              <div class="arx-ed-field"><label>召唤物防御 DC</label><input id="smf-def" type="number" min="8" value="12"></div>
              <div class="arx-ed-field"><label>召唤物招式骰</label><input id="smf-dice" value="1d8+2"></div>
              <div class="arx-ed-field"><label>召唤物命中 +N</label><input id="smf-hit" type="number" value="4"></div>
            </div>
          </div>

          <div id="skf-role-tip" style="font-size:12px;color:#4f3314;background:rgba(138,98,52,.10);padding:5px 9px;border-radius:3px;">效果说明：${SKILL_ROLE_META.attack.tip}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;">
              <label class="skf-non-summon" style="font-size:12.5px;cursor:pointer;"><input type="checkbox" id="skf-auto"> 必中 / 无需命中检定</label>
              <label class="skf-non-summon" style="font-size:12.5px;cursor:pointer;color:#8c2218;font-weight:700;"><input type="checkbox" id="skf-ult"> 💥 标记为【主动奥义大招】（每场限1次，按大招时机释放）</label>
            </div>
            <button class="arx-btn gold" type="button" id="skf-add-btn">＋ 添加招式</button>
          </div>
        </div>

        <div id="ed-sk-paste-box" class="arx-form-card" style="display:none;">
          <b>📋 批量文本粘贴导入（兼容世界书原生格式与 13 种战术关键词）</b>
          <textarea class="arx-ed-textarea" id="ed-sk-paste-ta">${(d.attacks || []).map(formatSkillToLine).join('\n')}</textarea>
          <div style="display:flex;justify-content:flex-end;"><button class="arx-btn sm primary" type="button" id="ed-sk-paste-apply">解析并替换招式列表</button></div>
        </div>

        <div style="font-weight:800;color:#4a2b10;">◆ 当前已掌握招式与奥义（${d.attacks.length} 项）</div>
        <div class="arx-item-list">
          ${d.attacks.map((a, i) => {
            const rm = SKILL_ROLE_META[a.role || 'attack'] || SKILL_ROLE_META.attack;
            const costTxt = [a.cost?.SP ? `SP${a.cost.SP}` : '', a.cost?.MP ? `MP${a.cost.MP}` : ''].filter(Boolean).join(' ') || '无消耗';
            const ultBadge = a.isUltimate ? `<span class="arx-rank-stamp" style="background:#9e1c18;margin-right:4px;">💥 主动奥义</span>` : '';
            if (a.role === 'summon') {
              const sm = normalizeSummonSpec(a.summon, a.name);
              return `<div class="arx-item-row">
                <div>
                  <span class="arx-rank-stamp" style="background:${rm.color};margin-right:5px;">${rm.label}</span>
                  <b>${a.name}</b> · ${costTxt}
                  <div class="arx-rule-badge" style="background:#f3ebfc;border-color:#6e44a3;color:#45266e;">🕯 嵌套召唤「${sm.name}」×${sm.count}（${sm.triggerMode === 'at_round' ? `固定第${sm.triggerRound}轮` : `每${sm.triggerRound}轮`} · 上限${sm.maxActive} · ${sm.duration ? `持续${sm.duration}轮` : '常驻'}｜${sm.rank} HP${sm.hp} 防${sm.def} 骰${sm.dice}）</div>
                </div>
                <button class="arx-btn sm" type="button" data-rm-sk="${i}">✕ 移除</button>
              </div>`;
            }
            return `<div class="arx-item-row">
              <div>
                ${ultBadge}<span class="arx-rank-stamp" style="background:${rm.color};margin-right:5px;">${rm.label}</span>
                <b>${a.name}</b> · ${a.attr} ${a.auto ? '必中' : '+' + a.hit} · <code>${a.dice}</code> · ${costTxt}${a.hits > 1 ? ` · 连击×${a.hits}` : ''}${a.aoe > 1 ? ` · 群${a.aoe}` : ''}
              </div>
              <button class="arx-btn sm" type="button" data-rm-sk="${i}">✕ 移除</button>
            </div>`;
          }).join('')}
        </div>`;

      const applySummonPresetToForm = () => {
        const val = $('#smf-preset').value || '';
        if (val.startsWith('pre:')) {
          const p = SUMMON_PRESETS.find(x => x.id === val.slice(4));
          if (!p) return;
          $('#smf-name').value = p.name; $('#smf-rank').value = p.rank; $('#smf-role').value = p.role;
          $('#smf-hp').value = p.hp; $('#smf-def').value = p.def; $('#smf-dice').value = p.dice; $('#smf-hit').value = p.hit;
          $('#smf-tmode').value = p.triggerMode; $('#smf-tround').value = p.triggerRound;
          $('#smf-cnt').value = p.count; $('#smf-max').value = p.maxActive; $('#smf-dur').value = p.duration;
        } else if (val.startsWith('wb:')) {
          const r = DB.roster.find(x => x.id === val.slice(3));
          if (!r) return;
          const atk = (r.attacks && r.attacks.find(x => x.role !== 'summon')) || { dice: '3d8+5', hit: 8 };
          $('#smf-name').value = r.name; $('#smf-rank').value = RANK_TABLE[r.rank] ? r.rank : '精英';
          $('#smf-role').value = ['attacker', 'tank', 'healer', 'support', 'harasser'].includes(r.tactic) ? r.tactic : 'attacker';
          $('#smf-hp').value = r.hp; $('#smf-def').value = r.def; $('#smf-dice').value = atk.dice || '3d8+5'; $('#smf-hit').value = atk.hit || 8;
        }
      };
      const toggleSummonFields = () => {
        const role = $('#skf-role').value;
        const rm = SKILL_ROLE_META[role] || SKILL_ROLE_META.attack;
        $('#skf-role-tip').textContent = `效果说明：${rm.tip}`;
        const isSm = role === 'summon';
        $('#skf-summon-box').style.display = isSm ? 'flex' : 'none';
        body.querySelectorAll('.skf-non-summon').forEach(el => { el.style.display = isSm ? 'none' : ''; });
      };
      $('#smf-preset').addEventListener('change', applySummonPresetToForm);
      $('#skf-role').addEventListener('change', toggleSummonFields);
      toggleSummonFields();
      $('#ed-sk-toggle-paste').addEventListener('click', () => { const b = $('#ed-sk-paste-box'); b.style.display = b.style.display === 'none' ? 'flex' : 'none'; });
      $('#ed-sk-paste-apply').addEventListener('click', () => { d.attacks = parseSkillsText($('#ed-sk-paste-ta').value, d.attrs); renderEditorTab(); });
      $('#skf-add-btn').addEventListener('click', () => {
        const role = $('#skf-role').value;
        const rm = SKILL_ROLE_META[role] || SKILL_ROLE_META.attack;
        const sp = Math.max(0, parseInt($('#skf-sp').value, 10) || 0);
        const mp = Math.max(0, parseInt($('#skf-mp').value, 10) || 0);
        const cost = {}; if (sp) cost.SP = sp; if (mp) cost.MP = mp;
        if (role === 'summon') {
          const name = ($('#skf-name').value || '').trim() || `召唤·${$('#smf-name').value || '随从'}`;
          d.attacks.push({
            name, role: 'summon', type: rm.label, attr: '智力',
            hit: 0, dice: '', cost, hits: 1, aoe: 1, critMin: 20, auto: true,
            elem: $('#skf-elem').value, isHeal: false, healDice: '', isUltimate: false,
            summon: normalizeSummonSpec({
              name: $('#smf-name').value, rank: $('#smf-rank').value, role: $('#smf-role').value,
              hp: $('#smf-hp').value, def: $('#smf-def').value, dice: $('#smf-dice').value, hit: $('#smf-hit').value,
              elem: $('#skf-elem').value, triggerMode: $('#smf-tmode').value, triggerRound: $('#smf-tround').value,
              count: $('#smf-cnt').value, maxActive: $('#smf-max').value, duration: $('#smf-dur').value,
            }, name),
          });
          renderEditorTab();
          return;
        }
        const isUltimate = !!($('#skf-ult') && $('#skf-ult').checked);
        let name = ($('#skf-name').value || '').trim() || rm.label.replace(/^[^\s]+\s/, '');
        if (isUltimate && !/^✦/.test(name)) name = '✦奥义·' + name;
        const dice = ($('#skf-dice').value || '').trim() || '2d6+4';
        d.attacks.push({
          name, role, type: isUltimate ? '主动奥义' : rm.label, attr: $('#skf-attr').value,
          hit: parseInt($('#skf-hit').value, 10) || 0, dice, cost,
          hits: Math.max(1, parseInt($('#skf-hits').value, 10) || 1),
          aoe: Math.max(1, parseInt($('#skf-aoe').value, 10) || 1),
          critMin: Math.max(15, Math.min(20, parseInt($('#skf-crit').value, 10) || 20)),
          auto: $('#skf-auto').checked || !!rm.autoDefault,
          elem: $('#skf-elem').value, isHeal: role === 'heal', healDice: role === 'heal' ? dice : '',
          isUltimate, maxUses: isUltimate ? 1 : 999,
        });
        renderEditorTab();
      });
      body.querySelectorAll('[data-rm-sk]').forEach(btn => btn.addEventListener('click', () => { d.attacks.splice(parseInt(btn.dataset.rmSk, 10), 1); renderEditorTab(); }));
      return;
    }

    if (state.draftTab === 'rules') {
      const blessGroups = [...new Set(OFFICIAL_BLESSINGS.map(b => b.group))];
      const blessOpts = blessGroups.map(g => `<optgroup label="${g}">${OFFICIAL_BLESSINGS.filter(b => b.group === g).map(b => `<option value="${b.name}">${b.name}</option>`).join('')}</optgroup>`).join('');
      body.innerHTML = `
        <div class="arx-form-card" style="border-left:4px solid #1f6a5c;background:rgba(235,248,243,.78);">
          <b style="color:#195246;">🕊 本源加护库（伊瑟利亚 3.9 官方 ${OFFICIAL_BLESSINGS.length} 种加护一键刻印，含死亡回溯、四大命格、神授/恩赐/回响）</b>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <select id="blf-sel" style="flex:1;min-width:220px;padding:6px 8px;border:1px solid #3c7d6e;border-radius:3px;background:#fffdf7;color:#1d3b34;font-family:inherit;font-size:12.5px;">${blessOpts}</select>
            <button class="arx-btn jade" type="button" id="blf-add-btn">🕊 刻印此本源加护</button>
          </div>
          <div id="blf-desc" style="font-size:12px;color:#274f45;line-height:1.5;">${OFFICIAL_BLESSINGS[0].desc}</div>
        </div>

        <div class="arx-form-card">
          <b style="color:#4a2b10;">✦ 铭刻底层规则【🕊 加护 / ⚙ 机制 / ❖ 权能 / ⚖ 法则】（注：主动释放的「奥义大招」请前往 ③ 技能与奥义招式 创建，此处专管被动/机制/领域/改写规则）</b>
          <div class="arx-ed-grid4">
            <div class="arx-ed-field"><label>位格层级</label>
              <select id="rlf-tier">
                <option value="blessing">🕊 加护（本源意志赐福）</option>
                <option value="mechanic">⚙ 机制（怪物特性/共命破解条件）</option>
                <option value="power">❖ 权能（传说领域/被动光环）</option>
                <option value="law" selected>⚖ 法则（神话改写底层规则）</option>
              </select>
            </div>
            <div class="arx-ed-field"><label>规则名称</label><input id="rlf-name" placeholder="如：死亡回溯 / 限轮不死 / 拟态领域"></div>
            <div class="arx-ed-field" style="grid-column:span 2;"><label>规则执行效果（让脚本真正理解的核心逻辑）</label>
              <select id="rlf-eff">${Object.entries(RULE_EFFECT_META).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}</select>
            </div>
          </div>
          <div class="arx-ed-grid4">
            <div class="arx-ed-field"><label id="rlf-p1-lbl">复活次数</label><input id="rlf-v1" type="number" value="3"></div>
            <div class="arx-ed-field"><label id="rlf-p2-lbl">每次回血%</label><input id="rlf-v2" type="number" value="100"></div>
            <div class="arx-ed-field" id="rlf-dice-wrap" style="display:none;"><label>权能爆发伤害骰</label><input id="rlf-dice" value="7d10+12"></div>
            <div class="arx-ed-field" style="grid-column:span 2;"><label>补充中文描述（或直接粘贴加护/权能/法则设定，点右侧「语义识别」）</label><input id="rlf-desc" placeholder="如：死亡回溯 / 前10轮内不会死亡 / 战斗中可复活3次"></div>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button class="arx-btn sm" type="button" id="rlf-auto-parse">🔍 从中文描述自动识别规则</button>
            <button class="arx-btn purple" type="button" id="rlf-add-btn">✦ 铭刻此规则</button>
          </div>
        </div>

        <div style="font-weight:800;color:#4a2b10;">◆ 已铭刻的加护 / 机制 / 权能 / 法则（${(d.specialRules || []).length} 条）</div>
        <div class="arx-item-list">
          ${(d.specialRules || []).length ? d.specialRules.map((r, i) => {
            const tm = RULE_TIER_META[r.tier] || RULE_TIER_META.law;
            const em = RULE_EFFECT_META[r.effectType];
            return `<div class="arx-item-row" style="background:${tm.bg};border-left:4px solid ${tm.color};">
              <div>
                <span class="arx-rank-stamp" style="background:${tm.color};margin-right:6px;">${tm.label}</span><b>${r.name}</b>
                ${r.desc ? `<div style="font-size:11.5px;color:#5a3b1b;margin-top:2px;">${r.desc}</div>` : ''}
                <div class="arx-rule-badge">✓ 引擎执行：${em ? em.fmt(r) : r.effectType}</div>
              </div>
              <button class="arx-btn sm" type="button" data-rm-rl="${i}">✕ 剥离</button>
            </div>`;
          }).join('') : '<div style="color:#7a5b38;">尚未铭刻任何加护/权能/法则。上方可直接一键刻印「死亡回溯」「四大命格」或创建「限轮不死」等法则！</div>'}
        </div>`;

      $('#blf-sel').addEventListener('change', () => {
        const hit = findOfficialBlessing($('#blf-sel').value);
        if (hit) $('#blf-desc').textContent = hit.desc;
      });
      $('#blf-add-btn').addEventListener('click', () => {
        const hit = findOfficialBlessing($('#blf-sel').value);
        if (!hit) return;
        d.specialRules.push(...hit.atoms.map(a => ({ ...a })));
        renderEditorTab();
      });

      const updateParamLabels = () => {
        const meta = RULE_EFFECT_META[$('#rlf-eff').value];
        $('#rlf-p1-lbl').textContent = meta.p1 || '参数1';
        $('#rlf-p2-lbl').textContent = meta.p2 || '备用参数';
        $('#rlf-v1').value = meta.d1;
        $('#rlf-v2').value = meta.d2;
        $('#rlf-dice-wrap').style.display = meta.hasDice ? 'flex' : 'none';
      };
      $('#rlf-eff').addEventListener('change', updateParamLabels);
      updateParamLabels();

      $('#rlf-auto-parse').addEventListener('click', () => {
        const tier = $('#rlf-tier').value;
        const name = ($('#rlf-name').value || '').trim() || '自定义法则';
        const desc = ($('#rlf-desc').value || '').trim();
        const atoms = parseRuleAtomsFromText(tier, name, desc);
        if (atoms.length) {
          d.specialRules.push(...atoms);
          renderEditorTab();
        }
      });
      $('#rlf-add-btn').addEventListener('click', () => {
        const tier = $('#rlf-tier').value;
        const effectType = $('#rlf-eff').value;
        const name = ($('#rlf-name').value || '').trim() || RULE_EFFECT_META[effectType].label.replace(/^[^\s]+\s/, '');
        d.specialRules.push({
          tier, name, effectType,
          isRewind: /死亡回溯/.test(name),
          value: Number($('#rlf-v1').value) || 0,
          value2: Number($('#rlf-v2').value) || 0,
          dice: ($('#rlf-dice').value || '').trim(),
          desc: ($('#rlf-desc').value || '').trim(),
        });
        renderEditorTab();
      });
      body.querySelectorAll('[data-rm-rl]').forEach(btn => btn.addEventListener('click', () => { d.specialRules.splice(parseInt(btn.dataset.rmRl, 10), 1); renderEditorTab(); }));
      return;
    }

    if (state.draftTab === 'phases') {
      d.phases = Array.isArray(d.phases) ? d.phases : [];
      const nextNum = d.phases.length + 2;
      const wbPhaseOpts = DB.roster.map(r => `<option value="${r.id}">${r.name}（${r.rank} Lv.${r.lv} · HP${r.hp} · 防${r.def}）</option>`).join('');
      body.innerHTML = `
        <div class="arx-form-card" style="border-left:4px solid #7a1c8a;background:rgba(248,236,252,.82);">
          <b style="color:#5a146b;">🔥 方式一：一键从世界书套用另一形态作为【第 ${nextNum} 阶段】变身（如 未觉醒→命格觉醒 / 终焉化）</b>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <select id="phf-wb-sel" style="flex:1;min-width:220px;padding:6px 8px;border:1px solid #7a3e8a;border-radius:3px;background:#fffdf7;color:#2e1038;font-family:inherit;font-size:12.5px;">${wbPhaseOpts}</select>
            <button class="arx-btn purple" type="button" id="phf-wb-add">🔥 作为第 ${nextNum} 阶段加入</button>
          </div>
        </div>

        <div class="arx-form-card">
          <b style="color:#4a2b10;">✦ 方式二：自由定制【第 ${nextNum} 阶段】变身形态（当前血条击破后自动变身、刷满新血条并切换招式与权能）</b>
          <div class="arx-ed-grid4">
            <div class="arx-ed-field" style="grid-column:span 2;"><label>新阶段名称</label><input id="phf-name" value="${d.name}·第${nextNum}阶段"></div>
            <div class="arx-ed-field"><label>新阶段位阶</label><select id="phf-rank">${RANK_LIST.map(r => `<option value="${r}" ${r === d.rank ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
            <div class="arx-ed-field"><label>等级 Lv</label><input id="phf-lv" type="number" min="1" max="30" value="${Math.min(30, (Number(d.lv) || 15) + 2)}"></div>
            <div class="arx-ed-field"><label>新阶段满血 HP</label><input id="phf-hp" type="number" min="20" value="${Math.round((Number(d.hp) || 200) * 1.8)}"></div>
            <div class="arx-ed-field"><label>新阶段防御 DC</label><input id="phf-def" type="number" min="8" max="45" value="${(Number(d.def) || 18) + 2}"></div>
            <div class="arx-ed-field"><label>每轮再生 HP</label><input id="phf-regen" type="number" min="0" value="25"></div>
            <div class="arx-ed-field"><label>变身核心强攻骰（空则沿用原招式）</label><input id="phf-dice" placeholder="如：6d10+12"></div>
            <div class="arx-ed-field" style="grid-column:span 2;"><label>本阶段附加规则强化包</label>
              <select id="phf-rule-pack">
                <option value="none">无额外规则（纯面板提升）</option>
                <option value="boss_p2">魔王二阶段型：减伤30% + 吸血20% + 强制重启复活1次(50%HP)</option>
                <option value="boss_p3">魔王绝望相型：法则霸体免控 + 每轮全体15真伤 + 反伤20%</option>
                <option value="berserk">狂暴觉醒型：伤害+30% + 暴击18-20 + 每轮35护盾</option>
                <option value="immortal5">不死终局型：5轮限轮不死法则 + 霸体免控</option>
              </select>
            </div>
            <div class="arx-ed-field" style="grid-column:span 2;"><label>变身战报播报台词</label><input id="phf-ann" value="${d.name} 突破极限，解放【第${nextNum}阶段】真身！"></div>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button class="arx-btn gold" type="button" id="phf-add-btn">🔥 添加第 ${nextNum} 阶段变身</button>
          </div>
        </div>

        <div style="font-weight:800;color:#4a2b10;">◆ 当前多阶段链路（共 ${d.phases.length + 1} 阶段：本体 P1 ${d.phases.length ? '→ ' + d.phases.map((p, i) => `P${i + 2}(HP${p.hp})`).join(' → ') : '· 暂无后续变身'}）</div>
        <div class="arx-item-list">
          ${d.phases.length ? d.phases.map((p, i) => `
            <div class="arx-item-row" style="border-left:4px solid #7a1c8a;background:rgba(248,236,252,.78);">
              <div>
                <span class="arx-rank-stamp" style="background:#7a1c8a;margin-right:6px;">P${i + 2} · ${p.rank || d.rank}</span>
                <b>${p.name}</b> · HP ${p.hp} · 防${p.def} · 再生${p.regen || 0} · 规则${(p.specialRules || []).length}条
                ${p.announce ? `<div style="font-size:11.5px;color:#5a146b;margin-top:2px;">「${p.announce}」</div>` : ''}
              </div>
              <button class="arx-btn sm" type="button" data-rm-ph="${i}">✕ 移除</button>
            </div>`).join('') : '<div style="color:#7a5b38;">尚未配置后续变身阶段。上方可一键套用世界书角色或自由定制 P2 / P3 / P4 多阶段 BOSS 变身！</div>'}
        </div>`;

      const buildRulePack = (packKey) => {
        if (packKey === 'boss_p2') return [
          { tier: 'power', name: '二阶段·强制重启', effectType: 'revive', value: 1, value2: 50, desc: '击破时重启恢复50%HP（限1次）' },
          { tier: 'power', name: '二阶段·术式减免', effectType: 'dmg_reduce', value: 30, value2: 0, desc: '减免30%外来伤害' },
          { tier: 'power', name: '二阶段·吸血潮汐', effectType: 'lifesteal', value: 20, value2: 0, desc: '伤害20%回血' },
        ];
        if (packKey === 'boss_p3') return [
          { tier: 'power', name: '终焉相·霸体', effectType: 'control_immune', value: 1, value2: 0, desc: '免疫一切控制与袭扰' },
          { tier: 'power', name: '终焉相·领域真伤', effectType: 'true_dmg_aura', value: 15, value2: 0, desc: '每轮全体15真伤' },
          { tier: 'power', name: '终焉相·概念反伤', effectType: 'reflect', value: 20, value2: 0, desc: '反伤20%' },
        ];
        if (packKey === 'berserk') return [
          { tier: 'power', name: '狂暴觉醒·增幅', effectType: 'stat_amp', value: 30, value2: 0, desc: '伤害+30%' },
          { tier: 'power', name: '狂暴觉醒·必暴', effectType: 'crit_boost', value: 18, value2: 0, desc: '暴击18-20' },
          { tier: 'power', name: '狂暴觉醒·斗气盾', effectType: 'shield_regen', value: 35, value2: 0, desc: '每轮35护盾' },
        ];
        if (packKey === 'immortal5') return [
          { tier: 'law', name: '不死终局·5轮不灭', effectType: 'immortal_rounds', value: 5, value2: 100, desc: '5轮内杀不死' },
          { tier: 'power', name: '终局霸体', effectType: 'control_immune', value: 1, value2: 0, desc: '免疫控制' },
        ];
        return [];
      };

      $('#phf-wb-add').addEventListener('click', () => {
        const r = DB.roster.find(x => x.id === $('#phf-wb-sel').value);
        if (!r) return;
        const pNum = d.phases.length + 2;
        d.phases.push({
          phaseNum: pNum,
          name: r.name, rank: r.rank, lv: r.lv, hp: r.hp, mp: r.mp, sp: r.sp, def: r.def, init: r.init, regen: r.regen || 0,
          attrs: { ...(r.attrs || {}) },
          attacks: (r.attacks || []).map(a => ({ ...a, cost: { ...(a.cost || {}) } })),
          specialRules: inferNativeSpecialRules(r),
          announce: `${d.name} 迎来形态跃迁——觉醒为【第${pNum}阶段 · ${r.name}】！`,
        });
        renderEditorTab();
      });
      $('#phf-add-btn').addEventListener('click', () => {
        const pNum = d.phases.length + 2;
        const pName = ($('#phf-name').value || '').trim() || `${d.name}·第${pNum}阶段`;
        const pRank = $('#phf-rank').value;
        const pLv = Math.max(1, parseInt($('#phf-lv').value, 10) || 18);
        const pHp = Math.max(20, parseInt($('#phf-hp').value, 10) || 300);
        const pDef = Math.max(8, parseInt($('#phf-def').value, 10) || 20);
        const pRegen = Math.max(0, parseInt($('#phf-regen').value, 10) || 0);
        const pDice = ($('#phf-dice').value || '').trim();
        const pAnn = ($('#phf-ann').value || '').trim() || `${d.name} 进入【第${pNum}阶段 · ${pName}】！`;
        const pAttacks = pDice
          ? [
              { name: `${pName}·解放强袭`, role: 'attack', type: '阶段强化', attr: '力量', hit: 14, dice: pDice, cost: {}, hits: 1, aoe: 2, auto: false, elem: 'dark' },
              ...(d.attacks || []).map(a => ({ ...a, cost: { ...(a.cost || {}) } })),
            ]
          : [];
        d.phases.push({
          phaseNum: pNum, name: pName, rank: pRank, lv: pLv, hp: pHp, def: pDef, regen: pRegen,
          attacks: pAttacks,
          specialRules: buildRulePack($('#phf-rule-pack').value),
          announce: pAnn,
        });
        renderEditorTab();
      });
      body.querySelectorAll('[data-rm-ph]').forEach(btn => btn.addEventListener('click', () => {
        d.phases.splice(parseInt(btn.dataset.rmPh, 10), 1);
        d.phases.forEach((p, idx) => { p.phaseNum = idx + 2; });
        renderEditorTab();
      }));
      return;
    }
  }

  function saveEditor() {
    if (!state.draft) return;
    syncDraftBaseFromDom();
    state.draft.data._manualRulesCleared = !(state.draft.data.specialRules && state.draft.data.specialRules.length);
    Object.assign(state.draft.ref, state.draft.data);
    $('#arx-editor-mask').classList.remove('open');
    state.draft = null;
    renderAll();
  }

  // ── 7. 同步酒馆当前存档弹窗 ──
  function openSyncModal() {
    const liveSd = readLiveStatData();
    let currentUnits = liveSd ? importUnitsFromStatData(liveSd) : [];
    const renderDetected = (units) => {
      if (!units.length) return `<div style="padding:10px;border:1px dashed #8a6234;color:#7a562d;">未检测到酒馆运行态 <code>stat_data</code>（离线测试页请在下方粘贴 <code>stat_data</code> JSON 导入）。</div>`;
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <b>已识别 ${units.length} 名存档单位（装备/技能/奥义/权能/等阶已自动映射）：</b>
          <div style="display:flex;gap:6px;"><button class="arx-btn sm primary" id="arx-imp-all-a">⚔ 整队替换甲方</button><button class="arx-btn sm gold" id="arx-imp-append-a">＋ 全部追加甲方</button></div>
        </div>
        <div class="arx-item-list" style="max-height:220px;overflow-y:auto;">
          ${units.map((u, idx) => `<div class="arx-item-row">
            <div><b>${u.name}</b> <small>[${u.sourceTag} · ${u.rank} Lv.${u.lv}]</small><br><small style="color:#6b4b28;">HP ${u.hp} · 防${u.def} · 装${u.equips.length} · 招${u.attacks.length} · 规则${u.specialRules.length}</small></div>
            <div style="display:flex;gap:5px;"><button class="arx-btn sm" data-imp-one="A:${idx}">＋ 甲方</button><button class="arx-btn sm" data-imp-one="B:${idx}">＋ 乙方</button></div>
          </div>`).join('')}
        </div>`;
    };
    const body = $('#arx-sync-body');
    const bindImp = () => {
      const b1 = $('#arx-imp-all-a'), b2 = $('#arx-imp-append-a');
      if (b1) b1.addEventListener('click', () => { state.sideA = currentUnits.map(u => cloneRosterUnit(u, 'A')); renderAll(); $('#arx-sync-mask').classList.remove('open'); });
      if (b2) b2.addEventListener('click', () => { currentUnits.forEach(u => state.sideA.push(cloneRosterUnit(u, 'A'))); renderAll(); $('#arx-sync-mask').classList.remove('open'); });
      body.querySelectorAll('[data-imp-one]').forEach(btn => btn.addEventListener('click', () => {
        const [side, idx] = btn.dataset.impOne.split(':');
        const u = currentUnits[parseInt(idx, 10)];
        if (u) { (side === 'A' ? state.sideA : state.sideB).push(cloneRosterUnit(u, side)); renderAll(); }
      }));
    };
    body.innerHTML = `<div id="arx-sync-detected">${renderDetected(currentUnits)}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;"><b>◆ 手动粘贴酒馆 stat_data JSON</b><button class="arx-btn sm gold" id="arx-parse-json-btn">🔍 解析 JSON</button></div>
      <textarea class="arx-ed-textarea" id="arx-sync-json" placeholder='粘贴 stat_data JSON...'></textarea>`;
    bindImp();
    $('#arx-parse-json-btn').addEventListener('click', () => {
      try {
        const parsed = JSON.parse($('#arx-sync-json').value);
        currentUnits = importUnitsFromStatData(parsed.stat_data || parsed);
        $('#arx-sync-detected').innerHTML = renderDetected(currentUnits);
        bindImp();
      } catch (e) { $('#arx-sync-detected').innerHTML = `<div style="color:#9e1810;">JSON 解析失败：${e.message}</div>`; }
    });
    $('#arx-sync-mask').classList.add('open');
  }

  // ── 8. 战斗碰撞视觉动画与墨录渲染 ──
  function stopPlayback() { if (state.playbackTimer) { clearTimeout(state.playbackTimer); state.playbackTimer = null; } }

  function spawnClashFx(ev) {
    const stage = $('#arx-stage'), fxSvg = $('#arx-fx-svg'), floatLayer = $('#arx-float-layer');
    if (ev.type === 'summon_spawn') {
      const col = $(ev.side === 'A' ? '#arx-tokens-a' : '#arx-tokens-b');
      if (col) {
        for (const s of (ev.spawned || [])) {
          col.insertAdjacentHTML('beforeend', `
            <div class="arx-token" data-tok="${s.uid}" style="border-style:dashed;border-color:#6e44a3;">
              <div class="arx-tok-head">
                <span data-name-txt="${s.uid}">${s.name}<small style="color:${s.rankColor};">[${s.rank}]</small></span>
                <span data-hp-txt="${s.uid}">${s.hp}/${s.maxHp}</span>
              </div>
              <div class="arx-bar-wrap"><div class="arx-bar-fill arx-bar-hp ${ev.side === 'B' ? 'side-b' : ''}" data-hp-bar="${s.uid}" style="width:100%"></div></div>
            </div>`);
        }
      }
      return;
    }
    if (ev.type === 'summon_expire') {
      const exEl = backdrop.querySelector(`[data-tok="${ev.actorUid}"]`);
      if (exEl) exEl.classList.add('dead');
      return;
    }
    const aEl = backdrop.querySelector(`[data-tok="${ev.actorUid}"]`);
    const tEl = backdrop.querySelector(`[data-tok="${ev.targetUid || ev.actorUid}"]`);
    if (!aEl || !tEl) return;
    const stRect = stage.getBoundingClientRect(), aRect = aEl.getBoundingClientRect(), tRect = tEl.getBoundingClientRect();
    const ax = ((aRect.left + aRect.width / 2 - stRect.left) / Math.max(1, stRect.width)) * 600;
    const ay = ((aRect.top + aRect.height / 2 - stRect.top) / Math.max(1, stRect.height)) * 255;
    const tx = ((tRect.left + tRect.width / 2 - stRect.left) / Math.max(1, stRect.width)) * 600;
    const ty = ((tRect.top + tRect.height / 2 - stRect.top) / Math.max(1, stRect.height)) * 255;
    const elem = ELEM_META[ev.elem] || ELEM_META.phys;

    if (ev.type === 'phase_shift' || ev.type === 'revive' || ev.type === 'immortal_save') {
      stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake');
      tEl.classList.remove('dead');
      const bar = backdrop.querySelector(`[data-hp-bar="${ev.actorUid}"]`), txt = backdrop.querySelector(`[data-hp-txt="${ev.actorUid}"]`), nm = backdrop.querySelector(`[data-name-txt="${ev.actorUid}"]`);
      if (bar) bar.style.width = Math.round(ev.hp / Math.max(1, ev.maxHp) * 100) + '%';
      if (txt) txt.textContent = `${ev.hp}/${ev.maxHp}`;
      if (nm && ev.newName) nm.innerHTML = `${ev.newName} <small style="color:#9e2622;">[P${ev.phaseNum}]</small>`;
      const fl = pdoc.createElement('div');
      fl.className = 'arx-float-num phase';
      fl.style.left = ((tRect.left + tRect.width / 2 - stRect.left) / Math.max(1, stRect.width) * 100) + '%';
      fl.style.top = ((tRect.top + 8 - stRect.top) / Math.max(1, stRect.height) * 100) + '%';
      fl.textContent = ev.type === 'phase_shift' ? `☠ 第${ev.phaseNum}阶段降临!`
        : ev.type === 'immortal_save' ? `⏳ 不死重构 ×${ev.count}`
        : ev.isRewind ? `⏳ 死亡回溯 +${ev.hp}` : `♾ 法则复活 +${ev.hp}`;
      floatLayer.appendChild(fl); setTimeout(() => fl.remove(), 1150);
      return;
    }

    if (ev.type === 'attack' || ev.type === 'heal') {
      const lungeCls = ev.actorSide === 'A' ? 'lunge-a' : 'lunge-b';
      aEl.classList.add(lungeCls); setTimeout(() => aEl.classList.remove(lungeCls), 200);
      const mx = (ax + tx) / 2, my = Math.min(ay, ty) - 34;
      fxSvg.innerHTML = `<path d="M${ax} ${ay} Q${mx} ${my} ${tx} ${ty}" fill="none" stroke="${elem.stroke}" stroke-width="${ev.isCrit ? 4.5 : 2.6}" stroke-dasharray="${ev.isHit === false ? '5 6' : 'none'}" opacity=".9"/><circle cx="${tx}" cy="${ty}" r="${ev.isCrit ? 14 : 9}" fill="${elem.stroke}" opacity=".35"/>`;
      setTimeout(() => { fxSvg.innerHTML = ''; }, 340);
      if (ev.type === 'attack' && ev.isHit) {
        tEl.classList.add('hit-flash'); setTimeout(() => tEl.classList.remove('hit-flash'), 220);
        if (ev.isCrit) { stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake'); }
      }
      const fl = pdoc.createElement('div');
      fl.className = 'arx-float-num' + (ev.type === 'heal' ? ' heal' : ev.isCrit ? ' crit' : ev.isHit === false ? ' miss' : '');
      fl.style.left = ((tRect.left + tRect.width / 2 - stRect.left) / Math.max(1, stRect.width) * 100) + '%';
      fl.style.top = ((tRect.top + 8 - stRect.top) / Math.max(1, stRect.height) * 100) + '%';
      fl.textContent = ev.type === 'heal' ? `✚ +${ev.amount}` : !ev.isHit ? (ev.isFumble ? '大失败!' : '格挡/未中') : `${ev.executed ? '⚰斩杀 ' : ev.isCrit ? '★暴击 ' : ''}-${ev.dmg}`;
      floatLayer.appendChild(fl); setTimeout(() => fl.remove(), 1050);
    }

    if (ev.targetUid && ev.targetMaxHp) {
      const bar = backdrop.querySelector(`[data-hp-bar="${ev.targetUid}"]`), txt = backdrop.querySelector(`[data-hp-txt="${ev.targetUid}"]`);
      if (bar) bar.style.width = Math.max(0, Math.round(ev.targetHp / ev.targetMaxHp * 100)) + '%';
      if (txt) txt.textContent = `${ev.targetHp}/${ev.targetMaxHp}${ev.targetShield > 0 ? ` (+🛡${ev.targetShield})` : ''}`;
      if (ev.targetHp <= 0) tEl.classList.add('dead');
    }
  }

  function formatEventHtml(ev) {
    if (ev.type === 'init') {
      const immTag = ev.immortalRounds > 0 ? ` ｜ ⏳ 【双方不死结界：前 ${ev.immortalRounds} 轮杀不死，${ev.immortalFinish === 'score' ? '打满按击破与总伤判胜' : '满轮后解除不死决生死'}】` : '';
      return `<div class="arx-log-round">✦ 先攻序列：${ev.order.map(o => `${o.name}(${o.total})`).join(' → ')}${immTag}</div>`;
    }
    if (ev.type === 'round_start') {
      const tag = ev.immortalActive ? ' · ⏳双方不死结界生效中' : ev.immortalEndedNow ? ' · ☠双方不死结界解除！进入生死决战！' : '';
      return `<div class="arx-log-round">━━ 第 ${ev.round} 回合${tag} ━━</div>`;
    }
    if (ev.type === 'phase_shift') return `<div class="arx-log-row phase">☠ 【多阶段变身】${ev.announce}（新面板：HP ${ev.hp}/${ev.maxHp} · 防御 ${ev.def}）</div>`;
    if (ev.type === 'revive') {
      const title = ev.isRewind ? '⏳ 【唯一加护·死亡回溯】' : '♾ 【加护/法则·复活】';
      return `<div class="arx-log-row revive">${title}<b>${ev.actorName}</b> ${ev.isRewind ? '时间倒流重返生死节点，状态回满' : '死而复生'}至 <b>${ev.hp}/${ev.maxHp} HP</b>（剩余次数：${ev.left}）</div>`;
    }
    if (ev.type === 'immortal_save') {
      return `<div class="arx-log-row revive">⏳ 【限轮不死·重构再战】<b>${ev.actorName}</b> 血量触底触发不死结界（第 ${ev.count} 次击破重构），瞬回 <b>${ev.hp}/${ev.maxHp} HP</b> 继续厮杀！（结界至第 ${ev.untilRound} 轮）</div>`;
    }
    if (ev.type === 'summon_spawn') {
      const listTxt = (ev.spawned || []).map(s => `${s.name}(HP${s.hp}/防${s.def}${s.duration ? `·${s.duration}轮` : '·常驻'})`).join('、');
      return `<div class="arx-log-row phase" style="background:rgba(110,68,163,.12);color:#45266e;border-left-color:#6e44a3;">🕯 【召唤降临·${ev.triggerTxt}】<b>${ev.actorName}</b> 施放【${ev.skill}】→ 召唤出 <b>${listTxt}</b> 加入战场！</div>`;
    }
    if (ev.type === 'summon_expire') {
      return `<div class="arx-log-row miss">🌫 【契约消散】召唤物 <b>${ev.actorName}</b> 存在时间耗尽，化作魔力消散退场。</div>`;
    }
    if (ev.type === 'regen') return `<div class="arx-log-row heal">✚ 【再生】${ev.actorName} 恢复 +${ev.amount} HP（${ev.hp}/${ev.maxHp}）</div>`;
    if (ev.type === 'dot_tick') return `<div class="arx-log-row crit">☠ 【持续毒燃】${ev.actorName} 受到持续侵蚀 <b>-${ev.dmg} HP</b>（${ev.hp}/${ev.maxHp}，剩余${ev.leftTurns}轮）</div>`;
    if (ev.type === 'aura_dmg') return `<div class="arx-log-row crit">🔥 【领域真伤】${ev.actorName} 的领域侵蚀 ${ev.targetName}，造成 <b>${ev.dmg} 真伤</b>（HP ${ev.targetHp}/${ev.targetMaxHp}）</div>`;
    if (ev.type === 'tactic_act') {
      const iconMap = { defend: '🛡', support: '✦', dispel: '💧', counter: '⚡', shield_ally: '🔰', restore: '🔋', control: '⛓' };
      return `<div class="arx-log-row tactic">${iconMap[ev.role] || '✦'} <b>${ev.actorName}</b> 【${ev.skill}】→ ${ev.detail}</div>`;
    }
    if (ev.type === 'heal') return `<div class="arx-log-row heal">☀ <b>${ev.actorName}</b> 【${ev.skill}】→ <b>${ev.targetName}</b> +${ev.amount} HP（${ev.targetHp}/${ev.targetMaxHp}）</div>`;
    if (ev.type === 'attack') {
      const elem = ELEM_META[ev.elem] || ELEM_META.phys;
      const rollStr = ev.auto ? '必中' : `d20(${ev.d20})+修(${ev.sMod})+阶(${ev.rankBonus})+加(${ev.hitBonus})=${ev.hitTotal} vs DC${ev.dc}`;
      if (!ev.isHit) return `<div class="arx-log-row miss">${elem.icon} <b>${ev.actorName}</b> 【${ev.skill}】→ ${ev.targetName}｜${rollStr} → <b>${ev.isFumble ? '大失败' : '未命中'}</b></div>`;
      const extras = [
        ev.rerolled ? '🎲命运重投' : '',
        ev.shieldAbsorbed ? `🛡盾挡${ev.shieldAbsorbed}` : '',
        ev.guardedBy ? `🛡${ev.guardedBy}援护减半` : '',
        ev.harassApplied ? '🕸破甲致盲' : '',
        ev.stunApplied ? '⛓眩晕冰冻1轮' : '',
        ev.dotApplied ? `☠挂毒燃${ev.dotApplied}/轮×3` : '',
        ev.vulnApplied ? '🗡易伤+25%' : '',
        ev.reflected ? `🪞反伤${ev.reflected}` : '',
        ev.counterDmg ? `⚡招架反击${ev.counterDmg}` : '',
        ev.executed ? '⚰斩杀爆发' : '',
      ].filter(Boolean).join(' · ');
      return `<div class="arx-log-row ${ev.defeated ? 'kill' : ev.isCrit ? 'crit' : ''}">${elem.icon} <b>${ev.actorName}</b> 【${ev.skill}】→ <b>${ev.targetName}</b>｜${rollStr} → ${ev.isCrit ? '★暴击 ' : ''}<b>${ev.dmg} 伤</b>（HP ${ev.oldHp}→${ev.targetHp}/${ev.targetMaxHp}${extras ? '｜' + extras : ''}${ev.defeated ? ' · ☠击破' : ''}）</div>`;
    }
    return '';
  }

  function switchTab(tab) {
    backdrop.querySelectorAll('.arx-tab').forEach(el => el.classList.toggle('active', el.dataset.tab === tab));
    $('#arx-log-pane').style.display = tab === 'log' ? 'block' : 'none';
    $('#arx-mc-pane').style.display = tab === 'mc' ? 'block' : 'none';
  }

  function getImmortalOpts() {
    const on = $('#arx-immortal-on') && $('#arx-immortal-on').checked;
    const rounds = on ? Math.max(1, Math.min(50, parseInt($('#arx-immortal-rounds').value, 10) || 10)) : 0;
    const finish = ($('#arx-immortal-finish') && $('#arx-immortal-finish').value) || 'score';
    return { immortalRounds: rounds, immortalFinish: finish };
  }

  function runSingle(animated) {
    if (!state.sideA.length || !state.sideB.length) return;
    stopPlayback(); switchTab('log');
    const seed = Math.floor(Math.random() * 999999) + 1;
    const imm = getImmortalOpts();
    const res = simulateSingleBattle(state.sideA, state.sideB, { seed, targetPolicy: $('#arx-policy').value, ...imm, recordLog: true });
    $('#arx-stage-seed').textContent = `种子 #${seed} · ${res.round}轮 · 复活${res.totalRevives}次 · 不死重构${res.totalImmortalSaves}次 · 最高P${res.maxPhaseReached}`;
    const logPane = $('#arx-log-pane'); logPane.innerHTML = '';
    const winnerTxt = res.winner === 'A' ? '⚔ 甲阵营胜出！' : res.winner === 'B' ? '☠ 乙阵营胜出！' : '⚖ 双方战平';
    const summaryLine = `${winnerTxt}（${res.round} 轮｜甲总伤 ${res.aDmg}·击破乙${res.bImmortalSaves}次 / 乙总伤 ${res.bDmg}·击破甲${res.aImmortalSaves}次）`;
    if (!animated) {
      renderStageTokens(res.teamA, res.teamB);
      logPane.innerHTML = res.events.map(formatEventHtml).join('') + `<div class="arx-log-round" style="color:#8e140e;border-left-color:#8e140e;">${summaryLine}</div>`;
      logPane.scrollTop = logPane.scrollHeight;
      $('#arx-stage-round').textContent = `${winnerTxt} · 共 ${res.round} 回合`;
      return;
    }
    renderStageTokens(state.sideA.map(u => buildUnitSnapshot({ ...u, side: 'A' })), state.sideB.map(u => buildUnitSnapshot({ ...u, side: 'B' })));
    const delay = parseInt($('#arx-speed').value, 10) || 220;
    let idx = 0;
    function step() {
      if (idx >= res.events.length) {
        logPane.insertAdjacentHTML('beforeend', `<div class="arx-log-round" style="color:#8e140e;border-left-color:#8e140e;">${summaryLine}</div>`);
        logPane.scrollTop = logPane.scrollHeight; $('#arx-stage-round').textContent = `${winnerTxt} · 共 ${res.round} 回合`; return;
      }
      const ev = res.events[idx++];
      if (ev.type === 'round_start') $('#arx-stage-round').textContent = `演武推演中 · 第 ${ev.round} 回合${ev.immortalActive ? '（⏳双方不死）' : ''}`;
      if (['attack', 'heal', 'phase_shift', 'revive', 'immortal_save', 'summon_spawn', 'summon_expire', 'aura_dmg'].includes(ev.type)) spawnClashFx(ev);
      logPane.insertAdjacentHTML('beforeend', formatEventHtml(ev));
      logPane.scrollTop = logPane.scrollHeight;
      state.playbackTimer = setTimeout(step, ev.type === 'phase_shift' ? delay * 1.8 : ev.type === 'round_start' ? delay * 0.5 : delay);
    }
    step();
  }

  function runMcUI() {
    if (!state.sideA.length || !state.sideB.length) return;
    stopPlayback(); switchTab('mc');
    const imm = getImmortalOpts();
    const mc = runMonteCarlo(state.sideA, state.sideB, { runs: parseInt($('#arx-mc-runs').value, 10) || 500, targetPolicy: $('#arx-policy').value, ...imm, seed: 1 });
    $('#arx-stage-round').textContent = `蒙特卡洛 ${mc.runs} 场压测完成（${mc.ms}ms）· ${mc.verdict}`;
    const bucketOrder = ['1-3轮', '4-6轮', '7-10轮', '11-15轮', '16+轮'];
    const maxB = Math.max(1, ...bucketOrder.map(k => mc.roundBuckets[k] || 0));
    const histHtml = bucketOrder.map(k => {
      const cnt = mc.roundBuckets[k] || 0;
      return `<div class="arx-hist-row"><span class="arx-hist-lbl">${k}</span><div class="arx-hist-track"><div class="arx-hist-fill" style="width:${Math.round(cnt / maxB * 100)}%"></div></div><span style="width:72px;text-align:right;color:#4a2d10;">${cnt}场(${Math.round(cnt / mc.runs * 100)}%)</span></div>`;
    }).join('');
    $('#arx-mc-pane').innerHTML = `
      <div class="arx-mc-banner">
        <div><b style="font-size:14px;">🎲 蒙特卡洛战力平衡报告（N = ${mc.runs} 场 · ${mc.ms}ms${imm.immortalRounds ? ` · ⏳双方不死${imm.immortalRounds}轮` : ''}）</b><div style="font-size:11.5px;color:#6b4b28;margin-top:2px;">甲：${state.sideA.map(u => u.name).join('、')} vs 乙：${state.sideB.map(u => u.name).join('、')}</div></div>
        <div class="arx-stamp-verdict">${mc.verdict}</div>
      </div>
      <div class="arx-balance-bar">
        ${mc.aRate > 0 ? `<div class="arx-bal-a" style="width:${mc.aRate}%">甲 ${mc.aRate}%</div>` : ''}
        ${mc.dRate > 0 ? `<div class="arx-bal-d" style="width:${mc.dRate}%">平 ${mc.dRate}%</div>` : ''}
        ${mc.bRate > 0 ? `<div class="arx-bal-b" style="width:${mc.bRate}%">乙 ${mc.bRate}%</div>` : ''}
      </div>
      <div class="arx-mc-grid">
        <div class="arx-mc-stat"><span>平均战斗回合</span><b>${mc.avgRounds} 轮</b><span>最短 ${mc.minRound} / 最长 ${mc.maxRound}</span></div>
        <div class="arx-mc-stat"><span>甲 / 乙 平均 DPR</span><b>${mc.aDpr} / ${mc.bDpr}</b><span>每回合总伤害期望</span></div>
        <div class="arx-mc-stat"><span>推进阶段 / 复活 / 重构 / 召唤</span><b>P${mc.avgMaxPhase} · ♾${mc.avgRevives} · ⏳${mc.avgImmortalSaves} · 🕯${mc.avgSummons}</b><span>含多阶段、加护回溯、不死与召唤</span></div>
        <div class="arx-mc-stat"><span>命中率 / 暴击率</span><b>${mc.hitRate}% / ${mc.critRate}%</b><span>胜场残血 甲${mc.aWinHpPct}% 乙${mc.bWinHpPct}%</span></div>
      </div>
      <div style="font-weight:800;color:#4a2b10;margin:8px 0 4px;">◆ 战斗回合分布</div>${histHtml}`;
  }

  // ── 9. 全局事件绑定 ──
  const toggleOverlay = (force) => { const open = force !== undefined ? force : !backdrop.classList.contains('open'); backdrop.classList.toggle('open', open); if (!open) stopPlayback(); };
  fab.addEventListener('click', () => toggleOverlay(true));
  $('#arx-compact-close').addEventListener('click', () => toggleOverlay(false));
  $('#arx-settings-toggle').addEventListener('click', ({ currentTarget: button }) => {
    const show = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(show));
    button.textContent = show ? '收起 ▴' : '设置 ▾';
  });
  $('#arx-close').addEventListener('click', () => toggleOverlay(false));
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) toggleOverlay(false); });
  $('#arx-run-live').addEventListener('click', () => runSingle(true));
  $('#arx-run-instant').addEventListener('click', () => runSingle(false));
  $('#arx-run-mc').addEventListener('click', runMcUI);
  $('#arx-sync-save').addEventListener('click', openSyncModal);
  $('#arx-check-update').addEventListener('click', async () => {
    const btn = $('#arx-check-update');
    const oldTxt = btn.textContent;
    btn.textContent = '⏳ 拉取中...';
    btn.disabled = true;
    try {
      const dbMirrors = [
        'https://cdn.jsdelivr.net/gh/ayunsama/iseria-ui@main/scripts/pve_roster_db.js',
        'https://fastly.jsdelivr.net/gh/ayunsama/iseria-ui@main/scripts/pve_roster_db.js',
        'https://testingcf.jsdelivr.net/gh/ayunsama/iseria-ui@main/scripts/pve_roster_db.js',
        'https://raw.githubusercontent.com/ayunsama/iseria-ui/main/scripts/pve_roster_db.js',
      ];
      let dbUpdated = false;
      for (const u of dbMirrors) {
        try {
          const r = await fetch(u + '?t=' + Date.now(), { cache: 'no-store' });
          if (!r.ok) continue;
          const code = await r.text();
          if (code.includes('__ISERIA_PVE_DB__')) {
            try { localStorage.setItem(DB_CACHE_KEY, code); } catch (_le) {}
            (0, eval)(code);
            dbUpdated = true;
            break;
          }
        } catch (_e) {}
      }
      let scriptStatus = 'no_loader';
      const updFn = (pwin && pwin.__ISERIA_PVE_CHECK_UPDATE__) || window.__ISERIA_PVE_CHECK_UPDATE__;
      if (typeof updFn === 'function') {
        scriptStatus = await updFn();
      } else {
        // 同时清理旧三合一悬浮窗或独立演武台缓存，确保下次刷新吃到最新
        try {
          for (const k of Object.keys(localStorage)) {
            if (/^iseria_(?:cache_三合一悬浮窗|pve_arena_share)/.test(k)) localStorage.removeItem(k);
          }
        } catch (_e) {}
      }
      if (scriptStatus === 'reloaded') return;
      const msg = scriptStatus === 'updated'
        ? '✅ 已拉取最新演武台脚本与世界书图鉴，刷新页面后立即生效！'
        : (dbUpdated ? '✅ 世界书图鉴已更新至最新，脚本缓存已刷新！' : '⚠ 镜像连接超时，请稍后再试');
      if (pwin && pwin.toastr) pwin.toastr.success(msg, '伊瑟利亚演武台');
      else alert(msg);
    } catch (err) {
      if (pwin && pwin.toastr) pwin.toastr.error('检查更新失败: ' + err.message);
    } finally {
      btn.textContent = oldTxt;
      btn.disabled = false;
    }
  });
  $('#arx-sync-close').addEventListener('click', () => $('#arx-sync-mask').classList.remove('open'));
  $('#arx-sync-close2').addEventListener('click', () => $('#arx-sync-mask').classList.remove('open'));
  $('#arx-add-custom-a').addEventListener('click', () => { const u = createCustomUnit('A'); state.sideA.push(u); renderAll(); openEditor('A', u.uid); });
  $('#arx-add-custom-b').addEventListener('click', () => { const u = createCustomUnit('B'); state.sideB.push(u); renderAll(); openEditor('B', u.uid); });
  $('#arx-search').addEventListener('input', renderRoster);
  $('#arx-group-filter').addEventListener('change', renderRoster);
  $('#arx-ed-save').addEventListener('click', saveEditor);
  $('#arx-ed-cancel').addEventListener('click', () => $('#arx-editor-mask').classList.remove('open'));
  $('#arx-ed-close2').addEventListener('click', () => $('#arx-editor-mask').classList.remove('open'));

  $('#arx-ed-tabs').addEventListener('click', (e) => {
    const t = e.target.closest('.arx-ed-tab');
    if (!t || !state.draft) return;
    syncDraftBaseFromDom();
    state.draftTab = t.dataset.edtab;
    renderEditorTab();
  });

  backdrop.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-tactic]');
    if (!sel) return;
    const [side, uid] = sel.dataset.tactic.split(':');
    const unit = (side === 'A' ? state.sideA : state.sideB).find(u => u.uid === uid);
    if (unit) {
      unit.tactic = sel.value;
      unit.tacticPlan = makeDefaultTacticPlan(sel.value);
      renderStageTokens(state.sideA.map(u => buildUnitSnapshot({ ...u, side: 'A' })), state.sideB.map(u => buildUnitSnapshot({ ...u, side: 'B' })));
    }
  });

  backdrop.addEventListener('click', (e) => {
    const mobBtn = e.target.closest('[data-mobnav]');
    if (mobBtn) {
      const target = mobBtn.dataset.mobnav;
      backdrop.setAttribute('data-mob', target);
      backdrop.querySelectorAll('.arx-mob-btn').forEach(b => b.classList.toggle('active', b.dataset.mobnav === target));
      return;
    }
    const presetBtn = e.target.closest('[data-preset]'); if (presetBtn) { applyPreset(presetBtn.dataset.preset); return; }
    const tabBtn = e.target.closest('.arx-tab'); if (tabBtn) { switchTab(tabBtn.dataset.tab); return; }
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) { const [side, rid] = addBtn.dataset.add.split(':'); const tpl = DB.roster.find(r => r.id === rid); if (tpl) { (side === 'A' ? state.sideA : state.sideB).push(cloneRosterUnit(tpl, side)); renderAll(); } return; }
    const delBtn = e.target.closest('[data-del]');
    if (delBtn) { const [side, uid] = delBtn.dataset.del.split(':'); if (side === 'A') state.sideA = state.sideA.filter(u => u.uid !== uid); else state.sideB = state.sideB.filter(u => u.uid !== uid); renderAll(); return; }
    const editBtn = e.target.closest('[data-edit]');
    if (editBtn) { const [side, uid] = editBtn.dataset.edit.split(':'); openEditor(side, uid); }
  });

  renderRoster();
  applyPreset('legends_post_vs_omnis');

  const mountArenaInto = function (host) {
    if (!host) return;
    try {
      backdrop.classList.add('arx-embedded');
      backdrop.classList.add('open');
      if (backdrop.parentNode !== host) host.appendChild(backdrop);
      renderAll();
    } catch (e) { console.warn('[竞技场嵌入挂载]', e); }
  };
  const unmountArena = function () {
    try {
      stopPlayback();
      if (backdrop.parentNode && backdrop.parentNode !== pdoc.body) {
        backdrop.classList.remove('arx-embedded');
        backdrop.classList.remove('open');
        pdoc.body.appendChild(backdrop);
      }
    } catch (e) {}
  };
  let _arenaCleaned = false;
  const _arenaCleanup = function () {
    if (_arenaCleaned) return;
    _arenaCleaned = true;
    try { stopPlayback(); } catch (_e) {}
    try { if (fab && fab.parentNode) fab.remove(); } catch (_e) {}
    try { if (backdrop && backdrop.parentNode) backdrop.remove(); } catch (_e) {}
    try { if (styleEl && styleEl.parentNode) styleEl.remove(); } catch (_e) {}
    try { pdoc.querySelectorAll('#arx-fab, #arx-backdrop, #arx-style-v3').forEach(el => el.remove()); } catch (_e) {}
    try {
      if (window.__iseriaMountArenaInto === mountArenaInto) delete window.__iseriaMountArenaInto;
      if (window.__iseriaUnmountArena === unmountArena) delete window.__iseriaUnmountArena;
      if (pwin && pwin !== window) {
        if (pwin.__iseriaMountArenaInto === mountArenaInto) delete pwin.__iseriaMountArenaInto;
        if (pwin.__iseriaUnmountArena === unmountArena) delete pwin.__iseriaUnmountArena;
        if (pwin.__iseriaArenaCleanup === _arenaCleanup) delete pwin.__iseriaArenaCleanup;
      }
    } catch (_e) {}
  };
  try {
    window.__iseriaMountArenaInto = mountArenaInto;
    window.__iseriaUnmountArena = unmountArena;
    if (pwin && pwin !== window) {
      pwin.__iseriaMountArenaInto = mountArenaInto;
      pwin.__iseriaUnmountArena = unmountArena;
      pwin.__iseriaArenaCleanup = _arenaCleanup;
    }
  } catch (_e) {}
  window.addEventListener('pagehide', _arenaCleanup);
  window.addEventListener('unload', _arenaCleanup);
  const existingHubHost = pdoc.getElementById('arx-hub-host');
  if (existingHubHost) mountArenaInto(existingHubHost);

  if (pwin && pwin.toastr && !(window.__HUB_VER || (pwin && pwin.__HUB_VER))) {
    pwin.toastr.info(`⚔ 破损古卷演武台 v3.6 已就绪（168 实体含前传/IF线 · 22种全阶召唤 · 自由多阶段变身）`);
  }
})().catch(e => { console.error('[PVE竞技场 v3.6] 初始化失败:', e); });
