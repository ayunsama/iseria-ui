// @ts-nocheck
// ============================================================================
// 伊瑟利亚大陆 3.9 · 破损古卷演武台 & 蒙特卡洛战力平衡模拟器（PVE 竞技场 v3.1）
//
// 核心升级：
//   1. 全量世界书图鉴内置（含四传奇未觉醒/命格觉醒双形态、拂晓余烬、全魔物BOSS、历代魔王、常规魔兽，零调色盘脏条目）
//   2. 彻底去硬编码：装备与技能全部支持清晰格式文本自由手写/增删改（兼容世界书与 <npc_data> 原生语法）
//   3. 真实存档一键同步：自动识别酒馆 stat_data 中主角的装备栏/技能栏/魔法栏/神术栏/奥义/等阶/等级，以及全部同伴/契约兽/召唤物
//   4. 线上 3.9 同源确定性战斗引擎 + 移植 battle_sim.mjs 蒙特卡洛批量仿真（100~3000 场毫秒直出）
//   5. 视觉焕新：破损锯齿羊皮纸火漆卷轴展开 + 古籍烫金微圆角铭牌按钮 + 实时战斗碰撞轨迹与浮空墨迹
// ============================================================================
(async function () {
  'use strict';
  if (document.readyState !== 'complete') {
    await new Promise(r => window.addEventListener('load', r, { once: true }));
  }

  const pdoc = (window.parent && window.parent.document) || document;
  const pwin = (window.parent && window.parent.window) || window;
  if (pdoc.getElementById('arx-fab')) return; // 防重复注入

  // ── 1. 加载全量世界书数据库 ──
  const DB_CACHE_KEY = 'iseria_pve_db_v3_1';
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
    return {
      version: 'fallback',
      stats: { totalEntities: 2, bossCount: 1, beastCount: 0, charCount: 1, equipCount: 0, skillCount: 1 },
      roster: [
        { id: 'fb_louise', name: '露易丝·维拉', group: '拂晓余烬小队', sideHint: 'hero', race: '人类', title: '拂晓余烬队长·魔剑士', faction: '冒险者公会', rank: '精英', lv: 13, hp: 128, mp: 105, sp: 72, def: 18, init: 5, regen: 0, attrs: { 力量: 18, 敏捷: 20, 体质: 16, 智力: 20, 感知: 14, 魅力: 10 }, attacks: [{ name: '红焰斩', type: '近战/火', attr: '力量', hit: 10, dice: '2d8+5+2d6', cost: {}, hits: 1, aoe: 1, auto: false, elem: 'fire', eff: '燃烧1轮' }], abilities: [], ougis: [], powers: [], mechanics: [] },
        { id: 'fb_dragon', name: '朽龙', group: '魔物BOSS', sideHint: 'enemy', race: '亡灵龙', title: '五阶·灾兽', faction: '莫尔加纳', rank: '史诗', lv: 17, hp: 380, mp: 0, sp: 80, def: 21, init: 2, regen: 15, attrs: { 力量: 24, 敏捷: 10, 体质: 22, 智力: 4, 感知: 10, 魅力: 16 }, attacks: [{ name: '腐龙息', type: '死蚀', attr: '力量', hit: 11, dice: '5d8', cost: {}, hits: 1, aoe: 2, auto: false, elem: 'dark', eff: '锥形死蚀' }], abilities: ['亡骸再生：每轮回15HP'], ougis: [], powers: [], mechanics: [] },
      ],
      equipments: [],
      skills: [],
    };
  }

  const DB = await ensurePveDatabase();

  // ── 2. 线上 3.9 同源确定性战斗规则引擎 & 格式解析器 ──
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
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function attrMod(v) {
    const n = Number(v);
    return Number.isFinite(n) ? Math.floor((n - 10) / 2) : 0;
  }

  function getRankInfo(rankStr) {
    for (const k of RANK_LIST) {
      if (String(rankStr || '').includes(k)) return { name: k, ...RANK_TABLE[k] };
    }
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
    if (/远程|弓|矢|穿刺|暗影|刺杀|飞刃|敏捷/.test(t)) return '敏捷';
    if (/神术|圣光|光耀|信仰|祷|治愈|牧师|感知/.test(t)) return '感知';
    if (/魔法|法术|元素|火焰|冰|雷|水|土|死灵|死蚀|塑能|奥术|精神|吐息|龙息|智力/.test(t)) return '智力';
    if (/近战|斩击|挥砍|钝击|重击|物理|盾|锤|斧|力量/.test(t)) return '力量';
    const best = Object.entries(attrs || {}).sort((a, b) => b[1] - a[1])[0];
    return best ? best[0] : '力量';
  }

  function diceAvg(expr) {
    const s = String(expr || '0').replace(/\s+/g, '');
    const dice = [...s.matchAll(/(\d*)[dD](\d+)/g)].reduce((acc, m) => {
      const c = m[1] ? parseInt(m[1], 10) : 1;
      const f = parseInt(m[2], 10);
      return acc + c * ((f + 1) / 2);
    }, 0);
    const flat = [...s.replace(/(\d*)[dD](\d+)/g, '').matchAll(/[+-]?\d+/g)].reduce((acc, m) => acc + parseInt(m[0], 10), 0);
    return Math.max(0, dice + flat);
  }

  function rollDiceExpr(expr, isCrit, rng) {
    const s = String(expr || '1d6').replace(/\s+/g, '');
    let total = 0;
    const parts = [];
    const diceRe = /(\d*)[dD](\d+)/g;
    let m;
    while ((m = diceRe.exec(s)) !== null) {
      const baseC = m[1] ? parseInt(m[1], 10) : 1;
      const cnt = Math.min(60, Math.max(1, baseC) * (isCrit ? 2 : 1));
      const faces = Math.max(2, parseInt(m[2], 10));
      const rolls = [];
      let sub = 0;
      for (let i = 0; i < cnt; i++) {
        const v = Math.floor(rng() * faces) + 1;
        rolls.push(v);
        sub += v;
      }
      total += sub;
      parts.push(`${cnt}d${faces}[${rolls.join(',')}]`);
    }
    const flatParts = [...s.replace(/(\d*)[dD](\d+)/g, '').matchAll(/[+-]?\d+/g)];
    let flatSum = 0;
    for (const fm of flatParts) flatSum += parseInt(fm[0], 10);
    total += flatSum;
    const detail = parts.join('+') + (flatSum > 0 ? `+${flatSum}` : flatSum < 0 ? `${flatSum}` : '');
    return { total: Math.max(0, total), detail: detail || String(total) };
  }

  // ── 2.1 自定义装备格式解析器 ──
  // 格式：部位 | 装备名 | 效果描述（兼容 [装备|部位|名称|描述] 以及 装备名 | 效果）
  // 支持标签：防御+5, HP+30, MP+20, SP+15, 力量+3, 敏捷+2, 先攻+2, 命中+2, 伤害+4, +1d6火焰, 暴击19, 再生+5, [已计入基础]
  function parseCustomEquipLine(rawLine) {
    let line = String(rawLine || '').trim();
    if (!line || /^#|^\/\//.test(line)) return null;
    // 兼容 <npc_data> 的 [装备|躯干|赤钢轻甲|防御+3]
    const npcEqM = line.match(/^\[装备\s*\|\s*([^|\]]+)\|\s*([^|\]]+)\|\s*([^\]]*)\]$/);
    let slot = '装备', name = '', effect = '';
    if (npcEqM) {
      slot = npcEqM[1].trim();
      name = npcEqM[2].trim();
      effect = npcEqM[3].trim();
    } else {
      const parts = line.split(/[|｜]/).map(s => s.trim());
      if (parts.length >= 3) {
        slot = parts[0] || '装备';
        name = parts[1] || '未命名装备';
        effect = parts.slice(2).join(' | ');
      } else if (parts.length === 2) {
        name = parts[0];
        effect = parts[1];
      } else {
        name = parts[0];
        effect = parts[0];
      }
    }
    const alreadyApplied = /\[已计入(?:面板|基础)?\]|已计入面板/.test(effect);
    const bonus = {};
    for (const ak of ATTR_LIST) {
      const m = effect.match(new RegExp(`${ak}\\s*([+-]?\\d+)`));
      if (m) bonus[ak] = parseInt(m[1], 10);
    }
    const defM = effect.match(/(?:防御值|防御|护甲|AC)\s*([+-]?\d+)/i);
    if (defM) bonus.def = parseInt(defM[1], 10);
    const hpM = effect.match(/(?:HP上限|最大HP|生命上限|HP)\s*([+-]?\d+)/i);
    if (hpM) bonus.hp = parseInt(hpM[1], 10);
    const mpM = effect.match(/(?:MP上限|最大MP|魔力上限|MP)\s*([+-]?\d+)/i);
    if (mpM) bonus.mp = parseInt(mpM[1], 10);
    const spM = effect.match(/(?:SP上限|最大SP|体力上限|SP)\s*([+-]?\d+)/i);
    if (spM) bonus.sp = parseInt(spM[1], 10);
    const initM = effect.match(/(?:先攻修正|先攻)\s*([+-]?\d+)/);
    if (initM) bonus.init = parseInt(initM[1], 10);
    const hitM = effect.match(/(?:命中|攻击力|攻击)\s*([+-]?\d+)/);
    if (hitM) bonus.hit = parseInt(hitM[1], 10);
    const regenM = effect.match(/(?:每轮回|每回合回|再生)\s*\+?(\d+)/);
    if (regenM) bonus.regen = parseInt(regenM[1], 10);
    const critM = effect.match(/暴击(?:阈值|范围)?\s*(\d{2})/);
    if (critM) bonus.critMin = Math.max(15, Math.min(20, parseInt(critM[1], 10)));
    const flatDmgM = effect.match(/(?:基础伤害|额外伤害|伤害)\s*\+(\d+)(?!\s*[dD])/);
    if (flatDmgM) bonus.flatDmg = parseInt(flatDmgM[1], 10);
    const extraDice = [...effect.matchAll(/\+?\s*(\d*[dD]\d+)/g)].map(m => m[1]);
    if (extraDice.length) bonus.extraDice = extraDice.join('+');
    const elem = inferElem(name + ' ' + effect);
    if (elem !== 'phys') bonus.elem = elem;

    return { slot, name, effect, alreadyApplied, bonus };
  }

  function parseEquipText(text) {
    return String(text || '').split('\n').map(parseCustomEquipLine).filter(Boolean);
  }

  function formatEquipsToText(list) {
    return (list || []).map(e => `${e.slot || '装备'} | ${e.name} | ${e.effect || ''}`.trim()).join('\n');
  }

  // ── 2.2 自定义技能/招式格式解析器 ──
  // 兼容：
  //   A. 自定义简写：招式名 | 力量 | +6 | 2d8+5 | SP6 | 连击2 火焰
  //   B. 世界书原生：红焰斩 | 近战/力量+火 | +10 | 2d8+5挥砍+2d6火焰 | SP3，燃烧1轮
  function parseCustomSkillLine(rawLine, attrs) {
    const line = String(rawLine || '').replace(/^\s*[-*•]\s*/, '').trim();
    if (!line || /^#|^\/\//.test(line)) return null;
    const parts = line.split(/[|｜]/).map(s => s.trim());
    const name = parts[0] || '自定义招式';
    const col1 = parts[1] || '';
    const col2 = parts[2] || '';
    const col3 = parts[3] || '';
    const rest = parts.slice(4).join(' | ');
    const fullText = parts.slice(1).join(' ');

    const attr = inferAttr(col1 + ' ' + rest, attrs);
    const auto = /自动|必中|无视闪避/.test(col2 + ' ' + rest + ' ' + col1);
    const hitM = (col2.match(/[+-]?\d+/) || fullText.match(/命中\s*([+-]?\d+)/));
    const hit = hitM ? parseInt(hitM[1] ?? hitM[0], 10) : 4;

    const diceSource = col3 || fullText;
    const diceTokens = [...diceSource.matchAll(/(\d*[dD]\d+(?:\s*[+-]\s*\d+)?)/g)].map(m => m[1].replace(/\s+/g, ''));
    const isHeal = /治疗|治愈|恢复|回血/.test(name + ' ' + col1 + ' ' + rest);
    const dice = diceTokens.length ? diceTokens.join('+') : (isHeal ? '3d8+4' : '2d6+3');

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
    else if (/锥形|半径|群体|范围|全体|全员|横扫|直线/.test(fullText + name)) aoe = 2;

    const critM = fullText.match(/暴击(?:范围|阈值)?\s*(\d{2})/);
    const critMin = critM ? Math.max(15, Math.min(20, parseInt(critM[1], 10))) : 20;
    const isUltimate = /奥义|权能|大招|限1次|每场1次/.test(name + ' ' + fullText);
    const elem = inferElem(name + ' ' + fullText);

    return {
      name: name.slice(0, 28),
      type: col1 || (isHeal ? '治疗' : '自定义'),
      attr,
      hit,
      dice,
      cost,
      hits,
      aoe,
      auto,
      critMin,
      elem,
      isHeal,
      healDice: isHeal ? dice : '',
      isUltimate,
      eff: rest || col1,
    };
  }

  function parseSkillsText(text, attrs) {
    return String(text || '').split('\n').map(l => parseCustomSkillLine(l, attrs)).filter(Boolean);
  }

  function formatSkillToLine(a) {
    const costStr = [a.cost?.SP ? `SP${a.cost.SP}` : '', a.cost?.MP ? `MP${a.cost.MP}` : ''].filter(Boolean).join(' ') || '无消耗';
    const tags = [];
    if (a.hits && a.hits > 1) tags.push(`连击${a.hits}`);
    if (a.aoe && a.aoe > 1) tags.push(`群体${a.aoe}`);
    if (a.auto) tags.push('必中');
    if (a.critMin && a.critMin < 20) tags.push(`暴击${a.critMin}`);
    if (a.isHeal) tags.push('治疗');
    if (a.isUltimate) tags.push('奥义');
    if (a.elem && a.elem !== 'phys') tags.push((ELEM_META[a.elem] || {}).name || '');
    return `${a.name} | ${a.attr || '力量'} | ${a.auto ? '自动' : ((a.hit >= 0 ? '+' : '') + (a.hit || 0))} | ${a.dice || '1d8+2'} | ${costStr}${tags.length ? ' | ' + tags.join(' ') : ''}`;
  }

  function formatSkillsToText(list) {
    return (list || []).map(formatSkillToLine).join('\n');
  }

  // ── 2.3 酒馆真实存档 stat_data 读取与主角/同伴自动识别器 ──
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

  /** 将 stat_data 装备栏对象（5 槽位：{头部,颈部,躯干,腿部,双手}）转为自定义装备列表 */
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
      }
      if (item['描述']) parts.push(String(item['描述']).trim());
      if (item['特别机制']) parts.push(String(item['特别机制']).trim());
      if (markAlreadyApplied) parts.push('[已计入基础]');
      const parsed = parseCustomEquipLine(`${slot} | ${itemName} | ${parts.join(', ')}`);
      if (parsed) out.push(parsed);
    }
    return out;
  }

  /** 将技能/魔法/神术/奥义/权能字典转为可实战招式数组 */
  function extractSkillsFromDict(dict, kindLabel, attrs, rankHit) {
    const out = [];
    if (!dict || typeof dict !== 'object') return out;
    for (const [skName, val] of Object.entries(dict)) {
      if (!skName) continue;
      const desc = typeof val === 'string' ? val : String((val && (val['描述'] || val['效果'])) || '');
      const lv = (val && Number(val['等级'])) || 0;
      const mpCost = (val && Number(val['消耗MP'] || val['MP消耗'])) || 0;
      const spCost = (val && Number(val['消耗SP'] || val['SP消耗'])) || 0;
      const extraCost = [spCost ? `SP${spCost}` : '', mpCost ? `MP${mpCost}` : ''].filter(Boolean).join(' ');
      const fullDesc = `${kindLabel} ${extraCost} ${desc}`.trim();
      // 只把带有伤害骰/治疗/主动战斗意味或奥义/魔法/神术的条目转成战斗招式
      const hasDice = /\d*[dD]\d+/.test(desc);
      const isActiveKind = /魔法|神术|奥义|武技|攻击|权能/.test(kindLabel) || /伤害|攻击|斩|刺|射|爆|轰|吐息|治疗|恢复|治愈/.test(skName + desc);
      if (!hasDice && !isActiveKind) continue;

      let fallbackDice = '2d6+3';
      if (kindLabel === '奥义') fallbackDice = '5d10+8';
      else if (kindLabel === '权能') fallbackDice = '6d10+10';
      else if (lv >= 4) fallbackDice = '3d8+5';
      else if (lv >= 2) fallbackDice = '2d8+4';

      const diceM = [...desc.matchAll(/(\d*[dD]\d+(?:\s*[+-]\s*\d+)?)/g)].map(m => m[1].replace(/\s+/g, ''));
      const diceExpr = diceM.length ? diceM.join('+') : fallbackDice;
      const attr = inferAttr(`${kindLabel} ${skName} ${desc}`, attrs);
      const parsed = parseCustomSkillLine(`${skName} | ${attr} | +${rankHit} | ${diceExpr} | ${fullDesc}`, attrs);
      if (parsed) out.push(parsed);
    }
    return out;
  }

  /** 将完整 stat_data 解析为主角 + 全部同伴/契约兽/召唤物的可战斗单位列表 */
  function importUnitsFromStatData(sd) {
    const imported = [];
    if (!sd || typeof sd !== 'object') return imported;

    // 1. 解析主角
    if (sd['主角'] && typeof sd['主角'] === 'object') {
      const mc = sd['主角'];
      const info = mc['基础信息'] || {};
      const st = mc['基础状态'] || {};
      const assets = mc['资产与能力'] || {};
      let heroName = String(info['姓名'] || '').trim();
      if (!heroName) {
        try { if (typeof getCurrentPersonaName === 'function') heroName = getCurrentPersonaName() || ''; } catch (_e) {}
      }
      if (!heroName) heroName = '主角';
      const rank = getRankInfo(mc['等阶'] || '普通').name;
      const rk = RANK_TABLE[rank];
      const lv = Math.max(1, Number(st['总等级'] || 1));
      const attrs = {};
      for (const ak of ATTR_LIST) attrs[ak] = Number((mc['基础属性'] && mc['基础属性'][ak]) ?? 10) || 10;
      const hp = Math.max(1, Number(st['HP']?.['最大'] || st['HP']?.['当前'] || (20 + lv * 10)));
      const mp = Math.max(0, Number(st['MP']?.['最大'] || st['MP']?.['当前'] || 0));
      const sp = Math.max(0, Number(st['SP']?.['最大'] || st['SP']?.['当前'] || 0));
      const def = Math.max(5, Number(mc['防御值'] || (10 + attrMod(attrs.敏捷))));
      const equips = extractEquipsFromSlotObj(assets['装备栏'] || mc['装备栏'], true);
      const rankHit = Math.max(2, rk.bonus + Math.floor(lv / 2));
      const attacks = [
        ...extractSkillsFromDict(assets['角色技能'], '武技', attrs, rankHit),
        ...extractSkillsFromDict(assets['魔法栏'], '魔法', attrs, rankHit),
        ...extractSkillsFromDict(assets['神术栏'], '神术', attrs, rankHit),
        ...extractSkillsFromDict(assets['奥义'], '奥义', attrs, rankHit + 2),
        ...extractSkillsFromDict(assets['权能'], '权能', attrs, rankHit + 3),
      ];
      if (!attacks.length) {
        const mainAttr = inferAttr('', attrs);
        attacks.push(parseCustomSkillLine(`武器普攻 | ${mainAttr} | +${rankHit} | 1d10+${Math.max(1, attrMod(attrs[mainAttr]))} | 无消耗`, attrs));
      }
      imported.push({
        sourceTag: '存档·主角',
        name: heroName,
        race: String(info['种族'] || '人类'),
        title: `主角 · ${Object.keys(st['职业信息'] || {}).join('/') || '冒险者'}`,
        rank, lv, hp, mp, sp, def, init: attrMod(attrs.敏捷), regen: 0,
        attrs, equips, attacks,
      });
    }

    // 2. 解析同伴 / 契约兽 / 召唤物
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
        const hp = Math.max(1, Number(hpObj['最大'] || hpObj['当前'] || (typeof hpObj === 'number' ? hpObj : 60)));
        const mp = Math.max(0, Number(mpObj['最大'] || mpObj['当前'] || (typeof mpObj === 'number' ? mpObj : 0)));
        const sp = Math.max(0, Number(spObj['最大'] || spObj['当前'] || (typeof spObj === 'number' ? spObj : 0)));
        const def = Math.max(5, Number(cObj['防御值'] || (10 + attrMod(attrs.敏捷))));
        const equips = extractEquipsFromSlotObj(cObj['装备栏'], true);
        const rankHit = Math.max(2, rk.bonus + Math.floor(lv / 2));
        const attacks = [
          ...extractSkillsFromDict(cObj['技能'] || cObj['角色技能'], '技能', attrs, rankHit),
          ...extractSkillsFromDict(cObj['魔法栏'], '魔法', attrs, rankHit),
          ...extractSkillsFromDict(cObj['神术栏'], '神术', attrs, rankHit),
          ...extractSkillsFromDict(cObj['奥义'], '奥义', attrs, rankHit + 2),
          ...extractSkillsFromDict(cObj['权能'], '权能', attrs, rankHit + 3),
        ];
        // 若世界书同角色存在原生招式且存档技能为空，自动用世界书招式兜底补全
        if (!attacks.length) {
          const wbHit = DB.roster.find(r => r.name === cName || r.name.startsWith(cName) || cName.startsWith(r.name));
          if (wbHit && wbHit.attacks && wbHit.attacks.length) {
            attacks.push(...wbHit.attacks.map(a => ({ ...a, cost: { ...(a.cost || {}) } })));
          } else {
            const mainAttr = inferAttr(String(cObj['身份'] || ''), attrs);
            attacks.push(parseCustomSkillLine(`标准攻击 | ${mainAttr} | +${rankHit} | 2d6+${Math.max(1, attrMod(attrs[mainAttr]))} | 无消耗`, attrs));
          }
        }
        imported.push({
          sourceTag: tag,
          name: cName,
          race: String(cObj['种族'] || '未知'),
          title: String(cObj['身份'] || grpKey),
          rank, lv, hp, mp, sp, def, init: attrMod(attrs.敏捷), regen: 0,
          attrs, equips, attacks,
        });
      }
    }
    return imported;
  }

  /** 将角色模板 + 自定义装备列表合成实战快照 */
  function buildUnitSnapshot(unit) {
    const attrs = Object.assign({ 力量: 10, 敏捷: 10, 体质: 10, 智力: 10, 感知: 10, 魅力: 10 }, unit.attrs || {});
    let hp = Number(unit.hp) || 60;
    let mp = Number(unit.mp) || 0;
    let sp = Number(unit.sp) || 0;
    let def = Number(unit.def) || 12;
    let init = Number(unit.init) || attrMod(attrs.敏捷);
    let regen = Number(unit.regen) || 0;
    let eqHit = 0;
    let eqFlatDmg = 0;
    let eqCritMin = 20;
    const eqExtraDice = [];
    let eqElem = null;

    for (const eq of (unit.equips || [])) {
      const b = eq.bonus || {};
      // 仅对未标记「已计入基础」的装备叠加基础面板数值，防止同步存档时重复叠加防御/属性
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
    const attacks = (unit.attacks || []).map(a => {
      let dice = a.dice || '1d8+2';
      if (!a.isHeal) {
        if (eqFlatDmg) dice += `+${eqFlatDmg}`;
        if (eqExtraDice.length) dice += '+' + eqExtraDice.join('+');
      }
      return {
        ...a,
        hit: (Number(a.hit) || 0) + eqHit,
        dice,
        critMin: Math.min(a.critMin || 20, eqCritMin),
        elem: a.elem && a.elem !== 'phys' ? a.elem : (eqElem || a.elem || 'phys'),
      };
    });
    if (!attacks.some(a => !a.isHeal)) {
      attacks.push({ name: '基础打击', type: '物理', attr: '力量', hit: 3 + eqHit, dice: '1d8+2', cost: {}, hits: 1, aoe: 1, auto: false, critMin: eqCritMin, elem: eqElem || 'phys', isHeal: false });
    }

    return {
      uid: unit.uid,
      name: unit.name,
      side: unit.side,
      rank: rk.name,
      rankInfo: rk,
      lv: Number(unit.lv) || 1,
      race: unit.race || '人类',
      title: unit.title || '',
      hp, maxHp: hp,
      mp, maxMp: mp,
      sp, maxSp: sp,
      def,
      init,
      regen,
      attrs,
      attacks,
      ultUsed: false,
      stats: { dmgDealt: 0, dmgTaken: 0, healed: 0, hits: 0, misses: 0, crits: 0 },
    };
  }

  /** 确定性单场战斗模拟（线上 3.9 同源规则 + battle_sim.mjs 逻辑） */
  function simulateSingleBattle(sideAUnits, sideBUnits, options = {}) {
    const seed = options.seed || 1;
    const maxRounds = options.maxRounds || 30;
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
      const total = d20 + agiMod + u.rankInfo.bonus + (u.init - agiMod);
      return { u, d20, total };
    }).sort((a, b) => b.total - a.total || b.u.attrs.敏捷 - a.u.attrs.敏捷);

    if (recordLog) {
      events.push({
        type: 'init',
        round: 0,
        order: initOrder.map(x => ({ uid: x.u.uid, name: x.u.name, side: x.u.side, total: x.total, d20: x.d20 })),
      });
    }

    const aliveOf = (side) => (side === 'A' ? teamA : teamB).filter(u => u.hp > 0);
    let round = 0;
    let totalHits = 0, totalMisses = 0, totalCrits = 0;

    while (round < maxRounds && aliveOf('A').length > 0 && aliveOf('B').length > 0) {
      round++;
      if (recordLog) events.push({ type: 'round_start', round });

      for (const { u } of initOrder) {
        if (u.hp <= 0) continue;
        const allies = aliveOf(u.side);
        const foes = aliveOf(u.side === 'A' ? 'B' : 'A');
        if (!foes.length) break;

        if (u.regen > 0 && u.hp < u.maxHp) {
          const oldHp = u.hp;
          u.hp = Math.min(u.maxHp, u.hp + u.regen);
          u.stats.healed += (u.hp - oldHp);
          if (recordLog) {
            events.push({ type: 'regen', round, actorUid: u.uid, actorName: u.name, side: u.side, amount: u.hp - oldHp, hp: u.hp, maxHp: u.maxHp });
          }
        }

        const usable = u.attacks.filter(a => {
          if (a.isUltimate && u.ultUsed) return false;
          return (a.cost?.MP || 0) <= u.mp && (a.cost?.SP || 0) <= u.sp;
        });
        if (!usable.length) continue;

        const injured = allies.filter(a => a.hp / a.maxHp < 0.55).sort((a, b) => (a.hp / a.maxHp) - (b.hp / b.maxHp));
        const healSkills = usable.filter(a => a.isHeal);
        if (injured.length && healSkills.length) {
          const hSkill = healSkills[0];
          const mpC = hSkill.cost?.MP || 0;
          const spC = hSkill.cost?.SP || 0;
          u.mp = Math.max(0, u.mp - mpC);
          u.sp = Math.max(0, u.sp - spC);
          const targets = hSkill.aoe > 1 ? injured.slice(0, hSkill.aoe) : [injured[0]];
          for (const t of targets) {
            const rolled = rollDiceExpr(hSkill.healDice || hSkill.dice, false, rng);
            const healAmt = Math.max(1, rolled.total + attrMod(u.attrs.感知));
            const oldHp = t.hp;
            t.hp = Math.min(t.maxHp, t.hp + healAmt);
            u.stats.healed += (t.hp - oldHp);
            if (recordLog) {
              events.push({
                type: 'heal', round, actorUid: u.uid, actorName: u.name, actorSide: u.side,
                targetUid: t.uid, targetName: t.name, targetSide: t.side,
                skill: hSkill.name, elem: 'holy', costMp: mpC, costSp: spC,
                amount: t.hp - oldHp, detail: rolled.detail,
                actorMp: u.mp, actorSp: u.sp, targetHp: t.hp, targetMaxHp: t.maxHp,
              });
            }
          }
          continue;
        }

        const atkSkills = usable.filter(a => !a.isHeal);
        if (!atkSkills.length) continue;
        const atk = atkSkills.sort((a, b) => (diceAvg(b.dice) * (b.hits || 1) * Math.min(foes.length, b.aoe || 1)) - (diceAvg(a.dice) * (a.hits || 1) * Math.min(foes.length, a.aoe || 1)))[0];

        if (atk.isUltimate) u.ultUsed = true;
        const mpC = atk.cost?.MP || 0;
        const spC = atk.cost?.SP || 0;
        u.mp = Math.max(0, u.mp - mpC);
        u.sp = Math.max(0, u.sp - spC);

        const sortedFoes = [...foes].sort((a, b) => policy === 'first' ? 0 : policy === 'highestHp' ? b.hp - a.hp : a.hp - b.hp);
        const targets = (atk.aoe && atk.aoe > 1) ? sortedFoes.slice(0, atk.aoe) : [sortedFoes[0]];

        for (const t of targets) {
          const hits = atk.hits || 1;
          for (let k = 0; k < hits && t.hp > 0; k++) {
            const statKey = atk.attr || '力量';
            const sMod = attrMod(u.attrs[statKey]);
            let d20 = 20, hitTotal = 99, isHit = true, isCrit = false, isFumble = false;

            if (!atk.auto) {
              d20 = Math.floor(rng() * 20) + 1;
              hitTotal = d20 + sMod + u.rankInfo.bonus + (atk.hit || 0);
              isFumble = d20 === 1;
              isCrit = d20 >= (atk.critMin || 20);
              isHit = !isFumble && (isCrit || hitTotal >= t.def);
            }

            if (!isHit) {
              u.stats.misses++;
              totalMisses++;
              if (recordLog) {
                events.push({
                  type: 'attack', round, actorUid: u.uid, actorName: u.name, actorSide: u.side,
                  targetUid: t.uid, targetName: t.name, targetSide: t.side,
                  skill: atk.name, elem: atk.elem || 'phys', auto: false,
                  d20, sMod, rankBonus: u.rankInfo.bonus, hitBonus: atk.hit || 0, hitTotal, dc: t.def,
                  isHit: false, isCrit: false, isFumble, dmg: 0, detail: '',
                  costMp: k === 0 ? mpC : 0, costSp: k === 0 ? spC : 0,
                  actorMp: u.mp, actorSp: u.sp, targetHp: t.hp, targetMaxHp: t.maxHp, defeated: false,
                });
              }
              continue;
            }

            u.stats.hits++;
            totalHits++;
            if (isCrit) { u.stats.crits++; totalCrits++; }

            const rolled = rollDiceExpr(atk.dice, isCrit, rng);
            const finalDmg = Math.max(1, Math.round(rolled.total * u.rankInfo.mult));
            const oldHp = t.hp;
            t.hp = Math.max(0, t.hp - finalDmg);
            u.stats.dmgDealt += finalDmg;
            t.stats.dmgTaken += finalDmg;

            if (recordLog) {
              events.push({
                type: 'attack', round, actorUid: u.uid, actorName: u.name, actorSide: u.side,
                targetUid: t.uid, targetName: t.name, targetSide: t.side,
                skill: atk.name, elem: atk.elem || 'phys', auto: !!atk.auto,
                d20, sMod, rankBonus: u.rankInfo.bonus, hitBonus: atk.hit || 0, hitTotal, dc: t.def,
                isHit: true, isCrit, isFumble: false, dmg: finalDmg, rawRoll: rolled.total,
                mult: u.rankInfo.mult, detail: rolled.detail,
                costMp: k === 0 ? mpC : 0, costSp: k === 0 ? spC : 0,
                actorMp: u.mp, actorSp: u.sp, oldHp, targetHp: t.hp, targetMaxHp: t.maxHp,
                defeated: t.hp <= 0,
              });
            }
          }
        }
      }
    }

    const aAlive = aliveOf('A');
    const bAlive = aliveOf('B');
    const winner = aAlive.length && !bAlive.length ? 'A' : bAlive.length && !aAlive.length ? 'B' : 'draw';
    const aHpPct = teamA.reduce((s, u) => s + u.hp, 0) / Math.max(1, teamA.reduce((s, u) => s + u.maxHp, 0));
    const bHpPct = teamB.reduce((s, u) => s + u.hp, 0) / Math.max(1, teamB.reduce((s, u) => s + u.maxHp, 0));
    const aDmg = teamA.reduce((s, u) => s + u.stats.dmgDealt, 0);
    const bDmg = teamB.reduce((s, u) => s + u.stats.dmgDealt, 0);

    return {
      winner, round, aAlive: aAlive.length, bAlive: bAlive.length,
      aHpPct, bHpPct, aDmg, bDmg, totalHits, totalMisses, totalCrits,
      teamA, teamB, events,
    };
  }

  /** 蒙特卡洛批量平衡仿真 */
  function runMonteCarlo(sideAUnits, sideBUnits, opts = {}) {
    const runs = Math.min(5000, Math.max(10, Number(opts.runs) || 500));
    const seed0 = Number(opts.seed) || 1;
    const t0 = performance.now();
    const stat = {
      A: 0, B: 0, draw: 0,
      roundsSum: 0, minRound: 999, maxRound: 0,
      aSurvSum: 0, bSurvSum: 0, aHpPctSum: 0, bHpPctSum: 0,
      aDprSum: 0, bDprSum: 0, hits: 0, misses: 0, crits: 0,
      roundBuckets: {},
    };
    for (let i = 0; i < runs; i++) {
      const r = simulateSingleBattle(sideAUnits, sideBUnits, {
        seed: seed0 + i * 7919,
        maxRounds: opts.maxRounds || 30,
        targetPolicy: opts.targetPolicy || 'lowestHp',
        recordLog: false,
      });
      stat[r.winner]++;
      stat.roundsSum += r.round;
      if (r.round < stat.minRound) stat.minRound = r.round;
      if (r.round > stat.maxRound) stat.maxRound = r.round;
      const bKey = r.round <= 3 ? '1-3轮' : r.round <= 6 ? '4-6轮' : r.round <= 10 ? '7-10轮' : r.round <= 15 ? '11-15轮' : '16+轮';
      stat.roundBuckets[bKey] = (stat.roundBuckets[bKey] || 0) + 1;
      if (r.winner === 'A') { stat.aSurvSum += r.aAlive; stat.aHpPctSum += r.aHpPct; }
      if (r.winner === 'B') { stat.bSurvSum += r.bAlive; stat.bHpPctSum += r.bHpPct; }
      stat.aDprSum += r.aDmg / Math.max(1, r.round);
      stat.bDprSum += r.bDmg / Math.max(1, r.round);
      stat.hits += r.totalHits;
      stat.misses += r.totalMisses;
      stat.crits += r.totalCrits;
    }
    const aRate = +(stat.A / runs * 100).toFixed(1);
    const bRate = +(stat.B / runs * 100).toFixed(1);
    const dRate = +(stat.draw / runs * 100).toFixed(1);
    const diff = Math.abs(aRate - bRate);
    let verdict = '黄金平衡 · 势均力敌';
    if (diff >= 60) verdict = aRate > bRate ? '甲阵营绝对碾压' : '乙阵营绝对碾压';
    else if (diff >= 30) verdict = aRate > bRate ? '甲阵营显著占优' : '乙阵营显著占优';
    else if (diff >= 12) verdict = aRate > bRate ? '甲阵营小幅领先' : '乙阵营小幅领先';

    return {
      runs,
      ms: Math.max(1, Math.round(performance.now() - t0)),
      aRate, bRate, dRate,
      avgRounds: +(stat.roundsSum / runs).toFixed(2),
      minRound: stat.minRound === 999 ? 0 : stat.minRound,
      maxRound: stat.maxRound,
      aAvgSurv: stat.A ? +(stat.aSurvSum / stat.A).toFixed(2) : 0,
      bAvgSurv: stat.B ? +(stat.bSurvSum / stat.B).toFixed(2) : 0,
      aWinHpPct: stat.A ? Math.round(stat.aHpPctSum / stat.A * 100) : 0,
      bWinHpPct: stat.B ? Math.round(stat.bHpPctSum / stat.B * 100) : 0,
      aDpr: +(stat.aDprSum / runs).toFixed(1),
      bDpr: +(stat.bDprSum / runs).toFixed(1),
      hitRate: (stat.hits + stat.misses) ? +(stat.hits / (stat.hits + stat.misses) * 100).toFixed(1) : 100,
      critRate: stat.hits ? +(stat.crits / stat.hits * 100).toFixed(1) : 0,
      roundBuckets: stat.roundBuckets,
      verdict,
    };
  }

  try {
    const api = {
      DB,
      simulateSingleBattle,
      runMonteCarlo,
      buildUnitSnapshot,
      parseCustomEquipLine,
      parseEquipText,
      parseCustomSkillLine,
      parseSkillsText,
      importUnitsFromStatData,
    };
    window.__ISERIA_PVE_ENGINE__ = api;
    pwin.__ISERIA_PVE_ENGINE__ = api;
  } catch (_e) {}

  // ── 3. 破损羊皮纸卷轴 + 典籍烫金微圆角铭牌 CSS ──
  const CSS = `
#arx-fab{
  position:fixed; right:20px; bottom:86px; z-index:99988;
  width:56px; height:56px; cursor:pointer; user-select:none;
  display:flex; align-items:center; justify-content:center;
  filter:drop-shadow(0 6px 14px rgba(38,10,8,.58));
  transition:transform .22s ease, filter .22s ease;
}
#arx-fab:hover{ transform:scale(1.09) rotate(-4deg); filter:drop-shadow(0 8px 18px rgba(120,18,14,.7)); }
#arx-fab svg{ width:56px; height:56px; display:block; }

#arx-backdrop{
  position:fixed; inset:0; z-index:99992; display:none;
  align-items:center; justify-content:center;
  background:radial-gradient(circle at center, rgba(24,15,8,.76) 0%, rgba(10,6,3,.90) 100%);
  backdrop-filter:blur(3px);
  font-family:"Noto Serif SC","Songti SC","STKaiti","KaiTi",serif;
  color:#2d1f11;
}
#arx-backdrop.open{ display:flex; }

#arx-scroll-wrap{
  position:relative; width:min(1380px, 96vw); height:min(890px, 93vh);
  display:flex; align-items:stretch; justify-content:center;
  transform-origin:center center;
  animation:arxUnroll .58s cubic-bezier(.22,.82,.26,1) forwards;
}
@keyframes arxUnroll{
  0%  { transform:scaleX(.06) scaleY(.94); opacity:.25; }
  45% { transform:scaleX(.62) scaleY(1.01); opacity:.92; }
  100%{ transform:scaleX(1) scaleY(1); opacity:1; }
}

/* 左右深胡桃木卷轴轴杆 */
.arx-roller{
  flex:0 0 26px; position:relative; z-index:5;
  background:linear-gradient(90deg, #251509 0%, #5e3819 32%, #7c4c24 52%, #3d230e 84%, #1a0e06 100%);
  border-left:1px solid #160c04; border-right:1px solid #160c04;
  box-shadow:0 0 24px rgba(0,0,0,.72), inset 0 0 8px rgba(255,212,138,.18);
}
.arx-roller::before, .arx-roller::after{
  content:""; position:absolute; left:-5px; right:-5px; height:22px;
  background:linear-gradient(90deg, #5c3f14, #d4a84c 35%, #f2d58a 52%, #8e641d 82%, #4a310e);
  border:1px solid #2b1a07; border-radius:4px;
  box-shadow:0 3px 8px rgba(0,0,0,.55);
}
.arx-roller::before{ top:-14px; }
.arx-roller::after{ bottom:-14px; }

/* 破损锯齿羊皮纸画布 */
#arx-parchment{
  flex:1 1 auto; min-width:0; position:relative; display:flex; flex-direction:column;
  background:
    radial-gradient(ellipse at 12% 14%, rgba(164,116,56,.22) 0%, transparent 45%),
    radial-gradient(ellipse at 88% 82%, rgba(132,78,34,.26) 0%, transparent 48%),
    radial-gradient(ellipse at 50% 50%, #f3e6c8 0%, #e7d4aa 68%, #cfb47e 100%);
  box-shadow:inset 0 0 72px rgba(92,54,18,.52), inset 0 0 18px rgba(56,28,8,.42);
  clip-path:polygon(
    0% 1.2%, 3% 0.3%, 7% 1.4%, 13% 0.4%, 21% 1.1%, 30% 0.2%, 41% 1.0%, 50% 0.3%,
    62% 1.3%, 73% 0.4%, 84% 1.2%, 93% 0.3%, 100% 1.1%,
    100% 98.7%, 95% 99.6%, 87% 98.5%, 77% 99.5%, 66% 98.8%, 55% 99.7%, 44% 98.6%,
    33% 99.6%, 22% 98.8%, 12% 99.5%, 5% 98.6%, 0% 99.2%
  );
  overflow:hidden;
}
#arx-parchment::before{
  content:""; position:absolute; inset:0; pointer-events:none; z-index:1;
  background:
    linear-gradient(90deg, transparent 49.8%, rgba(92,58,24,.10) 50%, transparent 50.2%),
    linear-gradient(180deg, transparent 49.7%, rgba(92,58,24,.08) 50%, transparent 50.3%);
}
#arx-parchment > *{ position:relative; z-index:2; }
#arx-parchment *{ box-sizing:border-box; }

#arx-header{
  flex:0 0 auto; display:flex; align-items:center; gap:10px; padding:12px 20px 10px;
  border-bottom:2px double #7c562c;
  background:linear-gradient(180deg, rgba(112,72,28,.16), rgba(112,72,28,.03));
  flex-wrap:wrap;
}
.arx-seal-mini{
  width:34px; height:34px; flex:0 0 34px; display:flex; align-items:center; justify-content:center;
  background:radial-gradient(circle at 35% 32%, #c9382c, #7c1812 72%, #4a0c08);
  color:#f7dfb0; font-size:16px; font-weight:700;
  clip-path:polygon(18% 4%, 42% 0%, 66% 3%, 88% 12%, 98% 36%, 95% 65%, 86% 88%, 62% 98%, 35% 95%, 11% 86%, 2% 60%, 5% 28%);
  box-shadow:0 2px 6px rgba(42,8,4,.45);
}
#arx-title{ font-size:18px; font-weight:800; letter-spacing:2.5px; color:#3b200c; }
#arx-title small{ display:block; font-size:11px; letter-spacing:1px; color:#73512c; font-weight:400; margin-top:1px; }
#arx-presets{ display:flex; gap:6px; flex-wrap:wrap; margin-left:auto; align-items:center; }

/* 典籍烫金微圆角铭牌按钮（完整双线边框，无断裂缺口） */
.arx-btn{
  cursor:pointer; font-family:inherit; font-size:12px; font-weight:700; letter-spacing:1px;
  padding:5px 12px; color:#3d230c;
  border:1px solid #7d592e; border-radius:3px;
  background:linear-gradient(180deg, #faf0d8 0%, #ead5a8 58%, #dec289 100%);
  box-shadow:inset 0 1px 0 rgba(255,250,235,.85), inset 0 0 0 1px rgba(180,136,68,.28), 0 2px 0 rgba(78,48,18,.34);
  transition:filter .15s, transform .08s, box-shadow .15s;
}
.arx-btn:hover{ filter:brightness(1.05); border-color:#5f3f19; }
.arx-btn:active{ transform:translateY(1px); box-shadow:inset 0 1px 2px rgba(64,34,10,.35); }
.arx-btn.primary{
  color:#fdf3dc; border-color:#5a130c;
  background:linear-gradient(180deg, #bd392a 0%, #8e1f16 62%, #6d150e 100%);
  box-shadow:inset 0 1px 0 rgba(255,196,170,.35), inset 0 0 0 1px rgba(242,196,112,.28), 0 2px 0 rgba(48,8,5,.48);
}
.arx-btn.gold{
  color:#2b1805; border-color:#7d5414;
  background:linear-gradient(180deg, #f3dc98 0%, #d4a644 62%, #b98728 100%);
  box-shadow:inset 0 1px 0 rgba(255,248,215,.72), inset 0 0 0 1px rgba(122,78,16,.24), 0 2px 0 rgba(72,44,10,.38);
}
.arx-btn.jade{
  color:#eef8f0; border-color:#1f4e32;
  background:linear-gradient(180deg, #3a7d52 0%, #265c3a 65%, #1c472c 100%);
  box-shadow:inset 0 1px 0 rgba(190,240,205,.35), 0 2px 0 rgba(16,42,24,.42);
}
.arx-btn.sm{ padding:3px 9px; font-size:11px; }

#arx-body{
  flex:1 1 auto; min-height:0; display:grid;
  grid-template-columns:290px 1fr 300px;
  gap:12px; padding:10px 18px 14px; overflow:hidden;
}
.arx-col{
  display:flex; flex-direction:column; min-height:0; overflow:hidden;
  border:1px solid rgba(114,78,38,.48);
  background:rgba(248,238,214,.46);
  box-shadow:inset 0 0 18px rgba(112,72,28,.12);
}
.arx-col-head{
  flex:0 0 auto; display:flex; align-items:center; justify-content:space-between; gap:4px;
  padding:7px 10px; border-bottom:1.5px solid #8a6234;
  background:linear-gradient(90deg, rgba(138,98,52,.18), rgba(138,98,52,.05));
  font-weight:800; font-size:12.5px; letter-spacing:1.5px; color:#3e220d;
}
.arx-col-body{ flex:1 1 auto; min-height:0; overflow-y:auto; padding:8px; display:flex; flex-direction:column; gap:7px; }
.arx-col-body::-webkit-scrollbar{ width:6px; }
.arx-col-body::-webkit-scrollbar-thumb{ background:rgba(122,82,38,.45); }

.arx-unit-card{
  position:relative; padding:8px 9px;
  border:1px solid #8c6638; border-left:4px solid #8c261c;
  background:linear-gradient(135deg, rgba(252,244,224,.92), rgba(235,216,178,.80));
  box-shadow:2px 2px 0 rgba(72,44,16,.16);
}
.arx-unit-card.side-b{ border-left-color:#294e6e; }
.arx-unit-top{ display:flex; align-items:center; justify-content:space-between; gap:6px; }
.arx-unit-name{ font-weight:800; font-size:13px; color:#2b1708; }
.arx-rank-stamp{ font-size:10px; font-weight:800; padding:1px 6px; color:#fdf5e2; border-radius:2px; letter-spacing:.5px; }
.arx-unit-meta{ font-size:11px; color:#6b4b28; margin-top:3px; line-height:1.45; }
.arx-unit-eq{ font-size:10.5px; color:#5a3d1e; margin-top:3px; border-top:1px dashed rgba(122,82,38,.35); padding-top:3px; }
.arx-unit-ops{ display:flex; gap:5px; margin-top:6px; }

#arx-center{ display:flex; flex-direction:column; min-height:0; gap:8px; overflow:hidden; }
#arx-stage{
  flex:0 0 245px; position:relative; overflow:hidden;
  border:2px double #7a5228;
  background:radial-gradient(circle at 50% 48%, rgba(255,246,222,.72) 0%, rgba(220,194,144,.64) 68%, rgba(168,128,74,.52) 100%);
  box-shadow:inset 0 0 36px rgba(96,58,18,.34);
  display:flex; flex-direction:column; justify-content:space-between; padding:10px 14px;
}
#arx-stage.shake{ animation:arxShake .26s linear; }
@keyframes arxShake{
  0%,100%{ transform:translate(0,0); }
  25%{ transform:translate(-5px, 3px); }
  50%{ transform:translate(5px, -3px); }
  75%{ transform:translate(-3px, -2px); }
}
#arx-fx-svg{ position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:4; }
#arx-float-layer{ position:absolute; inset:0; pointer-events:none; z-index:6; overflow:hidden; }
.arx-float-num{
  position:absolute; font-weight:900; font-size:18px; letter-spacing:1px;
  text-shadow:0 1px 0 #f8ebd0, 0 2px 6px rgba(0,0,0,.45);
  animation:arxFloatUp 1.05s ease-out forwards; white-space:nowrap;
}
.arx-float-num.crit{ font-size:24px; color:#9e1410; }
.arx-float-num.miss{ font-size:14px; color:#5e4a32; font-style:italic; }
.arx-float-num.heal{ color:#1f6e38; }
@keyframes arxFloatUp{
  0%  { transform:translate(-50%, 0) scale(.85); opacity:0; }
  18% { transform:translate(-50%, -10px) scale(1.12); opacity:1; }
  100%{ transform:translate(-50%, -44px) scale(1); opacity:0; }
}

.arx-stage-top{ display:flex; align-items:center; justify-content:space-between; font-size:12px; color:#5e3c1b; z-index:3; }
.arx-fighters{ flex:1 1 auto; display:grid; grid-template-columns:1fr 64px 1fr; align-items:center; gap:8px; z-index:3; }
.arx-side-col{ display:flex; flex-direction:column; gap:6px; max-height:178px; overflow-y:auto; }
.arx-vs-emblem{ text-align:center; font-size:20px; font-weight:900; color:#8c2218; border-top:1px solid #8a6234; border-bottom:1px solid #8a6234; padding:6px 0; letter-spacing:2px; }
.arx-token{
  position:relative; padding:6px 8px; border:1px solid #7d592e; background:rgba(250,242,222,.9);
  transition:transform .16s ease, box-shadow .16s ease, opacity .25s ease;
}
.arx-token.lunge-a{ transform:translateX(22px) scale(1.04); box-shadow:0 0 12px rgba(168,38,24,.45); }
.arx-token.lunge-b{ transform:translateX(-22px) scale(1.04); box-shadow:0 0 12px rgba(42,84,132,.45); }
.arx-token.hit-flash{ background:rgba(196,46,34,.28); border-color:#9e1810; }
.arx-token.dead{ opacity:.42; filter:grayscale(.85); text-decoration:line-through; }
.arx-tok-head{ display:flex; justify-content:space-between; font-size:12px; font-weight:800; color:#2b1708; }
.arx-bar-wrap{ height:8px; background:rgba(76,48,20,.18); border:1px solid rgba(92,58,24,.45); margin-top:4px; }
.arx-bar-fill{ height:100%; transition:width .24s ease; }
.arx-bar-hp{ background:linear-gradient(90deg, #8e1f18, #c73c2e); }
.arx-bar-hp.side-b{ background:linear-gradient(90deg, #1f486e, #3673a8); }
.arx-mini-res{ display:flex; gap:8px; font-size:10px; color:#644625; margin-top:2px; }

#arx-controls{
  flex:0 0 auto; display:flex; align-items:center; gap:7px; flex-wrap:wrap;
  padding:7px 10px; border:1px solid rgba(114,78,38,.45); background:rgba(244,230,198,.66);
}
#arx-controls select, #arx-controls input{
  font-family:inherit; font-size:12px; padding:4px 7px; border-radius:2px;
  border:1px solid #8a6234; background:#fbf3df; color:#2d1a0b;
}

#arx-bottom{
  flex:1 1 auto; min-height:0; display:flex; flex-direction:column;
  border:1px solid rgba(114,78,38,.45); background:rgba(250,242,222,.62); overflow:hidden;
}
#arx-tabs{ display:flex; border-bottom:1.5px solid #8a6234; background:rgba(138,98,52,.12); }
.arx-tab{ cursor:pointer; padding:6px 14px; font-size:12px; font-weight:800; letter-spacing:1.5px; color:#6a4926; border-right:1px solid rgba(138,98,52,.35); }
.arx-tab.active{ background:#f5e8ca; color:#8c2218; border-bottom:2px solid #8c2218; margin-bottom:-1.5px; }
#arx-log-pane, #arx-mc-pane{ flex:1 1 auto; min-height:0; overflow-y:auto; padding:10px 12px; font-size:12px; line-height:1.65; }
#arx-mc-pane{ display:none; }
.arx-log-round{ margin:8px 0 4px; padding:2px 8px; font-weight:800; color:#4f2d11; letter-spacing:2px; border-left:3px solid #8a5a24; background:rgba(138,98,52,.12); }
.arx-log-row{ padding:3px 0; border-bottom:1px dotted rgba(122,82,38,.28); }
.arx-log-row.crit{ color:#8e140e; font-weight:700; }
.arx-log-row.miss{ color:#6e5a42; }
.arx-log-row.heal{ color:#1f6435; }
.arx-log-row.kill{ background:rgba(158,32,24,.10); padding:3px 6px; font-weight:800; }

.arx-mc-banner{ display:flex; align-items:center; justify-content:space-between; padding:10px 12px; border:1.5px solid #7d592e; background:rgba(246,232,200,.85); margin-bottom:10px; }
.arx-stamp-verdict{ padding:4px 10px; border:2px solid #9e1c16; color:#9e1c16; font-weight:900; font-size:13px; letter-spacing:2px; transform:rotate(-2deg); }
.arx-balance-bar{ display:flex; height:22px; border:1.5px solid #5e3c1b; margin:8px 0; overflow:hidden; }
.arx-bal-a{ background:linear-gradient(90deg, #8e1f18, #bd3a2c); color:#fff6e0; font-size:11px; font-weight:800; display:flex; align-items:center; justify-content:center; }
.arx-bal-d{ background:#9a8564; color:#fff; font-size:10px; display:flex; align-items:center; justify-content:center; }
.arx-bal-b{ background:linear-gradient(90deg, #2b5a88, #1d3f61); color:#fff6e0; font-size:11px; font-weight:800; display:flex; align-items:center; justify-content:center; }
.arx-mc-grid{ display:grid; grid-template-columns:repeat(4, 1fr); gap:8px; margin:10px 0; }
.arx-mc-stat{ padding:7px 8px; border:1px solid #8c6638; background:rgba(252,245,228,.8); text-align:center; }
.arx-mc-stat b{ display:block; font-size:16px; color:#3d1f0a; margin-top:2px; }
.arx-mc-stat span{ font-size:10.5px; color:#6b4b28; }
.arx-hist-row{ display:flex; align-items:center; gap:8px; margin:4px 0; font-size:11.5px; }
.arx-hist-lbl{ width:56px; color:#5a3b1b; }
.arx-hist-track{ flex:1; height:12px; background:rgba(114,78,38,.14); border:1px solid rgba(114,78,38,.35); }
.arx-hist-fill{ height:100%; background:linear-gradient(90deg, #5e3819, #9a6028); }

.arx-search-box{ display:flex; flex-direction:column; gap:5px; padding:8px; border-bottom:1px solid rgba(122,82,38,.35); }
.arx-search-box input, .arx-search-box select{ width:100%; padding:5px 7px; font-family:inherit; font-size:12px; border:1px solid #8a6234; border-radius:2px; background:#fbf3df; color:#2b1708; }
.arx-roster-item{ padding:6px 8px; border:1px solid rgba(122,82,38,.38); background:rgba(252,245,228,.75); display:flex; flex-direction:column; gap:3px; }
.arx-roster-item:hover{ border-color:#8c2218; background:#fcf5e1; }

/* 自由构筑编辑弹窗 & 存档导入弹窗（修复溢出，宽裕清爽） */
.arx-modal-mask{
  position:absolute; inset:0; z-index:20; display:none; align-items:center; justify-content:center;
  background:rgba(24,14,6,.68);
}
.arx-modal-mask.open{ display:flex; }
.arx-modal-box{
  width:min(820px, 94%); max-height:90%; display:flex; flex-direction:column;
  background:linear-gradient(180deg, #f7ecd0, #e6d2a6);
  border:2px double #6e4820; border-radius:3px;
  box-shadow:0 16px 44px rgba(0,0,0,.62), inset 0 0 28px rgba(116,74,28,.16);
}
.arx-ed-head{ padding:10px 16px; border-bottom:1.5px solid #8a6234; display:flex; justify-content:space-between; align-items:center; font-weight:800; font-size:15px; color:#3b1e0a; }
.arx-ed-body{ padding:12px 16px; overflow-y:auto; display:flex; flex-direction:column; gap:10px; font-size:12px; }
.arx-ed-grid{ display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:8px; }
.arx-ed-grid6{ display:grid; grid-template-columns:repeat(6, minmax(0, 1fr)); gap:6px; }
.arx-ed-field{ display:flex; flex-direction:column; gap:3px; min-width:0; }
.arx-ed-field label{ font-size:11px; color:#5e3e1c; font-weight:700; }
.arx-ed-field input, .arx-ed-field select, .arx-ed-textarea{
  width:100%; max-width:100%; padding:5px 7px; font-family:inherit; font-size:12px;
  border:1px solid #8a6234; border-radius:2px; background:#fcf6e6; color:#2b1708;
}
.arx-ed-textarea{ min-height:84px; resize:vertical; font-family:Consolas,"Noto Serif SC",monospace; line-height:1.55; }
.arx-sec-bar{ display:flex; align-items:center; justify-content:space-between; gap:8px; border-bottom:1px dashed #8a6234; padding-bottom:3px; flex-wrap:wrap; }
.arx-sec-bar b{ color:#4a2b10; font-size:12.5px; }
.arx-format-hint{ font-size:11px; color:#74512b; background:rgba(138,98,52,.10); padding:4px 8px; border-left:2.5px solid #9a6c30; }
.arx-preview-chips{ display:flex; flex-wrap:wrap; gap:5px; }
.arx-chip{ font-size:11px; padding:2px 7px; border:1px solid #8c6638; border-radius:2px; background:#f8edd2; color:#3d220b; }
.arx-ed-foot{ padding:10px 16px; border-top:1.5px solid #8a6234; display:flex; justify-content:flex-end; gap:8px; }

@media (max-width: 980px){
  #arx-body{ grid-template-columns:1fr; overflow-y:auto; }
  .arx-col{ max-height:280px; }
  .arx-roller{ display:none; }
  .arx-ed-grid{ grid-template-columns:1fr; }
  .arx-ed-grid6{ grid-template-columns:repeat(3, minmax(0, 1fr)); }
}
`;

  // ── 4. 注入样式、火漆印章悬浮钮与破损羊皮纸卷轴 DOM ──
  const styleEl = pdoc.createElement('style');
  styleEl.id = 'arx-style-v3';
  styleEl.textContent = CSS;
  pdoc.head.appendChild(styleEl);

  const fab = pdoc.createElement('div');
  fab.id = 'arx-fab';
  fab.title = '伊瑟利亚 · 破损古卷演武台 & 蒙特卡洛战力模拟器';
  fab.innerHTML = `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <radialGradient id="arxWaxG" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#d44234"/>
          <stop offset="65%" stop-color="#8c1c14"/>
          <stop offset="100%" stop-color="#4e0c08"/>
        </radialGradient>
      </defs>
      <path d="M32 3 C41 2, 50 7, 56 15 C61 23, 62 34, 58 44 C54 53, 45 60, 34 61 C23 62, 12 57, 7 48 C2 38, 3 25, 9 16 C15 7, 23 4, 32 3 Z" fill="url(#arxWaxG)" stroke="#3a0805" stroke-width="1.6"/>
      <circle cx="32" cy="32" r="21" fill="none" stroke="#f0cd86" stroke-width="1.3" stroke-dasharray="3 2" opacity=".72"/>
      <text x="32" y="40" text-anchor="middle" font-size="24" fill="#fae3b0" font-weight="bold">⚔</text>
    </svg>`;
  pdoc.body.appendChild(fab);

  const backdrop = pdoc.createElement('div');
  backdrop.id = 'arx-backdrop';
  backdrop.innerHTML = `
  <div id="arx-scroll-wrap">
    <div class="arx-roller"></div>
    <div id="arx-parchment">
      <div id="arx-header">
        <div class="arx-seal-mini">⚔</div>
        <div id="arx-title">伊瑟利亚演武古卷 · 蒙特卡洛战力司
          <small>内置世界书 ${DB.stats.totalEntities} 实体（含四传奇双形态）｜自由格式自定义装备/技能｜支持同步酒馆主角与同伴存档</small>
        </div>
        <div id="arx-presets">
          <button class="arx-btn sm jade" id="arx-sync-save" title="识别当前对话 stat_data 的主角装备栏/技能栏/等阶/等级与全部同伴">📥 同步存档队伍</button>
          <button class="arx-btn sm" data-preset="dawn_vs_dragon">拂晓余烬 vs 朽龙</button>
          <button class="arx-btn sm" data-preset="legends_post_vs_omnis">觉醒四传奇 vs 奥姆尼斯</button>
          <button class="arx-btn sm" data-preset="hero_vs_boss">自由构筑 vs 蚀甲</button>
          <button class="arx-btn sm primary" id="arx-close">✕ 封卷</button>
        </div>
      </div>

      <div id="arx-body">
        <div class="arx-col">
          <div class="arx-col-head">
            <span>⚔ 甲阵营（挑战方）</span>
            <button class="arx-btn sm gold" id="arx-add-custom-a">＋ 自建</button>
          </div>
          <div class="arx-col-body" id="arx-list-a"></div>
        </div>

        <div id="arx-center">
          <div id="arx-stage">
            <svg id="arx-fx-svg" viewBox="0 0 600 245" preserveAspectRatio="none"></svg>
            <div id="arx-float-layer"></div>
            <div class="arx-stage-top">
              <span id="arx-stage-round">待命 · 请编排双方阵营后点击「破封演武」或「蒙特卡洛压测」</span>
              <span id="arx-stage-seed">规则：3.9 确定性位阶引擎</span>
            </div>
            <div class="arx-fighters">
              <div class="arx-side-col" id="arx-tokens-a"></div>
              <div class="arx-vs-emblem">VS</div>
              <div class="arx-side-col" id="arx-tokens-b"></div>
            </div>
          </div>

          <div id="arx-controls">
            <button class="arx-btn primary" id="arx-run-live">▶ 破封演武（碰撞回放）</button>
            <button class="arx-btn" id="arx-run-instant">⚡ 瞬时单场</button>
            <button class="arx-btn gold" id="arx-run-mc">🎲 蒙特卡洛压测</button>
            <select id="arx-mc-runs" title="蒙特卡洛仿真场次">
              <option value="100">100 场</option>
              <option value="500" selected>500 场</option>
              <option value="1000">1000 场</option>
              <option value="3000">3000 场</option>
            </select>
            <select id="arx-policy" title="AI集火策略">
              <option value="lowestHp" selected>策略：集火残血</option>
              <option value="highestHp">策略：先打高血</option>
              <option value="first">策略：按顺位</option>
            </select>
            <select id="arx-speed" title="碰撞回放倍速">
              <option value="420">1x 慢放</option>
              <option value="220" selected>2x 标准</option>
              <option value="90">4x 疾速</option>
            </select>
          </div>

          <div id="arx-bottom">
            <div id="arx-tabs">
              <div class="arx-tab active" data-tab="log">📜 逐回合演武墨录</div>
              <div class="arx-tab" data-tab="mc">⚖ 蒙特卡洛战力天平</div>
            </div>
            <div id="arx-log-pane">等待开战…… 点击「▶ 破封演武」观看碰撞回放，或点「🎲 蒙特卡洛压测」一键跑数百场战力测评，也可点右上「📥 同步存档队伍」直接拉入当前酒馆主角与同伴实测！</div>
            <div id="arx-mc-pane">尚未运行蒙特卡洛压测。请点击「🎲 蒙特卡洛压测」按钮。</div>
          </div>
        </div>

        <div class="arx-col">
          <div class="arx-col-head">
            <span>☠ 乙阵营（守擂/BOSS）</span>
            <button class="arx-btn sm gold" id="arx-add-custom-b">＋ 自建</button>
          </div>
          <div class="arx-col-body" style="flex:0 0 38%; border-bottom:1.5px double #8a6234;" id="arx-list-b"></div>
          <div class="arx-col-head"><span>📚 世界书全量图鉴 (${DB.stats.totalEntities})</span></div>
          <div class="arx-search-box">
            <input type="text" id="arx-search" placeholder="搜姓名/势力/四传奇/魔兽/魔王">
            <select id="arx-group-filter"></select>
          </div>
          <div class="arx-col-body" id="arx-roster-list"></div>
        </div>
      </div>

      <!-- 自由构筑编辑弹窗（全自定义格式文本 + 实时解析预览） -->
      <div class="arx-modal-mask" id="arx-editor-mask">
        <div class="arx-modal-box">
          <div class="arx-ed-head">
            <span id="arx-ed-title">✎ 自由构筑工坊</span>
            <button class="arx-btn sm" id="arx-ed-cancel">✕</button>
          </div>
          <div class="arx-ed-body" id="arx-ed-body"></div>
          <div class="arx-ed-foot">
            <button class="arx-btn" id="arx-ed-close2">取消</button>
            <button class="arx-btn primary" id="arx-ed-save">✦ 钤印生效</button>
          </div>
        </div>
      </div>

      <!-- 同步酒馆存档 / 粘贴 stat_data JSON 弹窗 -->
      <div class="arx-modal-mask" id="arx-sync-mask">
        <div class="arx-modal-box" style="width:min(720px, 92%);">
          <div class="arx-ed-head">
            <span>📥 同步酒馆当前存档（主角装备/技能/等阶 + 同伴/契约兽）</span>
            <button class="arx-btn sm" id="arx-sync-close">✕</button>
          </div>
          <div class="arx-ed-body" id="arx-sync-body"></div>
          <div class="arx-ed-foot">
            <button class="arx-btn" id="arx-sync-close2">关闭</button>
          </div>
        </div>
      </div>
    </div>
    <div class="arx-roller"></div>
  </div>`;
  pdoc.body.appendChild(backdrop);

  const $ = (sel) => backdrop.querySelector(sel);

  // ── 5. 状态管理 ──
  let uidSeq = 1;
  const state = { sideA: [], sideB: [], playbackTimer: null, editingTarget: null };

  function cloneRosterUnit(tpl, side) {
    return {
      uid: 'u_' + (uidSeq++),
      side,
      name: tpl.name,
      race: tpl.race || '人类',
      title: tpl.title || '',
      rank: tpl.rank || '精英',
      lv: tpl.lv || 10,
      hp: tpl.hp || 100,
      mp: tpl.mp || 50,
      sp: tpl.sp || 50,
      def: tpl.def || 15,
      init: tpl.init || 2,
      regen: tpl.regen || 0,
      attrs: Object.assign({ 力量: 14, 敏捷: 14, 体质: 14, 智力: 14, 感知: 14, 魅力: 12 }, tpl.attrs || {}),
      equips: (tpl.equips || []).map(e => ({ ...e, bonus: { ...(e.bonus || {}) } })),
      attacks: (tpl.attacks || []).map(a => ({ ...a, cost: { ...(a.cost || {}) } })),
    };
  }

  function createCustomUnit(side) {
    const attrs = { 力量: 18, 敏捷: 16, 体质: 16, 智力: 16, 感知: 14, 魅力: 12 };
    return {
      uid: 'u_' + (uidSeq++),
      side,
      name: side === 'A' ? '自定义冒险者' : '自定义强敌',
      race: '人类',
      title: '自由构筑者',
      rank: '精英',
      lv: 12,
      hp: 130,
      mp: 80,
      sp: 70,
      def: 17,
      init: 3,
      regen: 0,
      attrs,
      equips: parseEquipText('双手 | 赤焰魔导剑 | 力量+2, 命中+2, 伤害+1d6火焰\n躯干 | 帝国赤钢链甲 | 防御+3, HP+20'),
      attacks: parseSkillsText('重刃斩击 | 力量 | +4 | 1d10+4 | 无消耗\n炎风双重斩 | 力量 | +6 | 2d8+5 | SP6 | 连击2 火焰', attrs),
    };
  }

  function findByName(kw) {
    return DB.roster.find(r => r.name === kw) || DB.roster.find(r => r.name.includes(kw));
  }

  function applyPreset(key) {
    stopPlayback();
    state.sideA = [];
    state.sideB = [];
    if (key === 'dawn_vs_dragon') {
      ['露易丝·维拉', '杜根·布莱索', '莱恩·希尔斯卡', '塞拉娜·沃克', '莉莉安·哈洛'].forEach(n => {
        const hit = findByName(n);
        if (hit) state.sideA.push(cloneRosterUnit(hit, 'A'));
      });
      const boss = findByName('朽龙') || DB.roster.find(r => r.group === '魔物BOSS');
      if (boss) state.sideB.push(cloneRosterUnit(boss, 'B'));
    } else if (key === 'hero_vs_boss') {
      state.sideA.push(createCustomUnit('A'));
      const boss = findByName('蚀甲') || findByName('雾嚎') || DB.roster.find(r => r.group === '魔物BOSS');
      if (boss) state.sideB.push(cloneRosterUnit(boss, 'B'));
    } else if (key === 'legends_post_vs_omnis') {
      ['艾莉卡·冯·艾森（命格觉醒）', '伊利亚·艾尔诺尔（命格觉醒）', '莉莉丝·诺恩（命格觉醒）', '科里维坦·库尔德（命格觉醒）'].forEach(n => {
        const hit = findByName(n);
        if (hit) state.sideA.push(cloneRosterUnit(hit, 'A'));
      });
      const dk = findByName('奥姆尼斯') || DB.roster.find(r => r.group.includes('魔王'));
      if (dk) state.sideB.push(cloneRosterUnit(dk, 'B'));
    }
    renderAll();
  }

  // ── 6. 渲染阵营、图鉴与舞台 ──
  function renderSideList(side) {
    const box = $(side === 'A' ? '#arx-list-a' : '#arx-list-b');
    const arr = side === 'A' ? state.sideA : state.sideB;
    if (!arr.length) {
      box.innerHTML = `<div style="padding:14px;text-align:center;color:#7a5b38;font-size:11.5px;">暂无参战单位<br>可从右侧世界书图鉴加入、点击「自建」或右上「📥 同步存档队伍」</div>`;
      return;
    }
    box.innerHTML = arr.map(u => {
      const snap = buildUnitSnapshot(u);
      const eqNames = (u.equips || []).map(e => `${e.slot}:${e.name}`).join(' · ');
      return `
      <div class="arx-unit-card ${side === 'B' ? 'side-b' : ''}">
        <div class="arx-unit-top">
          <span class="arx-unit-name">${u.name}</span>
          <span class="arx-rank-stamp" style="background:${snap.rankInfo.color};">${snap.rank} Lv.${snap.lv}</span>
        </div>
        <div class="arx-unit-meta">
          HP ${snap.maxHp} · MP ${snap.maxMp} · SP ${snap.maxSp} · 防${snap.def} · 招式 ${snap.attacks.length}<br>
          力${snap.attrs.力量} 敏${snap.attrs.敏捷} 体${snap.attrs.体质} 智${snap.attrs.智力} 感${snap.attrs.感知} 魅${snap.attrs.魅力}
        </div>
        ${eqNames ? `<div class="arx-unit-eq">⚙ ${eqNames}</div>` : ''}
        <div class="arx-unit-ops">
          <button class="arx-btn sm gold" data-edit="${side}:${u.uid}">✎ 构筑/自定义装备与技能</button>
          <button class="arx-btn sm" data-del="${side}:${u.uid}">✕</button>
        </div>
      </div>`;
    }).join('');
  }

  function renderStageTokens(snapA, snapB) {
    const mk = (list, side) => list.map(u => {
      const pct = Math.max(0, Math.min(100, Math.round(u.hp / Math.max(1, u.maxHp) * 100)));
      return `
      <div class="arx-token ${u.hp <= 0 ? 'dead' : ''}" data-tok="${u.uid}">
        <div class="arx-tok-head">
          <span>${u.name} <small style="color:${u.rankInfo.color};">[${u.rank}]</small></span>
          <span data-hp-txt="${u.uid}">${u.hp}/${u.maxHp}</span>
        </div>
        <div class="arx-bar-wrap"><div class="arx-bar-fill arx-bar-hp ${side === 'B' ? 'side-b' : ''}" data-hp-bar="${u.uid}" style="width:${pct}%"></div></div>
        <div class="arx-mini-res">
          <span>防 ${u.def}</span>
          <span data-mp-txt="${u.uid}">MP ${u.mp}/${u.maxMp}</span>
          <span data-sp-txt="${u.uid}">SP ${u.sp}/${u.maxSp}</span>
        </div>
      </div>`;
    }).join('');
    $('#arx-tokens-a').innerHTML = mk(snapA, 'A');
    $('#arx-tokens-b').innerHTML = mk(snapB, 'B');
  }

  function renderRoster() {
    const kw = ($('#arx-search').value || '').trim().toLowerCase();
    const grp = $('#arx-group-filter').value;
    const filtered = DB.roster.filter(r => {
      if (grp && grp !== 'ALL' && r.group !== grp) return false;
      if (!kw) return true;
      return (r.name + ' ' + r.group + ' ' + r.title + ' ' + r.faction + ' ' + r.rank).toLowerCase().includes(kw);
    });
    $('#arx-roster-list').innerHTML = filtered.slice(0, 90).map(r => {
      const rk = getRankInfo(r.rank);
      return `
      <div class="arx-roster-item">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
          <b style="font-size:12px;">${r.name}</b>
          <span class="arx-rank-stamp" style="background:${rk.color};">${r.rank} Lv.${r.lv}</span>
        </div>
        <div style="font-size:10.5px;color:#6b4b28;">${r.group} · HP ${r.hp} · 防${r.def} · ${r.attacks.length}招</div>
        <div style="display:flex;gap:5px;margin-top:2px;">
          <button class="arx-btn sm" data-add="A:${r.id}">＋ 甲方</button>
          <button class="arx-btn sm" data-add="B:${r.id}">＋ 乙方</button>
        </div>
      </div>`;
    }).join('') || '<div style="padding:12px;color:#7a5b38;text-align:center;">未匹配到对应实体</div>';
  }

  function renderAll() {
    renderSideList('A');
    renderSideList('B');
    renderStageTokens(
      state.sideA.map(u => buildUnitSnapshot({ ...u, side: 'A' })),
      state.sideB.map(u => buildUnitSnapshot({ ...u, side: 'B' }))
    );
  }

  const groups = [...new Set(DB.roster.map(r => r.group))];
  $('#arx-group-filter').innerHTML = `<option value="ALL">全部分组（${DB.roster.length}）</option>` +
    groups.map(g => `<option value="${g}">${g}（${DB.roster.filter(r => r.group === g).length}）</option>`).join('');

  // ── 7. 自由构筑工坊（完全拆出装备与技能，支持格式文本自由编写 + 实时解析预览）──
  const SAMPLE_EQUIPS = [
    '双手 | 赤焰斩舰剑 | 力量+4, 命中+3, 伤害+2d6火焰, 暴击19',
    '躯干 | 霜龙鳞片重铠 | 防御+6, HP+55, 再生+5',
    '颈部 | 先知残响核心 | 智力+3, 感知+3, MP+40, SP+20, 先攻+3',
  ];
  const SAMPLE_SKILLS = [
    '炎风双重斩 | 力量 | +8 | 2d8+6 | SP6 | 连击2 火焰',
    '苍穹连锁闪电 | 智力 | +7 | 3d8+6 | MP12 | 群体3 雷霆',
    '圣光群体愈合 | 感知 | 自动 | 3d8+6 | MP10 | 群体2 治疗 圣光',
    '✦奥义·终焉破界 | 力量 | +10 | 6d10+10 | SP18 MP15 | 暴击19 奥义 火焰',
  ];

  function refreshEditorPreview() {
    const eqBox = $('#ed-eq-preview');
    const skBox = $('#ed-sk-preview');
    if (!eqBox || !skBox) return;
    const eqs = parseEquipText($('#ed-eq-text').value);
    eqBox.innerHTML = eqs.length
      ? eqs.map(e => `<span class="arx-chip">⚙ [${e.slot}] ${e.name}${e.alreadyApplied ? ' (已计入基础)' : ''}</span>`).join('')
      : '<span style="color:#8a6b46;font-size:11px;">当前未配置装备（可在上方按格式手写任意装备）</span>';

    const tmpAttrs = {};
    backdrop.querySelectorAll('[data-ed-attr]').forEach(inp => {
      tmpAttrs[inp.dataset.edAttr] = parseInt(inp.value, 10) || 10;
    });
    const sks = parseSkillsText($('#ed-sk-text').value, tmpAttrs);
    skBox.innerHTML = sks.length
      ? sks.map(s => `<span class="arx-chip">${(ELEM_META[s.elem] || ELEM_META.phys).icon} ${s.name} · ${s.isHeal ? '治疗' : '伤'}${s.dice}${s.hits > 1 ? `×${s.hits}` : ''}${s.aoe > 1 ? ` 群${s.aoe}` : ''}${s.auto ? ' 必中' : ''}</span>`).join('')
      : '<span style="color:#8a6b46;font-size:11px;">未填招式时将使用默认基础普攻</span>';
  }

  function openEditor(side, uid) {
    const list = side === 'A' ? state.sideA : state.sideB;
    const unit = list.find(u => u.uid === uid);
    if (!unit) return;
    state.editingTarget = { side, unit };
    $('#arx-ed-title').textContent = `✎ 自由构筑工坊 · ${unit.name}`;

    $('#arx-ed-body').innerHTML = `
      <div class="arx-ed-grid">
        <div class="arx-ed-field"><label>单位名称</label><input id="ed-name" value="${unit.name}"></div>
        <div class="arx-ed-field"><label>位阶（命中加值 / 伤害倍率）</label>
          <select id="ed-rank">${RANK_LIST.map(r => `<option value="${r}" ${unit.rank === r ? 'selected' : ''}>${r}（+${RANK_TABLE[r].bonus} / ×${RANK_TABLE[r].mult}）</option>`).join('')}</select>
        </div>
        <div class="arx-ed-field"><label>等级 Lv</label><input id="ed-lv" type="number" min="1" max="30" value="${unit.lv}"></div>
        <div class="arx-ed-field"><label>基础最大 HP</label><input id="ed-hp" type="number" min="1" value="${unit.hp}"></div>
        <div class="arx-ed-field"><label>基础最大 MP</label><input id="ed-mp" type="number" min="0" value="${unit.mp}"></div>
        <div class="arx-ed-field"><label>基础最大 SP</label><input id="ed-sp" type="number" min="0" value="${unit.sp}"></div>
        <div class="arx-ed-field"><label>基础防御值 DC</label><input id="ed-def" type="number" min="5" max="45" value="${unit.def}"></div>
        <div class="arx-ed-field"><label>先攻修正</label><input id="ed-init" type="number" value="${unit.init}"></div>
        <div class="arx-ed-field"><label>每回合再生 HP</label><input id="ed-regen" type="number" min="0" value="${unit.regen || 0}"></div>
      </div>

      <div class="arx-sec-bar"><b>◆ 六维属性（自动换算检定修正）</b></div>
      <div class="arx-ed-grid6">
        ${ATTR_LIST.map(ak => `<div class="arx-ed-field"><label>${ak}</label><input data-ed-attr="${ak}" type="number" min="1" max="45" value="${unit.attrs[ak] ?? 10}"></div>`).join('')}
      </div>

      <div class="arx-sec-bar">
        <b>◆ 自定义装备（每行一件，自由输入，不再硬编码限制）</b>
        <div style="display:flex;gap:5px;">
          <button class="arx-btn sm" type="button" id="ed-insert-eq">＋ 插入示例装备</button>
          <button class="arx-btn sm" type="button" id="ed-clear-eq">清空</button>
        </div>
      </div>
      <div class="arx-format-hint">格式：<code>部位 | 装备名 | 效果</code>（支持：<code>防御+N、HP+N、MP+N、SP+N、力量/敏捷/智力...+N、命中+N、伤害+N、+1d6火焰、暴击19、再生+N</code>；亦直接兼容 <code>[装备|部位|名称|效果]</code>）</div>
      <textarea class="arx-ed-textarea" id="ed-eq-text" placeholder="例：双手 | 炎风魔剑 | 力量+2, 命中+2, 伤害+1d6火焰">${formatEquipsToText(unit.equips)}</textarea>
      <div class="arx-preview-chips" id="ed-eq-preview"></div>

      <div class="arx-sec-bar">
        <b>◆ 自定义技能 / 武技 / 法术 / 奥义（每行一招，可直接改世界书原生招式或手写新招）</b>
        <div style="display:flex;gap:5px;">
          <button class="arx-btn sm" type="button" id="ed-insert-sk">＋ 插入示例招式</button>
        </div>
      </div>
      <div class="arx-format-hint">格式：<code>招式名 | 属性(力/敏/体/智/感/魅) | +命中(或自动) | 伤害骰 | 消耗(SP6 MP10) | 特性(连击2 群体2 必中 暴击18 治疗 奥义 火/冰/雷/水/风/土/圣/暗)</code></div>
      <textarea class="arx-ed-textarea" id="ed-sk-text" style="min-height:118px;" placeholder="例：烈焰风暴 | 智力 | +8 | 4d8+6 | MP12 | 群体2 必中 火焰">${formatSkillsToText(unit.attacks)}</textarea>
      <div class="arx-preview-chips" id="ed-sk-preview"></div>
    `;

    $('#ed-eq-text').addEventListener('input', refreshEditorPreview);
    $('#ed-sk-text').addEventListener('input', refreshEditorPreview);
    $('#ed-insert-eq').addEventListener('click', () => {
      const ta = $('#ed-eq-text');
      const cur = ta.value.trim();
      const next = SAMPLE_EQUIPS[Math.floor(Math.random() * SAMPLE_EQUIPS.length)];
      ta.value = cur ? (cur + '\n' + next) : next;
      refreshEditorPreview();
    });
    $('#ed-clear-eq').addEventListener('click', () => { $('#ed-eq-text').value = ''; refreshEditorPreview(); });
    $('#ed-insert-sk').addEventListener('click', () => {
      const ta = $('#ed-sk-text');
      const cur = ta.value.trim();
      const next = SAMPLE_SKILLS[Math.floor(Math.random() * SAMPLE_SKILLS.length)];
      ta.value = cur ? (cur + '\n' + next) : next;
      refreshEditorPreview();
    });
    refreshEditorPreview();
    $('#arx-editor-mask').classList.add('open');
  }

  function saveEditor() {
    if (!state.editingTarget) return;
    const { unit } = state.editingTarget;
    unit.name = ($('#ed-name').value || '').trim() || unit.name;
    unit.rank = $('#ed-rank').value;
    unit.lv = Math.max(1, parseInt($('#ed-lv').value, 10) || 1);
    unit.hp = Math.max(1, parseInt($('#ed-hp').value, 10) || 10);
    unit.mp = Math.max(0, parseInt($('#ed-mp').value, 10) || 0);
    unit.sp = Math.max(0, parseInt($('#ed-sp').value, 10) || 0);
    unit.def = Math.max(5, parseInt($('#ed-def').value, 10) || 10);
    unit.init = parseInt($('#ed-init').value, 10) || 0;
    unit.regen = Math.max(0, parseInt($('#ed-regen').value, 10) || 0);
    backdrop.querySelectorAll('[data-ed-attr]').forEach(inp => {
      unit.attrs[inp.dataset.edAttr] = Math.max(1, parseInt(inp.value, 10) || 10);
    });
    unit.equips = parseEquipText($('#ed-eq-text').value);
    unit.attacks = parseSkillsText($('#ed-sk-text').value, unit.attrs);
    $('#arx-editor-mask').classList.remove('open');
    state.editingTarget = null;
    renderAll();
  }

  // ── 7.5 同步酒馆当前存档（主角 + 同伴/契约兽/召唤物）弹窗 ──
  function openSyncModal() {
    const liveSd = readLiveStatData();
    const liveUnits = liveSd ? importUnitsFromStatData(liveSd) : [];

    const renderDetectedList = (units) => {
      if (!units.length) {
        return `<div style="padding:10px;border:1px dashed #8a6234;color:#7a562d;">当前未检测到运行中的酒馆 <code>stat_data</code>（若你正在本地独立测试页，可在下方直接粘贴存档的 <code>stat_data</code> JSON 进行识别导入）。</div>`;
      }
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <b>已识别到 ${units.length} 名当前存档单位（自动读取装备栏/技能栏/魔法/神术/奥义/等阶/等级）：</b>
          <div style="display:flex;gap:6px;">
            <button class="arx-btn sm primary" id="arx-imp-all-a">⚔ 整队替换甲阵营</button>
            <button class="arx-btn sm gold" id="arx-imp-append-a">＋ 全部追加至甲方</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;max-height:240px;overflow-y:auto;">
          ${units.map((u, idx) => `
            <div class="arx-roster-item">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span><b>${u.name}</b> <small style="color:#6b4b28;">[${u.sourceTag} · ${u.rank} Lv.${u.lv}]</small></span>
                <div style="display:flex;gap:5px;">
                  <button class="arx-btn sm" data-imp-one="A:${idx}">＋ 甲方</button>
                  <button class="arx-btn sm" data-imp-one="B:${idx}">＋ 乙方</button>
                </div>
              </div>
              <div style="font-size:11px;color:#5a3b1b;">
                HP ${u.hp} · MP ${u.mp} · SP ${u.sp} · 防${u.def}｜装备 ${u.equips.length} 件｜招式 ${u.attacks.length} 项（${u.attacks.slice(0, 4).map(a => a.name).join('、')}）
              </div>
            </div>
          `).join('')}
        </div>`;
    };

    let currentUnits = liveUnits;
    const body = $('#arx-sync-body');
    const mount = () => {
      body.innerHTML = `
        <div id="arx-sync-detected">${renderDetectedList(currentUnits)}</div>
        <div class="arx-sec-bar" style="margin-top:6px;">
          <b>◆ 手动粘贴酒馆 stat_data JSON（离线独立页或跨档测试专用）</b>
          <button class="arx-btn sm gold" id="arx-parse-json-btn">🔍 解析粘贴的 JSON</button>
        </div>
        <textarea class="arx-ed-textarea" id="arx-sync-json" placeholder='粘贴酒馆变量面板导出的 stat_data JSON（含 "主角" 与 "同伴" 字段）...'></textarea>
      `;
      const bindImp = () => {
        const btnRep = $('#arx-imp-all-a');
        if (btnRep) btnRep.addEventListener('click', () => {
          state.sideA = currentUnits.map(u => cloneRosterUnit(u, 'A'));
          renderAll();
          $('#arx-sync-mask').classList.remove('open');
        });
        const btnApp = $('#arx-imp-append-a');
        if (btnApp) btnApp.addEventListener('click', () => {
          currentUnits.forEach(u => state.sideA.push(cloneRosterUnit(u, 'A')));
          renderAll();
          $('#arx-sync-mask').classList.remove('open');
        });
        body.querySelectorAll('[data-imp-one]').forEach(btn => {
          btn.addEventListener('click', () => {
            const [side, idxStr] = btn.dataset.impOne.split(':');
            const u = currentUnits[parseInt(idxStr, 10)];
            if (u) {
              (side === 'A' ? state.sideA : state.sideB).push(cloneRosterUnit(u, side));
              renderAll();
            }
          });
        });
      };
      bindImp();
      $('#arx-parse-json-btn').addEventListener('click', () => {
        try {
          const parsed = JSON.parse($('#arx-sync-json').value);
          const sd = parsed.stat_data || parsed;
          currentUnits = importUnitsFromStatData(sd);
          $('#arx-sync-detected').innerHTML = renderDetectedList(currentUnits);
          bindImp();
        } catch (err) {
          $('#arx-sync-detected').innerHTML = `<div style="color:#9e1810;font-weight:700;">JSON 解析失败：${err.message}</div>`;
        }
      });
    };
    mount();
    $('#arx-sync-mask').classList.add('open');
  }

  // ── 8. 战斗碰撞视觉动画与战报渲染 ──
  function stopPlayback() {
    if (state.playbackTimer) { clearTimeout(state.playbackTimer); state.playbackTimer = null; }
  }

  function spawnClashFx(ev) {
    const stage = $('#arx-stage');
    const fxSvg = $('#arx-fx-svg');
    const floatLayer = $('#arx-float-layer');
    const aEl = backdrop.querySelector(`[data-tok="${ev.actorUid}"]`);
    const tEl = backdrop.querySelector(`[data-tok="${ev.targetUid}"]`);
    if (!aEl || !tEl) return;

    const stRect = stage.getBoundingClientRect();
    const aRect = aEl.getBoundingClientRect();
    const tRect = tEl.getBoundingClientRect();
    const ax = ((aRect.left + aRect.width / 2 - stRect.left) / Math.max(1, stRect.width)) * 600;
    const ay = ((aRect.top + aRect.height / 2 - stRect.top) / Math.max(1, stRect.height)) * 245;
    const tx = ((tRect.left + tRect.width / 2 - stRect.left) / Math.max(1, stRect.width)) * 600;
    const ty = ((tRect.top + tRect.height / 2 - stRect.top) / Math.max(1, stRect.height)) * 245;
    const elem = ELEM_META[ev.elem] || ELEM_META.phys;

    const lungeCls = ev.actorSide === 'A' ? 'lunge-a' : 'lunge-b';
    aEl.classList.add(lungeCls);
    setTimeout(() => aEl.classList.remove(lungeCls), 200);

    const mx = (ax + tx) / 2;
    const my = Math.min(ay, ty) - 34;
    const critRing = ev.isCrit
      ? `<circle cx="${tx}" cy="${ty}" r="24" fill="none" stroke="#b51c14" stroke-width="3" stroke-dasharray="6 4"/>
         <path d="M${tx - 18} ${ty - 14} L${tx + 18} ${ty + 14} M${tx + 18} ${ty - 14} L${tx - 18} ${ty + 14}" stroke="#d4a024" stroke-width="2.6"/>`
      : '';
    fxSvg.innerHTML = `
      <path d="M${ax} ${ay} Q${mx} ${my} ${tx} ${ty}" fill="none" stroke="${elem.stroke}" stroke-width="${ev.isCrit ? 4.5 : 2.6}" stroke-dasharray="${ev.isHit === false ? '5 6' : 'none'}" opacity=".9"/>
      <circle cx="${tx}" cy="${ty}" r="${ev.isCrit ? 14 : 9}" fill="${elem.stroke}" opacity=".35"/>
      ${critRing}`;
    setTimeout(() => { fxSvg.innerHTML = ''; }, 340);

    if (ev.type === 'attack' && ev.isHit) {
      tEl.classList.add('hit-flash');
      setTimeout(() => tEl.classList.remove('hit-flash'), 220);
      if (ev.isCrit) { stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake'); }
    }

    const fl = pdoc.createElement('div');
    fl.className = 'arx-float-num' + (ev.type === 'heal' ? ' heal' : ev.isCrit ? ' crit' : ev.isHit === false ? ' miss' : '');
    fl.style.left = ((tRect.left + tRect.width / 2 - stRect.left) / Math.max(1, stRect.width) * 100) + '%';
    fl.style.top = ((tRect.top + 8 - stRect.top) / Math.max(1, stRect.height) * 100) + '%';
    fl.textContent = ev.type === 'heal'
      ? `✚ +${ev.amount}`
      : !ev.isHit
      ? (ev.isFumble ? '大失败!' : '格挡/未中')
      : `${ev.isCrit ? '★暴击 ' : ''}-${ev.dmg}`;
    floatLayer.appendChild(fl);
    setTimeout(() => fl.remove(), 1050);

    if (ev.targetUid && ev.targetMaxHp) {
      const bar = backdrop.querySelector(`[data-hp-bar="${ev.targetUid}"]`);
      const txt = backdrop.querySelector(`[data-hp-txt="${ev.targetUid}"]`);
      if (bar) bar.style.width = Math.max(0, Math.round(ev.targetHp / ev.targetMaxHp * 100)) + '%';
      if (txt) txt.textContent = `${ev.targetHp}/${ev.targetMaxHp}`;
      if (ev.targetHp <= 0) tEl.classList.add('dead');
    }
    if (ev.actorUid) {
      const mpT = backdrop.querySelector(`[data-mp-txt="${ev.actorUid}"]`);
      const spT = backdrop.querySelector(`[data-sp-txt="${ev.actorUid}"]`);
      if (mpT && ev.actorMp !== undefined) mpT.textContent = `MP ${ev.actorMp}`;
      if (spT && ev.actorSp !== undefined) spT.textContent = `SP ${ev.actorSp}`;
    }
  }

  function formatEventHtml(ev) {
    if (ev.type === 'init') {
      return `<div class="arx-log-round">✦ 先攻序列：${ev.order.map(o => `${o.name}(${o.total})`).join(' → ')}</div>`;
    }
    if (ev.type === 'round_start') return `<div class="arx-log-round">━━ 第 ${ev.round} 回合 ━━</div>`;
    if (ev.type === 'regen') return `<div class="arx-log-row heal">✚ 【再生】${ev.actorName} 恢复 <b>+${ev.amount} HP</b>（${ev.hp}/${ev.maxHp}）</div>`;
    if (ev.type === 'heal') return `<div class="arx-log-row heal">☀ <b>${ev.actorName}</b> 施放【${ev.skill}】→ <b>${ev.targetName}</b> 恢复 <b>+${ev.amount} HP</b>（${ev.targetHp}/${ev.targetMaxHp}）</div>`;
    if (ev.type === 'attack') {
      const elem = ELEM_META[ev.elem] || ELEM_META.phys;
      const rollStr = ev.auto ? '必中' : `d20(${ev.d20})+修(${ev.sMod})+阶(${ev.rankBonus})+加(${ev.hitBonus})=${ev.hitTotal} vs DC${ev.dc}`;
      if (!ev.isHit) {
        return `<div class="arx-log-row miss">${elem.icon} <b>${ev.actorName}</b> 【${ev.skill}】→ ${ev.targetName}｜${rollStr} → <b>${ev.isFumble ? '大失败' : '未命中'}</b></div>`;
      }
      const cls = ev.defeated ? 'kill' : ev.isCrit ? 'crit' : '';
      return `<div class="arx-log-row ${cls}">${elem.icon} <b>${ev.actorName}</b> 【${ev.skill}】→ <b>${ev.targetName}</b>｜${rollStr} → ${ev.isCrit ? '★暴击 ' : ''}${ev.detail}×${ev.mult} = <b>${ev.dmg} 伤害</b>（HP ${ev.oldHp}→${ev.targetHp}/${ev.targetMaxHp}${ev.defeated ? ' · ☠击破' : ''}）</div>`;
    }
    return '';
  }

  function switchTab(tab) {
    backdrop.querySelectorAll('.arx-tab').forEach(el => el.classList.toggle('active', el.dataset.tab === tab));
    $('#arx-log-pane').style.display = tab === 'log' ? 'block' : 'none';
    $('#arx-mc-pane').style.display = tab === 'mc' ? 'block' : 'none';
  }

  function runSingle(animated) {
    if (!state.sideA.length || !state.sideB.length) {
      $('#arx-stage-round').textContent = '⚠ 甲乙双方至少各需 1 名参战单位！';
      return;
    }
    stopPlayback();
    switchTab('log');
    const seed = Math.floor(Math.random() * 999999) + 1;
    const policy = $('#arx-policy').value;
    const res = simulateSingleBattle(state.sideA, state.sideB, { seed, targetPolicy: policy, recordLog: true });
    $('#arx-stage-seed').textContent = `随机种子 #${seed} · 共 ${res.round} 回合`;

    const initSnapA = state.sideA.map(u => buildUnitSnapshot({ ...u, side: 'A' }));
    const initSnapB = state.sideB.map(u => buildUnitSnapshot({ ...u, side: 'B' }));
    const logPane = $('#arx-log-pane');
    logPane.innerHTML = '';
    const winnerTxt = res.winner === 'A' ? '⚔ 甲阵营胜出！' : res.winner === 'B' ? '☠ 乙阵营胜出！' : '⚖ 双方战平（达回合上限）';

    if (!animated) {
      renderStageTokens(res.teamA, res.teamB);
      logPane.innerHTML = res.events.map(formatEventHtml).join('') +
        `<div class="arx-log-round" style="color:#8e140e;border-left-color:#8e140e;">${winnerTxt}（耗时 ${res.round} 回合｜甲总伤 ${res.aDmg} / 乙总伤 ${res.bDmg}）</div>`;
      logPane.scrollTop = logPane.scrollHeight;
      $('#arx-stage-round').textContent = `${winnerTxt} · 共 ${res.round} 回合`;
      return;
    }

    renderStageTokens(initSnapA, initSnapB);
    const delay = parseInt($('#arx-speed').value, 10) || 220;
    let idx = 0;
    function step() {
      if (idx >= res.events.length) {
        logPane.insertAdjacentHTML('beforeend', `<div class="arx-log-round" style="color:#8e140e;border-left-color:#8e140e;">${winnerTxt}（耗时 ${res.round} 回合｜甲总伤 ${res.aDmg} / 乙总伤 ${res.bDmg}）</div>`);
        logPane.scrollTop = logPane.scrollHeight;
        $('#arx-stage-round').textContent = `${winnerTxt} · 共 ${res.round} 回合`;
        return;
      }
      const ev = res.events[idx++];
      if (ev.type === 'round_start') $('#arx-stage-round').textContent = `演武推演中 · 第 ${ev.round} 回合`;
      if (ev.type === 'attack' || ev.type === 'heal') spawnClashFx(ev);
      if (ev.type === 'regen') {
        const bar = backdrop.querySelector(`[data-hp-bar="${ev.actorUid}"]`);
        const txt = backdrop.querySelector(`[data-hp-txt="${ev.actorUid}"]`);
        if (bar) bar.style.width = Math.round(ev.hp / ev.maxHp * 100) + '%';
        if (txt) txt.textContent = `${ev.hp}/${ev.maxHp}`;
      }
      logPane.insertAdjacentHTML('beforeend', formatEventHtml(ev));
      logPane.scrollTop = logPane.scrollHeight;
      state.playbackTimer = setTimeout(step, ev.type === 'round_start' ? delay * 0.6 : delay);
    }
    step();
  }

  function runMcUI() {
    if (!state.sideA.length || !state.sideB.length) {
      $('#arx-stage-round').textContent = '⚠ 甲乙双方至少各需 1 名参战单位！';
      return;
    }
    stopPlayback();
    switchTab('mc');
    const runs = parseInt($('#arx-mc-runs').value, 10) || 500;
    const policy = $('#arx-policy').value;
    const mc = runMonteCarlo(state.sideA, state.sideB, { runs, targetPolicy: policy, seed: 1 });
    $('#arx-stage-round').textContent = `蒙特卡洛 ${mc.runs} 场压测完成（耗时 ${mc.ms}ms）· ${mc.verdict}`;

    const bucketOrder = ['1-3轮', '4-6轮', '7-10轮', '11-15轮', '16+轮'];
    const maxB = Math.max(1, ...bucketOrder.map(k => mc.roundBuckets[k] || 0));
    const histHtml = bucketOrder.map(k => {
      const cnt = mc.roundBuckets[k] || 0;
      const pct = Math.round(cnt / mc.runs * 100);
      const w = Math.round(cnt / maxB * 100);
      return `<div class="arx-hist-row"><span class="arx-hist-lbl">${k}</span><div class="arx-hist-track"><div class="arx-hist-fill" style="width:${w}%"></div></div><span style="width:68px;text-align:right;color:#4a2d10;">${cnt}场(${pct}%)</span></div>`;
    }).join('');

    $('#arx-mc-pane').innerHTML = `
      <div class="arx-mc-banner">
        <div>
          <b style="font-size:14px;color:#3b1e0a;">🎲 蒙特卡洛战力平衡测评报告（N = ${mc.runs} 场 · ${mc.ms}ms）</b>
          <div style="font-size:11px;color:#6b4b28;margin-top:2px;">
            甲：${state.sideA.map(u => u.name).join('、')} vs 乙：${state.sideB.map(u => u.name).join('、')}
          </div>
        </div>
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
        <div class="arx-mc-stat"><span>全局命中 / 暴击率</span><b>${mc.hitRate}% / ${mc.critRate}%</b><span>含位阶命中与自然20</span></div>
        <div class="arx-mc-stat"><span>胜场平均残血%</span><b>甲 ${mc.aWinHpPct}% · 乙 ${mc.bWinHpPct}%</b><span>存活：${mc.aAvgSurv} / ${mc.bAvgSurv}</span></div>
      </div>
      <div style="font-weight:800;color:#4a2b10;margin:8px 0 4px;">◆ 战斗回合数分布（墨绘直方图）</div>
      ${histHtml}
    `;
  }

  // ── 9. 事件绑定 ──
  function toggleOverlay(force) {
    const open = force !== undefined ? force : !backdrop.classList.contains('open');
    backdrop.classList.toggle('open', open);
    if (!open) stopPlayback();
  }

  fab.addEventListener('click', () => toggleOverlay(true));
  $('#arx-close').addEventListener('click', () => toggleOverlay(false));
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) toggleOverlay(false); });
  $('#arx-run-live').addEventListener('click', () => runSingle(true));
  $('#arx-run-instant').addEventListener('click', () => runSingle(false));
  $('#arx-run-mc').addEventListener('click', runMcUI);
  $('#arx-sync-save').addEventListener('click', openSyncModal);
  $('#arx-sync-close').addEventListener('click', () => $('#arx-sync-mask').classList.remove('open'));
  $('#arx-sync-close2').addEventListener('click', () => $('#arx-sync-mask').classList.remove('open'));
  $('#arx-add-custom-a').addEventListener('click', () => { const u = createCustomUnit('A'); state.sideA.push(u); renderAll(); openEditor('A', u.uid); });
  $('#arx-add-custom-b').addEventListener('click', () => { const u = createCustomUnit('B'); state.sideB.push(u); renderAll(); openEditor('B', u.uid); });
  $('#arx-search').addEventListener('input', renderRoster);
  $('#arx-group-filter').addEventListener('change', renderRoster);
  $('#arx-ed-save').addEventListener('click', saveEditor);
  $('#arx-ed-cancel').addEventListener('click', () => $('#arx-editor-mask').classList.remove('open'));
  $('#arx-ed-close2').addEventListener('click', () => $('#arx-editor-mask').classList.remove('open'));

  backdrop.addEventListener('click', (e) => {
    const presetBtn = e.target.closest('[data-preset]');
    if (presetBtn) { applyPreset(presetBtn.dataset.preset); return; }
    const tabBtn = e.target.closest('.arx-tab');
    if (tabBtn) { switchTab(tabBtn.dataset.tab); return; }
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      const [side, rid] = addBtn.dataset.add.split(':');
      const tpl = DB.roster.find(r => r.id === rid);
      if (tpl) { (side === 'A' ? state.sideA : state.sideB).push(cloneRosterUnit(tpl, side)); renderAll(); }
      return;
    }
    const delBtn = e.target.closest('[data-del]');
    if (delBtn) {
      const [side, uid] = delBtn.dataset.del.split(':');
      if (side === 'A') state.sideA = state.sideA.filter(u => u.uid !== uid);
      else state.sideB = state.sideB.filter(u => u.uid !== uid);
      renderAll();
      return;
    }
    const editBtn = e.target.closest('[data-edit]');
    if (editBtn) {
      const [side, uid] = editBtn.dataset.edit.split(':');
      openEditor(side, uid);
    }
  });

  renderRoster();
  applyPreset('dawn_vs_dragon');
  if (pwin && pwin.toastr) pwin.toastr.info(`⚔ 破损古卷演武台 v3.1 已就绪（${DB.stats.totalEntities} 世界书实体 + 自定义格式构筑 + 存档同步）`);
})().catch(e => {
  console.error('[PVE竞技场 v3.1] 初始化失败:', e);
});
