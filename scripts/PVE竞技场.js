// @ts-nocheck
// ============================================================================
// 伊瑟利亚大陆 3.9 · 破损古卷演武台 & 蒙特卡洛战力平衡模拟器（PVE 竞技场 v3.2）
//
// 核心架构：
//   1. 可视化表单构筑工坊 + 文本批量粘贴双模式（装备 / 招式 / ✧奥义 / ❖权能 / ⚖法则独立创建）
//   2. 规则原子（Effect DSL）+ 自然语言语义解析器：让脚本真正理解「多次复活」「反伤」「减伤」「领域真伤」「吸血」「霸体」「斩杀」等自定义法则/权能/奥义
//   3. 完整多阶段 BOSS 变身引擎：魔王·奥姆尼斯一阶段(450) → 二阶段(480+50%重启复活) → 三阶段绝望相(2500) 自动无缝切换
//   4. 6 大战术定位 AI（强攻 / 均衡 / 治疗续航 / 重装防御嘲讽援护 / 袭扰破甲致盲 / 战术辅助光环）+ 实时护盾与 Buff/Debuff 结算
//   5. 真实酒馆存档同步：一键识别 stat_data 主角装备栏/技能栏/魔法/神术/奥义/权能/等阶/等级与全部同伴
// ============================================================================
(async function () {
  'use strict';
  if (document.readyState !== 'complete') {
    await new Promise(r => window.addEventListener('load', r, { once: true }));
  }

  const pdoc = (window.parent && window.parent.document) || document;
  const pwin = (window.parent && window.parent.window) || window;
  if (pdoc.getElementById('arx-fab')) return;

  // ── 1. 加载全量世界书数据库 ──
  const DB_CACHE_KEY = 'iseria_pve_db_v3_2';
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
  const TACTIC_META = {
    balanced: { label: '⚖ 均衡实战', desc: '残血优先治疗/保命，其次增益与集火' },
    attacker: { label: '⚔ 强攻输出', desc: '优先最高期望伤害/连击/奥义爆发' },
    healer:   { label: '💚 治疗续航', desc: '队友低于75%血优先施放治疗与庇护' },
    tank:     { label: '🛡 重装防御', desc: '优先举盾获护盾+嘲讽吸火，替残血队友分担半伤' },
    harasser: { label: '🕸 袭扰控制', desc: '优先破甲(-3防)/致盲(-3命中)/削弱敌方核心' },
    support:  { label: '✦ 战术辅助', desc: '优先为全队施加防御+3/命中+2/增伤20%光环' },
  };
  const SKILL_ROLE_META = {
    attack:  { label: '⚔ 进攻输出', color: '#8e1f16' },
    heal:    { label: '💚 治疗回血', color: '#1f6e38' },
    defend:  { label: '🛡 防御/嘲讽护盾', color: '#2b5882' },
    support: { label: '✦ 辅助/全队增益', color: '#9a6b14' },
    harass:  { label: '🕸 袭扰/破甲致盲', color: '#6b2c68' },
  };
  const RULE_TIER_META = {
    ougi:  { label: '✧ 奥义', color: '#8c3b18', bg: 'rgba(186,92,38,.12)' },
    power: { label: '❖ 权能', color: '#642b78', bg: 'rgba(116,52,148,.12)' },
    law:   { label: '⚖ 法则', color: '#9e1c18', bg: 'rgba(176,34,26,.13)' },
  };
  /** 12 种引擎原生可执行规则原子（奥义/权能/法则通用积木） */
  const RULE_EFFECT_META = {
    revive:         { label: '♾ 死而复生（多次复活）', p1: '复活次数', p2: '每次回血%', d1: 2, d2: 50, fmt: r => `死亡时自动复活 ${r.value || 1} 次（每次回 ${r.value2 || 50}% HP 并清减益）` },
    dmg_reduce:     { label: '🛡 绝对减伤（法则护体）', p1: '减伤百分比%', p2: '', d1: 25, d2: 0, fmt: r => `受到的所有伤害减免 ${r.value || 20}%` },
    reflect:        { label: '🪞 因果反伤（伤害返还）', p1: '反伤百分比%', p2: '', d1: 30, d2: 0, fmt: r => `受击时将 ${r.value || 25}% 伤害返还给攻击者` },
    true_dmg_aura:  { label: '🔥 领域灼烧（每轮真实伤害）', p1: '每轮群体真伤', p2: '', d1: 18, d2: 0, fmt: r => `每回合初对敌方全体造成 ${r.value || 15} 点真实伤害` },
    lifesteal:      { label: '🩸 掠夺生机（攻击吸血）', p1: '吸血百分比%', p2: '', d1: 25, d2: 0, fmt: r => `造成伤害的 ${r.value || 20}% 转化为自身 HP` },
    shield_regen:   { label: '💠 永恒壁垒（每轮护盾）', p1: '每轮护盾值', p2: '', d1: 30, d2: 0, fmt: r => `每回合初自动获得 ${r.value || 25} 点吸收护盾` },
    team_buff:      { label: '☀ 全队光环（攻防增幅）', p1: '全队防御+N', p2: '全队增伤%', d1: 3, d2: 20, fmt: r => `全队常驻防御 +${r.value || 2}、伤害 +${r.value2 || 15}%` },
    debuff_aura:    { label: '☠ 领域威压（压制敌方）', p1: '敌方防御-N', p2: '敌方命中-N', d1: 2, d2: 2, fmt: r => `敌方全体常驻防御 -${r.value || 2}、命中 -${r.value2 || 2}` },
    control_immune: { label: '⚡ 法则霸体（免疫袭扰/控制）', p1: '生效(1)', p2: '', d1: 1, d2: 0, fmt: () => '免疫一切破甲、致盲、削弱与控制效果' },
    crit_boost:     { label: '✦ 因果必暴（暴击扩域）', p1: '暴击阈值(如18)', p2: '', d1: 18, d2: 0, fmt: r => `所有攻击暴击范围扩大至 ${r.value || 18}-20` },
    execute:        { label: '⚰ 斩杀律令（残血即死/加伤）', p1: '残血阈值%', p2: '', d1: 25, d2: 0, fmt: r => `目标 HP ≤ ${r.value || 25}% 时伤害 ×1.5（≤ ${Math.floor((r.value || 25) / 2)}% 直接斩杀）` },
    burst_ult:      { label: '💥 主动奥义大招（限次爆发）', p1: '每场次数', p2: '群体目标数', d1: 1, d2: 3, hasDice: true, fmt: r => `主动爆发 ${r.dice || '6d10+10'} 必中（群${r.value2 || 2}，限${r.value || 1}次）` },
  };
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
    // 1. 复活 / 不死 / 重启 / 回溯
    if (/复活|重生|重启|不死|归零.*恢复|死亡回溯/.test(t + name)) {
      const cntM = t.match(/(\d+)\s*次/) || (/(?:多次|反复)/.test(t) ? [null, '3'] : [null, '1']);
      const pctM = t.match(/(\d+)\s*%/);
      const isFull = /满血|全部|100%/.test(t);
      out.push({
        tier, name, effectType: 'revive',
        value: Math.min(10, Math.max(1, parseInt(cntM[1], 10) || 1)),
        value2: isFull ? 100 : (pctM ? Math.min(100, Math.max(10, parseInt(pctM[1], 10))) : 50),
        desc: t,
      });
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
    // 7. 领域每轮真伤
    if (/每轮.*(?:伤害|暗蚀|灼烧|侵蚀)/.test(t)) {
      const dm = t.match(/(\d*[dD]\d+)/);
      const nm = t.match(/(\d+)\s*点/);
      out.push({ tier, name, effectType: 'true_dmg_aura', value: dm ? Math.round(diceAvg(dm[1])) : (nm ? parseInt(nm[1], 10) : 15), value2: 0, desc: t });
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
    pushFrom(tpl.laws, 'law', false);
    pushFrom(tpl.powers, 'power', false);
    pushFrom(tpl.abilities, 'power', false);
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
    if (/治疗|治愈|恢复|回血|愈合/.test(name + col1 + rest)) role = 'heal';
    else if (/嘲讽|守御|防御|壁垒|举盾|格挡|护盾/.test(name + col1 + rest)) role = 'defend';
    else if (/号令|鼓舞|辅助|光环|增益|祝福|强化/.test(name + col1 + rest)) role = 'support';
    else if (/袭扰|破甲|致盲|束缚|减速|削弱|封锁|恐惧|哀嚎|牵制/.test(name + col1 + rest)) role = 'harass';

    const attr = inferAttr(col1 + ' ' + rest, attrs);
    const auto = role === 'heal' || role === 'defend' || role === 'support' || /自动|必中|无视闪避/.test(col2 + rest + col1);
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
    const roleZh = { attack: '进攻', heal: '治疗', defend: '防御护盾', support: '辅助增益', harass: '袭扰破甲' }[a.role || 'attack'] || '进攻';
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
        ...extractSpecialRulesFromDict(assets['奥义'] || mc['奥义'], 'ougi'),
        ...extractSpecialRulesFromDict(assets['权能'] || mc['权能'], 'power'),
        ...extractSpecialRulesFromDict(assets['法则'] || assets['加护'] || mc['法则'] || mc['加护'], 'law'),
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

  // ── 2.3 实战快照构建（融合装备 + 奥义/权能/法则规则原子 + 多阶段状态）──
  function compileRulesSummary(specialRules) {
    const sum = {
      revivesLeft: 0, reviveHpPct: 0,
      dmgReducePct: 0, reflectPct: 0, trueDmgAura: 0, lifestealPct: 0, shieldRegen: 0,
      teamDefAura: 0, teamDmgPctAura: 0, enemyDefDebuff: 0, enemyHitDebuff: 0,
      controlImmune: false, critMin: 20, executePct: 0,
      burstUlts: [],
    };
    for (const r of (specialRules || [])) {
      const v1 = Number(r.value) || 0;
      const v2 = Number(r.value2) || 0;
      switch (r.effectType) {
        case 'revive': sum.revivesLeft += Math.max(1, v1); sum.reviveHpPct = Math.max(sum.reviveHpPct, v2 || 50); break;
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
    const effCritMin = Math.min(eqCritMin, rules.critMin);

    const attacks = (unit.attacks || []).map(a => {
      let dice = a.dice || '1d8+2';
      const role = a.role || (a.isHeal ? 'heal' : 'attack');
      if (role === 'attack' || role === 'harass') {
        if (eqFlatDmg) dice += `+${eqFlatDmg}`;
        if (eqExtraDice.length) dice += '+' + eqExtraDice.join('+');
      }
      return {
        ...a, role, isHeal: role === 'heal',
        hit: (Number(a.hit) || 0) + eqHit, dice,
        critMin: Math.min(a.critMin || 20, effCritMin),
        elem: a.elem && a.elem !== 'phys' ? a.elem : (eqElem || a.elem || 'phys'),
        usesLeft: a.isUltimate ? 1 : 999,
      };
    });
    for (const bu of rules.burstUlts) attacks.push(bu);
    if (!attacks.some(a => a.role === 'attack' || a.role === 'harass')) {
      attacks.push({ name: '基础打击', role: 'attack', type: '物理', attr: '力量', hit: 3 + eqHit, dice: '1d8+2', cost: {}, hits: 1, aoe: 1, auto: false, critMin: effCritMin, elem: eqElem || 'phys', usesLeft: 999 });
    }

    return {
      uid: unit.uid, name: unit.name, side: unit.side,
      rank: rk.name, rankInfo: rk, lv: Number(unit.lv) || 1,
      race: unit.race || '人类', title: unit.title || '',
      tactic: unit.tactic || 'balanced',
      hp, maxHp: hp, mp, maxMp: mp, sp, maxSp: sp,
      shield: rules.shieldRegen,
      def, init, regen, attrs, attacks,
      equipHitBonus: eqHit,
      equipExtraDice: eqExtraDice.join('+'),
      specialRules: effectiveRules.map(r => ({ ...r })),
      rules,
      phaseIdx: 0,
      phases: (unit.phases || []).map(p => ({ ...p })),
      buffs: { defUp: 0, hitUp: 0, dmgPctUp: 0, taunt: 0, guard: 0 },
      debuffs: { armorBreak: 0, blind: 0, weaken: 0 },
      stats: { dmgDealt: 0, dmgTaken: 0, healed: 0, hits: 0, misses: 0, crits: 0, revivesUsed: 0, phasesCleared: 0 },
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
    u.debuffs = { armorBreak: 0, blind: 0, weaken: 0 };
    u.stats.phasesCleared++;
    return next;
  }

  /** 死亡拦截公共函数：优先触发【多次复活法则/权能】，耗尽后再触发【多阶段变身】 */
  function handleZeroHpIntercept(u, round, recordLog, events) {
    let revived = false;
    let phaseSwitched = null;
    if (u.hp <= 0) {
      if (u.rules.revivesLeft > 0) {
        u.rules.revivesLeft--;
        u.stats.revivesUsed++;
        u.hp = Math.max(1, Math.round(u.maxHp * ((u.rules.reviveHpPct || 50) / 100)));
        u.debuffs = { armorBreak: 0, blind: 0, weaken: 0 };
        revived = true;
        if (recordLog) {
          events.push({
            type: 'revive', round, actorUid: u.uid, actorName: u.name, side: u.side,
            hp: u.hp, maxHp: u.maxHp, left: u.rules.revivesLeft,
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
      }
    }
    return { revived, phaseSwitched };
  }

  /** 处理伤害落地（吸收护盾 → 坦克援护 → 减伤/反伤 → 复活法则 → 多阶段变身） */
  function applyDamageWithMechanics(attacker, target, rawDmg, allAlliesOfTarget, round, recordLog, events, ignoreShield) {
    let dmg = rawDmg;
    // 1. 绝境减伤法则/权能
    if (target.rules.dmgReducePct > 0) {
      dmg = Math.max(1, Math.round(dmg * (1 - target.rules.dmgReducePct / 100)));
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
      if (attacker.hp <= 0) handleZeroHpIntercept(attacker, round, recordLog, events);
    }

    // 7. 受击者死亡拦截
    const { revived, phaseSwitched } = handleZeroHpIntercept(target, round, recordLog, events);

    return { finalDmg: dmg, oldHp, shieldAbsorbed, guardedBy: guardedBy?.name || '', executed, reflected, revived, phaseSwitched };
  }

  /** 确定性单场战斗模拟（含战术 AI、护盾/Buff/Debuff、奥义权能法则与多阶段变身） */
  function simulateSingleBattle(sideAUnits, sideBUnits, options = {}) {
    const seed = options.seed || 1;
    const maxRounds = options.maxRounds || 40;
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
      events.push({ type: 'init', round: 0, order: initOrder.map(x => ({ uid: x.u.uid, name: x.u.name, side: x.u.side, total: x.total })) });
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

    let round = 0, totalHits = 0, totalMisses = 0, totalCrits = 0;

    while (round < maxRounds && aliveOf('A').length > 0 && aliveOf('B').length > 0) {
      round++;
      if (recordLog) events.push({ type: 'round_start', round });

      for (const { u } of initOrder) {
        if (u.hp <= 0) continue;
        const allies = aliveOf(u.side);
        const foes = aliveOf(u.side === 'A' ? 'B' : 'A');
        if (!foes.length) break;

        // 递减自身 Buff/Debuff 回合
        for (const k of Object.keys(u.buffs)) if (u.buffs[k] > 0) u.buffs[k]--;
        for (const k of Object.keys(u.debuffs)) if (u.debuffs[k] > 0) u.debuffs[k]--;

        // 回合初再生与护盾壁垒
        if (u.regen > 0 && u.hp < u.maxHp) {
          const oldHp = u.hp;
          u.hp = Math.min(u.maxHp, u.hp + u.regen);
          u.stats.healed += (u.hp - oldHp);
          if (recordLog) events.push({ type: 'regen', round, actorUid: u.uid, actorName: u.name, side: u.side, amount: u.hp - oldHp, hp: u.hp, maxHp: u.maxHp });
        }
        if (u.rules.shieldRegen > 0) {
          u.shield = Math.max(u.shield, u.rules.shieldRegen);
        }
        // 回合初领域每轮真伤
        if (u.rules.trueDmgAura > 0) {
          for (const f of foes) {
            if (f.hp <= 0) continue;
            const res = applyDamageWithMechanics(u, f, u.rules.trueDmgAura, foes, round, recordLog, events, false);
            if (recordLog) {
              events.push({ type: 'aura_dmg', round, actorUid: u.uid, actorName: u.name, targetUid: f.uid, targetName: f.name, dmg: res.finalDmg, targetHp: f.hp, targetMaxHp: f.maxHp, defeated: f.hp <= 0 });
            }
          }
          if (!aliveOf(u.side === 'A' ? 'B' : 'A').length) break;
        }

        // 筛选可用技能
        const usable = u.attacks.filter(a => (a.usesLeft > 0) && (a.cost?.MP || 0) <= u.mp && (a.cost?.SP || 0) <= u.sp);
        if (!usable.length) continue;

        const healSkills = usable.filter(a => a.role === 'heal');
        const defSkills = usable.filter(a => a.role === 'defend');
        const supSkills = usable.filter(a => a.role === 'support');
        const harSkills = usable.filter(a => a.role === 'harass');
        const atkSkills = usable.filter(a => a.role === 'attack' || a.role === 'harass');

        // ── 战术 AI 决策树（回血 / 防御嘲讽 / 辅助光环 / 袭扰破甲 / 强攻）──
        const healThreshold = u.tactic === 'healer' ? 0.78 : u.tactic === 'attacker' ? 0.35 : 0.55;
        const injured = allies.filter(a => a.hp / a.maxHp < healThreshold).sort((a, b) => (a.hp / a.maxHp) - (b.hp / b.maxHp));

        // 1) 治疗续航决策
        if (injured.length && healSkills.length) {
          const sk = healSkills[0];
          u.mp = Math.max(0, u.mp - (sk.cost?.MP || 0));
          u.sp = Math.max(0, u.sp - (sk.cost?.SP || 0));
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
          continue;
        }

        // 2) 重装防御 / 嘲讽护盾决策
        if ((u.tactic === 'tank' || (u.tactic === 'balanced' && u.hp / u.maxHp < 0.45)) && defSkills.length && u.buffs.taunt === 0) {
          const sk = defSkills[0];
          u.mp = Math.max(0, u.mp - (sk.cost?.MP || 0));
          u.sp = Math.max(0, u.sp - (sk.cost?.SP || 0));
          const rolled = rollDiceExpr(sk.dice || '2d8+12', false, rng);
          const sh = Math.max(10, Math.round(rolled.total * u.rankInfo.mult));
          u.shield += sh;
          u.buffs.defUp = 2; u.buffs.taunt = 2; u.buffs.guard = 2;
          if (recordLog) {
            events.push({ type: 'tactic_act', round, actorUid: u.uid, actorName: u.name, side: u.side, role: 'defend', skill: sk.name, detail: `获得 +${sh} 护盾、防御+4，嘲讽吸引火力并开启援护（2轮）`, shield: u.shield, hp: u.hp, maxHp: u.maxHp });
          }
          continue;
        }

        // 3) 战术辅助 / 全队光环决策
        if ((u.tactic === 'support' || u.tactic === 'balanced') && supSkills.length && allies.some(a => a.buffs.dmgPctUp === 0)) {
          const sk = supSkills[0];
          u.mp = Math.max(0, u.mp - (sk.cost?.MP || 0));
          u.sp = Math.max(0, u.sp - (sk.cost?.SP || 0));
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
          continue;
        }

        // 4) 袭扰控制 / 破甲致盲优先，或强攻输出
        let chosenSkill = null;
        if (u.tactic === 'harasser' && harSkills.length && foes.some(f => !f.rules.controlImmune && f.debuffs.armorBreak === 0)) {
          chosenSkill = harSkills[0];
        } else {
          const pool = atkSkills.length ? atkSkills : usable;
          chosenSkill = pool.sort((a, b) => (diceAvg(b.dice) * (b.hits || 1) * Math.min(foes.length, b.aoe || 1)) - (diceAvg(a.dice) * (a.hits || 1) * Math.min(foes.length, a.aoe || 1)))[0];
        }
        if (!chosenSkill) continue;

        if (chosenSkill.usesLeft < 999) chosenSkill.usesLeft--;
        const mpC = chosenSkill.cost?.MP || 0, spC = chosenSkill.cost?.SP || 0;
        u.mp = Math.max(0, u.mp - mpC); u.sp = Math.max(0, u.sp - spC);

        // 目标选择：优先受到敌方嘲讽坦克吸引（75%概率强制打嘲讽者）
        const taunters = foes.filter(f => f.buffs.taunt > 0);
        let sortedFoes = [...foes].sort((a, b) => policy === 'first' ? 0 : policy === 'highestHp' ? b.hp - a.hp : a.hp - b.hp);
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
            const effectiveHitBonus = (chosenSkill.hit || 0) + (u.buffs.hitUp > 0 ? 2 : 0) - (u.debuffs.blind > 0 ? 3 : 0) - myAura.hitSub;
            const effectiveDc = Math.max(5, t.def + (t.buffs.defUp > 0 ? 3 : 0) - (t.debuffs.armorBreak > 0 ? 3 : 0) + foeAura.defAdd);
            let d20 = 20, hitTotal = 99, isHit = true, isCrit = false, isFumble = false;

            if (!chosenSkill.auto) {
              d20 = Math.floor(rng() * 20) + 1;
              hitTotal = d20 + sMod + u.rankInfo.bonus + effectiveHitBonus;
              isFumble = d20 === 1;
              isCrit = d20 >= (chosenSkill.critMin || 20);
              isHit = !isFumble && (isCrit || hitTotal >= effectiveDc);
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
            const dmgMult = u.rankInfo.mult * (1 + (myAura.dmgPct + (u.buffs.dmgPctUp > 0 ? 20 : 0) - (u.debuffs.weaken > 0 ? 20 : 0)) / 100);
            const rawDmg = Math.max(1, Math.round(rolled.total * dmgMult));

            // 袭扰命中施加破甲 + 致盲 + 削弱（非霸体目标）
            let harassApplied = false;
            if (chosenSkill.role === 'harass' && !t.rules.controlImmune) {
              t.debuffs.armorBreak = 2;
              t.debuffs.blind = 2;
              t.debuffs.weaken = 2;
              harassApplied = true;
            }

            const hitRes = applyDamageWithMechanics(u, t, rawDmg, aliveOf(t.side), round, recordLog, events, /无视护盾/.test(chosenSkill.eff || ''));

            if (recordLog) {
              events.push({
                type: 'attack', round, actorUid: u.uid, actorName: u.name, actorSide: u.side,
                targetUid: t.uid, targetName: t.name, targetSide: t.side,
                skill: chosenSkill.name, elem: chosenSkill.elem || 'phys', auto: !!chosenSkill.auto,
                d20, sMod, rankBonus: u.rankInfo.bonus, hitBonus: effectiveHitBonus, hitTotal, dc: effectiveDc,
                isHit: true, isCrit, isFumble: false, dmg: hitRes.finalDmg, detail: rolled.detail, mult: u.rankInfo.mult,
                oldHp: hitRes.oldHp, targetHp: t.hp, targetMaxHp: t.maxHp, targetShield: t.shield,
                shieldAbsorbed: hitRes.shieldAbsorbed, guardedBy: hitRes.guardedBy, executed: hitRes.executed,
                reflected: hitRes.reflected, harassApplied, actorMp: u.mp, actorSp: u.sp,
                defeated: t.hp <= 0,
              });
            }
          }
        }
      }
    }

    const aAlive = aliveOf('A'), bAlive = aliveOf('B');
    const winner = aAlive.length && !bAlive.length ? 'A' : bAlive.length && !aAlive.length ? 'B' : 'draw';
    const aHpPct = teamA.reduce((s, u) => s + u.hp, 0) / Math.max(1, teamA.reduce((s, u) => s + u.maxHp, 0));
    const bHpPct = teamB.reduce((s, u) => s + u.hp, 0) / Math.max(1, teamB.reduce((s, u) => s + u.maxHp, 0));
    const aDmg = teamA.reduce((s, u) => s + u.stats.dmgDealt, 0);
    const bDmg = teamB.reduce((s, u) => s + u.stats.dmgDealt, 0);
    const totalRevives = all.reduce((s, u) => s + u.stats.revivesUsed, 0);
    const maxPhaseReached = Math.max(1, ...all.map(u => 1 + u.stats.phasesCleared));

    return { winner, round, aAlive: aAlive.length, bAlive: bAlive.length, aHpPct, bHpPct, aDmg, bDmg, totalHits, totalMisses, totalCrits, totalRevives, maxPhaseReached, teamA, teamB, events };
  }

  function runMonteCarlo(sideAUnits, sideBUnits, opts = {}) {
    const runs = Math.min(5000, Math.max(10, Number(opts.runs) || 500));
    const seed0 = Number(opts.seed) || 1;
    const t0 = performance.now();
    const stat = { A: 0, B: 0, draw: 0, roundsSum: 0, minRound: 999, maxRound: 0, aSurvSum: 0, bSurvSum: 0, aHpPctSum: 0, bHpPctSum: 0, aDprSum: 0, bDprSum: 0, hits: 0, misses: 0, crits: 0, revivesSum: 0, maxPhaseSum: 0, roundBuckets: {} };
    for (let i = 0; i < runs; i++) {
      const r = simulateSingleBattle(sideAUnits, sideBUnits, { seed: seed0 + i * 7919, maxRounds: opts.maxRounds || 40, targetPolicy: opts.targetPolicy || 'lowestHp', recordLog: false });
      stat[r.winner]++; stat.roundsSum += r.round;
      if (r.round < stat.minRound) stat.minRound = r.round;
      if (r.round > stat.maxRound) stat.maxRound = r.round;
      const bKey = r.round <= 3 ? '1-3轮' : r.round <= 6 ? '4-6轮' : r.round <= 10 ? '7-10轮' : r.round <= 15 ? '11-15轮' : '16+轮';
      stat.roundBuckets[bKey] = (stat.roundBuckets[bKey] || 0) + 1;
      if (r.winner === 'A') { stat.aSurvSum += r.aAlive; stat.aHpPctSum += r.aHpPct; }
      if (r.winner === 'B') { stat.bSurvSum += r.bAlive; stat.bHpPctSum += r.bHpPct; }
      stat.aDprSum += r.aDmg / Math.max(1, r.round); stat.bDprSum += r.bDmg / Math.max(1, r.round);
      stat.hits += r.totalHits; stat.misses += r.totalMisses; stat.crits += r.totalCrits;
      stat.revivesSum += r.totalRevives; stat.maxPhaseSum += r.maxPhaseReached;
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
      avgRevives: +(stat.revivesSum / runs).toFixed(2), avgMaxPhase: +(stat.maxPhaseSum / runs).toFixed(2),
      roundBuckets: stat.roundBuckets, verdict,
    };
  }

  try {
    const api = { DB, simulateSingleBattle, runMonteCarlo, buildUnitSnapshot, parseCustomEquipLine, parseEquipText, parseCustomSkillLine, parseSkillsText, parseRuleAtomsFromText, importUnitsFromStatData };
    window.__ISERIA_PVE_ENGINE__ = api;
    pwin.__ISERIA_PVE_ENGINE__ = api;
  } catch (_e) {}

  // ── 3. CSS（破损羊皮纸卷轴 + 典籍微圆角烫金按钮 + 分标签构筑工坊）──
  const CSS = `
#arx-fab{ position:fixed; right:20px; bottom:86px; z-index:99988; width:56px; height:56px; cursor:pointer; user-select:none; display:flex; align-items:center; justify-content:center; filter:drop-shadow(0 6px 14px rgba(38,10,8,.58)); transition:transform .22s ease; }
#arx-fab:hover{ transform:scale(1.09) rotate(-4deg); }
#arx-fab svg{ width:56px; height:56px; display:block; }
#arx-backdrop{ position:fixed; inset:0; z-index:99992; display:none; align-items:center; justify-content:center; background:radial-gradient(circle at center, rgba(24,15,8,.76) 0%, rgba(10,6,3,.90) 100%); backdrop-filter:blur(3px); font-family:"Noto Serif SC","Songti SC","STKaiti","KaiTi",serif; color:#2d1f11; }
#arx-backdrop.open{ display:flex; }
#arx-scroll-wrap{ position:relative; width:min(1400px, 96vw); height:min(900px, 93vh); display:flex; align-items:stretch; justify-content:center; transform-origin:center center; animation:arxUnroll .55s cubic-bezier(.22,.82,.26,1) forwards; }
@keyframes arxUnroll{ 0%{ transform:scaleX(.06) scaleY(.94); opacity:.25; } 45%{ transform:scaleX(.62) scaleY(1.01); opacity:.92; } 100%{ transform:scaleX(1) scaleY(1); opacity:1; } }
.arx-roller{ flex:0 0 26px; position:relative; z-index:5; background:linear-gradient(90deg, #251509 0%, #5e3819 32%, #7c4c24 52%, #3d230e 84%, #1a0e06 100%); border-left:1px solid #160c04; border-right:1px solid #160c04; box-shadow:0 0 24px rgba(0,0,0,.72); }
.arx-roller::before, .arx-roller::after{ content:""; position:absolute; left:-5px; right:-5px; height:22px; background:linear-gradient(90deg, #5c3f14, #d4a84c 35%, #f2d58a 52%, #8e641d 82%, #4a310e); border:1px solid #2b1a07; border-radius:4px; box-shadow:0 3px 8px rgba(0,0,0,.55); }
.arx-roller::before{ top:-14px; } .arx-roller::after{ bottom:-14px; }
#arx-parchment{ flex:1 1 auto; min-width:0; position:relative; display:flex; flex-direction:column; background:radial-gradient(ellipse at 12% 14%, rgba(164,116,56,.22) 0%, transparent 45%), radial-gradient(ellipse at 88% 82%, rgba(132,78,34,.26) 0%, transparent 48%), radial-gradient(ellipse at 50% 50%, #f3e6c8 0%, #e7d4aa 68%, #cfb47e 100%); box-shadow:inset 0 0 72px rgba(92,54,18,.52), inset 0 0 18px rgba(56,28,8,.42); clip-path:polygon(0% 1.2%, 3% 0.3%, 7% 1.4%, 13% 0.4%, 21% 1.1%, 30% 0.2%, 41% 1.0%, 50% 0.3%, 62% 1.3%, 73% 0.4%, 84% 1.2%, 93% 0.3%, 100% 1.1%, 100% 98.7%, 95% 99.6%, 87% 98.5%, 77% 99.5%, 66% 98.8%, 55% 99.7%, 44% 98.6%, 33% 99.6%, 22% 98.8%, 12% 99.5%, 5% 98.6%, 0% 99.2%); overflow:hidden; }
#arx-parchment::before{ content:""; position:absolute; inset:0; pointer-events:none; z-index:1; background:linear-gradient(90deg, transparent 49.8%, rgba(92,58,24,.10) 50%, transparent 50.2%), linear-gradient(180deg, transparent 49.7%, rgba(92,58,24,.08) 50%, transparent 50.3%); }
#arx-parchment > *{ position:relative; z-index:2; }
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
.arx-ed-field{ display:flex; flex-direction:column; gap:3px; min-width:0; }
.arx-ed-field label{ font-size:11px; color:#5e3e1c; font-weight:700; }
.arx-ed-field input, .arx-ed-field select, .arx-ed-textarea{ width:100%; max-width:100%; padding:5px 7px; font-family:inherit; font-size:12px; border:1px solid #8a6234; border-radius:2px; background:#fcf6e6; color:#2b1708; }
.arx-ed-textarea{ min-height:76px; resize:vertical; font-family:Consolas,"Noto Serif SC",monospace; line-height:1.5; }
.arx-form-card{ padding:10px 12px; border:1px solid #8a6234; background:rgba(255,249,235,.72); border-radius:2px; display:flex; flex-direction:column; gap:8px; }
.arx-item-list{ display:flex; flex-direction:column; gap:6px; }
.arx-item-row{ display:flex; align-items:center; justify-content:space-between; gap:8px; padding:7px 10px; border:1px solid rgba(122,82,38,.45); background:rgba(252,245,228,.9); border-radius:2px; }
.arx-rule-badge{ display:inline-block; font-size:11px; padding:1px 7px; border-radius:2px; background:#e7f3e8; border:1px solid #3c7d48; color:#1c5226; font-weight:700; margin-top:3px; }
.arx-ed-foot{ padding:10px 16px; border-top:1.5px solid #8a6234; display:flex; justify-content:flex-end; gap:8px; }
@media (max-width: 980px){ #arx-body{ grid-template-columns:1fr; overflow-y:auto; } .arx-roller{ display:none; } .arx-ed-grid, .arx-ed-grid4{ grid-template-columns:1fr 1fr; } }
`;

  const styleEl = pdoc.createElement('style');
  styleEl.id = 'arx-style-v3';
  styleEl.textContent = CSS;
  pdoc.head.appendChild(styleEl);

  const fab = pdoc.createElement('div');
  fab.id = 'arx-fab';
  fab.title = '伊瑟利亚 · 破损古卷演武台 & 蒙特卡洛战力模拟器';
  fab.innerHTML = `<svg viewBox="0 0 64 64"><defs><radialGradient id="arxWaxG" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#d44234"/><stop offset="65%" stop-color="#8c1c14"/><stop offset="100%" stop-color="#4e0c08"/></radialGradient></defs><path d="M32 3 C41 2, 50 7, 56 15 C61 23, 62 34, 58 44 C54 53, 45 60, 34 61 C23 62, 12 57, 7 48 C2 38, 3 25, 9 16 C15 7, 23 4, 32 3 Z" fill="url(#arxWaxG)" stroke="#3a0805" stroke-width="1.6"/><circle cx="32" cy="32" r="21" fill="none" stroke="#f0cd86" stroke-width="1.3" stroke-dasharray="3 2" opacity=".72"/><text x="32" y="40" text-anchor="middle" font-size="24" fill="#fae3b0" font-weight="bold">⚔</text></svg>`;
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
          <small>全量世界书 ${DB.stats.totalEntities} 实体｜奥姆尼斯三阶段完全体｜奥义/权能/法则引擎｜6 大战术 AI｜表单+粘贴自由构筑</small>
        </div>
        <div id="arx-presets">
          <button class="arx-btn sm jade" id="arx-sync-save">📥 同步存档队伍</button>
          <button class="arx-btn sm" data-preset="dawn_vs_dragon">拂晓余烬 vs 朽龙</button>
          <button class="arx-btn sm" data-preset="legends_post_vs_omnis">觉醒四传奇 vs 三阶段奥姆尼斯</button>
          <button class="arx-btn sm" data-preset="hero_vs_boss">复活法则勇者 vs 蚀甲</button>
          <button class="arx-btn sm primary" id="arx-close">✕ 封卷</button>
        </div>
      </div>

      <div id="arx-body">
        <div class="arx-col">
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
            <button class="arx-btn primary" id="arx-run-live">▶ 破封演武（碰撞回放）</button>
            <button class="arx-btn" id="arx-run-instant">⚡ 瞬时单场</button>
            <button class="arx-btn gold" id="arx-run-mc">🎲 蒙特卡洛压测</button>
            <select id="arx-mc-runs"><option value="100">100 场</option><option value="500" selected>500 场</option><option value="1000">1000 场</option><option value="3000">3000 场</option></select>
            <select id="arx-policy"><option value="lowestHp" selected>集火残血</option><option value="highestHp">先打高血</option><option value="first">按顺位</option></select>
            <select id="arx-speed"><option value="420">1x 慢放</option><option value="220" selected>2x 标准</option><option value="90">4x 疾速</option></select>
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

        <div class="arx-col">
          <div class="arx-col-head"><span>☠ 乙阵营（守擂/BOSS）</span><button class="arx-btn sm gold" id="arx-add-custom-b">＋ 自建</button></div>
          <div class="arx-col-body" style="flex:0 0 38%; border-bottom:1.5px double #8a6234;" id="arx-list-b"></div>
          <div class="arx-col-head"><span>📚 世界书全量图鉴 (${DB.stats.totalEntities})</span></div>
          <div class="arx-search-box">
            <input type="text" id="arx-search" placeholder="搜姓名/四传奇/奥姆尼斯/魔兽">
            <select id="arx-group-filter"></select>
          </div>
          <div class="arx-col-body" id="arx-roster-list"></div>
        </div>
      </div>

      <!-- 多页签可视化构筑工坊弹窗 -->
      <div class="arx-modal-mask" id="arx-editor-mask">
        <div class="arx-modal-box">
          <div class="arx-ed-head"><span id="arx-ed-title">✎ 自由构筑工坊</span><button class="arx-btn sm" id="arx-ed-cancel">✕</button></div>
          <div class="arx-ed-tabs" id="arx-ed-tabs">
            <div class="arx-ed-tab active" data-edtab="base">① 基础与战术</div>
            <div class="arx-ed-tab" data-edtab="equip">② ⚙ 装备工坊</div>
            <div class="arx-ed-tab" data-edtab="skill">③ ⚔ 技能与战术招式</div>
            <div class="arx-ed-tab" data-edtab="rules">④ ✧奥义 / ❖权能 / ⚖法则</div>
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
      attacks: parseSkillsText('重刃斩击 | 力量 | +6 | 2d8+5 | 无消耗 | 进攻\n炎风双重斩 | 力量 | +8 | 2d10+6 | SP8 | 进攻 连击2 火焰\n破绽袭扰 | 敏捷 | +7 | 2d6+4 | SP4 | 袭扰破甲 风', attrs),
      specialRules: [
        { tier: 'law', name: '法则·不灭轮回', effectType: 'revive', value: 3, value2: 50, desc: '战斗中可复活3次，每次恢复50%生命并清除减益' },
        { tier: 'ougi', name: '奥义·炎风断界', effectType: 'burst_ult', value: 1, value2: 2, dice: '7d10+12', costSp: 15, costMp: 15, elem: 'fire', desc: '主动奥义爆发' },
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
    state.draft = {
      side, ref: unit,
      data: JSON.parse(JSON.stringify(unit)),
    };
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
  }

  function renderEditorTab() {
    if (!state.draft) return;
    const d = state.draft.data;
    backdrop.querySelectorAll('.arx-ed-tab').forEach(t => t.classList.toggle('active', t.dataset.edtab === state.draftTab));
    const body = $('#arx-ed-body');

    if (state.draftTab === 'base') {
      body.innerHTML = `
        <div class="arx-ed-grid">
          <div class="arx-ed-field"><label>单位名称</label><input id="ed-name" value="${d.name}"></div>
          <div class="arx-ed-field"><label>位阶（命中加值 / 伤害倍率）</label><select id="ed-rank">${RANK_LIST.map(r => `<option value="${r}" ${d.rank === r ? 'selected' : ''}>${r}（+${RANK_TABLE[r].bonus} / ×${RANK_TABLE[r].mult}）</option>`).join('')}</select></div>
          <div class="arx-ed-field"><label>战斗战术定位（控制 AI 行为）</label><select id="ed-tactic">${Object.entries(TACTIC_META).map(([k, v]) => `<option value="${k}" ${(d.tactic || 'balanced') === k ? 'selected' : ''}>${v.label} — ${v.desc}</option>`).join('')}</select></div>
          <div class="arx-ed-field"><label>等级 Lv</label><input id="ed-lv" type="number" min="1" max="30" value="${d.lv}"></div>
          <div class="arx-ed-field"><label>基础最大 HP</label><input id="ed-hp" type="number" min="1" value="${d.hp}"></div>
          <div class="arx-ed-field"><label>基础最大 MP</label><input id="ed-mp" type="number" min="0" value="${d.mp}"></div>
          <div class="arx-ed-field"><label>基础最大 SP</label><input id="ed-sp" type="number" min="0" value="${d.sp}"></div>
          <div class="arx-ed-field"><label>基础防御值 DC</label><input id="ed-def" type="number" min="5" max="45" value="${d.def}"></div>
          <div class="arx-ed-field"><label>先攻修正 / 每轮再生</label><div style="display:flex;gap:5px;"><input id="ed-init" type="number" value="${d.init}" title="先攻修正"><input id="ed-regen" type="number" min="0" value="${d.regen || 0}" title="每轮再生HP"></div></div>
        </div>
        <div style="font-weight:800;color:#4a2b10;border-bottom:1px dashed #8a6234;padding-bottom:2px;">◆ 六维属性</div>
        <div class="arx-ed-grid6">
          ${ATTR_LIST.map(ak => `<div class="arx-ed-field"><label>${ak}</label><input data-ed-attr="${ak}" type="number" min="1" max="45" value="${d.attrs[ak] ?? 10}"></div>`).join('')}
        </div>`;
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
              <div><b>[${e.slot}] ${e.name}</b> <small style="color:#6b4b28;">${e.effect || ''}</small></div>
              <button class="arx-btn sm" type="button" data-rm-eq="${i}">✕ 卸下</button>
            </div>`).join('') : '<div style="color:#7a5b38;">暂无装备</div>'}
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
      body.innerHTML = `
        <div class="arx-form-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b style="color:#4a2b10;">＋ 可视化创建技能 / 战术招式（进攻 · 回血 · 防御嘲讽 · 辅助增益 · 袭扰破甲）</b>
            <button class="arx-btn sm" type="button" id="ed-sk-toggle-paste">📋 批量粘贴模式</button>
          </div>
          <div class="arx-ed-grid4">
            <div class="arx-ed-field"><label>招式名称</label><input id="skf-name" placeholder="如：破绽袭扰 / 圣光护盾"></div>
            <div class="arx-ed-field"><label>战术功能类型</label><select id="skf-role">${Object.entries(SKILL_ROLE_META).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}</select></div>
            <div class="arx-ed-field"><label>主检定属性</label><select id="skf-attr">${ATTR_LIST.map(a => `<option value="${a}">${a}</option>`).join('')}</select></div>
            <div class="arx-ed-field"><label>元素类型</label><select id="skf-elem">${Object.entries(ELEM_META).map(([k, v]) => `<option value="${k}">${v.icon} ${v.name}</option>`).join('')}</select></div>
            <div class="arx-ed-field"><label>伤害 / 治疗 / 护盾骰</label><input id="skf-dice" value="2d8+5"></div>
            <div class="arx-ed-field"><label>命中加值 +N</label><input id="skf-hit" type="number" value="6"></div>
            <div class="arx-ed-field"><label>SP / MP 消耗</label><div style="display:flex;gap:4px;"><input id="skf-sp" type="number" min="0" value="0" placeholder="SP"><input id="skf-mp" type="number" min="0" value="0" placeholder="MP"></div></div>
            <div class="arx-ed-field"><label>连击 / 群体 / 暴击</label><div style="display:flex;gap:4px;"><input id="skf-hits" type="number" min="1" max="6" value="1" title="连击次数"><input id="skf-aoe" type="number" min="1" max="8" value="1" title="群体目标数"><input id="skf-crit" type="number" min="15" max="20" value="20" title="暴击阈值"></div></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <label style="font-size:12px;cursor:pointer;"><input type="checkbox" id="skf-auto"> 必中 / 无需命中检定（治疗、防御、辅助默认必中）</label>
            <button class="arx-btn gold" type="button" id="skf-add-btn">＋ 添加招式</button>
          </div>
        </div>

        <div id="ed-sk-paste-box" class="arx-form-card" style="display:none;">
          <b>📋 批量文本粘贴导入（兼容世界书原生格式）</b>
          <textarea class="arx-ed-textarea" id="ed-sk-paste-ta">${(d.attacks || []).map(formatSkillToLine).join('\n')}</textarea>
          <div style="display:flex;justify-content:flex-end;"><button class="arx-btn sm primary" type="button" id="ed-sk-paste-apply">解析并替换招式列表</button></div>
        </div>

        <div style="font-weight:800;color:#4a2b10;">◆ 当前已掌握招式（${d.attacks.length} 项）</div>
        <div class="arx-item-list">
          ${d.attacks.map((a, i) => {
            const rm = SKILL_ROLE_META[a.role || 'attack'] || SKILL_ROLE_META.attack;
            const costTxt = [a.cost?.SP ? `SP${a.cost.SP}` : '', a.cost?.MP ? `MP${a.cost.MP}` : ''].filter(Boolean).join(' ') || '无消耗';
            return `<div class="arx-item-row">
              <div>
                <span class="arx-rank-stamp" style="background:${rm.color};margin-right:5px;">${rm.label}</span>
                <b>${a.name}</b> · ${a.attr} ${a.auto ? '必中' : '+' + a.hit} · <code>${a.dice}</code> · ${costTxt}${a.hits > 1 ? ` · 连击×${a.hits}` : ''}${a.aoe > 1 ? ` · 群${a.aoe}` : ''}
              </div>
              <button class="arx-btn sm" type="button" data-rm-sk="${i}">✕ 移除</button>
            </div>`;
          }).join('')}
        </div>`;

      $('#ed-sk-toggle-paste').addEventListener('click', () => { const b = $('#ed-sk-paste-box'); b.style.display = b.style.display === 'none' ? 'flex' : 'none'; });
      $('#ed-sk-paste-apply').addEventListener('click', () => { d.attacks = parseSkillsText($('#ed-sk-paste-ta').value, d.attrs); renderEditorTab(); });
      $('#skf-add-btn').addEventListener('click', () => {
        const role = $('#skf-role').value;
        const name = ($('#skf-name').value || '').trim() || SKILL_ROLE_META[role].label;
        const sp = Math.max(0, parseInt($('#skf-sp').value, 10) || 0);
        const mp = Math.max(0, parseInt($('#skf-mp').value, 10) || 0);
        const cost = {}; if (sp) cost.SP = sp; if (mp) cost.MP = mp;
        const dice = ($('#skf-dice').value || '').trim() || '2d6+4';
        d.attacks.push({
          name, role, type: SKILL_ROLE_META[role].label, attr: $('#skf-attr').value,
          hit: parseInt($('#skf-hit').value, 10) || 0, dice, cost,
          hits: Math.max(1, parseInt($('#skf-hits').value, 10) || 1),
          aoe: Math.max(1, parseInt($('#skf-aoe').value, 10) || 1),
          critMin: Math.max(15, Math.min(20, parseInt($('#skf-crit').value, 10) || 20)),
          auto: $('#skf-auto').checked || role === 'heal' || role === 'defend' || role === 'support',
          elem: $('#skf-elem').value, isHeal: role === 'heal', healDice: role === 'heal' ? dice : '',
        });
        renderEditorTab();
      });
      body.querySelectorAll('[data-rm-sk]').forEach(btn => btn.addEventListener('click', () => { d.attacks.splice(parseInt(btn.dataset.rmSk, 10), 1); renderEditorTab(); }));
      return;
    }

    if (state.draftTab === 'rules') {
      body.innerHTML = `
        <div class="arx-form-card">
          <b style="color:#4a2b10;">✦ 独立铭刻【✧ 奥义 / ❖ 权能 / ⚖ 法则】（结构化积木 + 自然语言解析双引擎，100% 实机跑通）</b>
          <div class="arx-ed-grid4">
            <div class="arx-ed-field"><label>位格层级</label>
              <select id="rlf-tier"><option value="law">⚖ 法则（神话改写规则）</option><option value="power">❖ 权能（传说领域/光环）</option><option value="ougi">✧ 奥义（史诗底牌大招）</option></select>
            </div>
            <div class="arx-ed-field"><label>规则名称</label><input id="rlf-name" placeholder="如：不灭轮回 / 拟态领域"></div>
            <div class="arx-ed-field" style="grid-column:span 2;"><label>规则执行效果（让脚本真正理解的核心逻辑）</label>
              <select id="rlf-eff">${Object.entries(RULE_EFFECT_META).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}</select>
            </div>
          </div>
          <div class="arx-ed-grid4">
            <div class="arx-ed-field"><label id="rlf-p1-lbl">复活次数</label><input id="rlf-v1" type="number" value="3"></div>
            <div class="arx-ed-field"><label id="rlf-p2-lbl">每次回血%</label><input id="rlf-v2" type="number" value="50"></div>
            <div class="arx-ed-field" id="rlf-dice-wrap" style="display:none;"><label>大招伤害骰</label><input id="rlf-dice" value="7d10+12"></div>
            <div class="arx-ed-field" style="grid-column:span 2;"><label>补充中文描述（或直接粘贴法则设定，点右侧「语义识别」）</label><input id="rlf-desc" placeholder="如：战斗中可复活3次，每次恢复50%生命并清除负面"></div>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button class="arx-btn sm" type="button" id="rlf-auto-parse">🔍 从中文描述自动识别规则</button>
            <button class="arx-btn purple" type="button" id="rlf-add-btn">✦ 铭刻此规则</button>
          </div>
        </div>

        <div style="font-weight:800;color:#4a2b10;">◆ 已铭刻的奥义 / 权能 / 法则（${(d.specialRules || []).length} 条）</div>
        <div class="arx-item-list">
          ${(d.specialRules || []).length ? d.specialRules.map((r, i) => {
            const tm = RULE_TIER_META[r.tier] || RULE_TIER_META.law;
            const em = RULE_EFFECT_META[r.effectType];
            return `<div class="arx-item-row" style="background:${tm.bg};border-left:4px solid ${tm.color};">
              <div>
                <span class="arx-rank-stamp" style="background:${tm.color};margin-right:6px;">${tm.label}</span><b>${r.name}</b>
                ${r.desc ? `<div style="font-size:11px;color:#5a3b1b;margin-top:2px;">${r.desc}</div>` : ''}
                <div class="arx-rule-badge">✓ 引擎执行：${em ? em.fmt(r) : r.effectType}</div>
              </div>
              <button class="arx-btn sm" type="button" data-rm-rl="${i}">✕ 剥离</button>
            </div>`;
          }).join('') : '<div style="color:#7a5b38;">尚未铭刻任何奥义/权能/法则。上方可直接创建如「复活3次」「反伤35%」「每轮真伤」等规则！</div>'}
        </div>`;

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
          value: Number($('#rlf-v1').value) || 0,
          value2: Number($('#rlf-v2').value) || 0,
          dice: ($('#rlf-dice').value || '').trim(),
          desc: ($('#rlf-desc').value || '').trim(),
        });
        renderEditorTab();
      });
      body.querySelectorAll('[data-rm-rl]').forEach(btn => btn.addEventListener('click', () => { d.specialRules.splice(parseInt(btn.dataset.rmRl, 10), 1); renderEditorTab(); }));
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
    const aEl = backdrop.querySelector(`[data-tok="${ev.actorUid}"]`);
    const tEl = backdrop.querySelector(`[data-tok="${ev.targetUid || ev.actorUid}"]`);
    if (!aEl || !tEl) return;
    const stRect = stage.getBoundingClientRect(), aRect = aEl.getBoundingClientRect(), tRect = tEl.getBoundingClientRect();
    const ax = ((aRect.left + aRect.width / 2 - stRect.left) / Math.max(1, stRect.width)) * 600;
    const ay = ((aRect.top + aRect.height / 2 - stRect.top) / Math.max(1, stRect.height)) * 255;
    const tx = ((tRect.left + tRect.width / 2 - stRect.left) / Math.max(1, stRect.width)) * 600;
    const ty = ((tRect.top + tRect.height / 2 - stRect.top) / Math.max(1, stRect.height)) * 255;
    const elem = ELEM_META[ev.elem] || ELEM_META.phys;

    if (ev.type === 'phase_shift' || ev.type === 'revive') {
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
      fl.textContent = ev.type === 'phase_shift' ? `☠ 第${ev.phaseNum}阶段降临!` : `♾ 法则复活 +${ev.hp}`;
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
    if (ev.type === 'init') return `<div class="arx-log-round">✦ 先攻序列：${ev.order.map(o => `${o.name}(${o.total})`).join(' → ')}</div>`;
    if (ev.type === 'round_start') return `<div class="arx-log-round">━━ 第 ${ev.round} 回合 ━━</div>`;
    if (ev.type === 'phase_shift') return `<div class="arx-log-row phase">☠ 【多阶段变身】${ev.announce}（新面板：HP ${ev.hp}/${ev.maxHp} · 防御 ${ev.def}）</div>`;
    if (ev.type === 'revive') return `<div class="arx-log-row revive">♾ 【法则/权能·复活】<b>${ev.actorName}</b> 死而复生，恢复至 <b>${ev.hp}/${ev.maxHp} HP</b>（剩余复活：${ev.left} 次）</div>`;
    if (ev.type === 'regen') return `<div class="arx-log-row heal">✚ 【再生】${ev.actorName} 恢复 +${ev.amount} HP（${ev.hp}/${ev.maxHp}）</div>`;
    if (ev.type === 'aura_dmg') return `<div class="arx-log-row crit">🔥 【领域真伤】${ev.actorName} 的领域侵蚀 ${ev.targetName}，造成 <b>${ev.dmg} 真伤</b>（HP ${ev.targetHp}/${ev.targetMaxHp}）</div>`;
    if (ev.type === 'tactic_act') return `<div class="arx-log-row tactic">${ev.role === 'defend' ? '🛡' : '✦'} <b>${ev.actorName}</b> 施放【${ev.skill}】→ ${ev.detail}</div>`;
    if (ev.type === 'heal') return `<div class="arx-log-row heal">☀ <b>${ev.actorName}</b> 【${ev.skill}】→ <b>${ev.targetName}</b> +${ev.amount} HP（${ev.targetHp}/${ev.targetMaxHp}）</div>`;
    if (ev.type === 'attack') {
      const elem = ELEM_META[ev.elem] || ELEM_META.phys;
      const rollStr = ev.auto ? '必中' : `d20(${ev.d20})+修(${ev.sMod})+阶(${ev.rankBonus})+加(${ev.hitBonus})=${ev.hitTotal} vs DC${ev.dc}`;
      if (!ev.isHit) return `<div class="arx-log-row miss">${elem.icon} <b>${ev.actorName}</b> 【${ev.skill}】→ ${ev.targetName}｜${rollStr} → <b>${ev.isFumble ? '大失败' : '未命中'}</b></div>`;
      const extras = [
        ev.shieldAbsorbed ? `🛡盾挡${ev.shieldAbsorbed}` : '',
        ev.guardedBy ? `🛡${ev.guardedBy}援护减半` : '',
        ev.harassApplied ? '🕸破甲致盲' : '',
        ev.reflected ? `🪞反伤${ev.reflected}` : '',
        ev.executed ? '⚰法则斩杀' : '',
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

  function runSingle(animated) {
    if (!state.sideA.length || !state.sideB.length) return;
    stopPlayback(); switchTab('log');
    const seed = Math.floor(Math.random() * 999999) + 1;
    const res = simulateSingleBattle(state.sideA, state.sideB, { seed, targetPolicy: $('#arx-policy').value, recordLog: true });
    $('#arx-stage-seed').textContent = `种子 #${seed} · ${res.round}轮 · 复活${res.totalRevives}次 · 最高P${res.maxPhaseReached}`;
    const logPane = $('#arx-log-pane'); logPane.innerHTML = '';
    const winnerTxt = res.winner === 'A' ? '⚔ 甲阵营胜出！' : res.winner === 'B' ? '☠ 乙阵营胜出！' : '⚖ 双方战平';
    if (!animated) {
      renderStageTokens(res.teamA, res.teamB);
      logPane.innerHTML = res.events.map(formatEventHtml).join('') + `<div class="arx-log-round" style="color:#8e140e;border-left-color:#8e140e;">${winnerTxt}（${res.round} 轮｜甲总伤 ${res.aDmg} / 乙总伤 ${res.bDmg}）</div>`;
      logPane.scrollTop = logPane.scrollHeight;
      $('#arx-stage-round').textContent = `${winnerTxt} · 共 ${res.round} 回合`;
      return;
    }
    renderStageTokens(state.sideA.map(u => buildUnitSnapshot({ ...u, side: 'A' })), state.sideB.map(u => buildUnitSnapshot({ ...u, side: 'B' })));
    const delay = parseInt($('#arx-speed').value, 10) || 220;
    let idx = 0;
    function step() {
      if (idx >= res.events.length) {
        logPane.insertAdjacentHTML('beforeend', `<div class="arx-log-round" style="color:#8e140e;border-left-color:#8e140e;">${winnerTxt}（${res.round} 轮｜甲总伤 ${res.aDmg} / 乙总伤 ${res.bDmg}）</div>`);
        logPane.scrollTop = logPane.scrollHeight; $('#arx-stage-round').textContent = `${winnerTxt} · 共 ${res.round} 回合`; return;
      }
      const ev = res.events[idx++];
      if (ev.type === 'round_start') $('#arx-stage-round').textContent = `演武推演中 · 第 ${ev.round} 回合`;
      if (['attack', 'heal', 'phase_shift', 'revive', 'aura_dmg'].includes(ev.type)) spawnClashFx(ev);
      logPane.insertAdjacentHTML('beforeend', formatEventHtml(ev));
      logPane.scrollTop = logPane.scrollHeight;
      state.playbackTimer = setTimeout(step, ev.type === 'phase_shift' ? delay * 1.8 : ev.type === 'round_start' ? delay * 0.5 : delay);
    }
    step();
  }

  function runMcUI() {
    if (!state.sideA.length || !state.sideB.length) return;
    stopPlayback(); switchTab('mc');
    const mc = runMonteCarlo(state.sideA, state.sideB, { runs: parseInt($('#arx-mc-runs').value, 10) || 500, targetPolicy: $('#arx-policy').value, seed: 1 });
    $('#arx-stage-round').textContent = `蒙特卡洛 ${mc.runs} 场压测完成（${mc.ms}ms）· ${mc.verdict}`;
    const bucketOrder = ['1-3轮', '4-6轮', '7-10轮', '11-15轮', '16+轮'];
    const maxB = Math.max(1, ...bucketOrder.map(k => mc.roundBuckets[k] || 0));
    const histHtml = bucketOrder.map(k => {
      const cnt = mc.roundBuckets[k] || 0;
      return `<div class="arx-hist-row"><span class="arx-hist-lbl">${k}</span><div class="arx-hist-track"><div class="arx-hist-fill" style="width:${Math.round(cnt / maxB * 100)}%"></div></div><span style="width:72px;text-align:right;color:#4a2d10;">${cnt}场(${Math.round(cnt / mc.runs * 100)}%)</span></div>`;
    }).join('');
    $('#arx-mc-pane').innerHTML = `
      <div class="arx-mc-banner">
        <div><b style="font-size:14px;">🎲 蒙特卡洛战力平衡报告（N = ${mc.runs} 场 · ${mc.ms}ms）</b><div style="font-size:11px;color:#6b4b28;margin-top:2px;">甲：${state.sideA.map(u => u.name).join('、')} vs 乙：${state.sideB.map(u => u.name).join('、')}</div></div>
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
        <div class="arx-mc-stat"><span>平均推进阶段 / 复活</span><b>P${mc.avgMaxPhase} · ♾${mc.avgRevives}</b><span>含多阶段与复活法则</span></div>
        <div class="arx-mc-stat"><span>命中率 / 暴击率</span><b>${mc.hitRate}% / ${mc.critRate}%</b><span>胜场残血 甲${mc.aWinHpPct}% 乙${mc.bWinHpPct}%</span></div>
      </div>
      <div style="font-weight:800;color:#4a2b10;margin:8px 0 4px;">◆ 战斗回合分布</div>${histHtml}`;
  }

  // ── 9. 全局事件绑定 ──
  const toggleOverlay = (force) => { const open = force !== undefined ? force : !backdrop.classList.contains('open'); backdrop.classList.toggle('open', open); if (!open) stopPlayback(); };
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
    if (unit) { unit.tactic = sel.value; renderStageTokens(state.sideA.map(u => buildUnitSnapshot({ ...u, side: 'A' })), state.sideB.map(u => buildUnitSnapshot({ ...u, side: 'B' }))); }
  });

  backdrop.addEventListener('click', (e) => {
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
  if (pwin && pwin.toastr) pwin.toastr.info(`⚔ 破损古卷演武台 v3.2 已就绪（含魔王三阶段、奥义/权能/法则引擎与战术 AI）`);
})().catch(e => { console.error('[PVE竞技场 v3.2] 初始化失败:', e); });
