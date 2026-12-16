/* 酒馆 3.9 脚本移植。只使用当前旅途的变量与消息楼层，回档随快照恢复。 */
(function (ST) {
  'use strict';
  const LIB = {
    '战士': [
      ['借机反击', '敌人对你发起攻击后，若未命中或攻击结束时仍在你的近战范围内，可立即对其发动一次近战反击（每轮1次）。'],
      ['不屈', '生命降至0时不会立即死亡，保留1点生命继续战斗；但单次伤害超过生命上限时直接死亡。']
    ],
    '骑士': [
      ['誓约守护', '每轮可为相邻的一名盟友承受一次攻击（替代其承受全部伤害与效果）。'],
      ['荣誉壁垒', '生命高于50%时防御+2；恐惧与魅惑豁免优势。']
    ],
    '猎人': [
      ['猎手标记', '每轮可标记一个目标：对其攻击检定优势、伤害+2，持续至目标死亡或改标。'],
      ['荒野步伐', '非城镇地形移动+10尺；潜行与追踪检定优势。']
    ],
    '斥候': [
      ['先手洞察', '战斗首轮先攻+5；若先攻顺位第一，首轮攻击优势。'],
      ['脱身', '借机攻击对你劣势；每轮可免费远离一名敌人10尺而不触发借机。']
    ],
    '狂战士': [
      ['血怒', '生命低于一半时攻击检定+2、伤害+2，防御-2。'],
      ['痛觉迟钝', '单次受伤≥最大生命25%不倒地；恐惧免疫。']
    ],
    '元素法师': [
      ['元素亲和', '选择一种元素：该元素法术伤害+2；对该元素的相反元素获得抗性。'],
      ['法术回响', '每轮第一个命中目标的法术，回复1d4 MP。']
    ],
    '符文师': [
      ['符文预置', '战斗开始前可在武器或护甲上预置一枚符文，触发一次其效果。'],
      ['铭文解读', '对符文、铭文、法阵的解读与破解检定优势。']
    ],
    '塑能师': [
      ['塑能专精', '塑能系法术伤害+1/等级（上限+5）。'],
      ['法术塑形', '每轮可指定一名盟友不受你下一个范围法术影响。']
    ],
    '死灵法师': [
      ['亡者低语', '可向尸体提问（每日3次），死者须如实回答生前所知。'],
      ['尸傀随行', '战斗开始时自动唤起一具骷髅或僵尸（HP=等级×5）助战。']
    ],
    '召唤师': [
      ['灵魂链接', '召唤物在场时，你与召唤物分摊所受伤害（各半）。'],
      ['快速召唤', '召唤法术施法时间减半；每场战斗首次召唤不消耗动作。']
    ],
    '圣光法师': [
      ['圣光庇护', '对亡灵/深渊系伤害+2；自身每轮回复1点HP。'],
      ['净化之触', '消耗1动作可解除一名盟友的诅咒、中毒或疾病。']
    ],
    '邪术师': [
      ['宗主契约', '与一位宗主（邪神/异界存在）缔结契约，获得其宗主恩赐；每次祈请后须支付宗主指定的代价。'],
      ['代价施法', '可透支生命（1d6/法术环位）代替MP消耗。']
    ],
    '德鲁伊': [
      ['野性形态', '每日可变形为一种野兽（狼/熊/鹰），获得其移动方式与天然攻击。'],
      ['自然亲和', '植物与动物对你中立；驯服、采药检定优势。']
    ],
    '精灵术士': [
      ['精灵血统', '魅惑免疫；长休只需4小时。'],
      ['星辉引导', '夜间或星光下，法术伤害+2。']
    ],
    '魔兽使': [
      ['兽语', '可与魔兽沟通；驯服与安抚检定优势。'],
      ['兽群庇护', '契约兽在场时，你与契约兽防御各+1。'],
      ['兽群鼓舞', '每轮可用附赠动作鼓舞一只契约兽或一名友军：其下一次攻击检定+1。']
    ],
    '神官': [
      ['信仰之池', '神术消耗从信仰之池抽取；池枯竭时全体神官MP归零（团队共享规则）。'],
      ['祈祷庇佑', '每轮可为一名盟友的豁免+1。']
    ],
    '圣殿骑士': [
      ['圣盾誓约', '举盾时相邻盟友防御+1。'],
      ['审判之锤', '对异端与亡灵伤害+2；神圣法术无需咏唱。']
    ],
    '魔剑士': [
      ['魔刃附魔', '武器攻击可附加1d4元素伤害（每轮首次免费）。'],
      ['法术连击', '施法后可立即进行一次近战攻击（每轮1次）。']
    ],
    '药剂师': [
      ['快速调配', '战斗中可用1动作现场调配一瓶药剂。'],
      ['毒理免疫', '毒素免疫；可辨识一切毒物与药剂成分。']
    ],
    '魔导技师': [
      ['构装亲和', '操控构装体时，其攻击与防御各+1。'],
      ['过载本能', '每场战斗可免费过一次载（不消耗MP、不立刻故障）。']
    ],
    '驭械术士': [
      ['万象械语', '可驾驭任意现实魔导器（含无主与报废品），操作检定+2。'],
      ['重力浮力', '可自由操控自身与接触物体的重力/浮力：升空、缓降、加重或减重。'],
      ['神识赋械', '可向魔导器植入神识，获得其感知并远程驾驭；对任意文字、密文、符文解读优势。']
    ],
    '祭司': [
      ['图腾庇佑', '战斗开始可选一名盟友获得图腾加护：防御+1，豁免优势。'],
      ['仪式降力', '可举行仪式削弱区域内敌人（每场1次，效果与GM议定）。']
    ],
    '战团武士': [
      ['战阵协同', '与你相邻的友军攻击同一目标时，你与友军命中各+1。'],
      ['投掷精通', '投掷武器射程翻倍，伤害+2。']
    ],
    '狂战团武士': [
      ['血勇', '每损失25%最大生命，伤害+1。'],
      ['冲阵', '冲锋期间免疫借机攻击。']
    ],
    '荒径猎手': [
      ['踪迹追踪', '追踪检定优势；可追踪3日内的踪迹。'],
      ['荒野伏击', '战斗首轮若从隐蔽处发起攻击，伤害翻倍。']
    ],
    '不死人': [
      ['不死之躯', '免疫疾病、毒素与即死；生命归零后1d4轮自动复活（每日1次）。'],
      ['亡者直觉', '可感知100尺内的亡灵与不死生物。']
    ],
    '魔王': [
      ['命格遮蔽', '免疫探查与预判；针对你的突袭与先手攻击被强行偏移。'],
      ['万象拟态', '可复刻曾被魔潮吞噬或接触过的生物形态与能力。']
    ],
    '连撞卫士': [
      ['蓬松减震', '受到钝击与坠落伤害固定-2。'],
      ['铁角重撞', '头角冲撞攻击检定+1，伤害+1。']
    ],
    '绒毛骑士': [
      ['云绒冲锋', '冲锋攻击检定+1，移动+5尺。'],
      ['甜梦护持', '10尺内友军恐惧与睡眠豁免+2。']
    ],
    '寻草射手': [
      ['草叶风向标', '远程攻击忽略风速与轻微天气惩罚，命中+1。'],
      ['百草箭囊', '每日制作2支功能草箭（止血友军回3HP 或 令敌人1轮减速）。']
    ],
    '咩语神官': [
      ['童话神佑', '自身与相邻1名友军受到致命暴击时伤害固定-3。'],
      ['温柔牧羊曲', '治愈神术恢复量+2。']
    ],
    '炎术士': [
      ['龙炎焚天', '火焰系法术伤害+2。'],
      ['炎祖血脉共鸣', '每日1次火焰法术MP消耗-1。']
    ],
    '炎祖祭司': [
      ['炎祖心炉共鸣', '炎祖神术治疗效果+2。'],
      ['净火洗礼', '净火可同时清除1种中毒或疾病，治疗+2。']
    ],
    '炎脉武士': [
      ['龙血锻体', 'HP上限+5，物理伤害减免+1。'],
      ['赤焰斩', '近战武器附加1点火焰伤害。']
    ],
    '铁冠卫': [
      ['铁壁防御', '持盾时防御额外+2。'],
      ['龙旗威慑', '魅力与威吓检定优势，迫使低血或弱敌撤退。']
    ],
    '战士学徒': [
      ['勤勉磨砺', '每次战斗首次武器攻击检定+1；使用学徒武技时SP消耗-1（最低1）。'],
      ['步法基础', '持盾或双手武器且未受控时防御+1。']
    ],
    '骑士学徒': [
      ['见习守护', '靠近友军5尺内时可代其承受一次单体攻击（每场1次）。'],
      ['仪礼定心', '恐惧与魅惑豁免+1；持盾时防御+1。']
    ],
    '猎人学徒': [
      ['追踪直觉', '察觉与追踪检定+1；先攻+1。'],
      ['林间稳射', '远程武器攻击忽略轻度掩体惩罚。']
    ],
    '斥候学徒': [
      ['轻足潜影', '潜行与开锁检定+1；移动速度+5尺。'],
      ['先手警觉', '战斗首轮未行动前不会被视为措手不及。']
    ],
    '法师学徒': [
      ['回路引导', '每日1次恢复自身2点MP；基础戏法无需消耗MP。'],
      ['基础专注', '维持术式或受击进行专注检定时+1。']
    ],
    '德鲁伊学徒': [
      ['草木亲和', '在森林或自然地形中感知与草药检定+1。'],
      ['自然微愈', '休息时额外恢复2点HP，毒素豁免+1。']
    ],
    '神官学徒': [
      ['虔诚祷言', '释放基础治愈或净化祈祷时，回复量额外+1。'],
      ['微光护心', '对恐惧、死灵与暗影侵蚀豁免+1。']
    ],
    '魔剑士学徒': [
      ['双修启蒙', '近战命中后下一次低阶法术检定+1（每轮1次）。'],
      ['灵刃稳持', '持剑时施展低阶术式不会引发借机攻击。']
    ],
    '驭械术士学徒': [
      ['发条校准', '修复或操作机械/火铳/构装器具时检定+2。'],
      ['余压护身', '随身携带小型发条护符，受物理钝击或穿刺伤害-1。']
    ]
  };

  // 自创/未知职业的通用特性池（按职业名哈希稳定抽2条）
  const GENERIC = [
    ['适应力', '每场战斗的第一次检定获得优势。'],
    ['韧性', '生命低于四分之一时防御+2。'],
    ['敏锐', '先攻+2；察觉检定优势。'],
    ['机变', '每轮可免费进行一次交互（拔出/收起/递物）。'],
    ['坚毅', '恐惧与魅惑豁免优势。'],
    ['灵光', '每日可重投一次失败的检定。'],
    ['博学多才', '非本职知识与工艺检定+1。'],
    ['疾行旅者', '基础移动速度+5尺。'],
    ['强健体魄', '最大HP额外+3。'],
    ['精准打击', '攻击命中检定+1。'],
    ['魔力敏感', '可微弱感知15尺内法术或魔法阵波动。'],
    ['交际手腕', '说服与讲价检定+2。']
  ];

  let busy = false;

  function hashName(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h;
  }

  function resolveJobKey(name) {
    const s = String(name || '').trim();
    if (LIB[s]) return s;
    const m1 = s.match(/^(.*?)（([^）]*)）$/);
    if (m1 && LIB[m1[1].trim()]) return m1[1].trim();
    const m2 = s.match(/^([^\[\(]+)\[/);
    if (m2 && LIB[m2[1].trim()]) return m2[1].trim();
    const dot = s.split('·')[0].trim();
    if (LIB[dot]) return dot;
    return s;
  }

  function inject(statData) {
    const jobs = statData && statData.主角 && statData.主角.基础状态 && statData.主角.基础状态.职业信息;
    if (!jobs || typeof jobs !== 'object' || Array.isArray(jobs)) return false;
    let changed = false;
    for (const name of Object.keys(jobs)) {
      const j = jobs[name];
      if (!j || typeof j !== 'object' || Array.isArray(j)) continue;
      if (j.特性已初始化) continue;
      if (Array.isArray(j.职业特性) && j.职业特性.length > 0) {
        j.职业特性.forEach(function (t) { if (t && typeof t === 'object' && !t.等级) t.等级 = 1; });
        j.特性已初始化 = true;
        changed = true;
        continue;
      }
      const preset = LIB[resolveJobKey(name)];
      let list;
      if (preset) list = preset.map(function (t) { return { 名称: t[0], 等级: 1, 描述: t[1], 来源: '系统预设' }; });
      else {
        const h = hashName(name);
        const i1 = h % GENERIC.length;
        const i2 = (h + 2) % GENERIC.length === i1 ? (h + 1) % GENERIC.length : (h + 2) % GENERIC.length;
        list = [
          { 名称: GENERIC[i1][0], 等级: 1, 描述: GENERIC[i1][1], 来源: '通用预设' },
          { 名称: GENERIC[i2][0], 等级: 1, 描述: GENERIC[i2][1], 来源: '通用预设' }
        ];
      }
      j.职业特性 = list;
      j.特性已初始化 = true;
      changed = true;
    }
    return changed;
  }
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
    if (!目标 || ['__proto__', 'constructor', 'prototype'].includes(目标)) {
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
    return true;
  }
  // 紧张度等级对照（与变量更新规则一致）
  function tensionLevelOf(v) {
    v = Math.max(0, Math.min(100, Math.round(Number(v) || 0)));
    if (v <= 20) return '平静期';
    if (v <= 40) return '暗流期';
    if (v <= 60) return '动荡期';
    if (v <= 80) return '危机期';
    return '决战期';
  }

  // ── 影响度申报表（AI 双字段申报：方向 加剧/缓和 + 影响度 小/中/大/极大；无额外封顶） ──
  const IMPACT_TABLE = { '小': 4, '中': 8, '大': 14, '极大': 20 };
  // 宽容解析（去空白/间隔符；兼容 升/降、+/- 别名；未知/缺失/无 → 0 不结算）
  function parseDeclaredImpact(dirRaw, magRaw) {
    const dir0 = String(dirRaw == null ? '' : dirRaw).trim();
    const dir = dir0.replace(/[\s·・\-—–:：,，]/g, '');
    const mag = String(magRaw == null ? '' : magRaw).replace(/[\s·・\-—–:：,，]/g, '');
    if (!mag || mag === '无' || mag === '0') return 0;
    const m = IMPACT_TABLE[mag];
    if (!m) return 0;
    if (dir === '加剧' || dir === '升' || dir === '增' || dir0 === '+') return m;
    if (dir === '缓和' || dir === '降' || dir === '减' || dir0 === '-') return -m;
    return 0;
  }

  // 已结算记录取值（兼容旧档：数字 → 视为数值）
  function settledValue(rec) {
    return (typeof rec === 'number') ? rec : (rec && typeof rec.v === 'number' ? rec.v : 0);
  }

  // 清理已结算表：新闻从 动态新闻 删除 → 移除其影响（事件结束，紧张度回落）；
  // 并做上限保护（优先删 0 影响记录）。不再"非零影响永久保留"——否则紧张度只升不降。
  function cleanupSettled(newsMap, settled, settledDone) {
    // 1) 孤儿清理：新闻已从 动态新闻 删除 → 移除其影响（紧张度回落）
    for (const title in settled) {
      if (!Object.prototype.hasOwnProperty.call(newsMap, title)) delete settled[title];
    }
    if (settledDone) {
      for (const title in settledDone) {
        if (!Object.prototype.hasOwnProperty.call(newsMap, title)) delete settledDone[title];
      }
    }
    // 2) 上限保护：超过 500 条时优先删除影响为 0 的旧记录
    let count = Object.keys(settled).length;
    if (count > 500) {
      for (const title in settled) {
        if (count <= 500) break;
        if (settledValue(settled[title]) === 0) { delete settled[title]; count--; }
      }
    }
  }

  const INTENT_RULES = {
    '战斗': {
      entry: '[战斗回合协议]',
      extra: '[NPC角色/敌人输出规则]',
      re: /(开打|打一架|干他|动手|攻击|进攻|突袭|偷袭|迎战|应战|战斗|交战|接战|遇袭|埋伏|拔剑|出刀|开枪|冲锋|斩击|劈砍|刺出|射击|放箭|杀了他|干掉他|围攻|战斗轮|切入战斗|进入战斗|反击|格挡|闪避|施放|咏唱|法术轰)/
    },
    '生产': {
      entry: '[生产结算协议]',
      re: /(生产|锻造|打造|制作|炼金|附魔|制药|调配|冶炼|加工|缝制|烹饪|酿造)/
    },
    '国战': {
      entry: '[国战回合协议]',
      re: /(会战|攻城|围城|突围|遭遇战|议和|国战|决战|开战|宣战|进军|总攻)/
    },
    '死亡': {
      entry: '[死亡与回溯规则]',
      re: /(死亡|濒死|死亡豁免|灵魂撕磨|回溯|丧命|阵亡|毙命|一命呜呼)/
    }
  };

  ST.intentEntries = function (input) {
    return Object.values(INTENT_RULES).filter(r => r.re.test(input)).flatMap(r => [r.entry, r.extra].filter(Boolean));
  };

  function settleWorld(statData, floor) {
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



      // 1) 内战尘埃落定 → 粘性旗标（与纪元触发器 _civilOver 同正则；结算一次后新闻过期也保留）
      if (!ws.内战已结束) {
        if (/(内战|王选|王位|摄政|贵族会议).{0,40}(结束|平息|停战|终止|尘埃落定)/.test(ntAll)
          || /(新王|登基|加冕|选王|继位|王位确立)/.test(ntAll)) {
          ws.内战已结束 = true;
          pushNote(ws.势力变动, '阿尔比恩王国', '王选尘埃落定，新王即位（王国暂时止血）');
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
        }
      }

      // 3) AI 后果申报结算（防重：已结算后果[标题]；过期新闻不结算）
      for (const title in newsMap) {
        const n = newsMap[title] || {};
        const hg = n.后果;
        if (!hg || typeof hg !== 'object' || !hg.类型) continue;
        if (String(n.是否过期) === '是') continue;
        if (Object.prototype.hasOwnProperty.call(ws.已结算后果, title)) continue;
        if (!applyConsequence(ws, hg, title, nowMonth)) continue;
        ws.已结算后果[title] = floor;
      }
      // 防表膨胀：已结算后果超 500 条时删除最旧楼层记录
      const doneKeys = Object.keys(ws.已结算后果);
      if (doneKeys.length > 500) {
        doneKeys.sort((a, b) => (ws.已结算后果[a] || 0) - (ws.已结算后果[b] || 0));
        for (let i = 0; i < doneKeys.length - 500; i++) delete ws.已结算后果[doneKeys[i]];
      }

  }
  function settleTension(statData, floor, ifLine) {
      const world = statData.世界;

      // 紧张度位于 $flags.紧张度（$前缀：AI 不可见，脚本/前端可读写）
      if (!statData.$flags) statData.$flags = {};
      const flags = statData.$flags;

      // ⚠️ 旧档兼容迁移（一次性）：旧聊天存档的紧张度在 世界.紧张度（AI 可见），
      // 首次变量更新时自动迁入 $flags.紧张度（AI 不可见），并删除旧字段。
      // 之后 AI 上下文不再有紧张度，无从修改。
      const legacy = world.紧张度;
      if (legacy && typeof legacy === 'object' && !flags.紧张度) {
        flags.紧张度 = {
          当前值: (typeof legacy.当前值 === 'number' && !Number.isNaN(legacy.当前值)) ? legacy.当前值 : 35,
          等级: (typeof legacy.等级 === 'string' && legacy.等级) ? legacy.等级 : '暗流期',
          上次触发事件: (typeof legacy.上次触发事件 === 'string') ? legacy.上次触发事件 : ''
        };
        delete world.紧张度;
      }

      const tension = flags.紧张度 || (flags.紧张度 = {});
      if (typeof tension.当前值 !== 'number' || Number.isNaN(tension.当前值)) tension.当前值 = 35;

      // 追踪字段
      if (typeof flags.紧张度基线 !== 'number') flags.紧张度基线 = tension.当前值;
      if (!flags.紧张度已结算新闻 || typeof flags.紧张度已结算新闻 !== 'object') flags.紧张度已结算新闻 = {};

      const newsMap = (world.世界见闻 && world.世界见闻.动态新闻) || {};
      const settled = flags.紧张度已结算新闻;
      // 1) 结算尚未结算的新闻；已过期新闻从已结算表移除（事件结束 → 紧张度回落）
      for (const title in newsMap) {
        const news = newsMap[title] || {};
        if (news.是否过期 === '是') {
          if (Object.prototype.hasOwnProperty.call(settled, title)) {
            delete settled[title];
          }
          continue;
        }
        if (Object.prototype.hasOwnProperty.call(settled, title)) continue;
        if (flags.紧张度已落幕 && flags.紧张度已落幕[title]) continue; // 自动落幕的新闻不再复活
        const impact = parseDeclaredImpact(news.方向, news.影响度);
        const _f = Math.max(0, floor);
        settled[title] = { v: impact, f: _f };
        if (impact !== 0) {
          // 方案五：世界大事记（只记录有实际影响的新闻）
          if (!flags.紧张度大事记 || !Array.isArray(flags.紧张度大事记)) flags.紧张度大事记 = [];
          flags.紧张度大事记.push({ 日期: news.日期 || '', 标题: title, 影响: impact });
          if (flags.紧张度大事记.length > 60) flags.紧张度大事记 = flags.紧张度大事记.slice(-60);
        }
      }

      // 1.5) 清理已结算表（已删除新闻移除影响 + 上限保护）
      cleanupSettled(newsMap, settled, flags.紧张度已落幕);

      // 2) 期望值 = 基线 + Σ(影响)（单桶求和·无分层封顶），clamp 0~100 并覆盖（防 AI 直接改）
      let totalDelta = 0;
      let _curFloor = Math.max(0, floor), _newest = 0;
      for (const _t in settled) { const _rf = settled[_t]?.f; if (typeof _rf === 'number' && _rf > _newest) _newest = _rf; }
      // ── 平衡补丁：楼龄衰减（半衰期60楼、无地板——旧闻终将彻底淡出）；剧情停滞超过
      //    25楼 → 退潮加速×2；楼龄超300楼自动落幕（见Σ循环）。紧张度自然回归基线
      const _speed = (_curFloor - _newest > 25) ? 2 : 1;
      const _decay = (v, f0) => {
        const age = Math.max(0, _curFloor - (typeof f0 === 'number' ? f0 : _curFloor));
        return v * Math.pow(0.5, age / (60 / _speed));
      };
      for (const title in settled) {
        const rec = settled[title];
        // ── 平衡补丁：自动落幕——楼龄超过 300 楼的新闻强制移出结算并标记已落幕
        //    （时过境迁彻底归零；已落幕标记防止下一tick重新结算复活）
        if (typeof rec?.f === 'number' && _curFloor - rec.f > 300) {
          (flags.紧张度已落幕 = flags.紧张度已落幕 || {})[title] = true;
          delete settled[title];
          continue;
        }
        const v = _decay(settledValue(rec), rec.f);
        totalDelta += v;
      }
      let expect = flags.紧张度基线 + totalDelta;
      expect = Math.max(0, Math.min(100, Math.round(expect)));

      // ── 终局阶强制决战期：魔王分身按事件轴抵达终局阶（≥圣光历1500年1月）时，紧张度保底 85。
      //    分层封顶（世界+25/大陆+35）是为防中小新闻乱推全球紧张度，但终局剧本推进必须有决战烈度，
      //    否则会出现"决战气氛浓烈/空间通道开启，紧张度却停在动荡期"的自相矛盾（IF线压迫指数不适用本联动）。
      if (!ifLine) {
        const _tdm = String(world.日期 || '').match(/圣光历(\d+)年(?:\s*(\d+)月)?/);
        if (_tdm) {
          const _ty = parseInt(_tdm[1], 10), _tmo = _tdm[2] ? parseInt(_tdm[2], 10) : 1;
          if (_ty * 12 + _tmo >= 1500 * 12 + 1 && expect < 85) {
            expect = 85;
          }
        }
      }

      const oldVal = tension.当前值;
      if (oldVal !== expect) {
        tension.当前值 = expect;
      }
      tension.等级 = tensionLevelOf(tension.当前值);

      // 3) 上次触发事件 = 最近一条有非零影响、未过期的新闻
      let lastEvent = '';
      let lastDate = '';
      for (const title in newsMap) {
        const impact = settledValue(settled[title]);
        if (impact === 0) continue;
        const news = newsMap[title] || {};
        if (news.是否过期 === '是') continue;
        const date = String(news.日期 || '');
        if (date >= lastDate) { lastDate = date; lastEvent = title; }
      }
      tension.上次触发事件 = lastEvent;

  }
  ST.applyCardRules = function (vars, floor) {
    inject(vars);
    if (!vars.世界) return;
    const alt = !!(vars.世界.终焉纪元IF线 || vars.终焉纪元IF线);
    const pre = !!(vars.世界.前传开启 || vars.前传DLC);
    settleTension(vars, floor, alt || pre);
    if (!alt && !pre) settleWorld(vars, floor);
  };
})(window.ST);

(function (ST) {
  'use strict';
  ST.sameBuiltinBook = function (a,b) {
    const canonical = book => JSON.stringify([book.name, book.description, book.recursiveScanning,
      book.caseSensitive, book.matchWholeWords, book.entries.map(({id, ...entry}) => entry)]);
    return canonical(a) === canonical(b);
  };
  ST.cardBookForTurn = function (book, vars) {
    if (book.description !== 'ayunsama/iseria-card@de9e3f3') return book;
    const world = vars?.世界 || {}, pre = world.前传开启 || vars?.前传DLC;
    const alt = world.终焉纪元IF线 || vars?.终焉纪元IF线;
    const name = String(vars?.英灵?.名称 || "");
    const dlc = world.扩展 || {};
    const entries = book.entries.filter(e => {
      if (ST.chapters.managed(e)) return false;
      const k = e.comment || '';
      if (/^(角色\/前传|\[DLC\]前传)/.test(k)) return pre;
      if (k.startsWith('[DLC]魔王胜利')) return alt;
      if (k.startsWith('[DLC]大炎王朝')) return dlc.yan;
      if (k.startsWith('[DLC]咩咩大陆')) return dlc.sheep;
      if (k.startsWith('[DLC]地下国度')) return dlc.underground || /^(true|是|开启|1)$/.test(world.地下国度?.开启);
      if (k.startsWith('英灵/')) return name && (k.includes(name) || name.includes(k.slice(3)));
      return true;
    }).map(e => /^(英灵\/|\[DLC\])/.test(e.comment) ? {...e, disable:false} : e);
    return {...book, entries, chapters:ST.chapters.catalog(book)};
  };
  ST.cardContext = function (books, vars, input, messages, render) {
    const book = books.find(b => b.description === 'ayunsama/iseria-card@de9e3f3');
    if (!book) return '';
    const want = ST.intentEntries(input);
    const hero = vars.英灵 || {};
    if (hero.名称 && hero.状态 !== '沉睡' && hero.残响之力 > 90) want.push('[英灵二阶段·残响满溢觉醒]');
    const known = messages.filter(m => m.role === 'system').map(m => m.content).join('\n');
    const parts = [];
    const chapter = ST.chapters.prompt(vars,book.chapters);
    if (chapter) parts.push(chapter);
    for (const e of book.entries) {
      if (e.disable || !(want.includes(e.comment) || e.comment.startsWith('[纪元触发器]') ||
        (e.comment.startsWith('英灵/') && hero.名称 && e.comment.includes(hero.名称)))) continue;
      const item = render(e).trim();
      if (item && !known.includes(item)) parts.push(item);
    }
    return parts.join('\n\n');
  };
})(window.ST);
