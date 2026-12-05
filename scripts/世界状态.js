/**
 * 伊瑟利亚 · 世界状态结算脚本（全局状态机）
 *
 * 职责：把「发生过的重大事件」沉淀为持久的世界状态（$flags.世界状态），供全卡渲染层读取——
 *   纪元触发器（事件轴/大时钟）、15 条地点◆历史局势、9 张势力主卡◆历史局势。
 *   新闻会随楼龄衰减/过期删除，但状态机的结算结果永久留存 → 「玩家行动永久改变世界」。
 *
 * 输入（只读，AI 可见层）：
 *   - 世界.世界见闻.动态新闻[*].后果 = { 类型, 目标, 新值 }   ← AI 按「变量更新规则·后果申报」写入
 *   - 动态新闻 标题+内容 的关键词（事件结束词扫描 / 内战尘埃落定扫描）
 * 输出（$flags.世界状态，AI 不可见，渲染层读取）：
 *   - 事件旗标: { [事件名]: {状态: 已结束|已阻止|已提前, 月, 说明} }   粘性，一次结算永久生效
 *   - 势力控制 / 据点存续 / 人物命运                                   世界事实
 *   - 地点变动 / 势力变动: { [键]: [描述…] }                           路由后的分歧记录（EJS 直接渲染）
 *   - 内战已结束                                                        王选尘埃落定旗标
 *   - 已结算后果: { [新闻标题]: 楼层 }                                  防重复结算
 *
 * 设计范式（与紧张度托管脚本完全一致，勿破坏）：
 *   1. 挂 Mvu.events.VARIABLE_UPDATE_ENDED，框架直接给 (当前, 变更前) 全量快照
 *   2. 只原地修改 stat_data，不自行 getVariables / replaceVariables（避免与事件链持久化竞争导致写入蒸发）
 *   3. 防重入锁
 *   4. 不使用 registerVariableSchema（schema 由变量结构脚本统一注册，世界状态字段已显式声明）
 *   5. 结构初始化：脚本惰性守卫（旧档无 世界状态 也能工作）
 *   6. 后果类型白名单 + 目标路由表校验：AI 幻觉申报（未知类型/空目标）一律忽略并告警
 *   7. IF 线（终焉纪元）停用本状态机：IF 线世界态势由终焉纪元系列条目负责
 */
(function () {
  'use strict';

  let isProcessing = false;

  // ── 大事件定义表（与「纪元触发器」_EVENTS 的 主体词/结束词 保持一致；新增事件时两处同步）──
  // 只有带 结束词 的事件参与「已结束」粘性结算
  const EVENTS = [
    { 名: '帝国·铁血宰相组阁', 主体词: ['维克托', '铁血宰相', '宰相'], 结束词: ['病逝', '去世', '逝世', '死'] },
    { 名: '爱德华国王驾崩，王选旋涡', 主体词: ['王选', '王国', '王位', '国王', '新王', '登基', '继位'], 结束词: ['新王', '登基', '加冕', '选王', '继位', '王位确立', '摄政确立', '内战结束', '停战'] },
    { 名: '城邦·蓝光谷武装对峙（新大陆殖民摩擦升级）', 主体词: ['蓝光谷'], 结束词: ['停火', '撤军', '化解', '撤离', '和谈', '谈判成功'] },
    { 名: '精灵·渊蚀根冠异常（迷宫失控外溢前奏）', 主体词: ['渊蚀根冠', '根冠', '精灵'], 结束词: ['净化', '清剿成功', '自净', '根冠复原'] },
    { 名: '乌尔加特·氏族大会（南下劫掠之争）', 主体词: ['乌尔加特', '氏族大会', '兽人'], 结束词: ['决议', '会议结束', '散会'] },
    { 名: '乌尔加特·血月会议', 主体词: ['乌尔加特', '血月会议', '兽人'], 结束词: ['表决通过', '否决', '决议'] },
    { 名: '奥尔德南帝国大举入侵', 主体词: ['奥尔德南帝国', '帝国入侵', '格伦茨堡', '帝国'], 结束词: ['停战', '和谈', '退兵', '撤军', '缔和', '停火'] },
    { 名: '兽人·南下劫掠开始', 主体词: ['乌尔加特', '兽人', '劫掠'], 结束词: ['回师', '退兵', '撤兵', '停劫', '和谈'] },
    { 名: '莫尔加纳·魔潮内收（灾兽失踪）', 主体词: ['莫尔加纳', '魔潮'], 结束词: ['浓度回落', '外溢回升', '魔潮消退', '解除异常'] },
    { 名: '精灵·暮影成形', 主体词: ['暮影'], 结束词: ['讨伐成功', '净化成功', '覆灭', '消灭', '封印'] },
    { 名: '精灵·污染倒灌（星辉之树裂纹）', 主体词: ['星辉之树', '污染'], 结束词: ['自净', '倒灌停止', '净化解除'] },
    { 名: '乌尔坎殖民全面对抗', 主体词: ['乌尔坎', '新大陆'], 结束词: ['停火', '协议', '撤出', '撤侨', '和谈', '谈判成功'] },
    { 名: '城邦·撤军与封锁辩论（联合舰队巡逻）', 主体词: ['城邦', '议会', '联合舰队'], 结束词: ['表决通过', '决议', '否决'] },
    { 名: '旧大陆全面动员', 主体词: ['旧大陆', '动员'], 结束词: ['停战', '停火', '解除动员'] },
    { 名: '魔王·奥姆尼斯降世', 主体词: ['魔王', '奥姆尼斯', '魔潮渡海'], 结束词: ['讨伐成功', '魔王陨落', '封印', '决战胜利'] }
  ];

  // ── 后果类型白名单（AI 申报的 后果.类型 只认这些；其余忽略 = 防幻觉护栏）──
  const ALLOWED_TYPES = ['据点易手', '据点毁灭', '人物死亡', '人物下台', '事件阻止', '事件提前', '事件结束', '势力变动'];

  // ── 路由表：后果.目标 → 地点变动键（与地点条目 EJS 读取的键一致）──
  // ★ 顺序敏感：更具体的键在前（乌尔坎 在 帝国 前——"帝国堡"在新大陆；城邦 不含"新梅萨利亚"）
  const LOC_ROUTE = [
    [['乌尔坎', '帝国堡', '新梅萨利亚', '蓝光谷', '泥心城', '赤岩城', '沉木城', '希索拉', '潮汐村', '烈矛', '新大陆', '翼蛇圣城', '羽冠城', '黑曜锋城', '羽矿城'], '乌尔坎'],
    [['阿尔卡纳', '时钟塔', '秘迹港'], '阿尔卡纳'],
    [['艾森格拉德', '瓦尔海姆', '格伦茨堡', '克洛恩港', '布伦纳', '铃兰镇', '黑松镇', '枯井村', '铁冠宫', '奥尔德南'], '帝国'],
    [['坎特伯里', '白崖', '艾文顿', '韦克斯福德', '蔷薇镇', '灰鸥', '石桥镇', '兰开斯特堡', '圣都', '王都'], '东境'],
    [['格洛斯特', '铁关堡', '灰石镇', '雾谷村', '铁匠坊村', '切尔滕纳姆', '赫里福德', '什罗普', '伍斯特'], '西境'],
    [['林登', '索尔兹伯里', '布莱顿', '多佛', '托斯卡', '盐风村', '肯特', '德文'], '南境'],
    [['哈沃德', '艾什', '灰沼镇', '黑石堡', '断崖村', '泥炭村'], '北境'],
    [['梅萨利亚', '费里亚', '诺瓦港', '奥里安', '翡翠港', '科莫', '月牙镇', '巴扎', '拉庞', '卡兰蒂亚'], '城邦'],
    [['铁心城', '大锻炉', '铁门镇', '霜脊关', '石心关', '铁门关', '秘银深脉', '酿造谷', '碎石镇', '多尔海姆'], '多尔海姆'],
    [['霜牙城', '祖灵冰原', '寒铁镇', '猎火镇', '极光村', '冰桥村', '孤峰', '尼弗海姆'], '尼弗海姆'],
    [['艾尔希安', '翠笼谷', '灰腐林', '渊蚀根冠', '祈祷林', '星辉书库', '月隐谷', '瀑布坡', '界碑之环', '晨露台地', '星辉王廷', '希尔凡蒂尔'], '希尔凡蒂尔'],
    [['潮汐岛', '莫尔纳斯', '珊瑚市', '浅潮镇', '铁潮堡', '暖流村', '深渊议厅', '涅柔斯之眼', '涅瑞廷'], '涅瑞廷'],
    [['瑟拉艾洛', '采晶岛', '晨哀台', '星风岛', '碎岩群岛', '老巢岛', '风港', '云下市集', '艾瑟尔'], '艾瑟尔'],
    [['乌尔加特', '牙帐', '独眼丘', '风牙镇', '鹰巢镇', '铁角城', '熊脊林营', '蛇穴', '猪河镇', '狼牙关', '祖灵山'], '乌尔加特'],
    [['莫尔加纳', '铁锚营', '第七站', '裂隙之门', '朽龙巢', '蚀骨域', '黯渊', '潮息带'], '莫尔加纳'],
    [['帝国'], '帝国'], [['西境'], '西境'], [['南境'], '南境'], [['东境'], '东境'], [['北境'], '北境'],
    [['城邦'], '城邦'], [['王国'], '东境']
  ];

  // ── 路由表：后果.目标 → 势力变动键（与势力主卡 EJS 读取的键一致）──
  const FAC_ROUTE = [
    [['乌尔坎', '新大陆', '蓝光谷', '帝国堡', '新梅萨利亚', '蜥蜴种'], '新大陆（乌尔坎）'],
    [['时钟塔', '阿尔卡纳', '首席执政'], '冒险者公会·时钟塔'],
    [['公会', '冒险者', '铁锚营', '赫克托'], '冒险者公会·时钟塔'],
    [['奥尔德南', '帝国', '威廉二世', '弗里德里希', '维克托', '艾森格拉德', '格伦茨堡', '瓦尔海姆'], '奥尔德南帝国'],
    [['阿尔比恩', '王国', '王室', '王选', '爱德华', '亨利', '理查德', '伊丽莎白', '爱丽丝', '坎特伯里', '格洛斯特', '塞顿'], '阿尔比恩王国'],
    [['卡兰蒂亚', '城邦', '马可', '奥里安尼', '梅萨利亚', '商会', '联合舰队'], '卡兰蒂亚城邦'],
    [['乌尔加特', '汗国', '兽人', '阿图尔', '格罗姆', '氏族'], '乌尔加特汗国'],
    [['多尔海姆', '矮人', '巴尔杜尔', '铁心城', '大锻炉'], '多尔海姆（矮人）'],
    [['尼弗海姆', '龙裔', '瓦尔特', '科里维坦', '霜牙城'], '尼弗海姆（龙裔）'],
    [['希尔凡蒂尔', '精灵', '塞兰迪尔', '渊蚀根冠', '黄金妖精', '暮影'], '希尔凡蒂尔（精灵）'],
    [['涅瑞廷', '海妖', '涅瑞雅', '潮汐岛', '珊瑚市'], '涅瑞廷（海妖）'],
    [['艾瑟尔', '翼民', '莉瑟尔', '泽菲洛斯', '浮岛', '采晶岛'], '艾瑟尔邦联（翼民）'],
    [['魔王', '奥姆尼斯', '魔潮', '莫尔加纳', '灾兽'], '魔王·奥姆尼斯']
  ];

  function routeLoc(target) {
    const t = String(target || '');
    for (const [keys, loc] of LOC_ROUTE) { if (keys.some(k => t.includes(k))) return loc; }
    return null;
  }
  function routeFac(target) {
    const t = String(target || '');
    for (const [keys, fac] of FAC_ROUTE) { if (keys.some(k => t.includes(k))) return fac; }
    return null;
  }
  // 追加变动描述（去重 + 每键最多保留最近 8 条）
  function pushNote(map, key, text) {
    if (!key || !text) return;
    const arr = Array.isArray(map[key]) ? map[key] : (map[key] = []);
    if (arr.includes(text)) return;
    arr.push(text);
    if (arr.length > 8) arr.splice(0, arr.length - 8);
  }

  // 判断当前是否处于终焉纪元 IF 线或前传 DLC（与紧张度脚本同口径：聊天变量）
  function isIfLine() {
    try {
      const chatVars = getVariables({ type: 'chat' });
      return !!(chatVars && chatVars['终焉纪元IF线']);
    } catch (e) { return false; }
  }
  function isPrequelLine() {
    try {
      const chatVars = getVariables({ type: 'chat' });
      if (chatVars && chatVars['前传DLC']) return true;
      const m = window.Mvu && window.Mvu.getMvuData && window.Mvu.getMvuData({ type: 'chat' });
      return !!(m && m.stat_data && m.stat_data.世界 && m.stat_data.世界.前传开启);
    } catch (e) { return false; }
  }

  // 圣光历日期 → 连续月数（与纪元触发器 _pn 同口径）；解析失败返回 0
  function parseMonth(dateStr) {
    const m = String(dateStr || '').match(/圣光历(\d+)年(?:\s*(\d+)月)?/);
    if (!m) return 0;
    return parseInt(m[1], 10) * 12 + (m[2] ? parseInt(m[2], 10) : 1);
  }

  // ---- 后果结算（白名单校验 → 应用 → 路由）----
  function applyConsequence(ws, hg, title, nowMonth) {
    const 类型 = String(hg.类型 || '').trim();
    const 目标 = String(hg.目标 || '').trim();
    const 新值 = String(hg.新值 || '').trim();
    if (!ALLOWED_TYPES.includes(类型)) {
      console.warn('[世界状态] 忽略未知后果类型（防幻觉护栏）:', 类型, '（新闻：' + title + '）');
      return false;
    }
    if (!目标) {
      console.warn('[世界状态] 忽略无目标的后果申报:', 类型, '（新闻：' + title + '）');
      return false;
    }
    switch (类型) {
      case '据点易手':
        ws.势力控制[目标] = 新值 || '未知势力';
        pushNote(ws.地点变动, routeLoc(目标), `${目标}已易手，现由${新值 || '未知势力'}控制`);
        pushNote(ws.势力变动, routeFac(新值) || routeFac(目标), `${目标}落入${新值 || '未知势力'}之手`);
        break;
      case '据点毁灭':
        ws.据点存续[目标] = false;
        pushNote(ws.地点变动, routeLoc(目标), `${目标}已被摧毁/消失${新值 ? '（' + 新值 + '）' : ''}`);
        break;
      case '人物死亡':
        ws.人物命运[目标] = '死亡' + (新值 ? '（' + 新值 + '）' : '');
        pushNote(ws.地点变动, routeLoc(目标), `${目标}已死亡${新值 ? '：' + 新值 : ''}`);
        pushNote(ws.势力变动, routeFac(目标), `${目标}已死亡${新值 ? '：' + 新值 : ''}`);
        break;
      case '人物下台':
        ws.人物命运[目标] = 新值 || '下台';
        pushNote(ws.势力变动, routeFac(目标), `${目标}已下台${新值 ? '：' + 新值 : ''}`);
        break;
      case '事件阻止':
        ws.事件旗标[目标] = { 状态: '已阻止', 月: nowMonth, 说明: 新值 };
        break;
      case '事件提前':
        ws.事件旗标[目标] = { 状态: '已提前', 月: parseMonth(新值) || nowMonth, 说明: 新值 };
        break;
      case '事件结束':
        ws.事件旗标[目标] = { 状态: '已结束', 月: nowMonth, 说明: 新值 };
        break;
      case '势力变动':
        pushNote(ws.势力变动, routeFac(目标) || 目标, 新值 || title);
        pushNote(ws.地点变动, routeLoc(目标), 新值 || title);
        break;
    }
    console.log(`[世界状态] 结算后果「${title}」：${类型} → ${目标}${新值 ? ' = ' + 新值 : ''}`);
    return true;
  }

  // ---- 主处理：挂 VARIABLE_UPDATE_ENDED，原地改 stat_data ----
  function handleWorldState(rawVariables) {
    if (isProcessing) return;
    isProcessing = true;
    try {
      const statData = rawVariables?.stat_data;
      if (!statData || !statData.世界) return;
      if (isIfLine() || isPrequelLine()) return; // IF 线 / 前传 DLC：1497 主线据点状态机停用

      if (!statData.$flags) statData.$flags = {};
      const flags = statData.$flags;
      const ws = flags.世界状态 || (flags.世界状态 = {});
      // 惰性守卫（旧档迁移：字段缺失自动补全，结构由 schema prefault 兜底）
      if (!ws.事件旗标 || typeof ws.事件旗标 !== 'object') ws.事件旗标 = {};
      if (!ws.势力控制 || typeof ws.势力控制 !== 'object') ws.势力控制 = {};
      if (!ws.据点存续 || typeof ws.据点存续 !== 'object') ws.据点存续 = {};
      if (!ws.人物命运 || typeof ws.人物命运 !== 'object') ws.人物命运 = {};
      if (!ws.已结算后果 || typeof ws.已结算后果 !== 'object') ws.已结算后果 = {};
      if (!ws.地点变动 || typeof ws.地点变动 !== 'object') ws.地点变动 = {};
      if (!ws.势力变动 || typeof ws.势力变动 !== 'object') ws.势力变动 = {};
      if (typeof ws.内战已结束 !== 'boolean') ws.内战已结束 = false;
      if (typeof ws.版本 !== 'number') ws.版本 = 1;

      const newsMap = (statData.世界.世界见闻 && statData.世界.世界见闻.动态新闻) || {};
      const nowMonth = parseMonth(statData.世界.日期);
      const ntAll = Object.entries(newsMap)
        .map(([t, d]) => t + ' ' + String((d && d.内容) || '')).join(' ');
      let floor = 0;
      try { floor = Math.max(0, getLastMessageId()); } catch (e) {}

      // 1) 内战尘埃落定 → 粘性旗标（与纪元触发器 _civilOver 同正则；结算一次后新闻过期也保留）
      if (!ws.内战已结束) {
        if (/(内战|王选|王位|摄政|贵族会议).{0,40}(结束|平息|停战|终止|尘埃落定)/.test(ntAll)
          || /(新王|登基|加冕|选王|继位|王位确立)/.test(ntAll)) {
          ws.内战已结束 = true;
          pushNote(ws.势力变动, '阿尔比恩王国', '王选尘埃落定，新王即位（王国暂时止血）');
          console.log('[世界状态] 内战已结束旗标置位');
        }
      }

      // 2) 事件结束词扫描 → 事件旗标[名].已结束（粘性：新闻衰减/删除后状态保留）
      for (const e of EVENTS) {
        if (!e.结束词 || !e.结束词.length) continue;
        const cur = ws.事件旗标[e.名];
        if (cur && (cur.状态 === '已阻止' || cur.状态 === '已结束')) continue; // 已定案不覆盖
        const subHit = !(e.主体词 && e.主体词.length) || e.主体词.some(w => ntAll.indexOf(w) !== -1);
        if (!subHit) continue;
        const endWord = e.结束词.find(w => ntAll.indexOf(w) !== -1);
        if (endWord) {
          ws.事件旗标[e.名] = { 状态: '已结束', 月: nowMonth, 说明: '新闻确认：' + endWord };
          console.log(`[世界状态] 事件「${e.名}」已结束（命中：${endWord}）`);
        }
      }

      // 3) AI 后果申报结算（防重：已结算后果[标题]；过期新闻不结算）
      for (const title in newsMap) {
        const n = newsMap[title] || {};
        const hg = n.后果;
        if (!hg || typeof hg !== 'object' || !hg.类型) continue;
        if (String(n.是否过期) === '是') continue;
        if (Object.prototype.hasOwnProperty.call(ws.已结算后果, title)) continue;
        applyConsequence(ws, hg, title, nowMonth);
        ws.已结算后果[title] = floor;
      }
      // 防表膨胀：已结算后果超 500 条时删除最旧楼层记录
      const doneKeys = Object.keys(ws.已结算后果);
      if (doneKeys.length > 500) {
        doneKeys.sort((a, b) => (ws.已结算后果[a] || 0) - (ws.已结算后果[b] || 0));
        for (let i = 0; i < doneKeys.length - 500; i++) delete ws.已结算后果[doneKeys[i]];
      }
    } catch (e) {
      console.error('[世界状态] 出错:', e);
      if (typeof toastr !== 'undefined') toastr.error('世界状态结算脚本出错: ' + e.message);
    } finally {
      isProcessing = false;
    }
  }

  // ---- 事件注册 ----
  const init = async () => {
    console.log('[世界状态结算脚本] 已加载（新闻后果申报 → 粘性世界状态 → 全卡渲染层读取）');
    try {
      await waitGlobalInitialized('Mvu');
      eventOn(Mvu.events.VARIABLE_UPDATE_ENDED, handleWorldState);
    } catch (e) {
      console.warn('[世界状态] Mvu 不可用，世界状态结算停用:', e);
    }
  };
  $(init);
})();
