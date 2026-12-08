// @ts-nocheck
// ============================================================
// 伊瑟利亚 · PVE 竞技场（场外模拟战斗插件 · v2.0 羊皮卷典籍美化版）
// 悬浮球 ⚔ 开关竞技场：玩家挑战（构筑战力分析+选敌开打）/ 斗蛐蛐（任意选手互斗观战）。
// 战斗 = LLM 单次调用·内嵌推演思维链（<构筑推演>生成数据卡与战力对比 → <战斗推演>逐回合掷骰推演 → <战报>正式战报），
// 规则内嵌战斗轮协议（位阶表/命中/伤害/部位/机制怪），纯场外模拟不读写 stat_data。
// 选手来源：内置精选名录（拂晓余烬/魔兽/灾兽/魔王）+ 世界书条目搜索 + 自由描述。
// ============================================================
(async function () {
    'use strict';
    if (document.readyState !== 'complete') {
        await new Promise(r => window.addEventListener('load', r, { once: true }));
    }
    const pdoc = (window.parent && window.parent.document) || document;
    if (pdoc.getElementById('arx-fab')) return; // 防重复注入

    /* ================== 内置选手库 ================== */
    // source: wb=按关键词在世界书条目名里匹配取原文；desc=描述文本（LLM 现场生成数据卡）
    const ROSTER = [
        { g: '拂晓余烬（冒险者小队）', items: [
            { n: '露易丝·维拉（队长·魔剑士）', tier: '精英', lv: 12, src: { type: 'wb', kw: '露易丝·维拉' }, stats: '等阶: 精英 | 等级: 12 | HP: 128/128 | MP: 105/105 | SP: 72/72 | 防御值: 18\n属性: 力量18(+4) | 敏捷20(+5) | 体质16(+3) | 智力20(+5) | 感知14(+2) | 魅力10(+0)\n攻击:\n- 红焰斩 | 近战/力量+火 | 命中+10 | 2d8+5挥砍+2d6火焰 | 命中后目标燃烧1轮(每轮1d6)\n- 冰刺突进 | 位移/魔法 | 命中+10 | 3d6穿刺 | SP3+MP3，瞬移30尺至目标身后，路径敌人受击并减速\n- 魔刃·双重切割 | 武技 | 命中+10 | 2d10+5挥砍+2d8力场 | SP4，连续两次斩击，第二次无视目标5点防御\n- 魔刃·断流 | 武技 | 命中+10 | 3d8+5挥砍 | SP5，打断施法并封印该法术2轮\n- 元素附魔·流转 | 魔法/附魔 | 自动 | 附加2d6火/冰/雷 | MP2，自由动作切换属性，持续3轮\n能力: 冷静裁决(免疫混乱迷惑，队友HP<30%时攻击+2伤害+1d10)、双轨回路(近战命中回2MP，施法命中回2SP)、战术预判(MP3闪避格挡优势)、拂晓号令(每日1次全队移速+10尺防御+3)、剑术·穿甲(无视2防御，重甲额外无视2)' },
            { n: '杜根·布莱索（盾卫）', tier: '精英', lv: 11, src: { type: 'wb', kw: '杜根·布莱索' }, stats: '等阶: 精英 | 等级: 11 | HP: 148/148 | MP: 0/0 | SP: 72/72 | 防御值: 19\n属性: 力量18(+4) | 敏捷10(+0) | 体质18(+4) | 智力10(+0) | 感知14(+2) | 魅力10(+0)\n攻击:\n- 盾击 | 近战/力量 | 命中+7 | 1d10+4钝击 | 命中后目标力量豁免DC15失败击退10尺\n- 战锤·碎甲 | 近战/力量 | 命中+7 | 2d8+4钝击 | 命中后目标护甲-2(可叠加)\n- 投掷手斧 | 远程/力量 | 命中+5 | 1d8+4斩击 | 射程20/60尺\n能力: 铁壁(持盾防御+2，免疫击退/击倒/强制位移)、矮人坚毅(体质豁免优势，免疫毒素疾病，石化抗性)、以身为盾(SP3转移相邻友军伤害并减半)、阵线稳固(SP4自身防御+4身后30尺友军防御+2)、矮人耐力(HP<50%每轮回3HP，<25%回6HP)' },
            { n: '莱恩·希尔斯卡（射手）', tier: '精英', lv: 11, src: { type: 'wb', kw: '莱恩·希尔斯卡' }, stats: '等阶: 精英 | 等级: 11 | HP: 78/78 | MP: 0/0 | SP: 58/58 | 防御值: 15\n属性: 力量12(+1) | 敏捷22(+6) | 体质14(+2) | 智力12(+1) | 感知18(+4) | 魅力14(+2)\n攻击:\n- 远风长弓 | 远程/敏捷 | 命中+10 | 2d8+6穿刺 | 射程150/600尺，无视中距离掩体\n- 三连矢 | 武技 | 命中+10 | 3d6+6穿刺 | SP4，一轮连射三箭\n- 穿风射击 | 武技 | 命中+10 | 3d10+6穿刺 | SP5，蓄力1轮无视一半护甲并移速减半2轮\n- 风刃箭 | 远程/风系 | 命中+10 | 2d8+6穿刺+1d8风系 | SP3，敏捷豁免DC16否则额外1d8风伤\n- 标记射击 | 武技 | 自动 | 无伤害 | SP2，标记3轮全队对该目标攻击+2\n能力: 精灵视觉(察觉优势)、自由之羽(开阔地形不触发借机，脱离近战移速+10尺)、风之指引(无视非魔法风雾惩罚)、游侠直觉(SP3战前全队先攻+2)' },
            { n: '塞拉娜·沃克（法师）', tier: '精英', lv: 12, src: { type: 'wb', kw: '塞拉娜·沃克' }, stats: '等阶: 精英 | 等级: 12 | HP: 62/62 | MP: 118/118 | SP: 0/0 | 防御值: 14\n属性: 力量8(-1) | 敏捷14(+2) | 体质12(+1) | 智力22(+6) | 感知16(+3) | 魅力10(+0)\n攻击:\n- 水箭 | 远程/水系 | 命中+9 | 3d6水压 | R60尺，力量豁免DC16失败击退15尺\n- 石弹投射 | 远程/土系 | 命中+9 | 3d6钝击 | R90尺，敏捷豁免DC16失败减速1轮\n- 泥沼术 | 范围/土水复合 | 命中+9 | 无伤害 | MP5，R25尺困难地形，敏捷豁免DC17否则束缚\n- 水雾屏障 | 防御/水系 | 自动 | 无伤害 | MP4，R30尺浓雾3轮，远程-2命中\n- 裂地波 | 范围/土系 | 命中+9 | 4d6钝击 | MP6，R15尺直线，敏捷豁免DC16半伤\n- 潮汐涌动 | 控制/水系 | 自动 | 无伤害 | MP5，R30尺力量豁免DC17失败推10尺并倒地\n能力: 水土共鸣(水土MP消耗-2最低1)、复合塑形(MP5一回合连放两个低阶术式)、元素过载(每日1次下发水土伤害骰×1.5，耗MP翻倍)' },
            { n: '莉莉安·哈洛（牧师）', tier: '精英', lv: 12, src: { type: 'wb', kw: '莉莉安·哈洛' }, stats: '等阶: 精英 | 等级: 12 | HP: 55/55 | MP: 88/88 | SP: 0/0 | 防御值: 13\n属性: 力量8(-1) | 敏捷12(+1) | 体质12(+1) | 智力14(+2) | 感知22(+6) | 魅力16(+3)\n攻击:\n- 圣光弹 | 远程/圣光 | 命中+9 | 3d6光耀 | R60尺，对不死伤害翻倍\n- 净化触摸 | 近战/神术 | 命中+9 | 2d6光耀 | 对不死额外造成目标等级×2光耀\n- 光盾打击 | 近战/神术 | 命中+9 | 1d10光耀 | 命中后目标本轮攻击-2\n- 圣光连射 | 远程/圣光 | 命中+9 | 2d6+2d6光耀 | MP5，连发两道圣光弹\n能力: 新教祈祷(圣光术不受教廷限制)、治愈之手(MP5恢复3d8+6 HP并解负面)、群体庇护(MP10 R25尺3轮每轮回2d6+6 HP并获暗/不死抗性)、信仰壁垒(MP4赋予25点护盾2轮)、圣光爆发(MP8 R15尺友军回3d8 HP/不死受3d8光耀)' },
        ]},
        { g: '魔兽 · 常见级（一阶）', items: [
            { n: '毒牙蛇', tier: '一阶·常见', lv: 2, src: { type: 'desc', d: '沼泽密林中的毒蛇型魔兽，体长两米，鳞片呈枯叶色极难察觉。攻击方式为绞缠与注入神经毒素的咬击，毒素会使目标每轮损失生命并行动迟缓；蜕皮期防御下降。' } },
            { n: '角兔', tier: '一阶·常见', lv: 1, src: { type: 'desc', d: '额生短角的大型兔形魔兽，性情胆怯，冲撞速度快，角在发情期坚硬如匕首。几乎没有威胁，新手猎人的入门猎物。' } },
            { n: '铁毛狼', tier: '一阶·常见', lv: 3, src: { type: 'desc', d: '毛发如钢丝的群居狼型魔兽，单体不弱于猎犬，但成群时战术默契极高，会包抄、佯攻、锁喉。皮毛可制粗甲。' } },
        ]},
        { g: '魔兽 · 危险级（二阶~三阶）', items: [
            { n: '火鬃狮', tier: '二阶·危险', lv: 6, src: { type: 'desc', d: '鬃毛可燃的巨型狮型魔兽，愤怒时鬃毛燃起火焰，扑击带燃烧效果；吼叫产生冲击波。独居领地意识极强。' } },
            { n: '影豹', tier: '二阶·危险', lv: 7, src: { type: 'desc', d: '皮毛融入阴影的豹型魔兽，潜伏时几乎不可察觉，擅长从背后偷袭锁喉；光线昏暗环境下攻防大增，怕强光。' } },
            { n: '双头巨狼', tier: '三阶·凶险', lv: 10, src: { type: 'desc', d: '双头变异巨狼，两头可分别撕咬不同目标，视野无死角无法偷袭；吼声双重震荡慑敌。皮糙肉厚，近战极难缠。' } },
            { n: '血镰螳螂', tier: '三阶·凶险', lv: 9, src: { type: 'desc', d: '新大陆沼泽的巨型螳螂魔兽，前肢如血色镰刀可斩断树干，擅长伏击与连环斩击；甲壳轻而坚韧，弱点是腹部节间膜。' } },
        ]},
        { g: '魔兽 · 死亡级（四阶）', items: [
            { n: '暴风翼蛇', tier: '三阶·凶险', lv: 12, src: { type: 'desc', d: '生有膜翼的飞行蛇型魔兽，盘旋于风暴边缘，能掀起切割风刃与下坠绞杀；飞行机动极强，远程难以锁定。' } },
            { n: '冰原巨象', tier: '四阶·死亡', lv: 14, src: { type: 'desc', d: '北境冰原的巨象型魔兽，冰壳如城墙，冲撞足以摧塌箭塔；长牙横扫、践踏震地，喷吐寒潮冻结地面。转身缓慢，惧火。' } },
            { n: '深海蛟', tier: '四阶·死亡', lv: 15, src: { type: 'desc', d: '蛇形水生魔兽的完全体，沧海中如龙，卷起漩涡拖人入水；水下近乎无敌，离水后战力锐减。鳞下脂肪是炼金珍材。' } },
        ]},
        { g: '魔兽 · 灾兽级（五阶）与传说个体', items: [
            { n: '震地羽蛇', tier: '五阶·灾兽', lv: 17, src: { type: 'wb', kw: '震地羽蛇' }, desc: '乌尔坎图腾级羽蛇，羽翼金属光泽，振翅起雷霆、尾羽落地成震爆；高智商战术控场型灾兽。' },
            { n: '蚀甲', tier: '五阶·灾兽', lv: 16, src: { type: 'wb', kw: '蚀甲' }, desc: '莫尔加纳蚀骨域超重甲甲壳灾兽，巨螯碾压与酸喷腐蚀护甲，物理伤害减半，弱点是雷系/圣光累计破开的甲壳缝隙。' },
            { n: '雾嚎', tier: '五阶·灾兽', lv: 16, src: { type: 'wb', kw: '雾嚎' }, desc: '莫尔加纳无形体雾灵灾兽，以恐惧与记忆为食，物理伤害减半，惧怕强风驱散与圣光。' },
            { n: '朽龙', tier: '五阶·灾兽', lv: 17, src: { type: 'wb', kw: '朽龙' }, desc: '莫尔加纳黯渊被魔潮复活的远古龙骸，腐龙息附死蚀，每轮亡骸再生，弱点为圣光/火焰压制再生与胸口龙晶。' },
            { n: '霜血九头蛇（尼弗海姆核心守卫）', tier: '史诗顶峰', lv: 16, src: { type: 'desc', d: '拥有远古真龙稀薄血脉的畸变多头爬行巨兽，九枚蛇头各自吐息绝对零度的极寒龙息；物理防御极高，刀剑难入。核心机制：超强急速再生——除非一轮内同时斩落全部九头，否则下一轮全部恢复；每断一头脑袋喷涌霜血腐蚀地面。守护渊冰深井最底层。' } },
        ]},
        { g: '魔王 · 终焉纪元（IF线）', items: [
            { n: '魔王奥姆尼斯 · 第一阶段「万象篡夺」', tier: '神话', lv: 22, src: { type: 'wb', kw: '魔王与命格' }, note: '取第一阶段数据：神话Lv22 HP500 防御24 命格权能·魔潮指令' },
            { n: '魔王奥姆尼斯 · 第二阶段「完美渊神」', tier: '神话', lv: 25, src: { type: 'wb', kw: '魔王与命格' }, note: '取第二阶段数据：神明降临态Lv25 HP800 防御28 渊神制裁与信仰回流' },
            { n: '魔王奥姆尼斯 · 第三阶段「种族残渣」', tier: '神话', lv: 25, src: { type: 'wb', kw: '魔王与命格' }, note: '取第三阶段数据：HP1500 防御15 触须横扫+吞噬回血+三源命核' },
        ]},
    ];

    /* ================== 样式（羊皮卷典籍 × 古典决斗场） ================== */
    const CSS = `
#arx-fab{
  position:fixed; left:50%; top:62%; margin:-24px 0 0 -24px; z-index:99989; width:48px; height:48px;
  display:flex; align-items:center; justify-content:center; cursor:grab; font-size:21px; touch-action:none;
  background:radial-gradient(circle at 32% 28%, #5e4422 0%, #3a2714 58%, #22150a 100%); color:#f5dc93;
  border:2px solid #c9a152; border-radius:50%;
  box-shadow:0 5px 16px rgba(18,10,4,.58), 0 0 0 2px rgba(58,38,16,.65), inset 0 1px 4px rgba(255,232,168,.35);
  transition:transform .18s cubic-bezier(.22,1,.36,1), box-shadow .18s;
  font-family:"Noto Serif SC","Songti SC",serif;
}
#arx-fab:hover{transform:scale(1.09); box-shadow:0 8px 22px rgba(18,10,4,.68), 0 0 14px rgba(212,168,78,.42), inset 0 1px 6px rgba(255,236,184,.5);}
#arx-fab.dragging, #arx-fab.dragging:hover{ transform:none; transition:none; cursor:grabbing; }

#arx-overlay{
  --arx-parch:#f6efe0; --arx-parch2:#ede1c7; --arx-ink:#2f2113; --arx-ink2:#6b5438; --arx-ink3:#8d7554;
  --arx-gold:#b58429; --arx-gold-lt:#dfb863; --arx-line:#b69a6a; --arx-line-dk:#7c5e35;
  --arx-red:#9e3324; --arx-red-bg:rgba(158,51,36,.08); --arx-red-bd:rgba(158,51,36,.38);
  --arx-blue:#2d567d; --arx-blue-bg:rgba(45,86,125,.08); --arx-blue-bd:rgba(45,86,125,.38);
  position:fixed; left:50%; top:50%; transform:translate(-50%,-50%);
  width:min(1120px,96vw); height:min(880px,92vh);
  z-index:99990; display:none; flex-direction:column; padding:12px 14px; gap:10px;
  border-radius:12px;
  border:2px solid #8a6a3b;
  box-shadow:0 28px 90px rgba(16,10,3,.64), 0 0 0 1px rgba(255,234,184,.35) inset, 0 0 0 4px rgba(58,39,17,.45);
  font-family:"Noto Serif SC","Songti SC","STKaiti","KaiTi",serif; color:var(--arx-ink);
  background:
    radial-gradient(ellipse at 12% 0%, rgba(255,250,235,.82) 0%, transparent 55%),
    radial-gradient(ellipse at 88% 100%, rgba(182,148,92,.28) 0%, transparent 60%),
    linear-gradient(160deg, #f5ecda 0%, #eadbc0 52%, #dfcda8 100%);
  overflow:hidden; user-select:none;
}
#arx-overlay, #arx-overlay *{box-sizing:border-box !important; min-width:0; max-width:100%;}
#arx-overlay.dragging{ transform:none; }
:where(#arx-overlay *){margin:0; padding:0;}

/* 自定义滚动条 */
#arx-overlay ::-webkit-scrollbar{ width:6px; height:6px; }
#arx-overlay ::-webkit-scrollbar-track{ background:rgba(122,94,52,.08); border-radius:4px; }
#arx-overlay ::-webkit-scrollbar-thumb{ background:rgba(138,106,59,.42); border-radius:4px; }
#arx-overlay ::-webkit-scrollbar-thumb:hover{ background:rgba(138,106,59,.7); }

/* 顶栏 */
#arx-topbar{
  display:flex; align-items:center; gap:10px; padding:9px 14px; cursor:grab; touch-action:none;
  background:linear-gradient(180deg,#3d2b18 0%,#2d1e10 100%);
  border:1.5px solid #c9a152; border-radius:8px;
  box-shadow:0 3px 10px rgba(32,20,8,.3), inset 0 1px 0 rgba(255,232,175,.28);
  position:relative; flex:0 0 auto; color:#f4dfb0;
}
#arx-topbar:active{cursor:grabbing;}
#arx-grip{ color:#b89252; font-size:15px; opacity:.75; letter-spacing:0; }
#arx-title{font-size:18px; font-weight:700; letter-spacing:3px; color:#f7e2ae; white-space:nowrap; display:flex; align-items:baseline; gap:8px; text-shadow:0 1px 3px rgba(0,0,0,.55);}
#arx-title small{font-size:10px; letter-spacing:2.5px; color:#c8a86b; font-weight:400; text-transform:uppercase;}
.arx-tabs{display:flex; gap:4px; margin-left:auto; padding:3px; background:rgba(16,10,4,.42); border:1px solid rgba(201,161,82,.35); border-radius:8px;}
.arx-tab{cursor:pointer; font-family:inherit; font-size:12.5px; letter-spacing:1.5px; padding:5px 14px; white-space:nowrap;
  color:#d9be89; background:transparent; border:1px solid transparent; border-radius:6px; transition:background .12s, border-color .12s;}
.arx-tab:not(.cur):hover{ color:#fff4d4; background:rgba(201,161,82,.14); }
.arx-tab.cur{color:#2b1b0b !important; background:linear-gradient(180deg,#f0d07e,#c79838); border-color:#fae4a8; font-weight:700; box-shadow:0 2px 6px rgba(0,0,0,.35);}
#arx-closebtn{
  cursor:pointer; font-family:inherit; font-size:12.5px; padding:6px 13px; letter-spacing:1.5px;
  color:#ffe6dc; background:linear-gradient(180deg,#a63b2a,#782418);
  border:1px solid #d47b66; border-radius:6px; box-shadow:0 2px 4px rgba(0,0,0,.35); transition:filter .15s;
}
#arx-closebtn:hover{ filter:brightness(1.12); }

/* 主容器 */
#arx-main{flex:1 1 auto; min-height:0; display:flex; flex-direction:column; gap:8px; overflow:hidden;}
#arx-setup{flex:1 1 auto; min-height:0; display:flex; flex-direction:column; gap:9px; overflow-y:auto; padding:2px;}

/* 双栏对阵布局 */
.arx-cols{display:flex; gap:10px; flex:1 1 auto; min-height:220px; align-items:stretch;}
.arx-vs-mid{
  flex:0 0 34px; display:flex; align-items:center; justify-content:center; position:relative;
}
.arx-vs-mid::before{
  content:""; position:absolute; top:14px; bottom:14px; left:50%; width:1px;
  background:linear-gradient(180deg, transparent, rgba(138,106,59,.45), transparent);
}
.arx-vs-badge{
  position:relative; z-index:1; width:34px; height:34px; border-radius:50%;
  display:flex; align-items:center; justify-content:center;
  font-size:11px; font-weight:900; letter-spacing:1px; color:#f7e2ae;
  background:radial-gradient(circle at 35% 30%, #6b4c24, #2f1e0e);
  border:1.5px solid #d4aa55; box-shadow:0 3px 10px rgba(32,20,8,.35);
}
.arx-side{
  flex:1 1 0; min-width:0; display:flex; flex-direction:column; gap:7px;
  background:rgba(252,247,236,.76); border:1.5px solid var(--arx-line); border-radius:9px; padding:10px;
  box-shadow:0 2px 8px rgba(72,49,18,.08), inset 0 1px 0 rgba(255,255,255,.65);
}
#arx-sideA{ border-top:3px solid var(--arx-red); }
#arx-sideB{ border-top:3px solid var(--arx-blue); }
.arx-side-head{
  display:flex; align-items:center; gap:7px; padding-bottom:6px;
  border-bottom:1px solid rgba(138,106,59,.28);
}
.arx-side-head h3{font-size:13.5px; letter-spacing:1.5px; color:var(--arx-ink); display:flex; align-items:center; gap:6px; flex:1 1 auto;}
.arx-side-dot{ width:9px; height:9px; border-radius:2px; transform:rotate(45deg); flex:0 0 auto; }
.arx-dot-red{ background:var(--arx-red); box-shadow:0 0 6px rgba(158,51,36,.45); }
.arx-dot-blue{ background:var(--arx-blue); box-shadow:0 0 6px rgba(45,86,125,.45); }
.arx-count-pill{
  font-size:11px; font-family:Consolas,monospace; padding:1px 8px; border-radius:999px;
  background:rgba(138,106,59,.14); color:var(--arx-ink2); border:1px solid rgba(138,106,59,.3);
}
.arx-clr-btn{
  cursor:pointer; font-family:inherit; font-size:11px; padding:2px 8px; border-radius:5px;
  background:transparent; color:var(--arx-ink2); border:1px solid rgba(138,106,59,.35); transition:all .14s;
}
.arx-clr-btn:hover{ background:var(--arx-red-bg); color:var(--arx-red); border-color:var(--arx-red-bd); }

/* 已选出战栏 */
.arx-picked{flex:0 0 auto; max-height:132px; overflow-y:auto; display:flex; flex-direction:column; gap:5px; min-height:36px;}
.arx-picked-empty{
  font-size:11.5px; color:var(--arx-ink3); text-align:center; padding:8px 6px;
  border:1px dashed rgba(138,106,59,.35); border-radius:6px; background:rgba(245,236,218,.45);
}
.arx-pick{
  display:flex; align-items:center; gap:7px; font-size:12px;
  background:linear-gradient(180deg,#fffbf2,#f4e8ce); border:1px solid var(--arx-line); border-radius:6px; padding:5px 9px;
  box-shadow:0 1px 2px rgba(58,40,16,.07);
}
#arx-sideA .arx-pick{ border-left:3px solid var(--arx-red); }
#arx-sideB .arx-pick{ border-left:3px solid var(--arx-blue); }
.arx-pick b{flex:1 1 auto; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--arx-ink);}
.arx-pick .arx-tier{
  font-size:10px; color:#fff; border-radius:999px; padding:2px 8px; flex:0 0 auto; letter-spacing:.5px; font-weight:600;
}
.arx-tier-common{ background:#7d715c; }
.arx-tier-danger{ background:#3e7852; }
.arx-tier-elite{ background:#336494; }
.arx-tier-epic{ background:#744696; }
.arx-tier-legend{ background:linear-gradient(135deg,#c9861d,#9e5b0e); }
.arx-tier-myth{ background:linear-gradient(135deg,#a82334,#5c1028); box-shadow:0 0 6px rgba(168,35,52,.35); }
.arx-tier-wb{ background:#5f6f52; }
.arx-tier-custom{ background:#8c6239; }
.arx-pick .arx-x{
  cursor:pointer; color:var(--arx-red); font-weight:700; flex:0 0 auto; width:20px; height:20px;
  display:inline-flex; align-items:center; justify-content:center; border-radius:4px; transition:background .12s;
}
.arx-pick .arx-x:hover{ background:rgba(158,51,36,.15); }

/* 候补池 */
.arx-pool{
  flex:1 1 auto; min-height:110px; overflow-y:auto;
  border:1px solid rgba(138,106,59,.32); border-radius:7px;
  background:rgba(255,251,242,.62); padding:8px;
}
.arx-group{
  font-size:11px; font-weight:700; letter-spacing:1.2px; color:var(--arx-ink2);
  margin:8px 0 5px; padding:0 0 3px 6px;
  border-left:2.5px solid var(--arx-gold); border-bottom:1px dashed rgba(138,106,59,.28);
}
.arx-group:first-child{ margin-top:0; }

/* 选手胶囊（!important 防酒馆主题覆盖） */
#arx-overlay .arx-cand{
  display:inline-block !important; cursor:pointer; font-size:11.5px !important; line-height:1.55 !important;
  margin:2.5px 3px; padding:3px 10px !important; text-align:left; vertical-align:top;
  max-width:100% !important; white-space:normal !important; word-break:break-word !important; overflow-wrap:anywhere !important;
  background:linear-gradient(180deg,#fffdf7,#f4e9d2); color:var(--arx-ink);
  border:1px solid #bda274; border-radius:999px !important;
  box-shadow:0 1px 2px rgba(72,49,18,.08); transition:border-color .12s, transform .12s, box-shadow .12s;
}
#arx-overlay .arx-cand:not(.sel):hover{
  border-color:var(--arx-gold); background:#fff9ea; transform:translateY(-1px);
  box-shadow:0 3px 7px rgba(138,106,59,.22);
}
#arx-overlay .arx-cand.sel{
  background:linear-gradient(180deg,#6e4d23,#4d3415) !important; color:#fff8e3 !important;
  font-weight:600; border-color:#d8b05b !important; box-shadow:0 2px 6px rgba(48,30,10,.32);
}
#arx-overlay .arx-cand.sel::before{ content:"✓ "; color:#f2cf78; font-weight:700; }

/* 玩家构筑卡（玩家挑战模式下直接置入左侧我方阵营） */
#arx-meCard{
  font-size:12px; line-height:1.75; color:var(--arx-ink);
  background:linear-gradient(165deg,#fffbf1 0%,#f5e9cf 100%);
  border:1px solid rgba(182,154,106,.75); border-radius:8px; padding:12px 14px;
  flex:1 1 auto; min-height:0; overflow-y:auto;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.75);
}
#arx-meCard b{color:var(--arx-ink);}
.arx-me-top{display:flex; align-items:center; gap:8px; flex-wrap:wrap; border-bottom:1px dashed rgba(138,106,59,.42); padding-bottom:9px; margin-bottom:10px;}
.arx-me-name{font-size:17px; font-weight:700; color:var(--arx-ink); letter-spacing:2px;}
.arx-me-sub{font-size:11.5px; color:var(--arx-ink2);}
#arx-overlay .arx-me-rank{
  display:inline-block !important; white-space:nowrap !important; line-height:1.45 !important;
  text-align:center !important; vertical-align:middle !important;
  font-size:11.5px; font-weight:700; color:#fff5d6;
  background:linear-gradient(180deg,#7a5828,#4d3515);
  padding:3px 13px !important; border-radius:999px !important; letter-spacing:1.5px; margin-left:auto;
  border:1px solid #d4aa55; box-shadow:0 2px 5px rgba(48,30,10,.25);
}
.arx-me-bars{display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:8px; margin-bottom:10px;}
.arx-bar{position:relative; height:22px; background:rgba(58,44,26,.16); border:1px solid rgba(138,106,59,.55); border-radius:999px; overflow:hidden; box-shadow:inset 0 1px 3px rgba(0,0,0,.18);}
.arx-bar i{position:absolute; top:0; bottom:0; left:0; border-radius:999px; transition:width .25s ease;}
.arx-bar.hp i{background:linear-gradient(90deg,#9c3022,#d15a42);}
.arx-bar.mp i{background:linear-gradient(90deg,#28507d,#4c86c4);}
.arx-bar.sp i{background:linear-gradient(90deg,#356e2b,#63ab50);}
.arx-bar em{position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-size:10.5px; font-style:normal; font-weight:700;
  color:#fff; text-shadow:0 1px 2px rgba(0,0,0,.72); font-family:Consolas,monospace; letter-spacing:.5px;}
.arx-me-stats{display:grid; grid-template-columns:repeat(auto-fit, minmax(76px, 1fr)); gap:6px; margin-bottom:10px;}
#arx-overlay .arx-me-stats span{
  display:inline-flex !important; align-items:center; justify-content:center; gap:3px;
  white-space:nowrap !important; line-height:1.4 !important; font-size:11.5px; font-family:Consolas,monospace;
  background:rgba(255,252,245,.92); border:1px solid rgba(164,132,84,.58); border-radius:6px !important;
  padding:4px 6px !important; color:var(--arx-ink);
}
.arx-me-stats span small{ font-size:10px; color:var(--arx-ink3); }
#arx-overlay .arx-me-stats span.arx-def{
  background:linear-gradient(180deg,#f9ecc8,#ecd396); border-color:#b58429; color:#5a3b0c; font-weight:700;
}
.arx-me-tags{display:flex; gap:5px; flex-wrap:wrap; margin-bottom:9px;}
#arx-overlay .arx-tag{
  display:inline-block !important; white-space:nowrap !important; line-height:1.45 !important;
  text-align:center !important; vertical-align:middle !important;
  font-size:11px; background:rgba(255,251,240,.92); border:1px solid rgba(164,132,84,.5);
  border-radius:999px !important; padding:2px 10px !important; color:var(--arx-ink2);
}
#arx-overlay .arx-tag.t-job{ background:rgba(181,132,41,.13); border-color:rgba(181,132,41,.48); }
#arx-overlay .arx-tag.t-eq{ background:rgba(158,51,36,.08); border-color:rgba(158,51,36,.32); }
#arx-overlay .arx-tag.t-mag{ background:rgba(45,86,125,.09); border-color:rgba(45,86,125,.35); }
#arx-overlay .arx-tag.t-ult{ background:rgba(116,70,150,.11); border-color:rgba(116,70,150,.38); }
.arx-me-style{font-size:11.5px; color:var(--arx-ink2); border-top:1px dashed rgba(138,106,59,.35); padding-top:8px;}

/* 搜索与操作条 */
#arx-searchRow{display:flex; gap:6px; flex:0 0 auto; flex-wrap:wrap;}
#arx-searchRow input{
  flex:1 1 220px; min-width:0; font-family:inherit; font-size:12.5px; padding:6px 11px;
  border:1.5px solid var(--arx-line); border-radius:7px; background:#fffcf4; color:var(--arx-ink);
  outline:none; transition:border-color .15s, box-shadow .15s;
}
#arx-searchRow input:focus{ border-color:var(--arx-gold); box-shadow:0 0 0 2px rgba(181,132,41,.2); }

.arx-btn{
  cursor:pointer; font-family:inherit; font-size:12.5px; letter-spacing:1.5px; padding:6px 14px;
  color:#fff6dc; background:linear-gradient(180deg,#7c5a2c,#563c1a);
  border:1px solid #3a2710; border-radius:7px; box-shadow:0 2px 4px rgba(32,20,8,.28), inset 0 1px 0 rgba(255,232,176,.22);
  flex:0 0 auto; transition:filter .12s, transform .12s; white-space:nowrap;
}
.arx-btn:hover:not(:disabled){filter:brightness(1.1); transform:translateY(-1px);}
.arx-btn:active:not(:disabled){transform:translateY(0);}
.arx-btn:disabled{opacity:.48; cursor:not-allowed; filter:grayscale(.3);}
.arx-btn.arx-danger{background:linear-gradient(180deg,#b33d2b,#7e2417); border-color:#59170d;}
.arx-btn.arx-blue-btn{background:linear-gradient(180deg,#396794,#25476a); border-color:#18324d;}
.arx-btn.arx-ghost{background:rgba(255,251,240,.85); color:var(--arx-ink); border-color:var(--arx-line); box-shadow:none;}
.arx-btn.arx-ghost:hover:not(:disabled){background:#fff9ea; border-color:var(--arx-gold);}

/* 底部对阵状态与历史条 */
#arx-footerBar{
  display:flex; gap:8px; align-items:center; flex-wrap:wrap; flex:0 0 auto;
  padding:8px 11px; border-radius:8px;
  background:rgba(255,250,238,.78); border:1.5px solid var(--arx-line);
}
#arx-vsHint{font-size:12.5px; font-weight:700; color:var(--arx-ink); flex:1 1 200px; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;}
#arx-histSel{
  flex:0 1 230px; min-width:130px; font-family:inherit; font-size:12px; padding:5px 8px;
  border:1px solid var(--arx-line); border-radius:6px; background:#fffcf4; color:var(--arx-ink);
}

/* 战报视图 */
#arx-result{flex:1 1 auto; min-height:0; display:none; flex-direction:column; gap:9px; overflow-y:auto; padding:2px;}
.arx-res-actions{
  display:flex; gap:8px; align-items:center; flex-wrap:wrap; flex:0 0 auto;
  padding:7px 11px; border-radius:8px; background:rgba(46,31,16,.88); border:1px solid #b8904a;
}
.arx-res-actions .arx-res-meta{ flex:1 1 auto; font-size:12px; color:#e9d19c; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }

.arx-co{
  background:linear-gradient(170deg,#251b11 0%,#1d140c 100%); color:#ecd9b0;
  border:1.5px solid #b58c44; border-radius:9px; overflow:hidden; flex:0 0 auto;
  box-shadow:0 4px 16px rgba(20,12,4,.28);
}
.arx-co-h{
  cursor:pointer; padding:9px 14px; font-size:13px; font-weight:700; letter-spacing:1.8px; color:#f4d68c;
  background:linear-gradient(180deg,rgba(130,94,42,.42),rgba(48,33,16,.45));
  display:flex; align-items:center; gap:8px; transition:background .15s;
}
.arx-co-h:hover{ background:linear-gradient(180deg,rgba(154,112,50,.52),rgba(60,42,20,.5)); }
.arx-co-h .arx-arrow{transition:transform .2s; font-size:10px; display:inline-block;}
.arx-co:not(.open) .arx-arrow{transform:rotate(-90deg);}
.arx-co-b{display:none; padding:12px 16px; font-size:12.5px; line-height:1.85; white-space:pre-wrap; max-height:360px; overflow-y:auto; user-select:text;}
.arx-co.open .arx-co-b{display:block;}
#arx-report.arx-co-b{ max-height:none; }
#arx-report{
  background:radial-gradient(ellipse at 50% 0%, rgba(196,152,72,.12) 0%, transparent 50%),
             linear-gradient(168deg,#2a1f14 0%,#342516 45%,#22170e 100%);
  color:#eee0be; padding:16px 20px; font-size:13.5px; line-height:1.9;
}
#arx-report .arx-head{
  text-align:center; color:#f7dc94; font-size:16px; font-weight:700; letter-spacing:2.5px; margin:2px 0 14px;
  border-bottom:1px solid rgba(212,175,98,.4); padding-bottom:10px; text-shadow:0 1px 4px rgba(0,0,0,.5);
}
#arx-report .arx-round{
  color:#f5d78c; font-size:14px; font-weight:700; letter-spacing:2px; margin:16px 0 7px;
  padding:4px 12px; border-left:3.5px solid #d4a64a;
  background:linear-gradient(90deg, rgba(212,166,74,.16), transparent 80%); border-radius:0 6px 6px 0;
}
#arx-report .arx-para{ margin:6px 0; text-indent:2em; color:#efe3c6; }
#arx-report .arx-row{
  display:block; font-size:12px; line-height:1.75; margin:3px 0; padding:4px 10px;
  background:rgba(10,7,3,.36); border-left:3px solid #a88647; color:#dfcba2;
  border-radius:0 5px 5px 0; font-family:Consolas,"Courier New",monospace;
}
#arx-report .arx-row.arx-hp{ border-left-color:#db674c; color:#ffc4b0; background:rgba(158,51,36,.16); }
#arx-report .arx-row.arx-dice{ border-left-color:#68a2cf; color:#c8e2f5; background:rgba(45,86,125,.18); }
#arx-report .arx-row.arx-crit{ border-left-color:#f0c048; color:#ffeaa3; background:rgba(201,152,40,.18); font-weight:700; }
#arx-report .arx-verdict{
  text-align:center; font-size:15.5px; font-weight:700; letter-spacing:2.5px; color:#fff0ba; margin:18px 0 8px;
  border:1.5px solid #d4a64a; border-radius:8px; padding:11px 14px;
  background:linear-gradient(180deg, rgba(196,148,50,.22), rgba(112,78,22,.18));
  box-shadow:0 3px 12px rgba(0,0,0,.3);
}
#arx-report .arx-tail{ text-align:center; font-size:12.5px; color:#cfb88b; margin-top:6px; font-style:italic; }

/* 忙碌遮罩 */
#arx-busy{
  position:absolute; inset:0; z-index:50; display:none; align-items:center; justify-content:center; flex-direction:column; gap:14px;
  background:rgba(24,16,8,.78); backdrop-filter:blur(3px); border-radius:10px;
}
#arx-busy.show{display:flex;}
.arx-busy-ring{
  width:68px; height:68px; border-radius:50%; position:relative;
  display:flex; align-items:center; justify-content:center;
  border:2px solid rgba(212,170,85,.35); border-top-color:#f4d37c;
  animation:arxSpin 1.3s linear infinite;
}
.arx-busy-ring::after{
  content:"⚔️"; font-size:26px; animation:arxSpinRev 1.3s linear infinite;
}
@keyframes arxSpin{ to{ transform:rotate(360deg);} }
@keyframes arxSpinRev{ to{ transform:rotate(-360deg);} }
#arx-busy .arx-busy-t{ color:#f7de96; font-size:16px; font-weight:700; letter-spacing:3px;}
#arx-busy .arx-busy-s{ color:#d4be92; font-size:12px; max-width:80%; text-align:center; line-height:1.6;}

.arx-mini{ font-size:11.5px; color:var(--arx-ink2); line-height:1.6; display:block; padding:6px 2px; }

/* 手机端适配 */
@media (max-width:786px){
  #arx-overlay{
    left:0 !important; top:0 !important; right:0; bottom:0;
    transform:none !important; width:100vw; height:100vh; height:100dvh;
    border-radius:0; padding:6px; border:none;
  }
  #arx-overlay.dragging{ transform:none !important; }
  #arx-fab{ width:42px; height:42px; font-size:19px; margin:-21px 0 0 -21px; }
  #arx-topbar{ flex-wrap:wrap; gap:6px; padding:7px 9px; }
  #arx-title{ font-size:14.5px; letter-spacing:1.5px; }
  #arx-title small{ display:none; }
  .arx-tabs{ gap:3px; padding:2px; }
  .arx-tab{ font-size:11.5px; padding:4px 9px; letter-spacing:.5px; }
  #arx-closebtn{ font-size:11.5px; padding:4px 9px; }
  .arx-cols{ flex-direction:column; min-height:0; }
  .arx-vs-mid{ flex:0 0 26px; width:100%; }
  .arx-vs-mid::before{ top:50%; bottom:auto; left:10px; right:10px; width:auto; height:1px; background:linear-gradient(90deg,transparent,rgba(138,106,59,.45),transparent); }
  .arx-vs-badge{ width:26px; height:26px; font-size:10px; }
  .arx-side{ flex:0 0 auto; }
  .arx-pool{ min-height:80px; max-height:190px; }
  .arx-picked{ max-height:110px; }
  #arx-meCard{ max-height:220px; padding:10px; }
  .arx-me-bars{ grid-template-columns:1fr; gap:5px; }
  #arx-overlay .arx-cand{ font-size:10.5px !important; padding:2px 8px !important; }
  .arx-btn{ font-size:11.5px; padding:5px 10px; }
  #arx-report{ font-size:12.5px; padding:12px; }
  #arx-report .arx-row{ font-size:10.5px; }
  .arx-co-b{ max-height:260px; font-size:11.5px; }
}
`;

    /* ================== 结构 ================== */
    const HTML = `
<div id="arx-app" style="display:flex; flex-direction:column; height:100%; gap:9px; min-height:0;">
  <div id="arx-topbar">
    <span id="arx-grip" title="按住拖动窗口">⠿</span>
    <div id="arx-title">⚔️ 伊瑟利亚竞技场 <small>AETHERIA ARENA</small></div>
    <div class="arx-tabs">
      <button class="arx-tab cur" id="arx-tabDuel">🥊 斗蛐蛐</button>
      <button class="arx-tab" id="arx-tabMe">🛡 玩家挑战</button>
    </div>
    <button class="arx-btn arx-ghost" id="arx-backBtn" style="display:none;" title="返回选手准备区">← 返回准备</button>
    <button id="arx-closebtn">✕ 关闭</button>
  </div>
  <div id="arx-main">
    <div id="arx-setup">
      <div class="arx-cols">
        <div class="arx-side" id="arx-sideA">
          <div class="arx-side-head">
            <h3><span class="arx-side-dot arx-dot-red"></span><span id="arx-sideATitle">红方阵营</span></h3>
            <span class="arx-count-pill" id="arx-cntA">0 人</span>
            <button class="arx-clr-btn" id="arx-clrA" title="清空红方">清空</button>
          </div>
          <div id="arx-meCard" style="display:none;"></div>
          <div class="arx-picked" id="arx-pickedA"></div>
          <div class="arx-pool" id="arx-poolA"></div>
        </div>
        <div class="arx-vs-mid"><span class="arx-vs-badge">VS</span></div>
        <div class="arx-side" id="arx-sideB">
          <div class="arx-side-head">
            <h3><span class="arx-side-dot arx-dot-blue"></span><span id="arx-sideBTitle">蓝方阵营</span></h3>
            <span class="arx-count-pill" id="arx-cntB">0 人</span>
            <button class="arx-clr-btn" id="arx-clrB" title="清空蓝方">清空</button>
          </div>
          <div class="arx-picked" id="arx-pickedB"></div>
          <div class="arx-pool" id="arx-poolB"></div>
        </div>
      </div>
      <div id="arx-searchRow">
        <input id="arx-search" placeholder="搜索世界书角色/魔物；或输入自定义敌人描述后点 ➕ 加入">
        <button class="arx-btn arx-ghost" id="arx-searchBtn" title="在世界书中搜索并加入候补池">🔍 搜索</button>
        <button class="arx-btn arx-ghost" id="arx-clearSearchBtn" style="display:none;" title="清除搜索结果">✕</button>
        <button class="arx-btn arx-danger" id="arx-customA" title="把输入框文字作为自定义选手加入红方">➕ 红方</button>
        <button class="arx-btn arx-blue-btn" id="arx-customB" title="把输入框文字作为自定义选手加入蓝方/敌方">➕ 蓝方</button>
      </div>
      <div id="arx-footerBar">
        <select id="arx-histSel"><option value="">📜 历史战报…</option></select>
        <span id="arx-vsHint">选择双方选手后开战</span>
        <button class="arx-btn" id="arx-analyzeBtn" style="display:none;">⚡ 战力分析</button>
        <button class="arx-btn arx-danger" id="arx-startBtn">⚔ 开战</button>
      </div>
    </div>
    <div id="arx-result"></div>
  </div>
  <div id="arx-busy">
    <div class="arx-busy-ring"></div>
    <div class="arx-busy-t" id="arxBusyT">推演中…</div>
    <div class="arx-busy-s" id="arxBusyS">正在生成数据卡与逐回合推演，长战斗约需 1~3 分钟</div>
  </div>
</div>
`;

    /* ================== 注入 ================== */
    const styleEl = pdoc.createElement('style');
    styleEl.id = 'arx-style';
    styleEl.textContent = CSS;
    pdoc.head.appendChild(styleEl);

    const fab = pdoc.createElement('div');
    fab.id = 'arx-fab';
    fab.textContent = '⚔️';
    fab.title = 'PVE 竞技场（可拖动）';
    pdoc.body.appendChild(fab);
    try {
        const saved = JSON.parse(localStorage.getItem('iseria_arena_fab_pos') || 'null');
        if (saved && typeof saved.left === 'number') {
            const fl = Math.min(pdoc.documentElement.clientWidth - 48, Math.max(0, saved.left));
            const ft = Math.min(pdoc.documentElement.clientHeight - 48, Math.max(0, saved.top));
            fab.style.left = fl + 'px'; fab.style.top = ft + 'px';
            fab.style.right = 'auto'; fab.style.bottom = 'auto'; fab.style.margin = '0';
        } else if (pdoc.documentElement.clientWidth <= 786) {
            const vw = pdoc.documentElement.clientWidth, vh = pdoc.documentElement.clientHeight;
            fab.style.left = (vw - 62) + 'px'; fab.style.top = (vh - 230) + 'px';
            fab.style.right = 'auto'; fab.style.bottom = 'auto'; fab.style.margin = '0';
        }
    } catch (e) {}

    const ov = pdoc.createElement('div');
    ov.id = 'arx-overlay';
    ov.innerHTML = HTML;
    ov.style.display = 'none';
    pdoc.body.appendChild(ov);

    const $ = (s) => ov.querySelector(s);
    const win = (window.parent && window.parent.window) || window;

    /* ================== 状态 ================== */
    let mode = 'duel'; // duel=斗蛐蛐 | me=玩家挑战
    let meInfo = null; // { text: 构筑卡文本, name, tier }
    const picked = { A: [], B: [] };
    let wbCache = null;
    let searchResults = [];
    let isBusy = false;
    let lastReportRaw = '';
    let lastReportTitle = '';

    const pickedBox = { A: $('#arx-pickedA'), B: $('#arx-pickedB') };
    const poolBox = { A: $('#arx-poolA'), B: $('#arx-poolB') };

    function toast(msg, err) {
        try { (err ? toastr.error : toastr.info)(msg, 'PVE 竞技场'); } catch (e) { console.info('[竞技场]', msg); }
    }

    function saveState() {
        try {
            localStorage.setItem('iseria_arena_last', JSON.stringify({
                mode,
                a: picked.A.map(p => p.n),
                b: picked.B.map(p => p.n),
            }));
        } catch (e) {}
    }

    function tierClass(tier) {
        const t = String(tier || '');
        if (/神话/.test(t)) return 'arx-tier-myth';
        if (/传说|五阶|灾兽/.test(t)) return 'arx-tier-legend';
        if (/史诗|四阶|死亡/.test(t)) return 'arx-tier-epic';
        if (/精英|三阶|凶险/.test(t)) return 'arx-tier-elite';
        if (/超凡|二阶|危险/.test(t)) return 'arx-tier-danger';
        if (/世界书/.test(t)) return 'arx-tier-wb';
        if (/自定义/.test(t)) return 'arx-tier-custom';
        return 'arx-tier-common';
    }

    /* ================== 世界书 / 构筑 读取 ================== */
    async function loadWorldbook() {
        if (Array.isArray(wbCache) && wbCache.length) return wbCache;
        const names = (typeof getCharWorldbookNames === 'function' && (() => { try { return getCharWorldbookNames('current'); } catch (e) { return null; } })()) || null;
        const bookName = (names && (names.primary || (Array.isArray(names) ? names[0] : ''))) || '伊瑟利亚3.9';
        let entries = [];
        try { entries = await getWorldbook(bookName); } catch (e) {}
        if (!Array.isArray(entries) || !entries.length) {
            try {
                const all = (typeof getWorldbookNames === 'function') ? (getWorldbookNames() || []) : [];
                const ordered = [...all.filter(n => /伊瑟利亚/i.test(n)), ...all.filter(n => !/伊瑟利亚/i.test(n))];
                for (const n of ordered) {
                    try { const es = await getWorldbook(n); if (Array.isArray(es) && es.length) { entries = es; break; } } catch (e) {}
                }
            } catch (e) {}
        }
        const mapped = (entries || []).map(e => ({ name: String(e?.name ?? e?.comment ?? ''), content: String(e?.content ?? '') })).filter(x => x.name);
        if (mapped.length) wbCache = mapped;
        return mapped;
    }

    function statData() {
        const mvuObj = window.Mvu || (win && win.Mvu);
        if (mvuObj && typeof mvuObj.getMvuData === 'function') {
            try { const d = mvuObj.getMvuData({ type: 'message', message_id: 'latest' }); if (d && d.stat_data) return d.stat_data; } catch (e) {}
            try { const d = mvuObj.getMvuData({ type: 'chat' }); if (d && d.stat_data) return d.stat_data; } catch (e) {}
        }
        const getVarsFn = typeof getVariables === 'function' ? getVariables : (win && typeof win.getVariables === 'function' ? win.getVariables : null);
        if (getVarsFn) {
            try { const d = getVarsFn({ type: 'message', message_id: 'latest' }); if (d && d.stat_data) return d.stat_data; } catch (e) {}
            try { const d = getVarsFn({ type: 'chat' }); if (d && d.stat_data) return d.stat_data; } catch (e) {}
        }
        return null;
    }

    function pickAsset(H, key) {
        const a = H?.资产与能力?.[key];
        if (a && typeof a === 'object' && Object.keys(a).length) return a;
        const b = H?.[key];
        return (b && typeof b === 'object') ? b : {};
    }

    /** 主角构筑 → 精简战斗卡文本（提示词用） */
    function buildMeCard(H) {
        const L = [];
        const put = (s) => L.push(s);
        const bi = H.基础信息 ?? {};
        put(`姓名: ${bi.姓名 || '无名者'}（玩家）`);
        put(`种族: ${bi.种族 || '?'} / 性别: ${bi.性别 || '?'} / 年龄: ${bi.年龄 || '?'}`);
        if (bi.战斗方式) put(`战斗方式: ${bi.战斗方式}`);
        if (bi.信仰 && bi.信仰 !== '无信仰') put(`信仰: ${bi.信仰}`);
        put(`等阶: ${H.等阶 ?? '普通'} / 总等级: ${H?.基础状态?.总等级 ?? '?'}`);
        put(`防御值: ${H.防御值 ?? 10}`);
        const at = H.基础属性 ?? {};
        put(`属性: 力量${at.力量 ?? 10} | 敏捷${at.敏捷 ?? 10} | 体质${at.体质 ?? 10} | 智力${at.智力 ?? 10} | 感知${at.感知 ?? 10} | 魅力${at.魅力 ?? 10}`);
        const st2 = H.基础状态 ?? {};
        const fmt = (x) => x ? `${x.当前 ?? x.最大 ?? 0}/${x.最大 ?? 0}` : '0/0';
        put(`HP: ${fmt(st2.HP)} / MP: ${fmt(st2.MP)} / SP: ${fmt(st2.SP)}`);
        const jobs = st2.职业信息 ?? {};
        const jl = Object.entries(jobs).map(([n, j]) => `${n} Lv${j?.等级 ?? '?'}`).join('、');
        if (jl) put(`职业: ${jl}`);
        const eq = pickAsset(H, '装备栏');
        const eql = Object.entries(eq).filter(([, v]) => v && (v.物品名 || v.品阶))
            .map(([slot, v]) => `${slot}:${v.物品名 || '?'}(${v.品阶 || '?'}${v.面板效果 ? ',面板:' + JSON.stringify(v.面板效果) : ''}${v.特别机制 ? ',' + v.特别机制 : ''})`);
        if (eql.length) put(`装备: ${eql.join('；')}`);
        const listSec = (title, obj, fmtItem) => {
            const items = Object.entries(obj ?? {});
            if (items.length) put(`${title}: ` + items.map(([n, v]) => fmtItem(n, v)).join('；'));
        };
        listSec('角色技能', pickAsset(H, '角色技能'), (n, v) => `${n}(Lv${v?.等级 ?? '?'})`);
        listSec('魔法', pickAsset(H, '魔法栏'), (n, v) => `${n}(MP${v?.消耗MP ?? '?'}):${(v?.描述 || '').slice(0, 60)}`);
        listSec('神术', pickAsset(H, '神术栏'), (n, v) => `${n}(MP${v?.消耗MP ?? '?'}):${(v?.描述 || '').slice(0, 60)}`);
        listSec('加护', pickAsset(H, '加护'), (n, v) => `${n}:${(v?.描述 || '').slice(0, 50)}`);
        listSec('权能', pickAsset(H, '权能'), (n, v) => `${n}:${(v?.描述 || '').slice(0, 60)}`);
        listSec('奥义', pickAsset(H, '奥义'), (n, v) => `${n}(SP${v?.消耗SP ?? '-'}/MP${v?.消耗MP ?? '-'}):${(v?.描述 || '').slice(0, 60)}`);
        return L.join('\n');
    }

    /** 主角构筑 → 结构化渲染（玩家栏显示用） */
    function renderMeCard(H) {
        const bi = H.基础信息 ?? {};
        const at = H.基础属性 ?? {};
        const st2 = H.基础状态 ?? {};
        const esc2 = esc;
        const sub = [bi.种族, bi.性别, (bi.年龄 ? bi.年龄 + '岁' : ''), (bi.信仰 && bi.信仰 !== '无信仰' ? bi.信仰 : '')].filter(Boolean).join(' · ');
        const rank = `${H.等阶 ?? '普通'} · Lv.${st2.总等级 ?? '?'}`;
        const bar = (label, cur, max, cls) => {
            const c = Number(cur ?? 0), m = Number(max ?? 0);
            const pct = m > 0 ? Math.max(0, Math.min(100, c / m * 100)) : 0;
            return `<div class="arx-bar ${cls}"><i style="width:${pct}%"></i><em>${label} ${c}/${m}</em></div>`;
        };
        const modOf = (v) => {
            const m = Math.floor(((parseInt(v, 10) || 10) - 10) / 2);
            return m >= 0 ? `+${m}` : `${m}`;
        };
        const stats = [
            ['力', at.力量], ['敏', at.敏捷], ['体', at.体质], ['智', at.智力], ['感', at.感知], ['魅', at.魅力],
        ].map(([n, v]) => {
            const val = v ?? 10;
            return `<span>${n} <b>${val}</b><small>(${modOf(val)})</small></span>`;
        }).join('') + `<span class="arx-def">🛡 防御 ${H.防御值 ?? 10}</span>`;
        const tags = [];
        const jobs = st2.职业信息 ?? {};
        for (const [n, j] of Object.entries(jobs)) tags.push(`<span class="arx-tag t-job">❖ <b>${esc2(n)}</b> Lv.${esc2(j?.等级 ?? '?')}</span>`);
        for (const [, v] of Object.entries(pickAsset(H, '装备栏'))) {
            if (v && (v.物品名 || v.品阶)) tags.push(`<span class="arx-tag t-eq" title="${esc2(v.特别机制 || '')}">⚔ <b>${esc2(v.物品名 || '?')}</b>${v.品阶 ? '·' + esc2(v.品阶) : ''}</span>`);
        }
        for (const [n, v] of Object.entries(pickAsset(H, '角色技能'))) tags.push(`<span class="arx-tag">✦ <b>${esc2(n)}</b> Lv.${esc2(v?.等级 ?? '?')}</span>`);
        for (const [n, v] of Object.entries(pickAsset(H, '魔法栏'))) tags.push(`<span class="arx-tag t-mag">✨ <b>${esc2(n)}</b>${v?.消耗MP != null ? ' MP' + esc2(v.消耗MP) : ''}</span>`);
        for (const [n, v] of Object.entries(pickAsset(H, '神术栏'))) tags.push(`<span class="arx-tag t-mag">☾ <b>${esc2(n)}</b>${v?.消耗MP != null ? ' MP' + esc2(v.消耗MP) : ''}</span>`);
        for (const [n] of Object.entries(pickAsset(H, '加护'))) tags.push(`<span class="arx-tag t-ult">⚜ <b>${esc2(n)}</b></span>`);
        for (const [n] of Object.entries(pickAsset(H, '权能'))) tags.push(`<span class="arx-tag t-ult">◈ <b>${esc2(n)}</b></span>`);
        for (const [n, v] of Object.entries(pickAsset(H, '奥义'))) tags.push(`<span class="arx-tag t-ult">★ <b>${esc2(n)}</b> SP${esc2(v?.消耗SP ?? '-')}</span>`);
        const styleLine = bi.战斗方式 ? `<div class="arx-me-style">战斗方式：<b>${esc2(bi.战斗方式)}</b></div>` : '';
        return `<div class="arx-me-top"><span class="arx-me-name">${esc2(bi.姓名 || '无名者')}</span>` +
            `<span class="arx-me-sub">${esc2(sub)}</span><span class="arx-me-rank">${esc2(rank)}</span></div>` +
            `<div class="arx-me-bars">${bar('HP', st2.HP?.当前, st2.HP?.最大, 'hp')}${bar('MP', st2.MP?.当前, st2.MP?.最大, 'mp')}${bar('SP', st2.SP?.当前, st2.SP?.最大, 'sp')}</div>` +
            `<div class="arx-me-stats">${stats}</div>` +
            (tags.length ? `<div class="arx-me-tags">${tags.join('')}</div>` : '') +
            styleLine;
    }

    function refreshMeCard() {
        const card = $('#arx-meCard');
        if (mode !== 'me') { card.style.display = 'none'; return; }
        const st = statData();
        if (!st || !st.主角) {
            card.style.display = '';
            card.innerHTML = '<span class="arx-mini">⚠ 未能读取 stat_data.主角（请先签订开局契约或进入有存档的聊天）。</span>';
            meInfo = null;
            return;
        }
        const H = st.主角;
        meInfo = { text: buildMeCard(H), name: (H?.基础信息?.姓名 || '玩家'), tier: H?.等阶 || '普通' };
        card.style.display = '';
        card.innerHTML = renderMeCard(H);
    }

    /* ================== 选手区渲染 ================== */
    function esc(s) { return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }

    function syncCandHighlights(side) {
        const box = poolBox[side];
        if (!box) return;
        const target = mode === 'me' ? 'B' : side;
        const set = new Set(picked[target].map(p => p.n));
        box.querySelectorAll('.arx-cand').forEach(el => {
            el.classList.toggle('sel', set.has(el.dataset.n));
        });
    }

    function renderPicked(side) {
        const box = pickedBox[side];
        box.innerHTML = '';
        const cntEl = side === 'A' ? $('#arx-cntA') : $('#arx-cntB');
        if (cntEl) cntEl.textContent = mode === 'me' && side === 'A' ? (meInfo ? '已就绪' : '未读取') : `${picked[side].length} 人`;
        if (!picked[side].length) {
            box.innerHTML = `<div class="arx-picked-empty">${side === 'A' ? '点击下方候补加入红方' : (mode === 'me' ? '点击下方候补选择要挑战的对手' : '点击下方候补加入蓝方')}</div>`;
            syncCandHighlights(side);
            return;
        }
        picked[side].forEach((p, i) => {
            const d = pdoc.createElement('div');
            d.className = 'arx-pick';
            d.innerHTML = `<b title="${esc(p.n)}">${esc(p.n)}</b><span class="arx-tier ${tierClass(p.tier)}">${esc(p.tier)}</span><span class="arx-x" data-i="${i}" title="移除">✕</span>`;
            d.querySelector('.arx-x').addEventListener('click', () => {
                picked[side].splice(i, 1);
                renderPicked(side);
                updateHint();
                saveState();
            });
            box.appendChild(d);
        });
        syncCandHighlights(side);
    }

    function candHtml(item, selSide) {
        const target = mode === 'me' ? 'B' : selSide;
        const sel = target && picked[target].some(p => p.n === item.n) ? ' sel' : '';
        return `<span class="arx-cand${sel}" data-n="${esc(item.n)}" title="${esc(item.tier + (item.note ? ' · ' + item.note : ''))}">${esc(item.n)}</span>`;
    }

    function renderPool(side) {
        const box = poolBox[side];
        const html = [];
        if (searchResults && searchResults.length) {
            html.push(`<div class="arx-group">🔍 世界书搜索结果（${searchResults.length} 条）</div>`);
            html.push(searchResults.map(it => candHtml(it, side)).join(''));
        }
        for (const g of ROSTER) {
            html.push(`<div class="arx-group">${esc(g.g)}</div>`);
            html.push(g.items.map(it => candHtml(it, side)).join(''));
        }
        box.innerHTML = html.join('');
        box.querySelectorAll('.arx-cand').forEach(el => {
            el.addEventListener('click', () => {
                const n = el.dataset.n;
                const item = findAllRoster().find(x => x.n === n);
                if (!item) return;
                const target = mode === 'me' ? 'B' : side;
                const existIdx = picked[target].findIndex(p => p.n === n);
                if (existIdx >= 0) {
                    picked[target].splice(existIdx, 1);
                } else {
                    picked[target].push({ ...item });
                }
                renderPicked(target);
                updateHint();
                saveState();
            });
        });
    }

    function findAllRoster() {
        const all = [];
        for (const g of ROSTER) all.push(...g.items);
        if (searchResults && searchResults.length) all.push(...searchResults);
        return all;
    }

    function updateHint() {
        const a = mode === 'me' ? (meInfo ? meInfo.name : '（未读到玩家构筑）') : (picked.A.map(p => p.n).join('、') || '（待选红方）');
        const b = picked.B.map(p => p.n).join('、') || (mode === 'me' ? '（待选敌方）' : '（待选蓝方）');
        $('#arx-vsHint').textContent = `${a}  ⚔  ${b}`;
        $('#arx-startBtn').disabled = isBusy || (mode === 'me' ? (!meInfo || !picked.B.length) : !(picked.A.length && picked.B.length));
        $('#arx-startBtn').textContent = mode === 'me' ? '⚔ 应战' : '⚔ 开战';
        $('#arx-analyzeBtn').disabled = isBusy || !meInfo;
        const cntA = $('#arx-cntA');
        if (cntA && mode === 'me') cntA.textContent = meInfo ? '已就绪' : '未读取';
    }

    function renderSideLayout() {
        const isMe = mode === 'me';
        $('#arx-sideATitle').textContent = isMe ? '我方（玩家构筑）' : '红方阵营';
        $('#arx-sideBTitle').textContent = isMe ? '敌方（选择挑战目标）' : '蓝方阵营';
        $('#arx-clrA').style.display = isMe ? 'none' : '';
        pickedBox.A.style.display = isMe ? 'none' : 'flex';
        poolBox.A.style.display = isMe ? 'none' : 'block';
    }

    /* ================== 搜索 / 自定义 ================== */
    async function doSearch() {
        const q = $('#arx-search').value.trim();
        if (!q) { toast('输入关键词再搜索'); return; }
        const entries = await loadWorldbook();
        if (!entries.length) { toast('未能读取世界书', true); return; }
        const hits = entries.filter(e => e.name.includes(q) || (e.content && e.content.slice(0, 400).includes(q))).slice(0, 24);
        if (!hits.length) { toast('无命中条目'); return; }
        searchResults = hits.map(e => ({
            n: (e.name.length > 26 ? e.name.slice(0, 26) + '…' : e.name),
            tier: '世界书',
            src: { type: 'wbraw', kw: e.name },
            fullName: e.name,
        }));
        $('#arx-clearSearchBtn').style.display = '';
        renderPool('A');
        renderPool('B');
        toast(`命中 ${hits.length} 条，点击候补即加入对应方`);
    }

    function clearSearch() {
        searchResults = [];
        $('#arx-search').value = '';
        $('#arx-clearSearchBtn').style.display = 'none';
        renderPool('A');
        renderPool('B');
    }

    function addCustom(side) {
        const d = $('#arx-search').value.trim();
        if (!d) { toast('先在输入框写下敌人/选手描述，再点 ➕ 加入'); return; }
        if (mode === 'me' && side === 'A') side = 'B';
        const item = { n: d.length > 18 ? d.slice(0, 18) + '…' : d, tier: '自定义', src: { type: 'desc', d } };
        picked[side].push(item);
        renderPicked(side);
        updateHint();
        saveState();
        $('#arx-search').value = '';
        toast(`已加入${side === 'A' ? '红方' : (mode === 'me' ? '敌方' : '蓝方')}：${item.n}`);
    }

    /* ================== 选手数据卡收集 ================== */
    async function fighterCards(list, sideLabel) {
        const cards = [];
        for (const p of list) {
            if (p.stats) {
                cards.push(`【${sideLabel}】${p.n} — 内置精准数据卡（严禁篡改或重算以下任何已有数值，直接据此推演战斗）：\n${p.stats}`);
            } else if (p.src?.type === 'wb' || p.src?.type === 'wbraw') {
                const entries = await loadWorldbook();
                const hit = entries.find(e => e.name === (p.fullName || '') || e.name.includes(p.src.kw))
                    || entries.find(e => e.content && e.content.slice(0, 600).includes(p.src.kw));
                let raw = hit ? hit.content : '';
                if (!raw) {
                    const fallback = p.desc || p.note || '按其名与常识生成数据卡';
                    cards.push(`【${sideLabel}】${p.n}（等阶参考: ${p.tier}）— 描述：${fallback}`);
                    continue;
                }
                // 剥离未求值的 EJS 逻辑块 <% ... %>，避免原始 JS 代码干扰大模型读取数值
                const cleaned = raw
                    .replace(/<%[\s\S]*?%>/g, '')
                    .replace(/\n{3,}/g, '\n\n')
                    .trim();
                cards.push(`【${sideLabel}】${p.n}（等阶参考: ${p.tier}${p.lv ? ' · Lv.' + p.lv : ''}）— 世界书条目（若条目已给出 HP/MP/SP/防御/六维/攻击，必须严格采用原数值）：\n${cleaned.slice(0, 3800)}${p.note ? '\n（使用指引：' + p.note + '）' : ''}`);
            } else {
                cards.push(`【${sideLabel}】${p.n}（等阶参考: ${p.tier}）— 描述：${p.src?.d || p.desc || '（无，按名称常识生成）'}`);
            }
        }
        return cards;
    }

    /* ================== LLM 调用（带 __ISURIA_NON_RP__ 防 RP 上下文污染锁） ================== */
    async function llm(userText, opts = {}) {
        const a = { user_input: userText, ordered_prompts: ['user_input'], should_silence: true };
        if (opts.maxTokens) a.max_tokens = opts.maxTokens;
        let r;
        const prevSelf = window.__ISURIA_NON_RP__;
        const prevWin = (win && win !== window) ? win.__ISURIA_NON_RP__ : undefined;
        try {
            window.__ISURIA_NON_RP__ = true;
            if (win && win !== window) win.__ISURIA_NON_RP__ = true;
            r = await generateRaw(a);
        } catch (e) {
            throw new Error('LLM 调用失败: ' + ((e && e.message) || e));
        } finally {
            window.__ISURIA_NON_RP__ = !!prevSelf;
            if (win && win !== window) win.__ISURIA_NON_RP__ = !!prevWin;
        }
        const text = (typeof r === 'string') ? r : (r?.text ?? r?.content ?? String(r ?? ''));
        if (!text || !text.trim()) throw new Error('LLM 返回为空（若开启了独立API/自定义接口请检查其可用性）');
        return text;
    }

    /* ================== 战力分析 ================== */
    async function doAnalyze() {
        if (isBusy) return;
        refreshMeCard();
        if (!meInfo) { toast('未读到玩家构筑，无法分析', true); return; }
        setBusy(true, '战力分析中…', '正在评估构筑定位、属性短板与推荐挑战档位');
        try {
            const t = await llm(
                '【伊瑟利亚竞技场·战力分析】你是伊瑟利亚大陆的战力评估师。基于以下玩家构筑数据，输出战力评估：\n' +
                '①定位与强度一句话总评（含等阶定位）②三项优势 ③两项短板/风险 ④推荐挑战档位（可稳赢的敌人等阶 / 旗鼓相当 / 不应对抗）⑤最多三条提升建议。\n' +
                '要求：分点、每点一行、合计 350 字以内；数值判断遵守位阶表（普通Lv1-4+0/×1.0、超凡+1/×1.2、精英+2/×1.5、史诗+3/×1.8、传说+4/×2.2、神话+5/×2.8）。禁止输出任何标签或变量块。\n\n' +
                '【玩家构筑】\n' + meInfo.text
            );
            lastReportRaw = t.trim();
            lastReportTitle = '⚡ 战力分析 · ' + meInfo.name;
            renderReport([{
                title: lastReportTitle,
                body: lastReportRaw,
                open: true,
            }], { meta: lastReportTitle, canRematch: false });
            switchResultView(true);
        } catch (e) {
            toast((e && e.message) || '分析失败', true);
        } finally { setBusy(false); }
    }

    /* ================== 开战 ================== */
    function buildBattlePrompt(sideAList, sideBList, cardsA, cardsB) {
        const isMe = mode === 'me';
        const nameA = isMe ? (meInfo ? meInfo.name + '（玩家）' : '玩家') : sideAList.map(p => p.n).join('、');
        const nameB = sideBList.map(p => p.n).join('、');
        return `【伊瑟利亚竞技场·场外模拟战斗】
你是伊瑟利亚大陆的战斗推演引擎。这是一场与玩家存档完全无关的竞技场模拟战，由你推演双方全部行动。请严格按以下规则与输出协议执行。

═══ 竞技场铁律 ═══
- 纯场外模拟：禁止输出 <UpdateVariable>、<思维链>、<content>、时空栏等任何卡内格式标签，只允许使用下方规定的三个输出标签。
- 所有掷骰必须写出算式（如 d20(14)+敏捷修正(+2)+位阶加成(+2)=18 vs 防御16 — 命中），禁止凭空宣布命中/失手/伤害。
- 双方均为数据卡驱动的单位，由你按其能力与性格合理推演行动；战斗结果必须由推演自然产生，不得预设偏向。

═══ 战斗轮规则（必须遵守）═══
1. 先攻：每名参战者投 d20+敏捷修正+位阶加成，从高到低行动；每轮每人一回合（移动+1动作+1附赠）。
2. 位阶表（检定加成/伤害倍率）：普通 +0/×1.0、超凡 +1/×1.2、精英 +2/×1.5、史诗 +3/×1.8、传说 +4/×2.2、神话 +5/×2.8。等级换算：普通Lv1-4/超凡5-8/精英9-12/史诗13-16/传说17-20/神话21-25。
3. 属性修正：属性值10-11→+0，每±2 →±1（如18-19→+4）。
4. 命中：d20+属性修正+位阶加成+其他修正 ≥ 目标防御值。自然20=暴击（伤害骰×2），自然1=自动失手。
5. 伤害 = (武器伤害骰+属性修正) × 部位倍率（躯干×1.0/头部×1.5但命中DC+4/四肢×0.8）× 位阶倍率；之后结算目标 弱点×2 / 抗性÷2 / 免疫=0。
6. 资源：武技/奥义耗SP、魔法/神术耗MP、普通攻击免费；HP归0=濒死倒地退出战斗；被拖入必死局（如濒死单位再受致命伤）即死亡。全体一侧无法战斗时战斗立即结束。
7. 机制怪：数据卡带 [机制|名：规程/触发/破解] 的单位，每轮必须核对机制状态（未触发/进行中/已破解/已触发）并在推演中写明；触发条件达成必须严格生效；被破解后永久失效。
8. 完整推演纪律（最高优先级）：从【第1轮】到最后战斗结束，**每一轮都必须输出独立的【第N轮】小节**，每个小节包含每个行动者 1~3 句行动叙事 + 该轮全部关键结算行。严禁"省略/略过/第X~Y轮合并/直接跳到结局/只写关键轮次"等任何形式的跳过；叙事保持紧凑（每轮合计不超过 120 字）以保障完整度。
9. 必须分出胜负：随轮次推进合理提升命中与伤害（破防/机制触发/协力集火），在 12 轮内结束战斗；仅当双方确实完全无法互伤时才允许平局。

═══ 输出协议（严格三段、顺序固定、缺一不可）═══
<构筑推演>
（内嵌思维链一：数据卡整理与战力对比。若选手没有完整数据卡，按其描述与等阶，参照位阶表与同类单位数值现场生成完整数据卡：[名称][等阶][等级][HP|当前|最大][防御值][属性六维][攻击|名|类型|命中修正|伤害骰|特效][能力][机制?][弱点/抗性/免疫?][奥义（史诗级以上必备）][权能（传说级以上必备）]，逐项写明推导理由。随后给出双方战力对比与胜负手分析，以及先攻预估。标签后第一行就是推演正文；本段必须至少 200 字实质内容，禁止输出空标签壳。）
</构筑推演>
<战斗推演>
（内嵌思维链二：逐回合推演。先攻掷骰算式→按行动序逐人推演：行动选择逻辑（基于数据卡能力与当前态势）→每次攻击/施法的掷骰算式与命中判定→伤害计算全过程→HP扣减台账（名：旧值→新值）→机制状态核对。战斗推演的轮次数必须与战报完全一致，一轮都不许省。标签后第一行就是推演正文；本段必须至少 200 字实质内容，禁止输出空标签壳。）
</战斗推演>
<战报>
⚔️竞技场 ${isMe ? '挑战' : '对决'} 我方:[${nameA}] vs 敌方:[${nameB}]
（正式战报：以"【第N轮】"分节；每节 2-5 句生动的战斗叙事 + 结算行。结算行格式（每行一条，| 包裹）：
| 先攻: 名A(值) -> 名B(值) -> ... |
| 掷骰: d20(x)+修正(m)=y vs 防御 z — 命中/失手 |
| 伤害: (骰+修正)×部位×位阶=N（结算弱点/抗性后） |
| 状态变更: 名 HP 旧 -> 新 |
【战果】胜负判定 + 双方存活/倒下名单
【战后简评】1-2 句点评（MVP/转折点/险情））
</战报>

═══ 本场对阵 ═══
我方（红方）：${nameA}
敌方（蓝方）：${nameB}
${isMe ? '（我方玩家的行动同样由你推演，遵守其"战斗方式"倾向与技能配置；玩家构筑来自真实存档，但本场为模拟，放心全力推演。）' : ''}

═══ 选手数据 ═══
${cardsA.join('\n\n')}

${cardsB.join('\n\n')}

现在开始推演，严格按输出协议输出三段。`;
    }

    async function startBattle() {
        if (isBusy) return;
        if (mode === 'me') refreshMeCard();
        if (mode === 'me' && !meInfo) { toast('未读到玩家构筑，无法应战', true); return; }
        if (!picked.B.length) { toast('请先选择敌方选手', true); return; }
        if (mode !== 'me' && !picked.A.length) { toast('红方还没有选手', true); return; }
        const sideAList = mode === 'me' ? [] : picked.A.slice();
        const vsLabel = $('#arx-vsHint').textContent;
        setBusy(true, '战局推演中…', '生成数据卡 → 战力对比 → 逐回合掷骰推演（长战斗约 1~3 分钟）');
        try {
            const cardsA = mode === 'me'
                ? [`【我方】${meInfo.name}（玩家构筑，等阶 ${meInfo.tier}）：\n${meInfo.text}`]
                : await fighterCards(sideAList, '我方/红方');
            const cardsB = await fighterCards(picked.B, mode === 'me' ? '敌方' : '蓝方');
            const prompt = buildBattlePrompt(sideAList, picked.B, cardsA, cardsB);
            const out = await llm(prompt);
            const { buildTxt, simTxt, reportTxt, degraded } = extractArenaSections(out);
            const blocks = [];
            if (buildTxt) blocks.push({ title: '🧬 构筑推演（数据卡生成与战力对比）', body: buildTxt, open: false });
            if (simTxt) blocks.push({ title: '🧠 战斗推演（逐回合掷骰推演）', body: simTxt, open: false });
            blocks.push({ title: '📜 正式战报', raw: reportTxt, open: true });
            if (degraded) toast('模型未严格按三段协议输出，已自动收纳全部内容');
            const key = 'iseria_arena_hist_' + Date.now();
            try {
                localStorage.setItem(key, JSON.stringify({ t: Date.now(), a: vsLabel, build: buildTxt, sim: simTxt, report: reportTxt }));
                pruneHistory();
            } catch (e) {}
            lastReportRaw = reportTxt;
            lastReportTitle = vsLabel;
            renderReport(blocks, { meta: vsLabel, canRematch: true, histKey: key });
            refreshHistory();
            switchResultView(true);
        } catch (e) {
            toast((e && e.message) || '推演失败', true);
        } finally { setBusy(false); }
    }

    function pruneHistory() {
        try {
            const keys = Object.keys(localStorage).filter(k => k.startsWith('iseria_arena_hist_')).sort();
            while (keys.length > 8) localStorage.removeItem(keys.shift());
        } catch (e) {}
    }

    function refreshHistory() {
        const sel = $('#arx-histSel');
        const items = [];
        try {
            for (const k of Object.keys(localStorage)) {
                if (!k.startsWith('iseria_arena_hist_')) continue;
                try { const v = JSON.parse(localStorage.getItem(k)); if (v && typeof v === 'object' && typeof v.t === 'number') items.push({ k, v }); } catch (e) {}
            }
        } catch (e) {}
        items.sort((x, y) => y.v.t - x.v.t);
        sel.innerHTML = `<option value="">📜 历史战报（${items.length}）</option>` + items.map(it => {
            const d = new Date(it.v.t);
            const hh = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
            return `<option value="${it.k}">${hh} ${esc((it.v.a || '').slice(0, 32))}</option>`;
        }).join('');
        sel.value = '';
    }

    function loadHistory(key) {
        try {
            const v = JSON.parse(localStorage.getItem(key) || 'null');
            if (!v || typeof v !== 'object') return;
            const blocks = [];
            if (v.build) blocks.push({ title: '🧬 构筑推演', body: String(v.build).replace(/<\/?构筑推演>/g, '').trim(), open: false });
            if (v.sim) blocks.push({ title: '🧠 战斗推演', body: String(v.sim).replace(/<\/?战斗推演>/g, '').trim(), open: false });
            blocks.push({ title: '📜 正式战报', raw: String(v.report || ''), open: true });
            lastReportRaw = String(v.report || '');
            lastReportTitle = String(v.a || '历史战报');
            renderReport(blocks, { meta: lastReportTitle, canRematch: false, histKey: key });
            $('#arx-histSel').value = ''; // 重置选择，支持再次查看同一条
            switchResultView(true);
        } catch (e) {}
    }

    /* ================== 战报提取与渲染 ================== */
    const ARENA_MIN_SEG = 30;
    function cleanArenaSeg(s) {
        return String(s ?? '')
            .replace(/<\/?(?:构筑推演|战斗推演|战报)>/gi, '')
            .replace(/\[(?:构筑推演|战斗推演|战报)\]/g, '')
            .trim();
    }
    function extractArenaSections(out) {
        const seg = (tag) => {
            const re1 = new RegExp('<' + tag + '>([\\s\\S]*?)</' + tag + '>', 'gi');
            let m;
            while ((m = re1.exec(out))) {
                const c = cleanArenaSeg(m[1]);
                if (c.length >= ARENA_MIN_SEG) return c;
            }
            const re2 = new RegExp('<' + tag + '>([\\s\\S]*?)(?=<(?:构筑推演|战斗推演|战报)>|【(?:构筑推演|战斗推演|战报)】|$)', 'i');
            if ((m = re2.exec(out))) {
                const c = cleanArenaSeg(m[1]);
                if (c.length >= ARENA_MIN_SEG) return c;
            }
            const re3 = new RegExp('【' + tag + '】([\\s\\S]*?)(?=<(?:构筑推演|战斗推演|战报)>|【(?:构筑推演|战斗推演|战报)】|$)', 'i');
            if ((m = re3.exec(out))) {
                const c = cleanArenaSeg(m[1]);
                if (c.length >= ARENA_MIN_SEG) return c;
            }
            return '';
        };
        let buildTxt = seg('构筑推演');
        let simTxt = seg('战斗推演');
        let reportTxt = seg('战报');
        let degraded = false;
        const reportStart = () => {
            let i = out.search(/<战报>|【战报】|\[战报\]/i);
            if (i < 0) i = out.search(/⚔/);
            return i;
        };
        if (!reportTxt) {
            const idx = reportStart();
            reportTxt = cleanArenaSeg(idx >= 0 ? out.slice(idx) : out) || out.trim();
            degraded = true;
        }
        if (!buildTxt || !simTxt) {
            const idx = reportStart();
            const pre = idx > 0 ? cleanArenaSeg(out.slice(0, idx)) : '';
            if (pre) {
                const note = '\n（注：模型未严格按协议分段，以上为战报前的全部推演内容）';
                if (!buildTxt) buildTxt = pre + note;
                if (!simTxt) simTxt = pre + note;
                degraded = true;
            }
        }
        return { buildTxt, simTxt, reportTxt, degraded };
    }

    function renderReportRow(line) {
        const isCrit = /暴击|大成功|自然20|致命/.test(line);
        const cls = isCrit ? ' arx-crit' : (/状态变更/.test(line) ? ' arx-hp' : (/掷骰|伤害/.test(line) ? ' arx-dice' : ''));
        return `<span class="arx-row${cls}">${esc(line.trim())}</span>`;
    }

    function renderReportBody(report) {
        const lines = String(report || '').split('\n');
        const out = [];
        for (const raw of lines) {
            const line = raw.trim();
            if (!line) continue;
            if (/^⚔/.test(line)) { out.push(`<div class="arx-head">${esc(line)}</div>`); continue; }
            if (/^【第.+轮】/.test(line)) { out.push(`<div class="arx-round">${esc(line)}</div>`); continue; }
            if (/^【战果】/.test(line)) { out.push(`<div class="arx-verdict">🏆 ${esc(line.replace(/^【战果】/, '').trim())}</div>`); continue; }
            if (/^【战后简评】/.test(line)) { out.push(`<div class="arx-tail">${esc(line)}</div>`); continue; }
            if (/^\|.*\|\s*$/.test(line)) { out.push(renderReportRow(line)); continue; }
            if (/^【.+】$/.test(line)) { out.push(`<div class="arx-round">${esc(line)}</div>`); continue; }
            out.push(`<div class="arx-para">${esc(line)}</div>`);
        }
        return out.join('');
    }

    function renderReport(blocks, opts = {}) {
        const box = $('#arx-result');
        box.innerHTML = '';

        // 战报顶部快捷操作条
        const bar = pdoc.createElement('div');
        bar.className = 'arx-res-actions';
        bar.innerHTML = `<span class="arx-res-meta">${esc(opts.meta || '推演结果')}</span>` +
            `<button class="arx-btn arx-ghost" id="arx-copyBtn">📋 复制战报</button>` +
            (opts.canRematch ? `<button class="arx-btn arx-danger" id="arx-rematchBtn">⚔ 再战一局</button>` : '') +
            (opts.histKey ? `<button class="arx-btn arx-ghost" id="arx-delHistBtn">🗑 删除记录</button>` : '');
        box.appendChild(bar);

        bar.querySelector('#arx-copyBtn').addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(lastReportRaw || '');
                toast('战报已复制到剪贴板');
            } catch (e) {
                toast('剪贴板不可用，请手动选中复制', true);
            }
        });
        const rematchBtn = bar.querySelector('#arx-rematchBtn');
        if (rematchBtn) rematchBtn.addEventListener('click', () => startBattle());
        const delBtn = bar.querySelector('#arx-delHistBtn');
        if (delBtn) delBtn.addEventListener('click', () => {
            try { localStorage.removeItem(opts.histKey); } catch (e) {}
            refreshHistory();
            switchResultView(false);
            toast('已删除该条战报记录');
        });

        for (const b of blocks) {
            const co = pdoc.createElement('div');
            co.className = 'arx-co' + (b.open ? ' open' : '');
            co.innerHTML = `<div class="arx-co-h"><span class="arx-arrow">▼</span><span>${esc(b.title)}</span></div><div class="arx-co-b"></div>`;
            const body = co.querySelector('.arx-co-b');
            if (b.raw != null) { body.id = 'arx-report'; body.innerHTML = renderReportBody(b.raw); }
            else body.textContent = b.body || '';
            co.querySelector('.arx-co-h').addEventListener('click', () => co.classList.toggle('open'));
            box.appendChild(co);
        }
        box.scrollTop = 0;
    }

    function switchResultView(showResultView) {
        $('#arx-setup').style.display = showResultView ? 'none' : '';
        $('#arx-result').style.display = showResultView ? 'flex' : 'none';
        $('#arx-backBtn').style.display = showResultView ? '' : 'none';
    }

    /* ================== 模式切换 ================== */
    function setMode(m) {
        mode = m;
        $('#arx-tabDuel').classList.toggle('cur', m === 'duel');
        $('#arx-tabMe').classList.toggle('cur', m === 'me');
        $('#arx-analyzeBtn').style.display = m === 'me' ? '' : 'none';
        $('#arx-customA').style.display = m === 'me' ? 'none' : '';
        $('#arx-customB').textContent = m === 'me' ? '➕ 敌方' : '➕ 蓝方';
        $('#arx-customB').title = m === 'me' ? '把输入框的文字作为自定义敌人加入敌方' : '把输入框的文字作为自定义选手加入蓝方';
        renderSideLayout();
        refreshMeCard();
        renderPicked('A');
        renderPicked('B');
        renderPool('A');
        renderPool('B');
        updateHint();
        saveState();
        switchResultView(false);
    }

    /* ================== 忙碌遮罩 ================== */
    function setBusy(on, t, s) {
        isBusy = !!on;
        $('#arx-busy').classList.toggle('show', isBusy);
        if (t) $('#arxBusyT').textContent = t;
        if (s) $('#arxBusyS').textContent = s;
        updateHint();
    }

    /* ================== 悬浮窗开关 / 拖动 ================== */
    function toggle(force) {
        const show = force !== undefined ? force : ov.style.display === 'none';
        if (show) {
            ov.classList.remove('dragging');
            ov.style.left = ''; ov.style.top = ''; ov.style.transform = '';
            ov.style.display = 'flex';
            if (mode === 'me') { refreshMeCard(); updateHint(); }
            refreshHistory();
        } else {
            ov.style.display = 'none';
        }
    }

    let _fabDrag = false, _fabMoved = false, _fabX = 0, _fabY = 0, _fabOX = 0, _fabOY = 0, _fabMovedAt = 0;
    fab.addEventListener('pointerdown', e => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        _fabDrag = true; _fabMoved = false;
        const r = fab.getBoundingClientRect();
        if (fab.style.margin !== '0') { fab.style.left = r.left + 'px'; fab.style.top = r.top + 'px'; fab.style.margin = '0'; }
        _fabOX = e.clientX - r.left; _fabOY = e.clientY - r.top;
        _fabX = e.clientX; _fabY = e.clientY;
        try { fab.setPointerCapture(e.pointerId); } catch (err) {}
    });
    fab.addEventListener('pointermove', e => {
        if (!_fabDrag) return;
        if (!_fabMoved && Math.abs(e.clientX - _fabX) + Math.abs(e.clientY - _fabY) < 5) return;
        _fabMoved = true;
        fab.classList.add('dragging');
        fab.style.left = (e.clientX - _fabOX) + 'px';
        fab.style.top = (e.clientY - _fabOY) + 'px';
        fab.style.right = 'auto'; fab.style.bottom = 'auto';
        _fabX = e.clientX; _fabY = e.clientY;
    });
    function fabDragEnd() {
        if (!_fabDrag) return;
        fab.classList.remove('dragging');
        if (_fabMoved) {
            _fabMovedAt = Date.now();
            try {
                const r = fab.getBoundingClientRect();
                const fl = Math.min(pdoc.documentElement.clientWidth - 48, Math.max(0, r.left));
                const ft = Math.min(pdoc.documentElement.clientHeight - 48, Math.max(0, r.top));
                fab.style.margin = '0'; fab.style.left = fl + 'px'; fab.style.top = ft + 'px';
                localStorage.setItem('iseria_arena_fab_pos', JSON.stringify({ left: Math.round(fl), top: Math.round(ft) }));
            } catch (e) {}
        }
        _fabDrag = false;
    }
    fab.addEventListener('pointerup', fabDragEnd);
    fab.addEventListener('pointercancel', fabDragEnd);
    pdoc.addEventListener('pointerup', fabDragEnd);
    fab.addEventListener('click', () => {
        if (Date.now() - _fabMovedAt < 400) return;
        toggle();
    });

    const topbar = $('#arx-topbar');
    let _winArmed = false, _winMoving = false, _wmx = 0, _wmy = 0, _winPid = null;
    topbar.addEventListener('pointerdown', e => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        if (e.target.closest('#arx-closebtn, button, input, select')) return;
        if (pdoc.documentElement.clientWidth <= 786) return;
        _winArmed = true; _winMoving = false;
        _wmx = e.clientX; _wmy = e.clientY;
        _winPid = e.pointerId;
        try { topbar.setPointerCapture(e.pointerId); } catch (err) {}
    });
    topbar.addEventListener('pointermove', e => {
        if (!_winArmed || e.pointerId !== _winPid) return;
        const dx = e.clientX - _wmx, dy = e.clientY - _wmy;
        if (!_winMoving) {
            if (Math.abs(dx) + Math.abs(dy) < 6) return;
            _winMoving = true;
            const r0 = ov.getBoundingClientRect();
            ov.style.left = r0.left + 'px'; ov.style.top = r0.top + 'px';
            ov.style.transform = 'none';
            ov.classList.add('dragging');
        }
        const r = ov.getBoundingClientRect();
        const vw = pdoc.documentElement.clientWidth, vh = pdoc.documentElement.clientHeight;
        ov.style.left = Math.min(vw - 180, Math.max(180 - r.width, r.left + dx)) + 'px';
        ov.style.top = Math.min(vh - 50, Math.max(0, r.top + dy)) + 'px';
        _wmx = e.clientX; _wmy = e.clientY;
        e.preventDefault();
    });
    function winDragEnd(e) {
        if (!_winArmed) return;
        if (e && e.pointerId != null && e.pointerId !== _winPid) return;
        _winArmed = false; _winMoving = false; _winPid = null;
        try { if (e && e.pointerId != null) topbar.releasePointerCapture(e.pointerId); } catch (err) {}
    }
    topbar.addEventListener('pointerup', winDragEnd);
    topbar.addEventListener('pointercancel', winDragEnd);
    pdoc.addEventListener('pointerup', winDragEnd);

    /* ================== 接线 & 初始化 ================== */
    $('#arx-closebtn').addEventListener('click', () => toggle(false));
    pdoc.addEventListener('keydown', e => { if (e.key === 'Escape' && ov.style.display !== 'none') toggle(false); });
    $('#arx-tabDuel').addEventListener('click', () => setMode('duel'));
    $('#arx-tabMe').addEventListener('click', () => setMode('me'));
    $('#arx-clrA').addEventListener('click', () => { picked.A = []; renderPicked('A'); updateHint(); saveState(); });
    $('#arx-clrB').addEventListener('click', () => { picked.B = []; renderPicked('B'); updateHint(); saveState(); });
    $('#arx-searchBtn').addEventListener('click', () => doSearch());
    $('#arx-clearSearchBtn').addEventListener('click', () => clearSearch());
    $('#arx-customA').addEventListener('click', () => addCustom('A'));
    $('#arx-customB').addEventListener('click', () => addCustom('B'));
    $('#arx-search').addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
    $('#arx-analyzeBtn').addEventListener('click', doAnalyze);
    $('#arx-startBtn').addEventListener('click', startBattle);
    $('#arx-backBtn').addEventListener('click', () => switchResultView(false));
    $('#arx-histSel').addEventListener('change', e => { if (e.target.value) loadHistory(e.target.value); });

    // 恢复上次配置（含已选内置选手）
    try {
        const last = JSON.parse(localStorage.getItem('iseria_arena_last') || 'null');
        if (last) {
            const rosterAll = findAllRoster();
            if (Array.isArray(last.a)) {
                last.a.forEach(nm => { const it = rosterAll.find(x => x.n === nm); if (it) picked.A.push({ ...it }); });
            }
            if (Array.isArray(last.b)) {
                last.b.forEach(nm => { const it = rosterAll.find(x => x.n === nm); if (it) picked.B.push({ ...it }); });
            }
            if (last.mode === 'me' || last.mode === 'duel') mode = last.mode;
        }
    } catch (e) {}

    setMode(mode);
    refreshHistory();
    console.info('[伊瑟利亚外链脚本] PVE竞技场 v2.0 加载完成');
})();
