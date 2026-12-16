/* ============================================================
   伊瑟利亚 · 规则引擎（网页端移植版）

   移植自角色卡自带的两个脚本（网页端此前完全没有执行它们）：
     · 产业结算脚本 · 自动记账  →  经验结算（基础获取 × 资质效率 → 入账 → 清零）
     · 自动升级脚本             →  升级判定、成长表、属性点、等阶、技能点

   世界书 [mvu_update] 明确规定这些字段「由脚本自动管理，AI 绝对禁止修改」，
   卡内跑的是脚本，网页端此前一个都没有，于是等级/HP上限/属性点永远冻结。
   本模块把这段结算补回来，公式与常量逐条照抄源码，不做自拟。

   挂载点：VARIABLE_UPDATE_ENDED 等价物 —— 每回合变量落库前（store.js）
   入口：ST.runTurnRules(prevVars, nextVars) → { vars, log, levelUps }
   ============================================================ */
(function (ST) {
  "use strict";

  /* ---------------- 基础工具（照抄 自动升级脚本.js） ---------------- */
  function safeParseInt(v, def) {
    var n = parseInt(v, 10);
    return isNaN(n) ? (def == null ? 0 : def) : n;
  }
  function num(v, def) {
    var n = Number(v);
    return isFinite(n) ? n : (def == null ? 0 : def);
  }
  /** D&D 属性调整值：floor((属性-10)/2) */
  function abilityMod(v) { return Math.floor((safeParseInt(v, 10) - 10) / 2); }

  /** 掷骰：支持 "d10" / "2d6" / "d8+1"；useMax=true 取满骰（初始化用，避免随机） */
  function rollDice(dice, useMax) {
    if (!dice) return 0;
    var m = String(dice).match(/^(\d*)d(\d+)(?:\+(\d+))?$/);
    if (!m) return 0;
    var count = safeParseInt(m[1] || 1, 1);
    var sides = safeParseInt(m[2], 0);
    var bonus = safeParseInt(m[3] || 0, 0);
    if (useMax) return count * sides + bonus;
    var total = bonus;
    for (var i = 0; i < count; i++) total += Math.floor(Math.random() * sides) + 1;
    return total;
  }

  /** 升级所需经验：200 + 60(n-1) + 18(n-1)² + 6(n-1)³（n = 总等级） */
  function calcRequiredExp(level) {
    var n = Math.max(1, safeParseInt(level, 1)) - 1;
    return Math.floor(200 + 60 * n + 18 * n * n + 6 * n * n * n);
  }

  /** 关键等级：额外 +2 属性点（4/8/12/16/20） */
  function isKeyLevel(totalLevel) {
    var lv = safeParseInt(totalLevel, 0);
    return lv === 4 || lv === 8 || lv === 12 || lv === 16 || lv === 20;
  }

  /* ---------------- 等阶（照抄 RANK_LEVELS） ---------------- */
  var RANK_LEVELS = [
    { min: 1, max: 4, rank: "普通" },
    { min: 5, max: 8, rank: "超凡" },
    { min: 9, max: 12, rank: "精英" },
    { min: 13, max: 16, rank: "史诗" },
    { min: 17, max: 20, rank: "传说" },
    { min: 21, max: 25, rank: "神话" }
  ];
  function getRankByLevel(level) {
    var lv = safeParseInt(level, 1);
    for (var i = 0; i < RANK_LEVELS.length; i++) {
      var r = RANK_LEVELS[i];
      if (lv >= r.min && lv <= r.max) return r.rank;
    }
    return "普通";
  }
  var RANK_HP_MULT = { "普通": 1, "超凡": 1.2, "精英": 1.4, "史诗": 1.6, "传说": 1.8, "神话": 2.0 };
  function rankHpMult(level) { return RANK_HP_MULT[getRankByLevel(level)] || 1; }

  /* ---------------- 各职业每级成长（照抄 职业每级成长 表） ---------------- */
  var JOB_GROWTH = {
    "战士": { HP: "d10", SP: "d6", sp: 4 }, "骑士": { HP: "d10", SP: "d6", sp: 3 },
    "猎人": { HP: "d8", SP: "d4", sp: 4 }, "斥候": { HP: "d8", SP: "d4", sp: 5 },
    "狂战士": { HP: "d12", SP: "d8", sp: 3 }, "战团武士": { HP: "d10", SP: "d8", sp: 3 },
    "猎手": { HP: "d8", SP: "d4", sp: 4 }, "荒径猎手": { HP: "d8", SP: "d4", sp: 4 },
    "狂战团武士": { HP: "d12", SP: "d10", sp: 3 }, "元素法师": { HP: "d6", MP: "d6", sp: 5 },
    "符文师": { HP: "d6", MP: "d6", sp: 5 }, "塑能师": { HP: "d6", MP: "d8", sp: 5 },
    "死灵法师": { HP: "d6", MP: "d6", sp: 4 }, "召唤师": { HP: "d6", MP: "d6", sp: 5 },
    "魔导技师": { HP: "d6", MP: "d6", sp: 5 }, "德鲁伊": { HP: "d8", MP: "d6", sp: 3 },
    "精灵术士": { HP: "d6", MP: "d6", sp: 5 }, "药剂师": { HP: "d6", sp: 5 }, "圣光法师": { HP: "d6", MP: "d6", sp: 4 },
    "神官": { HP: "d8", MP: "d6", sp: 4, mpKey: "wis" }, "圣殿骑士": { HP: "d8", MP: "d4", sp: 3, mpKey: "wis" },
    "祭司": { HP: "d8", MP: "d6", sp: 4, mpKey: "wis" }, "魔剑士": { HP: "d8", SP: "d6", MP: "d4", sp: 4 },
    "连撞卫士": { HP: "d12", SP: "d8", sp: 3 }, "绒毛骑士": { HP: "d10", SP: "d8", sp: 3 },
    "寻草射手": { HP: "d8", MP: "d6", sp: 4 }, "咩语神官": { HP: "d8", MP: "d8", sp: 4 },
    "邪术师": { HP: "d6", MP: "d8", sp: 3 },
    "魔兽使": { HP: "d8", SP: "d6", MP: "d4", sp: 4, mpKey: "wis" },
    "无职业": { HP: "d6" },
    "炎术士": { HP: "d6", MP: "d8", sp: 5 }, "炎脉武士": { HP: "d10", SP: "d6", sp: 4 },
    "铁冠卫": { HP: "d12", SP: "d8", sp: 3 }, "炎祖祭司": { HP: "d8", MP: "d6", sp: 4 },
    "不死人": { HP: "d10", SP: "d5", sp: 3 },
    "巨龙": { HP: "d12", MP: "d8", SP: "d10", sp: 0 },
    "古树": { HP: "d12", MP: "d10", sp: 0 },
    "魔兽": { HP: "d8", MP: "d6", SP: "d6", sp: 0 },
    "契约兽": { HP: "d8", MP: "d6", SP: "d6", sp: 0 }
  };
  var FALLBACK_GROWTH = { HP: "d8", SP: "d6", sp: 4 };

  function lookupJobGrowth(jobName) {
    return JOB_GROWTH[String(jobName || "")] || null;
  }

  /* ---------------- 角色结构守卫 ---------------- */
  function ensureActorShape(actor) {
    if (!actor || typeof actor !== "object") return false;
    if (!actor.基础属性 || typeof actor.基础属性 !== "object") actor.基础属性 = {};
    var b = actor.基础状态 || (actor.基础状态 = {});
    if (!b.HP || typeof b.HP !== "object") b.HP = { 当前: 0, 最大: 0 };
    if (!b.MP || typeof b.MP !== "object") b.MP = { 当前: 0, 最大: 0 };
    if (!b.SP || typeof b.SP !== "object") b.SP = { 当前: 0, 最大: 0 };
    if (!b.经验值 || typeof b.经验值 !== "object") b.经验值 = { 当前: 0, 基础获取: 0, 升级所需: 200 };
    if (!b.职业信息 || typeof b.职业信息 !== "object") b.职业信息 = {};
    if (b.总等级 == null) b.总等级 = 1;
    if (b.待分配职业等级 == null) b.待分配职业等级 = 0;
    return true;
  }

  /* ---------------- ① 经验结算（照抄 产业结算脚本·自动记账） ----------------
     AI 只 replace 经验值.基础获取（基础 EXP，未乘效率）；
     脚本负责 ×资质效率/100 向下取整（最低1）、单次封顶（≤当前等级升级所需）、入账、清零。 */
  function settleExp(actor, isProtagonist, log) {
    if (!ensureActorShape(actor)) return;
    var expObj = actor.基础状态.经验值;
    var base = Math.floor(num(expObj.基础获取, 0));
    if (base <= 0) return;
    var effRaw = isProtagonist
      ? num((((actor.基础信息 || {}).资质) || {}).经验获取效率, 100)
      : num((actor.资质 || {}).经验获取效率, 100);
    var eff = (isFinite(effRaw) && effRaw > 0) ? effRaw : 100;
    var final = Math.max(1, Math.floor(base * eff / 100));
    var cap = calcRequiredExp(actor.基础状态.总等级);
    var capped = "";
    if (final > cap) { final = cap; capped = "（触顶截断）"; }
    expObj.当前 = num(expObj.当前, 0) + final;
    expObj.基础获取 = 0;
    log.push("经验结算：基础 " + base + " × 效率 " + eff + "% = " + final + capped + " → 当前 " + expObj.当前);
  }

  /* ---------------- ② 自动升级（照抄 autoLevelUpFromExp） ---------------- */
  function autoLevelUpFromExp(actor, label, log) {
    if (!ensureActorShape(actor)) return 0;
    var b = actor.基础状态;
    var expObj = b.经验值;
    expObj.升级所需 = calcRequiredExp(b.总等级);   // 脚本全权接管，强制校准
    var required = expObj.升级所需;
    if (required <= 0) return 0;
    var current = safeParseInt(expObj.当前, 0);
    var leveled = 0;
    while (current >= required) {
      current -= required;
      b.总等级 = safeParseInt(b.总等级, 0) + 1;
      b.待分配职业等级 = safeParseInt(b.待分配职业等级, 0) + 1;
      var newTotal = b.总等级;
      var bonus = isKeyLevel(newTotal) ? 2 : 1;
      actor.基础属性.未分配点数 = safeParseInt(actor.基础属性.未分配点数, 0) + bonus;
      expObj.升级所需 = calcRequiredExp(newTotal);
      required = expObj.升级所需;
      leveled++;
      log.push("★ 升级：" + label + " → Lv." + newTotal + "（属性点 +" + bonus + "，待分配职业等级 +1，下一级需 " + required + "）");
    }
    if (leveled) {
      expObj.当前 = current;
      actor.等阶 = getRankByLevel(b.总等级);
      log.push("升级后等阶：" + actor.等阶 + "，剩余经验 " + current);
    }
    return leveled;
  }

  /* ---------------- ③ 职业等级提升 → 成长（照抄 applyJobLevel） ---------------- */
  function applyJobLevel(actor, jobName, useMax, totalLevel, log) {
    var g = lookupJobGrowth(jobName);
    if (!g) {
      g = FALLBACK_GROWTH;   // 融合/自创职业：源码按 $customSkillTrees 推导，网页端无该结构，用保守兜底
      log.push("职业「" + jobName + "」不在成长表，按保守兜底成长");
    }
    var attr = actor.基础属性 || {};
    var base = actor.基础状态;
    if (base.HP && g.HP) {
      var hpMult = rankHpMult(totalLevel || 0);
      var add = Math.max(1, Math.round((rollDice(g.HP, useMax) + abilityMod(attr.体质)) * hpMult));
      base.HP.最大 = num(base.HP.最大, 0) + add;
      base.HP.当前 = base.HP.最大;
      log.push("HP 上限 +" + add + "（等阶倍率 ×" + hpMult + "）→ " + base.HP.最大);
    }
    if (base.SP && g.SP) {
      var addSp = Math.max(0, rollDice(g.SP, useMax) + abilityMod(attr.体质));
      base.SP.最大 = num(base.SP.最大, 0) + addSp;
      base.SP.当前 = base.SP.最大;
      log.push("SP 上限 +" + addSp + " → " + base.SP.最大);
    }
    if (base.MP && g.MP) {
      var mpMod = g.mpKey === "wis" ? abilityMod(attr.感知) : abilityMod(attr.智力);
      var addMp = Math.max(0, rollDice(g.MP, useMax) + mpMod);
      var oldMax = num(base.MP.最大, 0);
      base.MP.最大 = oldMax + addMp;
      // 与 MP 同源的池只提升容量。独立设置的池上限和剩余信仰均保留。
      var pool = base.信仰之池;
      if (pool && Object.keys(base.职业信息).some(isDivineClass) &&
          (num(pool.最大, 0) === oldMax || !num(pool.最大, 0))) {
        pool.最大 = base.MP.最大;
      }
      base.MP.当前 = base.MP.最大;
      log.push("MP 上限 +" + addMp + " → " + base.MP.最大);
    }
    var job = base.职业信息[jobName];
    if (job && typeof job === "object") {
      job.技能点 = safeParseInt(job.技能点, 0) + safeParseInt(g.sp, 0);
      log.push("职业「" + jobName + "」技能点 +" + g.sp + " → " + job.技能点);
    }
  }

  /** 职业等级 diff → 逐级成长；技能点「只减不增」（等级未变却增加 → 回滚） */
  function processActor(curr, prev, label, log) {
    if (!ensureActorShape(curr)) return;
    var currJobs = curr.基础状态.职业信息;
    var prevJobs = (prev && prev.基础状态 && prev.基础状态.职业信息) || {};
    var spent = 0;
    Object.keys(currJobs).forEach(function (jobName) {
      var cj = currJobs[jobName];
      if (!cj || typeof cj !== "object") return;
      var cl = safeParseInt(cj.等级, 0);
      var pj = prevJobs[jobName];
      var pl = pj ? safeParseInt(pj.等级, 0) : 0;
      if (cl > pl) {
        var pending = safeParseInt(curr.基础状态.待分配职业等级, 0);
        var allow = Math.min(cl - pl, Math.max(0, pending));   // 只能花掉待分配职业等级
        for (var i = 0; i < allow; i++) {
          applyJobLevel(curr, jobName, false, safeParseInt(curr.基础状态.总等级, 1), log);
        }
        curr.基础状态.待分配职业等级 = Math.max(0, pending - allow);
        spent += allow;
        if (allow < cl - pl) {
          /* 点数不够时必须把等级一起回滚，否则「等级涨了、成长没结算」→ 白嫖等级、
             HP 上限与等级永久脱节（等级越高越亏）。源码：整批超出余额即丢弃。 */
          cj.等级 = pl + allow;
          log.push("⚠ 职业「" + jobName + "」请求 +" + (cl - pl) + " 级，但待分配职业等级只有 " + pending +
            "，已只结算 " + allow + " 级并回滚等级（" + cl + " → " + (pl + allow) + "）");
        }
      } else if (cl === pl && pj && typeof pj === "object") {
        /* 技能点只减不增：等级没变却变多 → 回滚到变更前 */
        var cs = safeParseInt(cj.技能点, 0), ps = safeParseInt(pj.技能点, 0);
        if (cs > ps) { cj.技能点 = ps; log.push("技能点回滚（等级未变，禁止自增）：" + cs + " → " + ps); }
      }
    });
    /* 转职/兼职兜底：职业等级之和若超过总等级，补回总等级（源码：任何导致总等级下降的移除都会被补回） */
    var sum = 0;
    Object.keys(currJobs).forEach(function (k) { sum += safeParseInt((currJobs[k] || {}).等级, 0); });
    if (sum > safeParseInt(curr.基础状态.总等级, 0)) {
      curr.基础状态.总等级 = sum;
      curr.等阶 = getRankByLevel(sum);
      log.push("职业等级之和 " + sum + " 超过总等级，已补回并刷新等阶：" + curr.等阶);
    }
    return spent;
  }

  /* ---------------- ③b 脚本托管字段硬拦截（照抄 状态栏命令门控） ----------------
     [mvu_update] 规则：主角的总等级 / 升级所需 / HP·MP·SP 最大值 由脚本全权管理；
     待分配职业等级 / 未分配点数 / 各职业技能点「只能减少严禁增加」。
     AI 写了也会被丢弃，随后由本引擎按规则重新发放 —— 否则界面与叙事会出现两套等级。 */
  function gateProtagonist(curr, prev, log) {
    if (!prev || typeof prev !== "object") return;
    if (!ensureActorShape(curr) || !ensureActorShape(prev)) return;
    var cb = curr.基础状态, pb = prev.基础状态;
    ["HP", "MP", "SP"].forEach(function (k) {
      if (pb[k] && cb[k] && num(cb[k].最大, 0) !== num(pb[k].最大, 0)) {
        log.push("拦截：AI 试图改写 " + k + " 上限（" + pb[k].最大 + " → " + cb[k].最大 + "），脚本托管，已回滚");
        cb[k].最大 = pb[k].最大;
      }
    });
    if (num(cb.总等级, 0) !== num(pb.总等级, 0)) {
      log.push("拦截：AI 试图改写 总等级（" + pb.总等级 + " → " + cb.总等级 + "），升级只能靠经验，已回滚");
      cb.总等级 = pb.总等级;
    }
    if (cb.经验值 && pb.经验值 && num(cb.经验值.升级所需, 0) !== num(pb.经验值.升级所需, 0)) {
      cb.经验值.升级所需 = pb.经验值.升级所需;   // 随后由 autoLevelUpFromExp 强制校准
    }
    /* [mvu_update]：经验值.当前「绝对禁止直接写入」——入账/清零/升级扣减全归脚本。
       凡与上一回合快照不符的写入一律回滚到旧值，随后由 settleExp 按申报重新入账、
       autoLevelUpFromExp 负责扣减。少了这条，AI 一句直写就能把经验清零或凭空塞满。 */
    if (cb.经验值 && pb.经验值 && typeof cb.经验值.当前 === "number" && typeof pb.经验值.当前 === "number") {
      var before = pb.经验值.当前, after = cb.经验值.当前;
      if (after !== before) {
        cb.经验值.当前 = before;
        log.push("拦截：AI 试图改写 经验值.当前（" + before + " → " + after + "），脚本托管，已回滚");
      }
    }
    if (num(curr.基础属性.未分配点数, 0) > num(prev.基础属性.未分配点数, 0)) {
      log.push("拦截：AI 试图增加 未分配点数，只能由升级发放，已回滚");
      curr.基础属性.未分配点数 = prev.基础属性.未分配点数;
    }
    if (num(cb.待分配职业等级, 0) > num(pb.待分配职业等级, 0)) {
      log.push("拦截：AI 试图增加 待分配职业等级，只能由升级发放，已回滚");
      cb.待分配职业等级 = pb.待分配职业等级;
    }
    Object.keys(cb.职业信息 || {}).forEach(function (jn) {
      var cj = cb.职业信息[jn];
      var pj = (pb.职业信息 || {})[jn];
      if (!cj || typeof cj !== "object" || !pj || typeof pj !== "object") return;
      if (safeParseInt(cj.技能点, 0) > safeParseInt(pj.技能点, 0) && safeParseInt(cj.等级, 0) <= safeParseInt(pj.等级, 0)) {
        log.push("拦截：职业「" + jn + "」等级未变却增加技能点，已回滚");
        cj.技能点 = pj.技能点;
      }
    });
  }

  /* ---------------- ④ 信仰之池（源码【体系·神术】→ 落到施术者身上的资源） ----------------
     源码口径：神术是「向神明请求，神明从信仰之池抽力赐予」，与魔法（耗自身 MP）分属两套体系。
     落到网页端：神术系职业的施术资源记为 主角.基础状态.信仰之池{当前,最大}，
     神术一律消耗此池、不再扣 MP；短休 / 长休 / 祈祷三种方式回池。 */
  var DIVINE_CLASSES = { "神官": 1, "祭司": 1, "圣殿骑士": 1, "圣光法师": 1 };
  /** 是否神术系职业（兼容「神官[索利昂]」这类变体写法） */
  function isDivineClass(name) {
    var s = String(name || "");
    if (!s) return false;
    if (DIVINE_CLASSES[s]) return true;
    return Object.keys(DIVINE_CLASSES).some(function (k) { return s.indexOf(k) === 0; });
  }
  /* 神术阶位 → 池消耗。源码样例：Lv1「治愈祷言」耗 MP3~4、Lv2「蜕变术」耗 MP8、
     高阶 8d8 量级耗 MP20+；此处按阶位拉开跨度，越高的术越吃池。 */
  var FAITH_COST_BY_LEVEL = [4, 8, 14, 22, 34, 50];
  function faithCost(level) {
    var lv = Math.max(1, safeParseInt(level, 1));
    return FAITH_COST_BY_LEVEL[Math.min(lv, FAITH_COST_BY_LEVEL.length) - 1];
  }
  /** 取某角色的池视图 { 当前, 最大 }；变量里没写上限而本人是神术系 → 与 MP 上限同源 */
  function faithPool(actor) {
    var b = (actor && actor.基础状态) || {};
    var pool = (b.信仰之池 && typeof b.信仰之池 === "object") ? b.信仰之池 : null;
    var cur = pool ? num(pool.当前, 0) : 0;
    var max = pool ? num(pool.最大, 0) : 0;
    if (max <= 0) {
      var jobs = Object.keys((b.职业信息 && typeof b.职业信息 === "object") ? b.职业信息 : {});
      var divine = jobs.some(isDivineClass) || isDivineClass(actor && actor.职业);
      if (divine) max = num((b.MP || {}).最大, 0);
      if (max > 0 && cur > max) cur = max;
    }
    max = Math.max(0, max);
    return { 当前: Math.max(0, Math.min(cur, max)), 最大: max };
  }
  function ensureFaithPool(actor, log) {
    var b = actor && actor.基础状态;
    if (!b || typeof b !== "object") return;
    if (!b.信仰之池 || typeof b.信仰之池 !== "object") {
      var p = faithPool(actor);
      b.信仰之池 = { 当前: p.当前, 最大: p.最大 };
      if (p.最大 > 0) log.push("补写信仰之池：" + p.当前 + " / " + p.最大);
    }
  }
  /** 回池：short 短休 +30% / long 长休 全满 / pray 祈祷 1d4+感知修正 */
  function faithRestore(actor, kind) {
    var p = faithPool(actor);
    if (p.最大 <= 0) return { gain: 0, before: 0, after: 0, max: 0, kind: kind };
    var gain = 0;
    if (kind === "long") gain = p.最大 - p.当前;
    else if (kind === "short") gain = Math.ceil(p.最大 * 0.3);
    else {
      /* 祈祷：1d4 + 感知调整值（源码：神官关键属性为感知，虔诚者回应更快） */
      var per = abilityMod(((actor.基础属性 || {}).感知));
      gain = Math.floor(Math.random() * 4) + 1 + per;
      if (gain < 1) gain = 1;
    }
    var after = Math.min(p.最大, p.当前 + gain);
    gain = after - p.当前;
    return { gain: gain, before: p.当前, after: after, max: p.最大, kind: kind };
  }
  /** 对外：改整棵变量树里的池值（UI 按钮与测试共用） */
  ST.faithRest = function (vars, kind) {
    var r = { vars: vars, gain: 0, before: 0, after: 0, max: 0, kind: kind };
    if (!vars || !vars.主角) return r;
    ensureFaithPool(vars.主角, []);
    var res = faithRestore(vars.主角, kind);
    var pool = vars.主角.基础状态.信仰之池;
    pool.当前 = res.after;
    if (pool.最大 == null || num(pool.最大, 0) <= 0) pool.最大 = res.max;
    r.gain = res.gain; r.before = res.before; r.after = res.after; r.max = pool.最大;
    return r;
  };
  /** 对外：扣池（施术前校验）。池不足返回 false，由调用方决定是否强行抽取。 */
  ST.faithSpend = function (vars, cost) {
    if (!vars || !vars.主角) return false;
    var b = vars.主角.基础状态;
    var need = Number(cost);
    if (!b || !Number.isSafeInteger(need) || need <= 0) return false;
    var pool = faithPool(vars.主角);
    if (pool.当前 < need) return false;
    b.信仰之池 = Object.assign({}, b.信仰之池, {当前:pool.当前 - need, 最大:pool.最大});
    return true;
  };
  ST.isDivineClass = isDivineClass;
  ST.faithCost = faithCost;
  ST.spellCost = function (spell, level) {
    var value = spell.消耗信仰 ?? spell.消耗 ?? spell.消耗MP;
    var match = /^(?:信仰|MP)?\s*(\d+)\s*(?:点|MP|信仰)?$/i.exec(String(value ?? "").trim());
    var cost = match && Number(match[1]);
    return Number.isSafeInteger(cost) && cost > 0 ? cost : faithCost(level);
  };
  ST.faithPool = faithPool;

  /* ---------------- ⑤ 产业结算 + 追踪记录（照搬「产业结算脚本·自动记账」） ----------------
     源码规定：产业收益以上次结算为锚、按结算周期补算跨期收益写入货币，并补一条流水；
     AI 绝对禁止手写收益，所以这段必须由脚本做，否则产业只是一个好看的列表。 */
  function parseLoreDate(v) {
    var m = /圣光历\s*(\d+)\s*年\s*(\d+)\s*月/.exec(String(v == null ? "" : v));
    if (!m || !Number.isSafeInteger(Number(m[1]) * 12 + 12) || +m[2] < 1 || +m[2] > 12) return null;
    return {y:Number(m[1]), m:Number(m[2])};
  }
  function monthIndex(d) { return d.y * 12 + (d.m - 1); }
  function fmtLoreDate(d) { return "圣光历" + d.y + "年" + d.m + "月"; }
  function fromMonth(index) { return {y:Math.floor(index / 12), m:index % 12 + 1}; }
  function pushCashflow(world, entry) {
    if (!world.追踪记录 || typeof world.追踪记录 !== "object") world.追踪记录 = {};
    var f = world.追踪记录;
    var seq = 1;
    Object.keys(f).forEach(function (key) {
      if (/^F[0-9]+$/.test(key) && Number.isSafeInteger(+key.slice(1) + 1))
        seq = Math.max(seq, +key.slice(1) + 1);
    });
    var id = "F" + seq;
    while (Object.prototype.hasOwnProperty.call(f, id)) id += "_";
    f[id] = entry;
    var keys = Object.keys(f);
    /* 只留最近 60 条：流水是给人看的账，不是无限日志 */
    if (keys.length > 60) keys.slice(0, keys.length - 60).forEach(function (k) { delete f[k]; });
  }
  // 所有资金流都记录两边的实际变化，金额表示净收支，内部划拨显示钱包流出。
  function post(vars, walletDelta, fundDelta, entry) {
    var ac = vars.主角.资产与能力, family = vars.家族;
    var wallet = num(ac.货币, 0) + walletDelta;
    var fund = num(family && family.公账, 0) + fundDelta;
    if (![wallet, fund, walletDelta, fundDelta].every(Number.isFinite) || fund < 0)
      throw new Error("无效的经济结算金额");
    ac.货币 = wallet;
    if (fundDelta) family.公账 = fund;
    pushCashflow(vars.世界, Object.assign({}, entry, {
      金额: entry.类型 === "充入公账" ? walletDelta : walletDelta + fundDelta,
      钱包变动:walletDelta, 公账变动:fundDelta, 余额:wallet, 公账余额:fund
    }));
  }
  ST.depositFund = function (vars, amount) {
    if (!Number.isSafeInteger(amount) || amount <= 0 ||
        amount > num(vars.主角.资产与能力.货币, 0)) return null;
    var next = ST.clone(vars);
    next.家族 = next.家族 || {成员:{}};
    next.世界 = next.世界 || {};
    post(next, -amount, amount, {类型:"充入公账", 物品:"家族公账", 数量:1,
      时间:String(next.世界.日期 || ""), 说明:"随身金盾转入公账"});
    return next;
  };

  function settleEstates(vars, log, at) {
    var out = {income:0, count:0};
    var now = at || parseLoreDate(vars && vars.世界 && vars.世界.日期);
    if (!now) return out;
    Object.entries(vars.产业 || {}).forEach(function (pair) {
      var name = pair[0], e = pair[1];
      if (!e || typeof e !== "object") return;
      var cycle = /季/.test(String(e.结算周期 || "")) ? 3 : 1;
      var last = parseLoreDate(e.上次结算);
      if (!last) { e.上次结算 = fmtLoreDate(now); return; }
      var periods = Math.floor((monthIndex(now) - monthIndex(last)) / cycle);
      if (periods <= 0) return;
      var due = fromMonth(monthIndex(last) + periods * cycle);
      e.上次结算 = fmtLoreDate(due);
      if ((e.状态 || "运营中") !== "运营中") return;
      var rate = num(e.每期收益, 0), income = rate * periods;
      if (!income) return;
      var share = vars.家族 && vars.家族.公账 != null && rate > 0 ? Math.round(rate * FUND_RATE) * periods : 0;
      post(vars, income - share, share, {时间:e.上次结算, 类型:income > 0 ? "产业收益" : "产业支出",
        物品:name, 数量:periods, 说明:"结算 " + periods + " 期，划入公账 " + share});
      out.income += income;
      out.count += periods;
      if (log) log.push("产业结算：" + name + " " + income);
    });
    return out;
  }
  ST.settleEstates = settleEstates;

  /* ---------------- ⑥ 家族培养结算（吸收「产业结算脚本」里的培养部分） ----------------
     源码担保的边界：
       · 培养只对 世代=子辈 的成员；每期投入=生活费，0 = 家中自行指点（只维持、不加速）
       · 成长进度 / 上次结算 是脚本托管字段，AI 不得改
       · 资质天生不可改，只用来决定「属性点池」大小
     源码没给「投入→进度」的公式，下面这组数属新增（用户给的资质池是原话）：
       成年(16岁)时六维各 10 为底，资质额外给池：低劣 2 / 平庸 5 / 普通 6 / 优秀 8 / 卓越 10 / 天才 14
       每期进度：0 铜盾 +1；<100 +2；<500 +3；<1000 +5；≥1000 +8
       每 10 点进度折 1 点可分配属性，封顶=资质池
     分配由书记官做（见 ledger.js ST.applyCultivation），脚本只记账，不替书记官分点。 */
  /* 产业收益划入家族公账的比例：属于新增规则（源码未定义），改一个数就能调 */
  var FUND_RATE = 0.3;
  var ADULT_AGE = 16;
  var ATTR_KEYS = ["力量", "敏捷", "体质", "智力", "感知", "魅力"];
  var ATTR_POOL = { "低劣": 2, "平庸": 5, "普通": 6, "优秀": 8, "卓越": 10, "天才": 14 };

  function gradeOf(member) {
    var q = member && member.资质;
    var g = (q && typeof q === "object") ? q.等级 : q;
    return String(g || "平庸").trim();
  }
  /** 资质 → 属性点池（未知等级按平庸） */
  function attrPoolOf(member) {
    var g = gradeOf(member);
    return ATTR_POOL[g] == null ? ATTR_POOL["平庸"] : ATTR_POOL[g];
  }
  /** 每期投入 → 每期成长进度 */
  function gainFromInvest(v) {
    var n = num(v, 0);
    if (n <= 0) return 1;
    if (n < 100) return 2;
    if (n < 500) return 3;
    if (n < 1000) return 5;
    return 8;
  }
  function ageYearsOf(birth, now) {
    var b = parseLoreDate(birth);
    if (!b || !now) return null;
    var m = (now.y * 12 + now.m) - (b.y * 12 + b.m);
    return m < 0 ? 0 : Math.floor(m / 12);
  }
  /** 该成员已用掉多少池点（按 超出基准 的部分计） */
  function usedPool(member) {
    var age = num(member && member.年龄, 0);
    var base = age >= ADULT_AGE ? 10 : 0;
    var a = (member && member.基础属性 && typeof member.基础属性 === "object") ? member.基础属性 : {};
    var used = 0;
    ATTR_KEYS.forEach(function (k) { used += Math.max(0, num(a[k], base) - base); });
    return used;
  }
  function settleFamily(vars, log, at) {
    log = log || [];
    var out = { raised: 0, paid: 0, fromFund: 0, fromPurse: 0 };
    if (!vars || typeof vars !== "object") return out;
    var world = vars.世界 || (vars.世界 = {});
    var now = at || parseLoreDate(world.日期);
    if (!now) return out;
    var fam = vars.家族;
    var members = (fam && fam.成员) || null;
    if (!members || typeof members !== "object") return out;
    var ac = (vars.主角 && vars.主角.资产与能力) || (vars.主角 = vars.主角 || {}).资产与能力 || {};
    Object.keys(members).forEach(function (name) {
      var m = members[name];
      if (!m || typeof m !== "object") return;
      if (String(m.世代 || "") !== "子辈") return;              /* 只培养子辈 */
      if (/已故|失踪|已独立/.test(String(m.存亡 || ""))) {
        var old = parseLoreDate(m.培养计划 && m.培养计划.上次结算);
        if (old && monthIndex(old) < monthIndex(now)) m.培养计划.上次结算 = fmtLoreDate(now);
        return;
      }
      var age = ageYearsOf(m.出生年月日, now);
      if (age != null) m.年龄 = age;
      var plan = m.培养计划 || (m.培养计划 = {});
      /* 成年判定先做：与「本回合有没有到结算期」无关 */
      if (age != null && age >= ADULT_AGE) {
        if (!m.基础属性 || typeof m.基础属性 !== "object") m.基础属性 = {};
        ATTR_KEYS.forEach(function (k) { if (num(m.基础属性[k], 0) < 10) m.基础属性[k] = 10; });
        m.已成年 = true;
      }
      var last = parseLoreDate(plan.上次结算);
      if (!last) { plan.上次结算 = fmtLoreDate(now); return; }   /* 首次只立锚 */
      var periods = Math.floor((monthIndex(now) - monthIndex(last)));
      if (periods <= 0) return;
      var perInvest = Math.max(0, num(plan.每期投入, 0));
      var want = perInvest * periods;
      /* 付款顺序：家族公账 → 主角钱包（公账是本项目新增字段，没有就跳过） */
      var fund = vars.家族 && typeof vars.家族 === "object" ? num(vars.家族.公账, 0) : 0;
      var money = num(ac.货币, 0);
      var fromFund = Math.min(want, Math.max(0, fund));
      var fromPurse = Math.min(want - fromFund, Math.max(0, money));
      var pay = fromFund + fromPurse;
      if (pay > 0) post(vars, -fromPurse, -fromFund, {时间:fmtLoreDate(now),
        类型:"家族培养", 物品:name, 数量:periods, 说明:name + " 培养支出"});
      out.fromFund += fromFund;
      out.fromPurse += fromPurse;
      out.paid += pay;
      /* 钱不够就按实际付得起的比例折算进度，别让人白养 */
      var ratio = want > 0 ? pay / want : 1;
      var gain = Math.round(gainFromInvest(perInvest) * periods * (perInvest > 0 ? ratio : 1));
      var before = Math.max(0, Math.min(100, num(plan.成长进度, 0)));
      gain = Math.min(100 - before, gain);
      plan.成长进度 = before + gain;
      plan.上次结算 = fmtLoreDate(now);
      out.raised += gain;
      if (gain) log.push("培养结算：" + name + " 进度 +" + gain + "（" + periods + " 期，投入 " + pay + "）");
    });
    return out;
  }
  ST.settleFamily = settleFamily;

  // 经济按月推进，每月先入账再支付培养费，避免未来收益补贴过去的开销。
  function settleEconomy(prev, vars, log) {
    var end = parseLoreDate((vars.世界 || {}).日期);
    var start = end && monthIndex(end);
    var old = prev || {};
    function anchor(record, prior, cycle) {
      if (prior) record.上次结算 = prior.上次结算 || "";
      if (!end) return;
      var last = parseLoreDate(record.上次结算);
      if (!last) record.上次结算 = fmtLoreDate(end);
      else start = Math.min(start, monthIndex(last) + cycle);
    }
    Object.entries(vars.产业 || {}).forEach(function (pair) {
      var e = pair[1];
      if (e && typeof e === "object") anchor(e, (old.产业 || {})[pair[0]], /季/.test(e.结算周期) ? 3 : 1);
    });
    var family = vars.家族 || {}, previous = old.家族 || {};
    Object.entries(family.成员 || {}).forEach(function (pair) {
      var m = pair[1], prior = (previous.成员 || {})[pair[0]];
      if (!m || m.世代 !== "子辈") return;
      var plan = m.培养计划 || (m.培养计划 = {});
      if (prior) {
        var before = prior.培养计划 || {};
        plan.成长进度 = num(before.成长进度, 0);
        if (prior.资质 != null) m.资质 = ST.clone(prior.资质);
        if (prior.出生年月日) m.出生年月日 = prior.出生年月日;
      }
      anchor(plan, prior && before, 1);
    });
    if (!end) return;
    var finalMonth = monthIndex(end);
    if (finalMonth - start > 12000) throw new Error("经济结算跨度超过千年，请核对日期");
    var entries = [];
    for (var i=start; i<=finalMonth; i++) {
      var at = fromMonth(i);
      settleEstates(vars, entries, at);
      settleFamily(vars, entries, at);
      if (entries.length > 60) entries = entries.slice(-60);
    }
    log.push.apply(log, entries);
  }
  ST.attrPoolOf = attrPoolOf;
  ST.gainFromInvest = gainFromInvest;
  ST.usedPool = usedPool;
  ST.ATTR_POOL = ATTR_POOL;
  ST.ADULT_AGE = ADULT_AGE;

  /* ---------------- ⑦ 资源钳制 + 昏迷（网页端原本完全没有） ---------------- */
  function clampVitals(actor, log) {
    if (!ensureActorShape(actor)) return;
    var b = actor.基础状态;
    [["HP", "生命"], ["MP", "魔力"], ["SP", "体力"]].forEach(function (pair) {
      var k = pair[0], cn = pair[1];
      var v = b[k];
      if (!v || typeof v !== "object") return;
      var max = Math.max(0, num(v.最大, 0));
      var cur = num(v.当前, 0);
      v.最大 = max;
      v.当前 = Math.max(0, Math.min(max, cur));
      if (cur !== v.当前) log.push(cn + " 当前值调整为 " + v.当前);
    });
    /* 信仰之池：只对神术系生效（池上限>0 才钳制，非神术系保持 0/0） */
    b.信仰之池 = b.信仰之池 && typeof b.信仰之池 === "object" ? b.信仰之池 : { 当前: 0, 最大: 0 };
    var fp = faithPool(actor);
    b.信仰之池.最大 = fp.最大;
    var fcur = num(b.信仰之池.当前, 0);
    b.信仰之池.当前 = fcur;
    if (fcur < 0) { b.信仰之池.当前 = 0; log.push("信仰之池 当前值为负，钳制为 0"); }
    else if (fp.最大 > 0 && fcur > fp.最大) { b.信仰之池.当前 = fp.最大; log.push("信仰之池超过上限，钳制为 " + fp.最大); }
    else if (fp.最大 === 0 && fcur !== 0) { b.信仰之池.当前 = 0; log.push("信仰之池上限为 0，当前值钳制为 0"); }
    /* HP 归零 → 昏迷/濒死（源码：$flags.死亡 仅在主角被确认死亡时置位，此处只标状态） */
    var hp = b.HP;
    if (hp && num(hp.最大, 0) > 0 && num(hp.当前, 0) === 0) {
      if (!b.自身状态 || typeof b.自身状态 !== "object") b.自身状态 = {};
      if (!b.自身状态["昏迷"]) {
        b.自身状态["昏迷"] = { 描述: "生命值归零，陷入昏迷/濒死，需要治疗或休整才能恢复行动。" };
        log.push("⚠ 生命值归零：写入状态「昏迷」");
      }
    } else if (hp && num(hp.当前, 0) > 0 && b.自身状态 && b.自身状态["昏迷"]) {
      delete b.自身状态["昏迷"];
      log.push("生命值恢复，移除状态「昏迷」");
    }
  }

  /* ---------------- 休息结算：短休 / 长休 / 祈祷必须发生在剧情里 ----------------
     设计（用户口径）：「短休长休是指在剧情中进行的，点一下就充满没有意思」。
     所以面板不再提供免费恢复按钮，恢复只有两条来路：
       ① 叙事里真的休息了 —— 模型把 /世界/恢复/类型 写成 短休 / 长休 / 祈祷，
          引擎读到就结算并把标记清空（同一件事不会被重复记账）。
       ② 世界日期翻页 —— 说明过了一夜，自动算一次长休（这是时间推进换来的）。
     并且各有次数上限，防止把「休息」当成刷新键：
       短休 每天 2 次 · 祈祷 每天 max(1, 感知修正) 次 · 长休 每天 1 次（已经是自动的那次） */
  function restCounters(w) {
    var r = w.恢复;
    if (!r || typeof r !== "object") { r = {}; w.恢复 = r; }
    if (typeof r.短休次数 !== "number") r.短休次数 = safeParseInt(r.短休次数, 0);
    if (typeof r.祈祷次数 !== "number") r.祈祷次数 = safeParseInt(r.祈祷次数, 0);
    if (typeof r.长休次数 !== "number") r.长休次数 = safeParseInt(r.长休次数, 0);
    return r;
  }
  function doRest(vars, kind, note, log) {
    var res = ST.faithRest(vars, kind);
    if (!res || !res.max) return null;
    var label = kind === "long" ? "长休" : (kind === "short" ? "短休" : "祈祷");
    if (res.gain > 0) {
      log.push(label + "：" + res.before + " → " + res.after + "（+" + res.gain + "）" + (note ? "｜" + note : ""));
    } else {
      log.push(label + "：池已满，无需恢复" + (note ? "｜" + note : ""));
    }
    return { kind: kind, gain: res.gain, before: res.before, after: res.after, max: res.max, note: note || "" };
  }

  function settleRest(vars, log) {
    var w = vars && vars.世界;
    if (!w) return null;
    var r = restCounters(w);
    var today = String(w.日期 || "");
    var out = null;
    var per = abilityMod(((vars.主角 || {}).基础属性 || {}).感知);
    var prayCap = Math.max(1, isFinite(per) ? per : 0);

    /* 跨日：计数清零；日期真的翻页了就是过了一夜 → 一次长休（首次建立锚点不算） */
    if (r.计日 !== today) {
      var first = !r.计日;
      r.计日 = today;
      r.短休次数 = 0;
      r.祈祷次数 = 0;
      r.长休次数 = 0;
      if (!first && today) {
        out = doRest(vars, "long", "跨日过夜", log);
        if (out) r.长休次数 = 1;
      }
    }

    /* 叙事里点明的休息 */
    var kind = String(r.类型 || "").trim();
    if (!kind) return out;
    var note = String(r.说明 || "");
    r.类型 = ""; r.说明 = "";
    var k = /长/.test(kind) ? "long" : (/短/.test(kind) ? "short" : "pray");
    if (k === "long") {
      if (r.长休次数 >= 1) { log.push("长休：今日已经休息过一次（一天只能长休一次）"); return out; }
      r.长休次数 += 1;
      return doRest(vars, "long", note, log) || out;
    }
    if (k === "short") {
      if (r.短休次数 >= 2) { log.push("短休：今日两次短休已用完，想恢复得等到夜里长休"); return out; }
      r.短休次数 += 1;
      return doRest(vars, "short", note, log) || out;
    }
    if (r.祈祷次数 >= prayCap) { log.push("祈祷：今日已达 " + prayCap + " 次上限（感知修正决定）"); return out; }
    r.祈祷次数 += 1;
    return doRest(vars, "pray", note, log) || out;
  }
  ST.settleRest = settleRest;
  ST.restCap = function (actor) {
    var per = abilityMod(((actor || {}).基础属性 || {}).感知);
    return { short: 2, pray: Math.max(1, isFinite(per) ? per : 0), long: 1 };
  };

  /* ---------------- 主入口：每回合变量落库前跑一遍 ---------------- */
  // 面板操作只处理一次职业成长。经验、休息、产业和家族按剧情回合结算。
  ST.spendJobPoint = function (vars, name) {
    var actor = vars.主角;
    var bs = actor && actor.基础状态;
    var job = bs && bs.职业信息 && bs.职业信息[name];
    if (!job || !(Number(bs.待分配职业等级) >= 1)) return null;
    var next = ST.clone(vars), log = [];
    var draft = next.主角;
    draft.基础状态.职业信息[name].等级 = safeParseInt(job.等级, 0) + 1;
    if (processActor(draft, actor, "主角", log) !== 1) return null;
    ensureFaithPool(draft, log);
    clampVitals(draft, log);
    return next;
  };

  ST.runTurnRules = function (prevVars, nextVars, floor) {
    var log = [];
    var vars = nextVars;
    if (!vars || typeof vars !== "object") return { vars: nextVars, log: log, levelUps: 0 };
    var levelUps = 0;
    try {
      if (vars.主角 && typeof vars.主角 === "object") {
        gateProtagonist(vars.主角, prevVars && prevVars.主角, log);
        settleExp(vars.主角, true, log);
        levelUps += autoLevelUpFromExp(vars.主角, "主角", log);
        processActor(vars.主角, prevVars && prevVars.主角, "主角", log);
        ensureFaithPool(vars.主角, log);
        try { settleRest(vars, log); } catch (e) { log.push("休息结算异常：" + ((e && e.message) || e)); }
        clampVitals(vars.主角, log);
        /* 等阶：主角强制按等级校准 */
        vars.主角.等阶 = getRankByLevel(safeParseInt((vars.主角.基础状态 || {}).总等级, 1));
      }
      if (vars.同伴 && typeof vars.同伴 === "object") {
        Object.keys(vars.同伴).forEach(function (name) {
          var a = vars.同伴[name];
          if (!a || typeof a !== "object") return;
          settleExp(a, false, log);
          levelUps += autoLevelUpFromExp(a, "同伴:" + name, log);
          processActor(a, prevVars && prevVars.同伴 && prevVars.同伴[name], "同伴:" + name, log);
          ensureFaithPool(a, log);
          clampVitals(a, log);
        });
      }
    } catch (e) {
      log.push("规则引擎异常：" + String((e && e.message) || e));
      if (typeof console !== "undefined") console.error("[RULES]", e);
    }
    // 仅提交完整的经济结果。异常交给回合保存层处理，不能提交半笔收支。
    if (vars.主角 && vars.主角.资产与能力) settleEconomy(prevVars, vars, log);
    if (ST.applyCardRules) ST.applyCardRules(vars, floor || 0);
    return { vars: vars, log: log, levelUps: levelUps };
  };

  /* ---------------- 权威骰子（世界书：骰值必须由脚本给出，模型不得自编） ---------------- */
  ST.rollDice = rollDice;
  /** 检定骰：d20 + 调整值；返回 { dice, mod, total, crit, fumble } */
  ST.rollCheck = function (notation, mod) {
    var m = String(notation || "d20").match(/^(\d*)d(\d+)(?:([+-])(\d+))?$/);
    var count = m ? safeParseInt(m[1] || 1, 1) : 1;
    var sides = m ? safeParseInt(m[2], 20) : 20;
    var sign = m && m[3] === "-" ? -1 : 1;
    var flat = m ? safeParseInt(m[4] || 0, 0) * sign : 0;
    var dice = 0;
    for (var i = 0; i < count; i++) dice += Math.floor(Math.random() * sides) + 1;
    var total = dice + safeParseInt(mod, 0) + flat;
    return { dice: String(count) + "d" + sides, roll: dice, mod: safeParseInt(mod, 0) + flat, total: total, crit: sides === 20 && dice === 20, fumble: sides === 20 && dice === 1 };
  };

  /* ---------------- 导出（供 UI 与测试直接使用） ---------------- */
  ST.RULES = {
    calcRequiredExp: calcRequiredExp,
    getRankByLevel: getRankByLevel,
    rankHpMult: rankHpMult,
    isKeyLevel: isKeyLevel,
    abilityMod: abilityMod,
    rollDice: rollDice,
    lookupJobGrowth: lookupJobGrowth,
    JOB_GROWTH: JOB_GROWTH,
    RANK_LEVELS: RANK_LEVELS,
    settleExp: settleExp,
    gateProtagonist: gateProtagonist,
    autoLevelUpFromExp: autoLevelUpFromExp,
    clampVitals: clampVitals,
    /* 信仰之池 */
    isDivineClass: isDivineClass,
    faithCost: faithCost,
    faithPool: faithPool,
    FAITH_COST_BY_LEVEL: FAITH_COST_BY_LEVEL,
    DIVINE_CLASSES: DIVINE_CLASSES,
    /* 家族 / 产业 */
    settleEstates: settleEstates,
    settleFamily: settleFamily,
    settleRest: settleRest,
    attrPoolOf: attrPoolOf,
    usedPool: usedPool,
    gainFromInvest: gainFromInvest,
    ATTR_POOL: ATTR_POOL,
    ADULT_AGE: ADULT_AGE,
    FUND_RATE: FUND_RATE,
    parseLoreDate: parseLoreDate
  };
})(window.ST);
