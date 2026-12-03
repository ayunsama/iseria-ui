/**
 * 产业结算脚本（产业收益自动补算 + 家族儿女培养周期成长）
 *
 * 数据模型：
 *   stat_data.产业.{产业名} = { 类型, 结算周期(每月/每季度), 每期收益(铜盾,可为负), 上次结算('圣光历YYYY年M月'), 状态(运营中/停业/升级中), ... }
 *   stat_data.家族.成员.{姓名} = { 存亡, 培养计划:{ 方向, 每期投入, 成长进度, 上次结算 }, 培养记录:[...], 基础属性, ... }
 *
 * 设计范式（对齐「自动升级脚本.js」）：
 *   1. 挂载 Mvu.events.VARIABLE_UPDATE_ENDED，框架直接给 (当前, 变更前) 全量快照，只原地修改 stat_data
 *   2. 防重入锁，避免脚本改动再次触发本事件导致死循环（结算后 各锚点=当前月 → 下轮期数=0 自然幂等）
 *   3. 时间源：世界.日期 字符串（'圣光历1497年1月1日'，容忍缺省日），与「纪元触发器」同款解析
 *   4. 结算锚点：每产业 各自的 上次结算；每成员培养计划 各自的 上次结算（月度周期）
 *      - 锚点为空 = 首次见到 → 只设锚不结算（购置当期不入账，从次期起算）
 *      - 每月产业：期数 = 月差；每季度产业：期数 = floor(月差/3)（锚定上次结算，跨年正确）
 *   5. 金额单位：铜盾（1金盾=1000铜盾，1银盾=100铜盾）；入账类型=产业收益，培养扣款类型=金盾支出
 *
 * 培养成长（与「变量更新规则·家族」一致）——成长由资质/年龄/方向契合的概率判定决定，金钱只维持培养：
 *   - 每月判定一次，成功率(%) = 资质基础率(低劣30/平庸45/普通55/优秀70/卓越85/天才100)
 *     × 方向契合(魔法有回路×1.1、无回路×0.8；武技/骑术 力量或敏捷≥13 ×1.1)
 *     × 年龄段(<3岁×0.4、3-5岁×0.7、6-12岁×1.0、13-16岁×1.25、≥17岁×1.0)
 *     × 费用系数(有生活费×1.0、家中自行指点×0.8)，再 ×0.25 缩放，clamp 5%~90%
 *   - 判定成功 → 方向属性池轮转 +1，并有 35% 概率习得/提升方向技能（技能≤5级）
 *   - 生活费不足全额 → 本月培养停滞（记录资金不足，不扣款）；多付不会加速成长
 *
 * 手动补结算：状态栏「🏪 产业」页签按钮 → eventEmit('产业结算_手动处理') →
 *   updateVariablesWith(message -1) 走同一结算函数（楼层级快照）。
 */
(function () {
  'use strict';

  const TAG = '[产业结算]';
  const RECORD_KEEP = 20;        // 每名成员培养记录最多保留条数
  const TRACK_KEEP = 240;        // 世界.追踪记录 最多保留条数（超出删除最旧）
  const SKILL_MAX_LV = 5;        // 技能等级上限
  const SKILL_LEARN_CHANCE = 0.35; // 属性成长成功时习得/提升技能的概率
  const GROWTH_SCALE = 0.25;     // 成长概率缩放系数

  const 培养方向属性池 = {
    '武技': ['力量', '敏捷', '体质'],
    '魔法': ['智力', '感知'],
    '信仰': ['感知', '魅力'],
    '学识': ['智力'],
    '商业': ['魅力', '智力'],
    '技艺': ['敏捷', '感知'],
    '综合': ['力量', '敏捷', '体质', '智力', '感知', '魅力']
  };

  // 方向技能池（「综合」从全部池中随机习得）
  const 培养技能池 = {
    '武技': [{ n: '基础剑术', d: '挥砍与格挡的基本功' }, { n: '体术', d: '拳脚与摔技' }, { n: '战阵操典', d: '队列与号令的纪律' }],
    '魔法': [{ n: '冥想', d: '凝聚法力的入门功法' }, { n: '元素亲和', d: '感知元素脉动的呼吸法' }, { n: '咏唱基础', d: '标准咒文的发音与节奏' }],
    '信仰': [{ n: '祷言', d: '诵念神明的祈祷文' }, { n: '仪轨', d: '仪式流程与禁忌' }, { n: '圣典诵读', d: '经文的诵读与理解' }],
    '学识': [{ n: '读写', d: '通用语的识字与书写' }, { n: '算术', d: '账目与度量衡' }, { n: '博物杂记', d: '地理与生物见闻' }],
    '商业': [{ n: '记账', d: '进出货与账簿打理' }, { n: '鉴赏', d: '货物成色与估价' }, { n: '讨价还价', d: '市集砍价的技巧' }],
    '技艺': [{ n: '锻造手艺', d: '打铁修械的手上功夫' }, { n: '骑乘', d: '马背平衡与控缰' }, { n: '驯兽', d: '安抚与驱使牲畜' }, { n: '灵巧手艺', d: '烹饪缝纫开锁等杂学' }]
  };
  const 全技能池 = Object.keys(培养技能池).reduce(function (acc, k) { return acc.concat(培养技能池[k]); }, []);
  const 资质成长率 = { '低劣': 30, '平庸': 45, '普通': 55, '优秀': 70, '卓越': 85, '天才': 100 };
  const 资质经验效率表 = { '低劣': 80, '平庸': 100, '普通': 110, '优秀': 125, '卓越': 140, '天才': 160 };
  const 资质自由点概率 = { '低劣': 15, '平庸': 20, '普通': 28, '优秀': 38, '卓越': 50, '天才': 65 };
  // 魔力回路固定加值表（月度经验、平行时空历练经验、自由属性点概率加值）
  const 回路月度经验加成 = { '无回路': 0, '低劣': 10, '普通': 20, '优良': 35, '稀有': 55, '完美': 80 };
  const 回路平行经验加成 = { '无回路': 0, '低劣': 10, '普通': 15, '优良': 25, '稀有': 40, '完美': 60 };
  const 回路自由点加值 = { '无回路': 0, '低劣': 0, '普通': 0, '优良': 5, '稀有': 10, '完美': 15 };
  const 平行联动称谓 = ['儿子', '女儿', '兄', '姐', '弟', '妹'];

  let isProcessing = false;

  // ---------- 工具 ----------
  function isPlainObject(v) {
    return v !== null && typeof v === 'object' && !Array.isArray(v);
  }
  function num(v) {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  }
  // '圣光历1497年1月1日' → 连续月索引（容忍缺省月/日）；无法解析返回 null
  function parseDateMonths(str) {
    const m = /圣光历\s*(\d+)\s*年(?:\s*(\d+)\s*月)?/.exec(String(str || ''));
    if (!m) return null;
    const y = parseInt(m[1], 10);
    const mo = m[2] !== undefined ? parseInt(m[2], 10) : 1;
    if (!Number.isFinite(y) || !Number.isFinite(mo) || mo < 1 || mo > 12) return null;
    return y * 12 + (mo - 1);
  }
  function monthIndexToStr(idx) {
    const y = Math.floor(idx / 12);
    const mo = idx % 12 + 1;
    return '圣光历' + y + '年' + mo + '月';
  }
  // 记录ID：真实时间戳 YYYYMMDD-HHmm-序号（与状态栏 trackPush 同风格）；
  // 对当前流水容器查重——同一真实分钟内多轮结算时追加随机后缀，防止后一轮覆盖前一轮记录
  function genRecordId(track, seq) {
    const d = new Date();
    const p2 = n => String(n).padStart(2, '0');
    let id = '' + d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + '-' + p2(d.getHours()) + p2(d.getMinutes()) + '-' + p2(seq);
    let guard = 0;
    while (track && track[id] !== undefined && guard++ < 1000) {
      id = id + '-' + Math.floor(Math.random() * 900 + 100);
    }
    return id;
  }
  function appendCultivationRecord(member, time, content, effect) {
    if (!Array.isArray(member.培养记录)) member.培养记录 = [];
    member.培养记录.push({ 时间: time || '', 内容: content, 效果: effect });
    if (member.培养记录.length > RECORD_KEEP) member.培养记录 = member.培养记录.slice(-RECORD_KEEP);
  }
  // 成员年龄（周岁）：按 出生年月日 vs 世界.日期
  function memberAge(m, nowStr) {
    const b = /圣光历\s*(\d+)\s*年\s*(\d+)?\s*月?\s*(\d+)?/.exec(String(m.出生年月日 || ''));
    const n = /圣光历\s*(\d+)\s*年\s*(\d+)?/.exec(String(nowStr || ''));
    if (!b || !n) return null;
    const by = parseInt(b[1], 10), bmo = parseInt(b[2] || 1, 10);
    const ny = parseInt(n[1], 10), nmo = parseInt(n[2] || 1, 10);
    let age = ny - by;
    if (nmo < bmo) age -= 1;
    return Math.max(0, age);
  }
  // 本月成长概率(%)：资质基础率 × 方向契合 × 年龄段 × 费用系数 × 0.25，clamp 5%~90%
  function growthChance(m, plan, nowStr) {
    const apt = 资质成长率[(m.资质 && m.资质.等级)] || 45;
    let f = 1;
    const dir = plan.方向;
    if (dir === '魔法') f *= (m.魔力回路 && m.魔力回路.品阶 && m.魔力回路.品阶 !== '无回路') ? 1.1 : 0.8;
    else {
      // 其余方向：主属性（方向池首项）≥13 视为契合 ×1.1
      const pool = 培养方向属性池[dir];
      if (pool && pool.length) {
        const a = isPlainObject(m.基础属性) ? m.基础属性 : {};
        if (num(a[pool[0]]) >= 13) f *= 1.1;
      }
    }
    const age = memberAge(m, nowStr);
    if (age !== null) {
      if (age < 3) f *= 0.4;
      else if (age < 6) f *= 0.7;
      else if (age >= 13 && age < 17) f *= 1.25;
    }
    return Math.max(5, Math.min(90, Math.round(apt * f * GROWTH_SCALE)));
  }
  // 方向池轮转 +1 属性（游标=成长进度累计）
  function grantAttribute(m, plan) {
    const pool = 培养方向属性池[plan.方向] || 培养方向属性池['综合'];
    const cursor = num(plan.成长进度);
    const attr = pool[cursor % pool.length];
    if (!isPlainObject(m.基础属性)) m.基础属性 = {};
    m.基础属性[attr] = num(m.基础属性[attr]) + 1;
    plan.成长进度 = cursor + 1;
    return attr + '+1';
  }
  // 习得/提升方向技能（≤5级）；已满级返回 null
  function grantSkill(m, dir) {
    let pool = (dir === '综合' || !培养技能池[dir]) ? 全技能池 : 培养技能池[dir];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!isPlainObject(m.技能)) m.技能 = {};
    const cur = m.技能[pick.n];
    if (isPlainObject(cur)) {
      if (num(cur.等级) >= SKILL_MAX_LV) return null;
      cur.等级 = num(cur.等级) + 1;
      return '「' + pick.n + '」Lv.' + cur.等级;
    }
    m.技能[pick.n] = { 描述: pick.d, 等级: 1 };
    return '习得「' + pick.n + '」';
  }

  // 读取家族成员资质经验效率（默认按资质等级查表，优先读取 m.资质.经验获取效率）
  function familyExpEfficiency(m) {
    const t = m && m.资质;
    if (isPlainObject(t)) {
      const explicit = Number(t.经验获取效率);
      if (Number.isFinite(explicit) && explicit > 0) return explicit;
      if (t.等级 && 资质经验效率表[t.等级]) return 资质经验效率表[t.等级];
    }
    return 100;
  }
  function familyCircuitGrade(m) {
    const g = m && m.魔力回路 && m.魔力回路.品阶;
    return (typeof g === 'string' && g in 回路月度经验加成) ? g : '无回路';
  }
  // 家族成员月度基础成长经验（按年龄段）
  function familyMonthlyBaseExp(m, plan, nowStr) {
    const age = memberAge(m, nowStr);
    let base = 60;
    if (age !== null) {
      if (age < 3) base = 15;
      else if (age < 6) base = 30;
      else if (age < 13) base = 60;
      else if (age < 18) base = 100;
      else base = 80;
    }
    const eff = familyExpEfficiency(m);
    const cBonus = 回路月度经验加成[familyCircuitGrade(m)] || 0;
    return Math.max(1, Math.floor(base * eff / 100) + cBonus);
  }
  // 家族成员混合制自由属性点获取概率(%)
  function familyFreeAttrChance(m) {
    const grade = (m && m.资质 && m.资质.等级) || '平庸';
    const base = 资质自由点概率[grade] || 20;
    const bonus = 回路自由点加值[familyCircuitGrade(m)] || 0;
    return Math.min(85, base + bonus);
  }
  // 将平行时空收获物品写入家族成员物品栏（支持字符串或对象）
  function addFamilyItem(m, rawItem) {
    if (!isPlainObject(m.物品栏)) m.物品栏 = {};
    let itemName = '', itemType = '杂物', itemQuality = '普通', itemQty = 1, itemDesc = '';
    if (typeof rawItem === 'string') {
      itemName = rawItem.trim();
    } else if (isPlainObject(rawItem)) {
      itemName = String(rawItem.名称 || rawItem.name || rawItem.物品 || '').trim();
      itemType = String(rawItem.类型 || rawItem.type || '杂物').trim() || '杂物';
      itemQuality = String(rawItem.品质 || rawItem.quality || '普通').trim() || '普通';
      itemQty = Math.max(1, Math.floor(num(rawItem.数量 || rawItem.qty || 1)) || 1);
      itemDesc = String(rawItem.描述 || rawItem.效果 || rawItem.desc || '').trim();
    }
    if (!itemName) return '';
    const existing = m.物品栏[itemName];
    if (isPlainObject(existing)) {
      existing.数量 = Math.max(1, Math.floor(num(existing.数量))) + itemQty;
      if (itemDesc && !existing.描述) existing.描述 = itemDesc;
    } else {
      m.物品栏[itemName] = {
        类型: itemType,
        品质: itemQuality,
        数量: itemQty,
        描述: itemDesc || '平行时空历练所得'
      };
    }
    return itemName + (itemQty > 1 ? '×' + itemQty : '');
  }
  // 家族子女/兄妹 平行时空联动结算（支持 AI 填写 收获 字段及无收获兜底历练，幂等防重）
  function settleFamilyParallel(statData, dateStr) {
    const family = statData.家族;
    const members = family && isPlainObject(family.成员) ? family.成员 : null;
    const parallel = statData.世界 && statData.世界.世界见闻 && isPlainObject(statData.世界.世界见闻.平行时空)
      ? statData.世界.世界见闻.平行时空
      : null;
    if (!members || !parallel) return false;

    let changed = false;
    for (const name of Object.keys(members)) {
      const m = members[name];
      if (!isPlainObject(m)) continue;
      if (m.存亡 && m.存亡 !== '在世') continue;
      if (m.已入队 === true) continue;
      if (m.平行时空联动 === false) continue;
      // 仅对家族子女/兄妹默认联动
      if (!平行联动称谓.includes(m.称谓)) continue;

      const p = parallel[name];
      if (!isPlainObject(p)) continue;
      const act = typeof p.当前动向 === 'string' ? p.当前动向.trim() : '';
      const loc = typeof p.所在地点 === 'string' ? p.所在地点.trim() : '';
      const reward = isPlainObject(p.收获) ? p.收获 : null;
      const hasStructuredReward = !!(reward && (
        num(reward.基础经验) > 0 ||
        num(reward.属性点) > 0 ||
        (Array.isArray(reward.物品) && reward.物品.length > 0)
      ));
      if (!hasStructuredReward && (!act || act === '暂无')) continue;

      // 生成幂等锚点：同时记录动向指纹与事件ID，避免清空 收获 后同条动向被误判为新兜底历练
      const eventId = reward && typeof reward.事件ID === 'string' ? reward.事件ID.trim() : '';
      const actKey = loc + '|' + act;
      const prevAnchor = typeof m.上次平行锚点 === 'string' ? m.上次平行锚点 : '';
      const prevParts = prevAnchor.split('##');
      const prevActKey = prevParts[0] || '';
      const prevEventId = prevParts[1] || '';
      if (hasStructuredReward) {
        if (eventId && prevEventId && eventId === prevEventId) continue;
        const rewardSig = eventId || (Math.floor(num(reward.基础经验)) + '|' + Math.floor(num(reward.属性点)) + '|' + String(reward.说明 || '').trim());
        if (!eventId && prevActKey === actKey && prevEventId === rewardSig) continue;
      } else {
        if (prevActKey === actKey) continue;
      }
      const nextEventSig = hasStructuredReward
        ? (eventId || (Math.floor(num(reward.基础经验)) + '|' + Math.floor(num(reward.属性点)) + '|' + String(reward.说明 || '').trim()))
        : prevEventId;
      const anchorKey = nextEventSig ? (actKey + '##' + nextEventSig) : actKey;

      const eff = familyExpEfficiency(m);
      const cBonus = 回路平行经验加成[familyCircuitGrade(m)] || 0;
      const effects = [];

      if (hasStructuredReward) {
        const baseExp = Math.min(2000, Math.max(0, Math.floor(num(reward.基础经验))));
        if (baseExp > 0) {
          const gainExp = Math.max(1, Math.floor(baseExp * eff / 100) + cBonus);
          m.成长经验 = Math.max(0, Math.floor(num(m.成长经验))) + gainExp;
          effects.push('成长经验+' + gainExp);
        }
        const ap = Math.min(3, Math.max(0, Math.floor(num(reward.属性点))));
        if (ap > 0) {
          if (!isPlainObject(m.基础属性)) m.基础属性 = {};
          m.基础属性.未分配点数 = Math.max(0, Math.floor(num(m.基础属性.未分配点数))) + ap;
          effects.push('自由属性点+' + ap);
        }
        if (Array.isArray(reward.物品) && reward.物品.length > 0) {
          const gotItems = [];
          for (const it of reward.物品) {
            const label = addFamilyItem(m, it);
            if (label) gotItems.push(label);
          }
          if (gotItems.length > 0) effects.push('获得 ' + gotItems.join('、'));
        }
        const note = (reward.说明 && String(reward.说明).trim()) || (act ? act.slice(0, 36) : '平行时空历练');
        appendCultivationRecord(m, dateStr, '[平行时空' + (loc ? '·' + loc : '') + '] ' + note, effects.join('，') || '历练完成');
        delete p.收获;   // 清空已结算收获，避免二次入账
      } else {
        // 兜底：AI 仅更新了平行时空动向但未填收获字段 → 结算轻量历练经验
        const gainExp = Math.max(1, Math.floor(40 * eff / 100) + cBonus);
        m.成长经验 = Math.max(0, Math.floor(num(m.成长经验))) + gainExp;
        effects.push('成长经验+' + gainExp);
        const freeChance = Math.min(40, 20 + (回路自由点加值[familyCircuitGrade(m)] || 0));
        if (Math.random() * 100 < freeChance) {
          if (!isPlainObject(m.基础属性)) m.基础属性 = {};
          m.基础属性.未分配点数 = Math.max(0, Math.floor(num(m.基础属性.未分配点数))) + 1;
          effects.push('自由属性点+1');
        }
        appendCultivationRecord(m, dateStr, '[平行时空历练' + (loc ? '·' + loc : '') + '] ' + act.slice(0, 36), effects.join('，'));
      }

      m.上次平行锚点 = anchorKey;
      changed = true;
    }
    return changed;
  }

  // ---------- 结算主函数：原地修改 statData，返回是否发生改动 ----------
  function settleStatData(statData) {
    if (!isPlainObject(statData)) return false;
    const world = statData.世界;
    const dateStr = world ? world.日期 : '';
    let changed = false;

    // 优先执行平行时空家族联动（无需跨月即可触发）
    if (settleFamilyParallel(statData, dateStr)) changed = true;

    const cur = parseDateMonths(dateStr);
    if (cur === null) return changed;   // 时间无法解析（如异界/特殊剧情），跳过周期结算

    let moneyDelta = 0;
    const pendingRecords = [];   // { 类型, 金额, 说明 }

    // ========== 产业收益补算 ==========
    const industries = statData.产业;
    if (isPlainObject(industries)) {
      for (const name of Object.keys(industries)) {
        const ind = industries[name];
        if (!isPlainObject(ind)) continue;
        const period = ind.结算周期 === '每季度' ? 3 : 1;
        const income = num(ind.每期收益);
        const lastStr = typeof ind.上次结算 === 'string' ? ind.上次结算.trim() : '';

        if (!lastStr) {
          // 首次见到：只设锚（购置当期不入账，从次期起算）
          ind.上次结算 = monthIndexToStr(cur);
          changed = true;
          continue;
        }
        const last = parseDateMonths(lastStr);
        if (last === null) { ind.上次结算 = monthIndexToStr(cur); changed = true; continue; }
        if (cur <= last) continue;   // 未到结算期 / 时间倒退（回溯存档）不补算

        // 停业/升级中的产业不产生收益，但锚点照常推进（避免复业时一次性补算巨额）
        const operating = !ind.状态 || ind.状态 === '运营中';
        const periods = Math.floor((cur - last) / period);
        if (periods < 1) continue;
        ind.上次结算 = monthIndexToStr(last + periods * period);
        changed = true;

        if (operating && income !== 0) {
          const amount = Math.round(income * periods);
          moneyDelta += amount;
          pendingRecords.push({
            类型: '产业收益',
            金额: amount,
            说明: name + '（' + (ind.结算周期 || '每月') + '×' + periods + '）收益结算入账'
          });
        }
      }
    }

    // ========== 家族儿女培养周期成长 ==========
    const family = statData.家族;
    const members = family && isPlainObject(family.成员) ? family.成员 : null;
    if (members) {
      for (const name of Object.keys(members)) {
        const m = members[name];
        if (!isPlainObject(m)) continue;
        if (m.存亡 && m.存亡 !== '在世') continue;   // 已故/失踪/已独立 不培养
        if (m.已入队 === true) continue;             // 已成年转为同伴，改走同伴自身成长体系
        const plan = m.培养计划;
        if (!isPlainObject(plan) || !plan.方向) continue;

        const anchor = typeof plan.上次结算 === 'string' ? plan.上次结算.trim() : '';
        if (!anchor) { plan.上次结算 = monthIndexToStr(cur); changed = true; continue; }
        const last = parseDateMonths(anchor);
        if (last === null) { plan.上次结算 = monthIndexToStr(cur); changed = true; continue; }
        if (cur <= last) continue;
        const months = cur - last;
        plan.上次结算 = monthIndexToStr(cur);
        changed = true;

        // 成长判定：逐月掷定（成功率由 资质×年龄×契合 决定）
        // 混合制成长：保留方向属性自动成长 + 按资质/魔力回路累加成长经验与自由属性点
        const prob = growthChance(m, plan, dateStr);
        const monthlyExp = familyMonthlyBaseExp(m, plan, dateStr);
        const freeApProb = familyFreeAttrChance(m);
        const gains = [];
        const skillMsgs = [];
        let totalExpGain = 0;
        let totalFreeAp = 0;
        for (let i = 0; i < months; i++) {
          totalExpGain += monthlyExp;
          if (Math.random() * 100 < prob) {
            gains.push(grantAttribute(m, plan));
            if (Math.random() < SKILL_LEARN_CHANCE) {
              const sk = grantSkill(m, plan.方向);
              if (sk) skillMsgs.push(sk);
            }
          }
          if (Math.random() * 100 < freeApProb) {
            if (!isPlainObject(m.基础属性)) m.基础属性 = {};
            m.基础属性.未分配点数 = Math.max(0, Math.floor(num(m.基础属性.未分配点数))) + 1;
            totalFreeAp += 1;
          }
        }
        if (totalExpGain > 0) {
          m.成长经验 = Math.max(0, Math.floor(num(m.成长经验))) + totalExpGain;
        }
        const effectParts = [];
        if (gains.length > 0) effectParts.push(gains.join(' '));
        if (totalExpGain > 0) effectParts.push('成长经验+' + totalExpGain);
        if (totalFreeAp > 0) effectParts.push('自由属性点+' + totalFreeAp);
        if (skillMsgs.length > 0) effectParts.push(skillMsgs.join('；'));
        const effect = effectParts.length > 0 ? effectParts.join('；') : ('平稳成长（天赋约' + prob + '%/月）');
        appendCultivationRecord(m, dateStr, plan.方向 + '培养×' + months + '月', effect);
      }
    }

    // ========== 写流水账 + 货币结算 ==========
    if (pendingRecords.length === 0 && moneyDelta === 0) return changed;

    if (!isPlainObject(world.追踪记录)) world.追踪记录 = {};
    let running = num(statData.主角 && statData.主角.资产与能力 ? statData.主角.资产与能力.货币 : 0);
    let seq = 1;
    for (const rec of pendingRecords) {
      running += rec.金额;
      world.追踪记录[genRecordId(world.追踪记录, seq++)] = {
        时间: dateStr || '',
        类型: rec.类型,
        金额: rec.金额,
        物品: '',
        数量: 0,
        余额: running,
        说明: rec.说明 || ''
      };
    }
    // 流水封顶：按记录ID（时间戳前缀）排序保留最近 TRACK_KEEP 条，防止无限增长
    const tkeys = Object.keys(world.追踪记录).sort();
    if (tkeys.length > TRACK_KEEP) {
      for (const k of tkeys.slice(0, tkeys.length - TRACK_KEEP)) delete world.追踪记录[k];
    }

    if (moneyDelta !== 0) {
      if (!isPlainObject(statData.主角)) statData.主角 = {};
      if (!isPlainObject(statData.主角.资产与能力)) statData.主角.资产与能力 = {};
      if (running < 0) {
        // 钱包与流水对齐：余额不足部分记一条「欠费核销」把账本余额归零，
        // 避免流水余额永久为负而钱包被钳在 0 的对账漂移
        const shortfall = -running;
        world.追踪记录[genRecordId(world.追踪记录, seq++)] = {
          时间: dateStr || '',
          类型: '欠费核销',
          金额: shortfall,
          物品: '',
          数量: 0,
          余额: 0,
          说明: '余额不足，系统核销欠款' + shortfall + '铜盾（钱包与流水对齐）'
        };
        running = 0;
      }
      statData.主角.资产与能力.货币 = running;
    }
    return true;
  }

  // ---------- 事件处理 ----------
  function handleUpdate(rawVariables) {
    if (isProcessing) { return; }
    isProcessing = true;
    try {
      const statData = rawVariables && rawVariables.stat_data;
      if (!statData) return;
      if (settleStatData(statData)) {
        console.log(TAG + ' 本轮结算完成（产业收益/培养成长已写入）');
      }
    } catch (e) {
      console.error(TAG + ' 结算出错:', e);
    } finally {
      isProcessing = false;
    }
  }

  // 手动补结算（状态栏按钮触发；走楼层级快照独立写回）
  function manualSettle() {
    updateVariablesWith(variables => {
      if (variables && variables.stat_data) {
        const changed = settleStatData(variables.stat_data);
        console.log(TAG + ' 手动结算' + (changed ? '完成' : '：无待结算项'));
      }
      return variables;
    }, { type: 'message', message_id: -1 });
    if (typeof toastr !== 'undefined') toastr.success('[产业结算] 结算已执行');
  }

  // ============================================================
  //  经验结算 + 自动记账（同一 VARIABLE_UPDATE_ENDED，在产业结算之后执行）
  //  —— 数值脚本化：AI 只在 经验值.基础获取 声明「基础EXP」（未乘资质效率），本脚本负责：
  //     ① 效率换算（×资质效率/100 向下取整，最低1）+ 单次上限（≤当前总等级升级所需，与经验硬闸同源）
  //     ② 写入 经验值.当前 并清零 基础获取，随后 eventEmit('职业升级_手动处理') 让升级立即结算
  //     ③ diff 全量记账：货币/物品栏/经验 的变动若未被本轮已有流水解释，自动补记 追踪记录
  //  配套契约（变量更新规则）：AI 禁止写流水（状态栏硬拦截）、禁止自行乘效率；
  //  直接 delta 经验值.当前 仍允许但受升级脚本硬闸且拿不到资质效率加成。
  // ============================================================
  const BK_TAG = '[自动记账]';
  let bkProcessing = false;
  function requiredExpOf(totalLv) {
    const n = Math.max(1, Math.floor(Number(totalLv) || 1));
    return 200 + 60 * (n - 1) + 18 * (n - 1) * (n - 1) + 6 * (n - 1) * (n - 1) * (n - 1);
  }
  function actorExpEfficiency(actor, isProtagonist) {
    const raw = isProtagonist ? _.get(actor, '基础信息.资质.经验获取效率', 100) : _.get(actor, '资质.经验获取效率', 100);
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? n : 100;
  }
  function handleBookkeeping(rawVariables, rawVariablesBefore) {
    if (bkProcessing) return;
    bkProcessing = true;
    try {
      const stat = rawVariables && rawVariables.stat_data;
      const before = rawVariablesBefore && rawVariablesBefore.stat_data;
      if (!stat || !before) return;
      const world = stat.世界 || (stat.世界 = {});
      const dateStr = world.日期 || '';
      const pending = [];
      let seq = 1;

      // ---- ① 经验结算（主角+同伴；契约兽无经验体系） ----
      let expSettled = 0, touchedExp = false;
      const actors = [];
      if (stat.主角) actors.push(['主角', stat.主角, true]);
      if (stat.同伴 && typeof stat.同伴 === 'object') {
        for (const name of Object.keys(stat.同伴)) actors.push(['同伴:' + name, stat.同伴[name], false]);
      }
      for (const [label, actor, isProtagonist] of actors) {
        const expObj = actor && actor.基础状态 && actor.基础状态.经验值;
        if (!expObj || typeof expObj !== 'object') continue;
        const base = Math.floor(Number(expObj.基础获取) || 0);
        if (base <= 0) continue;
        const eff = actorExpEfficiency(actor, isProtagonist);
        let final = Math.max(1, Math.floor(base * eff / 100));
        const totalLv = Number(_.get(actor, '基础状态.总等级', 1)) || 1;
        const cap = requiredExpOf(totalLv);
        let capped = '';
        if (final > cap) { final = cap; capped = '，触顶截断'; }
        expObj.当前 = (Number(expObj.当前) || 0) + final;
        expObj.基础获取 = 0;
        expSettled += final;
        touchedExp = true;
        pending.push({ 类型: '经验获取', 金额: final, 余额: -1, 说明: label + ' 经验结算（基础' + base + '×效率' + eff + '%' + capped + '）' });
      }
      if (touchedExp && typeof eventEmit === 'function') {
        // 让升级脚本立刻消化新经验（其内部有防重入锁，不会死循环）
        try { eventEmit('职业升级_手动处理', rawVariables, rawVariablesBefore); } catch (e) { console.warn(BK_TAG + ' 升级联动失败:', e); }
      }

      // ---- ② diff 记账 ----
      const track = (world.追踪记录 && typeof world.追踪记录 === 'object') ? world.追踪记录 : (world.追踪记录 = {});
      const beforeTrack = (before.世界 && before.世界.追踪记录 && typeof before.世界.追踪记录 === 'object') ? before.世界.追踪记录 : {};
      const explained = [];
      for (const k of Object.keys(track)) if (!(k in beforeTrack)) explained.push(track[k] || {});
      let explainedMoney = 0, explainedExp = expSettled;   // 本脚本自己的经验结算视为已解释
      const explainedItemNames = new Set();
      for (const e of explained) {
        const amt = Math.floor(Number(e.金额) || 0);
        if (e.类型 === '经验获取') explainedExp += Math.abs(amt);
        else explainedMoney += amt;
        if (e.物品) explainedItemNames.add(String(e.物品));
      }
      // 货币
      const moneyNow = Math.floor(Number(_.get(stat, '主角.资产与能力.货币', 0)) || 0);
      const moneyBefore = Math.floor(Number(_.get(before, '主角.资产与能力.货币', 0)) || 0);
      const unexplainedMoney = moneyNow - moneyBefore - explainedMoney;
      if (unexplainedMoney !== 0) {
        pending.push({ 类型: '货币变动', 金额: unexplainedMoney, 余额: moneyNow, 说明: '自动记账：未说明的货币变动' });
      }
      // 经验（只记正增量；负增量=升级消耗/脚本托管，不记）
      const expNow = Math.floor(Number(_.get(stat, '主角.基础状态.经验值.当前', 0)) || 0);
      const expBefore = Math.floor(Number(_.get(before, '主角.基础状态.经验值.当前', 0)) || 0);
      const unexplainedExp = (expNow - expBefore) - explainedExp;
      if (unexplainedExp > 0) {
        pending.push({ 类型: '经验获取', 金额: unexplainedExp, 余额: -1, 说明: '自动记账：未说明的经验获取' });
      }
      // 物品（主角物品栏：新增/移除/数量变化）
      const inv = _.get(stat, '主角.资产与能力.物品栏', {});
      const invBefore = _.get(before, '主角.资产与能力.物品栏', {});
      if (inv && typeof inv === 'object') {
        const names = new Set([...Object.keys(inv), ...Object.keys(invBefore || {})]);
        for (const name of names) {
          if (explainedItemNames.has(name)) continue;   // 本轮流水已提到该物品，视为已解释
          const now = inv[name] && typeof inv[name] === 'object' ? Math.floor(Number(inv[name].数量) || 0) : 0;
          const was = invBefore && invBefore[name] && typeof invBefore[name] === 'object' ? Math.floor(Number(invBefore[name].数量) || 0) : 0;
          const d = now - was;
          if (d === 0) continue;
          pending.push({ 类型: d > 0 ? '物品获得' : '物品失去', 金额: 0, 物品: name, 数量: d, 余额: -1, 说明: '自动记账：物品' + (d > 0 ? '获得' : '失去') });
        }
      }
      // 写入流水（货币类余额=当前货币；经验/物品类余额=-1）
      if (pending.length) {
        for (const rec of pending) {
          track[genRecordId(track, seq++)] = {
            时间: dateStr,
            类型: rec.类型,
            金额: rec.金额,
            物品: rec.物品 || '',
            数量: rec.数量 || 0,
            余额: rec.余额 !== undefined ? rec.余额 : -1,
            说明: rec.说明 || ''
          };
        }
        console.log(BK_TAG + ' 本轮补记 ' + pending.length + ' 条流水');
      }
    } catch (e) {
      console.error(BK_TAG + ' 出错:', e);
    } finally {
      bkProcessing = false;
    }
  }

  // ---------- 事件注册 ----------
  const init = async () => {
    await waitGlobalInitialized('Mvu');
    eventOn(Mvu.events.VARIABLE_UPDATE_ENDED, handleUpdate);
    eventOn('产业结算_手动处理', manualSettle);
    eventOn(Mvu.events.VARIABLE_UPDATE_ENDED, handleBookkeeping);
    console.log(TAG + ' 已加载（产业月/季度自动补算 · 家族培养周期成长 · 经验结算 · 自动记账）');
  };

  $(init);
})();
