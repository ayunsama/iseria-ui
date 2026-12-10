// @ts-nocheck
// ============================================================================
// 伊瑟利亚大陆 3.9 · 破损古卷演武台 & 蒙特卡洛战力平衡模拟器（PVE 竞技场 v3.0）
//
// 核心升级：
//   1. 全量世界书图鉴内置（150 实体：105 角色 / 18 魔物BOSS与魔王 / 27 常规魔兽）
//   2. 自由构筑工坊：任意增删改位阶、等级、六维属性、HP/MP/SP/防御/先攻、武器/护甲/饰品、武技/法术/奥义
//   3. 线上同源确定性战斗引擎 + 移植 battle_sim.mjs 蒙特卡洛批量压测（100~5000 场毫秒直出）
//   4. 零圆角矩形设计：火漆蜡印破封入口 + 双胡桃木轴卷轴展开 + 破损锯齿羊皮纸纹理 + 实时战斗碰撞演绎
// ============================================================================
(async function () {
  'use strict';
  if (document.readyState !== 'complete') {
    await new Promise(r => window.addEventListener('load', r, { once: true }));
  }

  const pdoc = (window.parent && window.parent.document) || document;
  const pwin = (window.parent && window.parent.window) || window;
  if (pdoc.getElementById('arx-fab')) return; // 防重复注入

  // ── 1. 加载全量世界书数据库（优先读取已挂载的 __ISERIA_PVE_DB__，否则多镜像自动拉取）──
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
    const cacheKey = 'iseria_pve_db_v3';
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached && cached.length > 5000) {
        (0, eval)(cached);
        if (pwin.__ISERIA_PVE_DB__ || window.__ISERIA_PVE_DB__) {
          return pwin.__ISERIA_PVE_DB__ || window.__ISERIA_PVE_DB__;
        }
      }
    } catch (_e) {}
    for (const url of DB_MIRRORS) {
      try {
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) continue;
        const code = await res.text();
        if (!code.includes('__ISERIA_PVE_DB__')) continue;
        try { localStorage.setItem(cacheKey, code); } catch (_le) {}
        (0, eval)(code);
        if (pwin.__ISERIA_PVE_DB__ || window.__ISERIA_PVE_DB__) {
          return pwin.__ISERIA_PVE_DB__ || window.__ISERIA_PVE_DB__;
        }
      } catch (_e) {}
    }
    // 极端离线兜底最小库
    return {
      version: 'fallback',
      stats: { totalEntities: 2, bossCount: 1, beastCount: 0, charCount: 1, equipCount: 0, skillCount: 1 },
      roster: [
        { id: 'fb_louise', name: '露易丝·维拉', group: '拂晓余烬小队', sideHint: 'hero', race: '人类', title: '拂晓余烬队长·魔剑士', faction: '冒险者公会', rank: '精英', lv: 13, hp: 128, mp: 105, sp: 72, def: 18, init: 5, regen: 0, attrs: { 力量: 18, 敏捷: 20, 体质: 16, 智力: 20, 感知: 14, 魅力: 10 }, attacks: [{ name: '红焰斩', type: '近战/火', attr: '力量', hit: 10, dice: '2d8+5+2d6', cost: {}, hits: 1, aoe: 1, auto: false, elem: 'fire', eff: '燃烧1轮' }], abilities: [], ougis: [], powers: [], mechanics: [] },
        { id: 'fb_dragon', name: '朽龙', group: '魔物BOSS', sideHint: 'enemy', race: '亡灵龙', title: '五阶·灾兽', faction: '莫尔加纳', rank: '史诗', lv: 17, hp: 380, mp: 0, sp: 80, def: 21, init: 2, regen: 15, attrs: { 力量: 24, 敏捷: 10, 体质: 22, 智力: 4, 感知: 10, 魅力: 16 }, attacks: [{ name: '腐龙息', type: '死蚀', attr: '力量', hit: 11, dice: '5d8', cost: {}, hits: 1, aoe: 2, auto: false, elem: 'dark', eff: '锥形死蚀' }], abilities: ['亡骸再生：每轮回15HP'], ougis: [], powers: [], mechanics: [] },
      ],
      equipments: [],
      skills: [{ id: 'sk_slash', name: '重刃斩击', type: '物理', attr: '力量', hit: 3, dice: '1d10+4', cost: {}, hits: 1, aoe: 1, auto: false, elem: 'phys', eff: '基础攻击' }],
    };
  }

  const DB = await ensurePveDatabase();

  // ── 2. 线上 3.9 同源确定性战斗规则引擎 & 蒙特卡洛批量仿真器 ──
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
    let rest = s;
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
    const flatParts = [...rest.replace(/(\d*)[dD](\d+)/g, '').matchAll(/[+-]?\d+/g)];
    let flatSum = 0;
    for (const fm of flatParts) flatSum += parseInt(fm[0], 10);
    total += flatSum;
    const detail = parts.join('+') + (flatSum > 0 ? `+${flatSum}` : flatSum < 0 ? `${flatSum}` : '');
    return { total: Math.max(0, total), detail: detail || String(total) };
  }

  /** 将角色模板 + 装配装备合成最终实战快照 */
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

    const eqIds = unit.equipIds || {};
    for (const slot of ['武器', '护甲', '饰品']) {
      const eid = eqIds[slot];
      if (!eid) continue;
      const eq = (DB.equipments || []).find(e => e.id === eid);
      if (!eq || !eq.bonus) continue;
      const b = eq.bonus;
      for (const ak of ATTR_LIST) if (b[ak]) attrs[ak] += b[ak];
      if (b.hp) hp += b.hp;
      if (b.mp) mp += b.mp;
      if (b.sp) sp += b.sp;
      if (b.def) def += b.def;
      if (b.init) init += b.init;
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

  /**
   * 确定性单场战斗模拟（与 battle_sim.mjs 同一套逻辑，同时记录可供碰撞回放的事件流）
   */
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

    // 1. 先攻掷骰排序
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

        // 回合初再生（如朽龙亡骸再生、装备生命翡翠指环）
        if (u.regen > 0 && u.hp < u.maxHp) {
          const oldHp = u.hp;
          u.hp = Math.min(u.maxHp, u.hp + u.regen);
          u.stats.healed += (u.hp - oldHp);
          if (recordLog) {
            events.push({ type: 'regen', round, actorUid: u.uid, actorName: u.name, side: u.side, amount: u.hp - oldHp, hp: u.hp, maxHp: u.maxHp });
          }
        }

        // 筛选买得起的技能（奥义每场限 1 次）
        const usable = u.attacks.filter(a => {
          if (a.isUltimate && u.ultUsed) return false;
          const needMp = a.cost?.MP || 0;
          const needSp = a.cost?.SP || 0;
          return needMp <= u.mp && needSp <= u.sp;
        });
        if (!usable.length) continue;

        // 若有友军血量低于 55% 且自身有可用治疗技，优先施放治疗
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

        // 否则选择期望伤害最高的攻击技能（与 battle_sim.mjs 一致）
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
            let d20 = 20;
            let hitTotal = 99;
            let isHit = true;
            let isCrit = false;
            let isFumble = false;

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

  /** 蒙特卡洛批量平衡仿真（移植 battle_sim.mjs） */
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
    let verdictTone = 'gold';
    if (diff >= 60) { verdict = aRate > bRate ? '甲阵营绝对碾压' : '乙阵营绝对碾压'; verdictTone = 'crimson'; }
    else if (diff >= 30) { verdict = aRate > bRate ? '甲阵营显著占优' : '乙阵营显著占优'; verdictTone = 'amber'; }
    else if (diff >= 12) { verdict = aRate > bRate ? '甲阵营小幅领先' : '乙阵营小幅领先'; verdictTone = 'olive'; }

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
      verdictTone,
    };
  }

  // 暴露引擎给独立测试页与控制台自动化测试
  try {
    const api = { DB, simulateSingleBattle, runMonteCarlo, buildUnitSnapshot };
    window.__ISERIA_PVE_ENGINE__ = api;
    pwin.__ISERIA_PVE_ENGINE__ = api;
  } catch (_e) {}

  // ── 3. 破损羊皮纸 + 火漆印章卷轴展开 CSS（零圆角矩形语言）──
  const CSS = `
/* 入口：不规则手压猩红火漆印章 */
#arx-fab{
  position:fixed; right:20px; bottom:86px; z-index:99988;
  width:56px; height:56px; cursor:pointer; user-select:none;
  display:flex; align-items:center; justify-content:center;
  filter:drop-shadow(0 6px 14px rgba(38,10,8,.58));
  transition:transform .22s ease, filter .22s ease;
}
#arx-fab:hover{ transform:scale(1.09) rotate(-4deg); filter:drop-shadow(0 8px 18px rgba(120,18,14,.7)); }
#arx-fab svg{ width:56px; height:56px; display:block; }

/* 全屏遮罩与卷轴展开舞台 */
#arx-backdrop{
  position:fixed; inset:0; z-index:99992; display:none;
  align-items:center; justify-content:center;
  background:radial-gradient(circle at center, rgba(24,15,8,.76) 0%, rgba(10,6,3,.90) 100%);
  backdrop-filter:blur(3px);
  font-family:"Noto Serif SC","Songti SC","STKaiti","KaiTi",serif;
  color:#2d1f11;
}
#arx-backdrop.open{ display:flex; }

/* 双木轴卷轴框架（展开动画：从中央破封向两侧徐徐展卷） */
#arx-scroll-wrap{
  position:relative; width:min(1360px, 96vw); height:min(880px, 93vh);
  display:flex; align-items:stretch; justify-content:center;
  transform-origin:center center;
  animation:arxUnroll .58s cubic-bezier(.22,.82,.26,1) forwards;
}
@keyframes arxUnroll{
  0%  { transform:scaleX(.06) scaleY(.94); opacity:.25; }
  45% { transform:scaleX(.62) scaleY(1.01); opacity:.92; }
  100%{ transform:scaleX(1) scaleY(1); opacity:1; }
}

/* 左右深胡桃木雕花卷轴轴杆 + 黄铜端帽 */
.arx-roller{
  flex:0 0 26px; position:relative; z-index:5;
  background:linear-gradient(90deg, #251509 0%, #5e3819 32%, #7c4c24 52%, #3d230e 84%, #1a0e06 100%);
  border-left:1px solid #160c04; border-right:1px solid #160c04;
  box-shadow:0 0 24px rgba(0,0,0,.72), inset 0 0 8px rgba(255,212,138,.18);
}
.arx-roller::before, .arx-roller::after{
  content:""; position:absolute; left:-5px; right:-5px; height:22px;
  background:linear-gradient(90deg, #5c3f14, #d4a84c 35%, #f2d58a 52%, #8e641d 82%, #4a310e);
  border:1px solid #2b1a07;
  clip-path:polygon(10% 0, 90% 0, 100% 30%, 100% 70%, 90% 100%, 10% 100%, 0 70%, 0 30%);
  box-shadow:0 3px 8px rgba(0,0,0,.55);
}
.arx-roller::before{ top:-14px; }
.arx-roller::after{ bottom:-14px; }

/* 破损锯齿羊皮纸画布（彻底禁用圆角矩形，四边手撕锯齿缺口 + 陈旧焦边 + 纸纤维噪点） */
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
/* 羊皮纸折痕与纸纤维叠加层 */
#arx-parchment::before{
  content:""; position:absolute; inset:0; pointer-events:none; z-index:1;
  background:
    linear-gradient(90deg, transparent 49.8%, rgba(92,58,24,.10) 50%, transparent 50.2%),
    linear-gradient(180deg, transparent 49.7%, rgba(92,58,24,.08) 50%, transparent 50.3%);
}
#arx-parchment > *{ position:relative; z-index:2; }
#arx-parchment *{ box-sizing:border-box; border-radius:0 !important; }

/* 顶栏：古籍卷首题铭 */
#arx-header{
  flex:0 0 auto; display:flex; align-items:center; gap:12px; padding:12px 22px 10px;
  border-bottom:2px double #7c562c;
  background:linear-gradient(180deg, rgba(112,72,28,.16), rgba(112,72,28,.03));
}
.arx-seal-mini{
  width:34px; height:34px; flex:0 0 34px; display:flex; align-items:center; justify-content:center;
  background:radial-gradient(circle at 35% 32%, #c9382c, #7c1812 72%, #4a0c08);
  color:#f7dfb0; font-size:16px; font-weight:700;
  clip-path:polygon(18% 4%, 42% 0%, 66% 3%, 88% 12%, 98% 36%, 95% 65%, 86% 88%, 62% 98%, 35% 95%, 11% 86%, 2% 60%, 5% 28%);
  box-shadow:0 2px 6px rgba(42,8,4,.45);
}
#arx-title{ font-size:19px; font-weight:800; letter-spacing:3px; color:#3b200c; }
#arx-title small{ display:block; font-size:11px; letter-spacing:1.5px; color:#73512c; font-weight:400; margin-top:1px; }
#arx-presets{ display:flex; gap:6px; flex-wrap:wrap; margin-left:auto; }

/* 切角黄铜/羊皮纸按钮（严格零圆角） */
.arx-btn{
  cursor:pointer; font-family:inherit; font-size:12px; font-weight:700; letter-spacing:1px;
  padding:5px 12px; color:#3b230d; border:1px solid #7d592e;
  background:linear-gradient(180deg, #f6ead0, #e1cba0);
  clip-path:polygon(6px 0, calc(100% - 6px) 0, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0 calc(100% - 6px), 0 6px);
  transition:filter .15s, transform .1s;
}
.arx-btn:hover{ filter:brightness(1.07); }
.arx-btn:active{ transform:translateY(1px); }
.arx-btn.primary{
  color:#fdf2d8; border-color:#5a130c;
  background:linear-gradient(180deg, #b53224, #7c1c14);
}
.arx-btn.gold{
  color:#2b1906; border-color:#7d5616;
  background:linear-gradient(180deg, #ebd089, #c49638);
}
.arx-btn.sm{ padding:3px 8px; font-size:11px; }

/* 三栏主体 */
#arx-body{
  flex:1 1 auto; min-height:0; display:grid;
  grid-template-columns:285px 1fr 295px;
  gap:12px; padding:10px 18px 14px; overflow:hidden;
}
.arx-col{
  display:flex; flex-direction:column; min-height:0; overflow:hidden;
  border:1px solid rgba(114,78,38,.45);
  background:rgba(248,238,214,.46);
  box-shadow:inset 0 0 18px rgba(112,72,28,.12);
}
.arx-col-head{
  flex:0 0 auto; display:flex; align-items:center; justify-content:space-between;
  padding:7px 10px; border-bottom:1.5px solid #8a6234;
  background:linear-gradient(90deg, rgba(138,98,52,.18), rgba(138,98,52,.05));
  font-weight:800; font-size:13px; letter-spacing:2px; color:#3e220d;
}
.arx-col-body{ flex:1 1 auto; min-height:0; overflow-y:auto; padding:8px; display:flex; flex-direction:column; gap:7px; }
.arx-col-body::-webkit-scrollbar{ width:6px; }
.arx-col-body::-webkit-scrollbar-thumb{ background:rgba(122,82,38,.45); }

/* 参战者羊皮纸签（手撕折角纸片风格） */
.arx-unit-card{
  position:relative; padding:8px 9px;
  border:1px solid #8c6638; border-left:4px solid #8c261c;
  background:linear-gradient(135deg, rgba(252,244,224,.9), rgba(235,216,178,.78));
  clip-path:polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%);
  box-shadow:2px 2px 0 rgba(72,44,16,.18);
}
.arx-unit-card.side-b{ border-left-color:#294e6e; }
.arx-unit-top{ display:flex; align-items:center; justify-content:space-between; gap:6px; }
.arx-unit-name{ font-weight:800; font-size:13px; color:#2b1708; }
.arx-rank-stamp{
  font-size:10px; font-weight:800; padding:1px 5px; color:#fdf5e2;
  letter-spacing:1px;
}
.arx-unit-meta{ font-size:11px; color:#6b4b28; margin-top:3px; line-height:1.45; }
.arx-unit-eq{ font-size:10.5px; color:#5a3d1e; margin-top:3px; border-top:1px dashed rgba(122,82,38,.35); padding-top:3px; }
.arx-unit-ops{ display:flex; gap:4px; margin-top:5px; }

/* 中栏：演武碰撞舞台 + 蒙特卡洛面板 + 战报卷轴 */
#arx-center{ display:flex; flex-direction:column; min-height:0; gap:8px; overflow:hidden; }
#arx-stage{
  flex:0 0 245px; position:relative; overflow:hidden;
  border:2px double #7a5228;
  background:
    radial-gradient(circle at 50% 48%, rgba(255,246,222,.72) 0%, rgba(220,194,144,.64) 68%, rgba(168,128,74,.52) 100%);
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
.arx-fighters{
  flex:1 1 auto; display:grid; grid-template-columns:1fr 64px 1fr; align-items:center; gap:8px; z-index:3;
}
.arx-side-col{ display:flex; flex-direction:column; gap:6px; max-height:178px; overflow-y:auto; }
.arx-vs-emblem{
  text-align:center; font-size:20px; font-weight:900; color:#8c2218;
  border-top:1px solid #8a6234; border-bottom:1px solid #8a6234; padding:6px 0;
  letter-spacing:2px;
}
.arx-token{
  position:relative; padding:6px 8px;
  border:1px solid #7d592e; background:rgba(250,242,222,.9);
  transition:transform .16s ease, box-shadow .16s ease, opacity .25s ease;
}
.arx-token.lunge-a{ transform:translateX(22px) scale(1.04); box-shadow:0 0 12px rgba(168,38,24,.45); }
.arx-token.lunge-b{ transform:translateX(-22px) scale(1.04); box-shadow:0 0 12px rgba(42,84,132,.45); }
.arx-token.hit-flash{ background:rgba(196,46,34,.28); border-color:#9e1810; }
.arx-token.dead{ opacity:.42; filter:grayscale(.85); text-decoration:line-through; }
.arx-tok-head{ display:flex; justify-content:space-between; font-size:12px; font-weight:800; color:#2b1708; }
.arx-bar-wrap{ height:8px; background:rgba(76,48,20,.18); border:1px solid rgba(92,58,24,.45); margin-top:4px; position:relative; }
.arx-bar-fill{ height:100%; transition:width .24s ease; }
.arx-bar-hp{ background:linear-gradient(90deg, #8e1f18, #c73c2e); }
.arx-bar-hp.side-b{ background:linear-gradient(90deg, #1f486e, #3673a8); }
.arx-mini-res{ display:flex; gap:8px; font-size:10px; color:#644625; margin-top:2px; }

/* 控制台与页签 */
#arx-controls{
  flex:0 0 auto; display:flex; align-items:center; gap:8px; flex-wrap:wrap;
  padding:7px 10px; border:1px solid rgba(114,78,38,.45); background:rgba(244,230,198,.66);
}
#arx-controls select, #arx-controls input{
  font-family:inherit; font-size:12px; padding:3px 6px;
  border:1px solid #8a6234; background:#fbf3df; color:#2d1a0b;
}

/* 下部双模式内容区（演武战报 / 蒙特卡洛统计报告） */
#arx-bottom{
  flex:1 1 auto; min-height:0; display:flex; flex-direction:column;
  border:1px solid rgba(114,78,38,.45); background:rgba(250,242,222,.62); overflow:hidden;
}
#arx-tabs{ display:flex; border-bottom:1.5px solid #8a6234; background:rgba(138,98,52,.12); }
.arx-tab{
  cursor:pointer; padding:6px 14px; font-size:12px; font-weight:800; letter-spacing:1.5px;
  color:#6a4926; border-right:1px solid rgba(138,98,52,.35);
}
.arx-tab.active{ background:#f5e8ca; color:#8c2218; border-bottom:2px solid #8c2218; margin-bottom:-1.5px; }
#arx-log-pane, #arx-mc-pane{ flex:1 1 auto; min-height:0; overflow-y:auto; padding:10px 12px; font-size:12px; line-height:1.65; }
#arx-mc-pane{ display:none; }
.arx-log-round{
  margin:8px 0 4px; padding:2px 8px; font-weight:800; color:#4f2d11; letter-spacing:2px;
  border-left:3px solid #8a5a24; background:rgba(138,98,52,.12);
}
.arx-log-row{ padding:3px 0; border-bottom:1px dotted rgba(122,82,38,.28); }
.arx-log-row.crit{ color:#8e140e; font-weight:700; }
.arx-log-row.miss{ color:#6e5a42; }
.arx-log-row.heal{ color:#1f6435; }
.arx-log-row.kill{ background:rgba(158,32,24,.10); padding:3px 6px; font-weight:800; }

/* 蒙特卡洛战力天平与墨绘柱状图 */
.arx-mc-banner{
  display:flex; align-items:center; justify-content:space-between; padding:10px 12px;
  border:1.5px solid #7d592e; background:rgba(246,232,200,.85); margin-bottom:10px;
}
.arx-stamp-verdict{
  padding:4px 10px; border:2px solid #9e1c16; color:#9e1c16; font-weight:900; font-size:13px;
  letter-spacing:2px; transform:rotate(-2deg);
}
.arx-balance-bar{ display:flex; height:22px; border:1.5px solid #5e3c1b; margin:8px 0; overflow:hidden; }
.arx-bal-a{ background:linear-gradient(90deg, #8e1f18, #bd3a2c); color:#fff6e0; font-size:11px; font-weight:800; display:flex; align-items:center; justify-content:center; }
.arx-bal-d{ background:#9a8564; color:#fff; font-size:10px; display:flex; align-items:center; justify-content:center; }
.arx-bal-b{ background:linear-gradient(90deg, #2b5a88, #1d3f61); color:#fff6e0; font-size:11px; font-weight:800; display:flex; align-items:center; justify-content:center; }
.arx-mc-grid{ display:grid; grid-template-columns:repeat(4, 1fr); gap:8px; margin:10px 0; }
.arx-mc-stat{
  padding:7px 8px; border:1px solid #8c6638; background:rgba(252,245,228,.8); text-align:center;
}
.arx-mc-stat b{ display:block; font-size:16px; color:#3d1f0a; margin-top:2px; }
.arx-mc-stat span{ font-size:10.5px; color:#6b4b28; }
.arx-hist-row{ display:flex; align-items:center; gap:8px; margin:4px 0; font-size:11.5px; }
.arx-hist-lbl{ width:56px; color:#5a3b1b; }
.arx-hist-track{ flex:1; height:12px; background:rgba(114,78,38,.14); border:1px solid rgba(114,78,38,.35); }
.arx-hist-fill{ height:100%; background:linear-gradient(90deg, #5e3819, #9a6028); }

/* 右栏图鉴检索 */
.arx-search-box{ display:flex; flex-direction:column; gap:5px; padding:8px; border-bottom:1px solid rgba(122,82,38,.35); }
.arx-search-box input, .arx-search-box select{
  width:100%; padding:5px 7px; font-family:inherit; font-size:12px;
  border:1px solid #8a6234; background:#fbf3df; color:#2b1708;
}
.arx-roster-item{
  padding:6px 8px; border:1px solid rgba(122,82,38,.38); background:rgba(252,245,228,.75);
  display:flex; flex-direction:column; gap:3px;
}
.arx-roster-item:hover{ border-color:#8c2218; background:#fcf5e1; }

/* 自由构筑编辑弹窗（叠加在羊皮纸卷轴内的古籍手稿纸） */
#arx-editor-mask{
  position:absolute; inset:0; z-index:20; display:none; align-items:center; justify-content:center;
  background:rgba(24,14,6,.68);
}
#arx-editor-mask.open{ display:flex; }
#arx-editor-box{
  width:min(740px, 92%); max-height:88%; display:flex; flex-direction:column;
  background:linear-gradient(180deg, #f5e9cb, #e4cfa2);
  border:2px double #6e4820; box-shadow:0 14px 40px rgba(0,0,0,.6);
  clip-path:polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
}
.arx-ed-head{ padding:10px 16px; border-bottom:1.5px solid #8a6234; display:flex; justify-content:space-between; align-items:center; font-weight:800; font-size:15px; }
.arx-ed-body{ padding:12px 16px; overflow-y:auto; display:flex; flex-direction:column; gap:10px; font-size:12px; }
.arx-ed-grid{ display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; }
.arx-ed-grid6{ display:grid; grid-template-columns:repeat(6, 1fr); gap:6px; }
.arx-ed-field{ display:flex; flex-direction:column; gap:3px; }
.arx-ed-field label{ font-size:11px; color:#5e3e1c; font-weight:700; }
.arx-ed-field input, .arx-ed-field select{
  padding:4px 6px; font-family:inherit; font-size:12px;
  border:1px solid #8a6234; background:#fcf5e3; color:#2b1708;
}
.arx-skill-pool{ display:grid; grid-template-columns:repeat(3, 1fr); gap:5px; max-height:150px; overflow-y:auto; padding:6px; border:1px solid rgba(122,82,38,.4); background:rgba(255,248,232,.6); }
.arx-skill-chk{ display:flex; align-items:flex-start; gap:5px; font-size:11px; cursor:pointer; padding:3px 4px; border:1px solid transparent; }
.arx-skill-chk:hover{ border-color:#8a6234; background:rgba(235,214,170,.45); }
.arx-ed-foot{ padding:10px 16px; border-top:1.5px solid #8a6234; display:flex; justify-content:flex-end; gap:8px; }

@media (max-width: 980px){
  #arx-body{ grid-template-columns:1fr; overflow-y:auto; }
  .arx-col{ max-height:280px; }
  .arx-roller{ display:none; }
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
          <small>已内置全量世界书 ${DB.stats.totalEntities} 实体（角色 ${DB.stats.charCount} · BOSS与魔王 ${DB.stats.bossCount} · 魔兽 ${DB.stats.beastCount}）｜线上 3.9 同源规则引擎</small>
        </div>
        <div id="arx-presets">
          <button class="arx-btn sm" data-preset="dawn_vs_dragon">拂晓余烬 vs 朽龙</button>
          <button class="arx-btn sm" data-preset="hero_vs_boss">自定义勇者 vs 蚀甲</button>
          <button class="arx-btn sm" data-preset="legends_vs_omnis">强豪 vs 魔王奥姆尼斯</button>
          <button class="arx-btn sm primary" id="arx-close">✕ 封卷</button>
        </div>
      </div>
      <div id="arx-body">
        <!-- 左栏：甲阵营 -->
        <div class="arx-col">
          <div class="arx-col-head">
            <span>⚔ 甲阵营（挑战方）</span>
            <button class="arx-btn sm gold" id="arx-add-custom-a">＋ 自建角色</button>
          </div>
          <div class="arx-col-body" id="arx-list-a"></div>
        </div>

        <!-- 中栏：演武碰撞舞台 + 蒙特卡洛控制台 + 战报/统计 -->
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
            <div id="arx-log-pane">等待开战…… 点击上方「▶ 破封演武」观看实时战斗碰撞与每回合 d20 掷骰结算，或点击「🎲 蒙特卡洛压测」一键跑通数百场胜率平衡测评。</div>
            <div id="arx-mc-pane">尚未运行蒙特卡洛压测。请点击「🎲 蒙特卡洛压测」按钮。</div>
          </div>
        </div>

        <!-- 右栏：乙阵营 + 全量世界书图鉴 -->
        <div class="arx-col">
          <div class="arx-col-head">
            <span>☠ 乙阵营（守擂/BOSS）</span>
            <button class="arx-btn sm gold" id="arx-add-custom-b">＋ 自建</button>
          </div>
          <div class="arx-col-body" style="flex:0 0 38%; border-bottom:1.5px double #8a6234;" id="arx-list-b"></div>
          <div class="arx-col-head"><span>📚 世界书全量图鉴 (${DB.stats.totalEntities})</span></div>
          <div class="arx-search-box">
            <input type="text" id="arx-search" placeholder="搜姓名/势力/魔兽/魔王（如 朽龙、露易丝）">
            <select id="arx-group-filter"></select>
          </div>
          <div class="arx-col-body" id="arx-roster-list"></div>
        </div>
      </div>

      <!-- 自由构筑编辑弹窗 -->
      <div id="arx-editor-mask">
        <div id="arx-editor-box">
          <div class="arx-ed-head">
            <span id="arx-ed-title">✎ 自由构筑工坊（装备 · 位阶 · 技能 · 等级 · 属性）</span>
            <button class="arx-btn sm" id="arx-ed-cancel">✕</button>
          </div>
          <div class="arx-ed-body" id="arx-ed-body"></div>
          <div class="arx-ed-foot">
            <button class="arx-btn" id="arx-ed-close2">取消</button>
            <button class="arx-btn primary" id="arx-ed-save">✦ 钤印生效</button>
          </div>
        </div>
      </div>
    </div>
    <div class="arx-roller"></div>
  </div>`;
  pdoc.body.appendChild(backdrop);

  const $ = (sel) => backdrop.querySelector(sel);

  // ── 5. 状态管理与编队辅助 ──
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
      equipIds: { 武器: '', 护甲: '', 饰品: '' },
      attacks: (tpl.attacks || []).map(a => ({ ...a, cost: { ...(a.cost || {}) } })),
    };
  }

  function createCustomUnit(side) {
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
      attrs: { 力量: 18, 敏捷: 16, 体质: 16, 智力: 16, 感知: 14, 魅力: 12 },
      equipIds: { 武器: 'wp_flame', 护甲: 'ar_scale', 饰品: 'ac_ring_vigor' },
      attacks: [
        { ...(DB.skills[0] || { name: '重刃斩击', type: '物理', attr: '力量', hit: 3, dice: '1d10+4', cost: {}, hits: 1, aoe: 1, auto: false, elem: 'phys' }) },
        { ...(DB.skills[1] || { name: '魔刃·双重切割', type: '武技', attr: '力量', hit: 5, dice: '2d8+5', cost: { SP: 6 }, hits: 2, aoe: 1, auto: false, elem: 'phys' }) },
      ],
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
    } else if (key === 'legends_vs_omnis') {
      ['艾莉卡', '伊利亚', '莉莉丝', '科里维坦'].forEach(n => {
        const hit = findByName(n);
        if (hit) state.sideA.push(cloneRosterUnit(hit, 'A'));
      });
      if (!state.sideA.length && DB.roster[0]) state.sideA.push(cloneRosterUnit(DB.roster[0], 'A'));
      const dk = findByName('奥姆尼斯') || DB.roster.find(r => r.group.includes('魔王'));
      if (dk) state.sideB.push(cloneRosterUnit(dk, 'B'));
    }
    renderAll();
  }

  // ── 6. 渲染左右阵营、全量图鉴与中栏舞台 ──
  function renderSideList(side) {
    const box = $(side === 'A' ? '#arx-list-a' : '#arx-list-b');
    const arr = side === 'A' ? state.sideA : state.sideB;
    if (!arr.length) {
      box.innerHTML = `<div style="padding:14px;text-align:center;color:#7a5b38;font-size:11.5px;">暂无参战单位<br>请从右侧世界书图鉴加入或点击「自建」</div>`;
      return;
    }
    box.innerHTML = arr.map(u => {
      const snap = buildUnitSnapshot(u);
      const eqNames = ['武器', '护甲', '饰品'].map(sl => {
        const eq = (DB.equipments || []).find(e => e.id === (u.equipIds || {})[sl]);
        return eq ? `${sl}:${eq.name}` : '';
      }).filter(Boolean).join(' · ');
      return `
      <div class="arx-unit-card ${side === 'B' ? 'side-b' : ''}">
        <div class="arx-unit-top">
          <span class="arx-unit-name">${u.name}</span>
          <span class="arx-rank-stamp" style="background:${snap.rankInfo.color};">${snap.rank} Lv.${snap.lv}</span>
        </div>
        <div class="arx-unit-meta">
          HP ${snap.maxHp} · MP ${snap.maxMp} · SP ${snap.maxSp} · 防${snap.def} · 攻×${snap.rankInfo.mult}<br>
          力${snap.attrs.力量} 敏${snap.attrs.敏捷} 体${snap.attrs.体质} 智${snap.attrs.智力} 感${snap.attrs.感知} 魅${snap.attrs.魅力}
        </div>
        ${eqNames ? `<div class="arx-unit-eq">⚙ ${eqNames}</div>` : ''}
        <div class="arx-unit-ops">
          <button class="arx-btn sm gold" data-edit="${side}:${u.uid}">✎ 构筑/装备/技能</button>
          <button class="arx-btn sm" data-del="${side}:${u.uid}">✕ 移除</button>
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
    const box = $('#arx-roster-list');
    box.innerHTML = filtered.slice(0, 80).map(r => {
      const rk = getRankInfo(r.rank);
      return `
      <div class="arx-roster-item">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
          <b style="font-size:12px;">${r.name}</b>
          <span class="arx-rank-stamp" style="background:${rk.color};">${r.rank} Lv.${r.lv}</span>
        </div>
        <div style="font-size:10.5px;color:#6b4b28;">${r.group} · HP ${r.hp} · 防${r.def} · ${r.attacks.length}招</div>
        <div style="display:flex;gap:5px;margin-top:2px;">
          <button class="arx-btn sm" data-add="A:${r.id}">＋ 加入甲</button>
          <button class="arx-btn sm" data-add="B:${r.id}">＋ 加入乙</button>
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

  // 初始化分组下拉框
  const groups = [...new Set(DB.roster.map(r => r.group))];
  $('#arx-group-filter').innerHTML = `<option value="ALL">全部分组（${DB.roster.length}）</option>` +
    groups.map(g => `<option value="${g}">${g}（${DB.roster.filter(r => r.group === g).length}）</option>`).join('');

  // ── 7. 自由构筑工坊弹窗（装备 / 位阶 / 等级 / 六维 / 技能自由配置）──
  function openEditor(side, uid) {
    const list = side === 'A' ? state.sideA : state.sideB;
    const unit = list.find(u => u.uid === uid);
    if (!unit) return;
    state.editingTarget = { side, unit };
    $('#arx-ed-title').textContent = `✎ 自由构筑工坊 · ${unit.name}`;

    const eqOptions = (slot) => `<option value="">（无${slot}）</option>` +
      (DB.equipments || []).filter(e => e.slot === slot).map(e =>
        `<option value="${e.id}" ${(unit.equipIds || {})[slot] === e.id ? 'selected' : ''}>[${e.tier}] ${e.name} — ${e.desc}</option>`
      ).join('');

    const existingSkillNames = new Set((unit.attacks || []).map(a => a.name));
    const skillChecks = (DB.skills || []).map(sk => `
      <label class="arx-skill-chk">
        <input type="checkbox" data-ed-sk="${sk.id}" ${existingSkillNames.has(sk.name) ? 'checked' : ''}>
        <span><b>${sk.name}</b><br><small style="color:#6b4b28;">${sk.dice} · ${sk.eff}</small></span>
      </label>`).join('');

    $('#arx-ed-body').innerHTML = `
      <div class="arx-ed-grid">
        <div class="arx-ed-field"><label>单位名称</label><input id="ed-name" value="${unit.name}"></div>
        <div class="arx-ed-field"><label>位阶（决定命中加值与伤害倍率）</label>
          <select id="ed-rank">${RANK_LIST.map(r => `<option value="${r}" ${unit.rank === r ? 'selected' : ''}>${r}（命中+${RANK_TABLE[r].bonus} / 伤害×${RANK_TABLE[r].mult}）</option>`).join('')}</select>
        </div>
        <div class="arx-ed-field"><label>等级 Lv</label><input id="ed-lv" type="number" min="1" max="30" value="${unit.lv}"></div>
        <div class="arx-ed-field"><label>基础最大 HP</label><input id="ed-hp" type="number" min="1" value="${unit.hp}"></div>
        <div class="arx-ed-field"><label>基础最大 MP</label><input id="ed-mp" type="number" min="0" value="${unit.mp}"></div>
        <div class="arx-ed-field"><label>基础最大 SP</label><input id="ed-sp" type="number" min="0" value="${unit.sp}"></div>
        <div class="arx-ed-field"><label>基础防御值 DC</label><input id="ed-def" type="number" min="5" max="40" value="${unit.def}"></div>
        <div class="arx-ed-field"><label>先攻修正</label><input id="ed-init" type="number" value="${unit.init}"></div>
        <div class="arx-ed-field"><label>每回合再生 HP</label><input id="ed-regen" type="number" min="0" value="${unit.regen || 0}"></div>
      </div>

      <div style="font-weight:800;color:#4a2b10;border-bottom:1px dashed #8a6234;padding-bottom:2px;">◆ 六维属性（自动换算检定修正）</div>
      <div class="arx-ed-grid6">
        ${ATTR_LIST.map(ak => `<div class="arx-ed-field"><label>${ak}</label><input data-ed-attr="${ak}" type="number" min="1" max="40" value="${unit.attrs[ak] ?? 10}"></div>`).join('')}
      </div>

      <div style="font-weight:800;color:#4a2b10;border-bottom:1px dashed #8a6234;padding-bottom:2px;">◆ 装备装配（实战自动叠加属性、防御、血蓝与附加元素骰）</div>
      <div class="arx-ed-grid">
        <div class="arx-ed-field"><label>武器</label><select id="ed-eq-wp">${eqOptions('武器')}</select></div>
        <div class="arx-ed-field"><label>护甲</label><select id="ed-eq-ar">${eqOptions('护甲')}</select></div>
        <div class="arx-ed-field"><label>饰品 / 圣遗物</label><select id="ed-eq-ac">${eqOptions('饰品')}</select></div>
      </div>

      <div style="font-weight:800;color:#4a2b10;border-bottom:1px dashed #8a6234;padding-bottom:2px;">◆ 附加通用技能 / 武技 / 法术 / 奥义（勾选即装配，保留原角色专属招式）</div>
      <div class="arx-skill-pool">${skillChecks}</div>
    `;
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
    unit.equipIds = {
      武器: $('#ed-eq-wp').value,
      护甲: $('#ed-eq-ar').value,
      饰品: $('#ed-eq-ac').value,
    };
    // 保留非通用池原招式 + 按勾选同步通用池技能
    const poolNames = new Set((DB.skills || []).map(s => s.name));
    const keptNative = (unit.attacks || []).filter(a => !poolNames.has(a.name));
    const checkedSkills = [];
    backdrop.querySelectorAll('[data-ed-sk]:checked').forEach(chk => {
      const sk = (DB.skills || []).find(s => s.id === chk.dataset.edSk);
      if (sk) checkedSkills.push({ ...sk, cost: { ...(sk.cost || {}) } });
    });
    unit.attacks = [...keptNative, ...checkedSkills];
    $('#arx-editor-mask').classList.remove('open');
    state.editingTarget = null;
    renderAll();
  }

  // ── 8. 战斗碰撞视觉动画与战报渲染 ──
  function stopPlayback() {
    if (state.playbackTimer) {
      clearTimeout(state.playbackTimer);
      state.playbackTimer = null;
    }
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

    // 攻击方突进
    const lungeCls = ev.actorSide === 'A' ? 'lunge-a' : 'lunge-b';
    aEl.classList.add(lungeCls);
    setTimeout(() => aEl.classList.remove(lungeCls), 200);

    // 绘制 SVG 弧线轨迹与碰撞爆发火花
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
      if (ev.isCrit) {
        stage.classList.remove('shake');
        void stage.offsetWidth;
        stage.classList.add('shake');
      }
    }

    // 浮空墨迹伤害/治疗数字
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

    // 同步血蓝条 DOM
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
      const seq = ev.order.map(o => `${o.name}(${o.total})`).join(' → ');
      return `<div class="arx-log-round">✦ 先攻序列：${seq}</div>`;
    }
    if (ev.type === 'round_start') {
      return `<div class="arx-log-round">━━ 第 ${ev.round} 回合 ━━</div>`;
    }
    if (ev.type === 'regen') {
      return `<div class="arx-log-row heal">✚ 【再生】${ev.actorName} 恢复 <b>+${ev.amount} HP</b>（${ev.hp}/${ev.maxHp}）</div>`;
    }
    if (ev.type === 'heal') {
      return `<div class="arx-log-row heal">☀ <b>${ev.actorName}</b> 施放【${ev.skill}】→ <b>${ev.targetName}</b> 恢复 <b>+${ev.amount} HP</b>（${ev.targetHp}/${ev.targetMaxHp}）</div>`;
    }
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
  $('#arx-add-custom-a').addEventListener('click', () => {
    const u = createCustomUnit('A');
    state.sideA.push(u);
    renderAll();
    openEditor('A', u.uid);
  });
  $('#arx-add-custom-b').addEventListener('click', () => {
    const u = createCustomUnit('B');
    state.sideB.push(u);
    renderAll();
    openEditor('B', u.uid);
  });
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
      if (tpl) {
        (side === 'A' ? state.sideA : state.sideB).push(cloneRosterUnit(tpl, side));
        renderAll();
      }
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

  // 默认装载「拂晓余烬五人 vs 朽龙」经典演武预设
  renderRoster();
  applyPreset('dawn_vs_dragon');
  if (pwin && pwin.toastr) pwin.toastr.info(`⚔ 破损古卷演武台 v3.0 已就绪（内置 ${DB.stats.totalEntities} 世界书实体 + 蒙特卡洛模拟器）`);
})().catch(e => {
  console.error('[PVE竞技场 v3.0] 初始化失败:', e);
});
