// @ts-nocheck —— 酒馆运行时脚本 + 浏览器独立沙盒双兼容
/**
 * 伊瑟利亚 · 叙事减负自动化脚本 (v2.1 · 原生渲染层无缝融合版：战斗/检定/休息/国战/生产)
 *
 * 核心设计（零重复 UI，100% 复用原版「战斗结算面板」「国战渲染」「生产结算前端」「变量折叠」）：
 *   1. 原地回填（In-Place Backfill）：
 *      - 战斗/检定/生产：
 *          @roll(角色, 属性, DC=18, 加值=0)
 *          @dmg(攻击者, 目标, 3d10+6, 暴击=false, 抗性=1)
 *          @cost(角色, MP=18, SP=5, 铜盾=0)
 *      - 国战/城战策略伤害（彻底摆脱旧 d6 骰子池与手算战损）：
 *          @war(2d6+2, 判定=成功, 尺度=千人, 敌兵=60)
 *      - 短休/长休：
 *          <休息结算 类型="短休|长休" 天数="1" 目标="全队|主角"/>
 *      - 脚本自动真掷骰、按 stat_data 查属性修正与位阶倍率、同步扣血/扣蓝/回血/推日期，
 *        并将结果**原地回填为原生前端面板的标准 | 键: 值 | 语法**！
 *   2. 后台边界守护（静默零侵入）：
 *      - 自动钳制主角与同伴 HP/MP/SP 至 [0, 最大]，货币与经验非负取整；
 *      - 自动校准圣光历非法日期（30日/月、12月/年自动进位）；
 *      - 自动为 自身状态 中的「剩余N轮/回合」倒计时，归零自动移除。
 */
(function (root) {
  'use strict';

  const RANK_TABLE = {
    '普通': { bonus: 0, mult: 1.0 },
    '超凡': { bonus: 1, mult: 1.2 },
    '精英': { bonus: 2, mult: 1.5 },
    '史诗': { bonus: 3, mult: 1.8 },
    '传说': { bonus: 4, mult: 2.2 },
    '神话': { bonus: 5, mult: 2.8 }
  };

  function getRankInfo(rankStr) {
    const k = String(rankStr || '普通').trim();
    for (const key of Object.keys(RANK_TABLE)) {
      if (k.includes(key)) return { name: key, ...RANK_TABLE[key] };
    }
    return { name: '普通', ...RANK_TABLE['普通'] };
  }

  function attrMod(val) {
    const n = Number(val);
    return Number.isFinite(n) ? Math.floor((n - 10) / 2) : 0;
  }

  function clamp(v, lo, hi) {
    const n = Number(v);
    if (!Number.isFinite(n)) return lo;
    return Math.min(hi, Math.max(lo, n));
  }

  function rollFormula(expr, isCrit = false, rng = Math.random) {
    const raw = String(expr || '0').replace(/\s+/g, '');
    const tokens = raw.match(/[+-]?[^+-]+/g) || [];
    let total = 0;
    const parts = [];
    for (const tok of tokens) {
      const m = tok.match(/^([+-]?)(\d+)[dD](\d+)$/);
      if (m) {
        const sign = m[1] === '-' ? -1 : 1;
        const cnt = parseInt(m[2], 10) * (isCrit ? 2 : 1);
        const faces = Math.max(1, parseInt(m[3], 10));
        let sub = 0;
        const rolls = [];
        for (let i = 0; i < cnt; i++) {
          const r = Math.floor(rng() * faces) + 1;
          rolls.push(r);
          sub += r;
        }
        total += sign * sub;
        parts.push(`${sign < 0 ? '-' : ''}${cnt}d${faces}[${rolls.join(',')}]`);
      } else {
        const n = parseInt(tok, 10);
        if (Number.isFinite(n)) {
          total += n;
          parts.push(n >= 0 ? `+${n}` : `${n}`);
        }
      }
    }
    return { total: Math.max(0, total), detail: parts.join(' ').replace(/^\+/, '') };
  }

  function normalizeDate(dateStr, addDays = 0) {
    const s = String(dateStr || '圣光历1497年1月1日');
    const m = s.match(/^(.*?)(\d+)年\s*(\d+)月(?:\s*(\d+)日)?(.*)$/);
    if (!m) return s;
    const prefix = m[1] || '圣光历';
    let totalDays = (parseInt(m[2], 10) * 360) + ((parseInt(m[3], 10) - 1) * 30) + ((m[4] ? parseInt(m[4], 10) : 1) - 1) + Math.trunc(addDays || 0);
    if (totalDays < 0) totalDays = 0;
    const ny = Math.floor(totalDays / 360);
    const rem = totalDays % 360;
    return `${prefix}${ny}年${Math.floor(rem / 30) + 1}月${(rem % 30) + 1}日${m[5] || ''}`;
  }

  function parseTagAttrs(attrStr) {
    const out = {};
    const re = /([\u4e00-\u9fa5A-Za-z0-9_]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s/>,)]+))/g;
    let m;
    while ((m = re.exec(attrStr || '')) !== null) {
      out[m[1]] = m[2] ?? m[3] ?? m[4] ?? '';
    }
    return out;
  }

  function parseCallArgs(argStr) {
    const positional = [];
    const named = {};
    const parts = String(argStr || '').split(/[,，]/).map(s => s.trim()).filter(Boolean);
    for (const p of parts) {
      const kv = p.match(/^([\u4e00-\u9fa5A-Za-z0-9_]+)\s*[:=]\s*(.+)$/);
      if (kv) named[kv[1]] = kv[2].replace(/^['"]|['"]$/g, '');
      else positional.push(p.replace(/^['"]|['"]$/g, ''));
    }
    return { positional, named };
  }

  function getActor(sd, name) {
    if (!sd) return null;
    if (!name || name === '主角' || (sd.主角 && sd.主角.基础信息 && sd.主角.基础信息.姓名 === name)) {
      return sd.主角 || null;
    }
    if (sd.同伴 && sd.同伴[name]) return sd.同伴[name];
    return null;
  }

  function getAllActors(sd) {
    const list = [];
    if (sd && sd.主角) list.push({ name: (sd.主角.基础信息 && sd.主角.基础信息.姓名) || '主角', ref: sd.主角, isMain: true });
    if (sd && sd.同伴 && typeof sd.同伴 === 'object') {
      for (const k of Object.keys(sd.同伴)) {
        if (sd.同伴[k] && typeof sd.同伴[k] === 'object') list.push({ name: k, ref: sd.同伴[k], isMain: false });
      }
    }
    return list;
  }

  // ── 资源边界守护 + 日期合法进位 + 状态回合自动倒计时 ──
  function guardResourcesAndBuffs(sd, options = {}) {
    const logs = [];
    if (!sd || typeof sd !== 'object') return logs;
    const tickRound = !!options.tickRound;

    if (sd.世界 && typeof sd.世界.日期 === 'string' && sd.世界.日期) {
      const fixed = normalizeDate(sd.世界.日期, 0);
      if (fixed !== sd.世界.日期) {
        logs.push(`日期校准：${sd.世界.日期} → ${fixed}`);
        sd.世界.日期 = fixed;
      }
    }

    if (sd.主角 && sd.主角.资产与能力 && typeof sd.主角.资产与能力.货币 !== 'undefined') {
      const orig = sd.主角.资产与能力.货币;
      const fixed = Math.max(0, Math.floor(Number(orig) || 0));
      if (fixed !== orig) {
        logs.push(`货币钳制：${orig} → ${fixed}`);
        sd.主角.资产与能力.货币 = fixed;
      }
    }

    for (const actor of getAllActors(sd)) {
      const st = actor.ref.基础状态;
      if (!st || typeof st !== 'object') continue;
      for (const resKey of ['HP', 'MP', 'SP']) {
        const bar = st[resKey];
        if (!bar || typeof bar !== 'object') continue;
        const maxV = Math.max(0, Math.floor(Number(bar.最大) || 0));
        const curRaw = Number(bar.当前);
        const curV = clamp(Math.floor(Number.isFinite(curRaw) ? curRaw : 0), 0, maxV);
        if (bar.最大 !== maxV || bar.当前 !== curV) {
          logs.push(`${actor.name}.${resKey} 钳制：${bar.当前}/${bar.最大} → ${curV}/${maxV}`);
          bar.最大 = maxV;
          bar.当前 = curV;
        }
      }
      if (st.经验值 && typeof st.经验值 === 'object') {
        const curE = Math.max(0, Math.floor(Number(st.经验值.当前) || 0));
        if (st.经验值.当前 !== curE) st.经验值.当前 = curE;
      }
      if (tickRound && st.自身状态 && typeof st.自身状态 === 'object') {
        for (const buffName of Object.keys(st.自身状态)) {
          const item = st.自身状态[buffName];
          const desc = typeof item === 'string' ? item : String((item && item.描述) || '');
          const m = desc.match(/(剩余)\s*(\d+)\s*(轮|回合)/);
          if (!m) continue;
          const left = parseInt(m[2], 10) - 1;
          if (left <= 0) {
            delete st.自身状态[buffName];
            logs.push(`${actor.name} 状态到期移除：【${buffName}】`);
          } else {
            const nextDesc = desc.replace(/(剩余)\s*\d+\s*(轮|回合)/, `$1${left}$2`);
            if (typeof item === 'string') st.自身状态[buffName] = nextDesc;
            else item.描述 = nextDesc;
            logs.push(`${actor.name} 状态倒计时：【${buffName}】剩余${left}${m[3]}`);
          }
        }
      }
    }
    return logs;
  }

  // ── 原地回填主函数：将占位符与 <休息结算/> 实时求值并改写为原版 <战斗结算> 语法 ──
  function rewriteMessageWithResults(sd, rawText, options = {}) {
    const rng = options.rng || Math.random;
    let text = String(rawText || '');
    let changed = false;
    const summary = [];

    // 1. <休息结算 类型="短休|长休" 天数="1" 目标="全队|主角"/> → 直接改写为原版 <战斗结算>{营地休整结算}</战斗结算>
    text = text.replace(/<休息结算\s+([^>]*?)\/?\s*>/g, function (_, attrStr) {
      changed = true;
      const attrs = parseTagAttrs(attrStr);
      const type = (attrs['类型'] || '短休').includes('长') ? '长休' : '短休';
      const days = Math.max(0, parseInt(attrs['天数'] || (type === '长休' ? '1' : '0'), 10) || 0);
      const actors = attrs['目标'] === '主角' ? getAllActors(sd).filter(a => a.isMain) : getAllActors(sd);
      const lines = [];
      const cleared = [];

      for (const a of actors) {
        const st = a.ref.基础状态;
        if (!st) continue;
        const conMod = attrMod(a.ref.基础属性 && a.ref.基础属性.体质);
        const hp = st.HP || { 当前: 0, 最大: 0 };
        const mp = st.MP || { 当前: 0, 最大: 0 };
        const sp = st.SP || { 当前: 0, 最大: 0 };
        const bHp = hp.当前, bMp = mp.当前, bSp = sp.当前;
        if (type === '长休') {
          hp.当前 = hp.最大; mp.当前 = mp.最大; sp.当前 = sp.最大;
          if (st.自身状态) {
            for (const k of Object.keys(st.自身状态)) {
              if (/疲劳|力竭|轻伤|虚弱|畏缩/.test(k)) { delete st.自身状态[k]; cleared.push(`${a.name}:${k}`); }
            }
          }
        } else {
          hp.当前 = clamp(hp.当前 + Math.max(1, Math.floor(hp.最大 * 0.25) + conMod), 0, hp.最大);
          mp.当前 = clamp(mp.当前 + Math.floor(mp.最大 * 0.30), 0, mp.最大);
          sp.当前 = clamp(sp.当前 + Math.floor(sp.最大 * 0.50), 0, sp.最大);
        }
        lines.push(`| 角色: ${a.name} | HP: ${bHp}→${hp.当前}/${hp.最大} | MP: ${bMp}→${mp.当前}/${mp.最大} | SP: ${bSp}→${sp.当前}/${sp.最大} |`);
      }

      let dateLine = '| 休整耗时: 当日短暂休整 |';
      if (days > 0 && sd.世界 && sd.世界.日期) {
        const prev = sd.世界.日期;
        sd.世界.日期 = normalizeDate(prev, days);
        dateLine = `| 日期推进: ${prev} → ${sd.世界.日期}（+${days}天） |`;
      }
      const clearLine = cleared.length ? `\n| 状态解除: ${cleared.join('、')} |` : '';
      summary.push(`${type}结算完成`);
      return `<战斗结算>\n{${type === '长休' ? '营地长休结算' : '短暂休整结算'}}\n${dateLine}${clearLine}\n${lines.join('\n')}\n</战斗结算>`;
    });

    // 2. @roll(主角, 力量, DC=18, 加值=0) → 原地回填标准检定串
    text = text.replace(/@roll\(([^)]+)\)/g, function (_, argStr) {
      changed = true;
      const { positional, named } = parseCallArgs(argStr);
      const actorName = named['角色'] || positional[0] || '主角';
      const statKey = named['属性'] || positional[1] || '力量';
      const dc = parseInt(named['DC'] || named['难度'] || positional[2] || '12', 10) || 12;
      const extra = parseInt(named['加值'] || positional[3] || '0', 10) || 0;
      const actor = getActor(sd, actorName);
      const statVal = (actor && actor.基础属性 && actor.基础属性[statKey]) ?? 10;
      const sMod = attrMod(statVal);
      const rk = getRankInfo(actor && actor.等阶);
      const d20 = Math.floor(rng() * 20) + 1;
      const total = d20 + sMod + rk.bonus + extra;
      const outcome = d20 === 20 ? '大成功' : (d20 === 1 ? '大失败' : (total >= dc ? '成功' : '失败'));
      summary.push(`${actorName} ${statKey}检定:${total}/${dc}(${outcome})`);
      return `d20(${d20}) + ${statKey}修正(${sMod >= 0 ? '+' + sMod : sMod}) + ${rk.name}位阶(+${rk.bonus})${extra ? ` + 加值(${extra >= 0 ? '+' + extra : extra})` : ''} = ${total} vs DC${dc} → 【${outcome}】`;
    });

    // 3. @cost(主角, MP=18, SP=5, 铜盾=0) → 自动扣资源并原地回填
    text = text.replace(/@cost\(([^)]+)\)/g, function (_, argStr) {
      changed = true;
      const { positional, named } = parseCallArgs(argStr);
      const actorName = named['角色'] || positional[0] || '主角';
      const actor = getActor(sd, actorName);
      const out = [];
      if (actor && actor.基础状态) {
        for (const k of ['HP', 'MP', 'SP']) {
          const v = parseInt(named[k] || '0', 10) || 0;
          if (v && actor.基础状态[k]) {
            const b = actor.基础状态[k], p = b.当前;
            b.当前 = clamp(b.当前 - v, 0, b.最大);
            out.push(`${k} -${v}（${p}→${b.当前}/${b.最大}）`);
          }
        }
      }
      const coin = parseInt(named['铜盾'] || named['货币'] || '0', 10) || 0;
      if (coin && sd.主角 && sd.主角.资产与能力) {
        const p = sd.主角.资产与能力.货币 || 0;
        sd.主角.资产与能力.货币 = Math.max(0, p - coin);
        out.push(`铜盾 -${coin}（余额 ${sd.主角.资产与能力.货币}）`);
      }
      summary.push(`${actorName}消耗:${out.join(',')}`);
      return out.length ? out.join('，') : '无消耗';
    });

    // 4. @dmg(主角, 蚀骨兽卫, 3d10+6, 暴击=false, 抗性=1) → 真掷骰×位阶倍率、自动扣目标HP并原地回填
    text = text.replace(/@dmg\(([^)]+)\)/g, function (_, argStr) {
      changed = true;
      const { positional, named } = parseCallArgs(argStr);
      const atkName = named['攻击者'] || positional[0] || '主角';
      const defName = named['目标'] || positional[1] || '敌方';
      const formula = named['骰式'] || positional[2] || '1d8';
      const isCrit = /^(true|1|是|暴击)$/i.test(String(named['暴击'] || positional[3] || ''));
      const resist = Number.isFinite(Number(named['抗性'])) ? Number(named['抗性']) : 1;

      const attacker = getActor(sd, atkName);
      const rk = getRankInfo(attacker && attacker.等阶);
      const rolled = rollFormula(formula, isCrit, rng);
      const finalDmg = Math.max(0, Math.round(rolled.total * rk.mult * resist));

      let hpTag = '';
      const defender = getActor(sd, defName);
      if (defender && defender.基础状态 && defender.基础状态.HP) {
        const b = defender.基础状态.HP, p = b.当前;
        b.当前 = clamp(b.当前 - finalDmg, 0, b.最大);
        hpTag = `（${defName} HP ${p}→${b.当前}/${b.最大}）`;
      }
      summary.push(`${atkName}→${defName}:-${finalDmg}`);
      return `${isCrit ? '★暴击 ' : ''}${rolled.detail} = ${rolled.total} × ${rk.name}倍率(${rk.mult})${resist !== 1 ? ` × 抗性(${resist})` : ''} = 【${finalDmg} 点伤害】${hpTag}`;
    });

    // 4.5 @war(2d6+2, 判定=成功, 尺度=千人, 敌兵=60) → 国战/城战策略伤害真随机结算并原地回填
    text = text.replace(/@war\(([^)]+)\)/g, function (_, argStr) {
      changed = true;
      const { positional, named } = parseCallArgs(argStr);
      const formula = named['骰式'] || positional[0] || '2d6';
      const outcome = String(named['判定'] || positional[1] || '成功').trim();
      const scaleRaw = String(named['尺度'] || named['单位'] || positional[2] || '千人').trim();
      const enemyTroops = parseFloat(named['敌兵'] || named['目标兵力'] || positional[3] || '0') || 0;
      const isSmall = /十|城战|10/.test(scaleRaw);

      function fmtTroops(pts) {
        if (isSmall) return `${pts * 10} 人`;
        return pts >= 10 ? `${(pts / 10).toFixed(1).replace(/\.0$/, '')} 万兵力` : `${pts * 1000} 兵力`;
      }

      if (outcome.includes('大失败')) {
        const back = rollFormula('1d6', false, rng);
        summary.push(`国战大失败反噬:-${back.total}`);
        return `✘大失败反噬 ${back.detail} = 【己方反噬损失 ${fmtTroops(back.total)}｜己方士气 -5】`;
      }
      if (outcome.includes('失败')) {
        summary.push('国战策略失败:0');
        return `判定失败 → 【无策略战损（攻势受挫）】`;
      }
      const isCrit = outcome.includes('大成功');
      const rolled = rollFormula(formula, false, rng);
      const totalPts = isCrit ? rolled.total * 2 : rolled.total;
      let moraleNote = '';
      if (enemyTroops > 0 && totalPts >= enemyTroops / 5) {
        const drop = isCrit ? 10 : Math.min(10, Math.max(5, Math.round((totalPts / enemyTroops) * 25)));
        moraleNote = `｜重创≥1/5，敌方士气 -${drop}`;
      }
      summary.push(`国战策略伤害:${totalPts}(${isSmall ? '十人' : '千人'})`);
      return `${isCrit ? '★大成功 ' : ''}${rolled.detail} = ${rolled.total}${isCrit ? ' × 2' : ''} = 【${totalPts} 点（折合 ${fmtTroops(totalPts)}${moraleNote}）】`;
    });

    // 5. 执行边界守护（若消息含战斗结算或显式指定 tickRound 则顺便推进状态回合）
    const tickRound = options.tickRound !== undefined ? !!options.tickRound : /<战斗结算|@dmg\(/.test(text);
    const guardLogs = guardResourcesAndBuffs(sd, { tickRound });

    return { text, changed, summary, guardLogs };
  }

  root.__iseriaAutoEngine = {
    RANK_TABLE,
    getRankInfo,
    attrMod,
    rollFormula,
    normalizeDate,
    guardResourcesAndBuffs,
    rewriteMessageWithResults
  };

  // 酒馆运行时自动挂载：同时监听 MVU 更新结束与消息回写
  if (typeof root.waitGlobalInitialized === 'function' && typeof root.eventOn === 'function') {
    let _busy = false;
    (async function initTavernHooks() {
      try {
        await root.waitGlobalInitialized('Mvu');
        if (root.Mvu && root.Mvu.events && root.Mvu.events.VARIABLE_UPDATE_ENDED) {
          root.eventOn(root.Mvu.events.VARIABLE_UPDATE_ENDED, async function (currentData) {
            if (_busy || !currentData || !currentData.stat_data) return;
            _busy = true;
            try {
              const msgs = typeof root.getChatMessages === 'function' ? root.getChatMessages(-1) : [];
              const last = msgs && msgs[0];
              const res = rewriteMessageWithResults(currentData.stat_data, last ? last.message : '');
              if (res.changed && last && typeof root.setChatMessages === 'function') {
                await root.setChatMessages([{ message_id: last.message_id, message: res.text }], { refresh: 'affected' });
              }
            } catch (e) {
              console.error('[叙事减负自动化脚本]', e);
            } finally {
              _busy = false;
            }
          });
        }
      } catch (err) {
        console.warn('[叙事减负自动化脚本] 初始化跳过:', err);
      }
    })();
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
