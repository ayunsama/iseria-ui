// @ts-nocheck
// 伊瑟利亚大陆 3.9 · PVE 竞技场与蒙特卡洛模拟器全量世界书数据库（自动生成，严禁手改）
// 实体总数: 191（角色 115 / BOSS与魔王 41 / 常规魔兽 27）| 装备 16 | 技能 15
(function (root) {
  'use strict';
  const DB = {"version":"3.9-pve-v3","generatedAt":"2026-12-10","stats":{"totalEntities":191,"bossCount":41,"beastCount":27,"charCount":115,"equipCount":16,"skillCount":15},"roster":[{"id":"post_char_神龙候选","name":"科里维坦·库尔德（命格觉醒）","group":"当代四传奇","sideHint":"hero","race":"远古真龙","title":"四传奇之一·神龙","faction":"无","rank":"传说","lv":20,"hp":485,"mp":180,"sp":200,"def":30,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":30,"敏捷":18,"体质":30,"智力":16,"感知":20,"魅力":14},"attacks":[{"name":"歼星龙爪","type":"近战/力量","attr":"智力","hit":17,"dice":"4d10+10+3d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"无视非魔法抗性","role":"attack"},{"name":"绝对零度龙息","type":"特殊","attr":"智力","hit":14,"dice":"12d10","cost":{},"hits":1,"aoe":2,"auto":true,"elem":"ice","isHeal":false,"healDice":"","eff":"锥形120尺，体质豁免DC25，未通过则被永久冰封，消耗龙息能量20","role":"attack"},{"name":"冰川陨落","type":"特殊","attr":"智力","hit":17,"dice":"8d12","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"ice","isHeal":false,"healDice":"","eff":"范围30尺，召唤巨大冰锥砸击，消耗龙息能量15","role":"attack"},{"name":"冰川吐息·广域","type":"特殊","attr":"敏捷","hit":14,"dice":"4d8","cost":{},"hits":1,"aoe":2,"auto":true,"elem":"ice","isHeal":false,"healDice":"","eff":"锥形150尺，敏捷豁免DC20，失败则被冰冻2轮，消耗龙息能量20","role":"attack"},{"name":"极寒吐息·持续","type":"特殊","attr":"智力","hit":14,"dice":"2d10","cost":{},"hits":1,"aoe":2,"auto":true,"elem":"ice","isHeal":false,"healDice":"","eff":"锥形60尺，持续3轮，每轮起始时受2d10冰冻伤害，消耗龙息能量30","role":"attack"}],"abilities":["神龙命格·龙脉刻印: 免疫心智类负面状态，免疫寒冷伤害，受到的所有物理伤害减半","龙威: 进入战斗时，半径100尺内所有非传说级生物需通过意志豁免DC22，否则陷入恐惧状态3轮","永冻之躯: 常驻寒冷光环，周围30尺内敌方移速减半","远古记忆: 科里维坦可以感知半径200尺内所有龙类遗迹、龙血残留与寒铁矿脉的位置","真龙形态: 化为体长三十米的蓝白色远古巨龙，全属性+4，飞行速度120尺，所有吐息消耗减半，持续至战斗结束或主动解除"],"ougis":[],"powers":["永冻领域·神龙降临: 展开半径100尺极寒领域，每轮造成18点冰冻真伤并压制敌方防御与命中"],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[{"tier":"blessing","name":"神龙命格·龙脉刻印","effectType":"control_immune","value":1,"value2":0,"desc":"免疫心智类负面状态与常规控制"},{"tier":"blessing","name":"神龙鳞甲·减伤","effectType":"dmg_reduce","value":35,"value2":0,"desc":"远古真龙之躯与物理减半（综合减伤35%）"},{"tier":"power","name":"永冻领域·神龙降临","effectType":"true_dmg_aura","value":18,"value2":0,"desc":"半径100尺永冻领域，每轮初对敌方全体造成18点极寒真伤"},{"tier":"power","name":"永冻威压","effectType":"debuff_aura","value":2,"value2":2,"desc":"永冻之躯与龙威压制敌方防御-2、命中-2"}],"equips":[{"slot":"双手","name":"远古龙爪·极寒龙牙","effect":"传说原生武装·无视非魔法抗性（已计入面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"蓝白真龙逆鳞","effect":"传说原生龙鳞·防御30、寒冰免疫（已计入面板）","bonus":{},"alreadyApplied":true}]},{"id":"post_char_魔女候选","name":"莉莉丝·诺恩（命格觉醒）","group":"当代四传奇","sideHint":"hero","race":"人类","title":"四传奇之一·魔女","faction":"无","rank":"传说","lv":20,"hp":320,"mp":250,"sp":45,"def":22,"init":6,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":20,"体质":16,"智力":30,"感知":18,"魅力":24},"attacks":[{"name":"湮灭法则·万物剥离","type":"魔法","attr":"智力","hit":18,"dice":"10d10+6d8","cost":{},"hits":3,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"无视魔法抗性，命中后剥离目标当前1/5的HP上限（可叠加3次）","role":"attack"},{"name":"深渊具象·黑荆棘王座","type":"魔法","attr":"智力","hit":18,"dice":"8d12","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"earth","isHeal":false,"healDice":"","eff":"范围60尺，地形变为禁忌领域，区域内活物每轮体质豁免DC25，失败则被抽血","role":"attack"},{"name":"亡者军团·唤醒","type":"魔法","attr":"智力","hit":14,"dice":"4d10+8","cost":{"MP":30},"hits":1,"aoe":2,"auto":true,"elem":"phys","isHeal":false,"healDice":"","eff":"MP30，范围内每有一具尸体，召唤一名亡灵战士，持续至战斗结束；亡灵战士数量上限=智力修正","role":"summon","summon":{"name":"深渊亡灵骑士","rank":"精英","hp":95,"def":16,"dice":"3d8+6","hit":10,"role":"attacker","elem":"dark","triggerMode":"every_n","triggerRound":2,"count":2,"maxActive":4,"duration":5}},{"name":"灵魂尖啸","type":"魔法","attr":"智力","hit":18,"dice":"6d10","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"R60尺锥形，意志豁免DC24，失败则陷入混乱2轮","role":"attack"},{"name":"骸骨囚笼","type":"魔法","attr":"智力","hit":14,"dice":"1d8+2","cost":{"MP":15},"hits":1,"aoe":1,"auto":true,"elem":"earth","isHeal":false,"healDice":"","eff":"MP15，R30尺单体，从地面升起骸骨囚笼束缚目标，力量豁免DC24，失败则被困2轮","role":"attack"},{"name":"死亡之拥","type":"魔法","attr":"智力","hit":18,"dice":"8d8","cost":{"MP":20},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"MP20，接触或R30尺，命中后目标体质豁免DC23，失败则每轮受4d8暗蚀伤害（持续3轮，可重复豁免）","role":"attack"}],"abilities":["魔女命格·异端刻印: 所有死灵系与禁忌魔法无视消耗；对圣光系伤害抗性提升至50%；受到的所有非圣光魔法伤害减免70%","暗影巡游: 在阴影中移动速度翻倍，不会被任何预言系法术追踪定位。不主动攻击时，被视为“不存在于该区域”","死亡亲和: 莉莉丝可以感知半径200尺内所有尸体与亡灵的位置与状态","异端回响: 进入战斗时，半径100尺内所有低于精英级的生物需通过意志豁免DC20，否则陷入恐惧状态2轮；所有施法者施法消耗翻倍"],"ougis":[],"powers":["深渊领域·魔女王座: 展开半径50尺禁忌黑荆棘领域，每轮抽取敌方生机造成16点暗蚀真伤并吸血20%"],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[{"tier":"blessing","name":"魔女命格·异端刻印","effectType":"dmg_reduce","value":35,"value2":0,"desc":"非圣光魔法减免70%（综合抗性减伤35%）"},{"tier":"blessing","name":"禁忌反噬抗性","effectType":"control_immune","value":1,"value2":0,"desc":"免疫精神控制、诅咒与混乱"},{"tier":"power","name":"深渊领域·魔女王座","effectType":"true_dmg_aura","value":16,"value2":0,"desc":"黑荆棘禁忌领域，每轮初造成16点暗蚀真伤"},{"tier":"power","name":"深渊抽血","effectType":"lifesteal","value":20,"value2":0,"desc":"禁忌术式汲取20%伤害转化为自身生命"}],"equips":[{"slot":"双手","name":"黑荆棘禁忌法杖","effect":"传说制式·死灵与禁忌魔法无视消耗（已计入面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"异端暗影长袍","effect":"传说制式·防御22、阴影巡游（已计入面板）","bonus":{},"alreadyApplied":true}]},{"id":"post_char_贤者候选","name":"伊利亚·艾尔诺尔（命格觉醒）","group":"当代四传奇","sideHint":"hero","race":"半精灵","title":"四传奇之一·贤者","faction":"无（脱离时钟塔束缚）","rank":"传说","lv":20,"hp":210,"mp":300,"sp":0,"def":18,"init":5,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":18,"体质":14,"智力":32,"感知":20,"魅力":16},"attacks":[{"name":"真理显现·六芒星碎绝","type":"魔法","attr":"智力","hit":20,"dice":"12d10","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"无视元素抗性与免疫，范围120尺","role":"attack"},{"name":"法则篡改·重力坍缩","type":"魔法","attr":"智力","hit":20,"dice":"8d12","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"单体，体质豁免DC26，失败则即死","role":"attack"},{"name":"法则编制·绝对领域","type":"魔法","attr":"智力","hit":14,"dice":"1d8+2","cost":{},"hits":1,"aoe":2,"auto":true,"elem":"phys","isHeal":false,"healDice":"","eff":"每场战斗1次，半径50尺内友方单次受击不超过最大HP的25%","role":"attack"},{"name":"万象重构·空间折叠","type":"魔法","attr":"智力","hit":20,"dice":"6d10","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"无消耗，将目标区域的空间折叠，使敌人位移或攻击偏移","role":"attack"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"abilities":["贤者命格·真理刻印: 所有魔法无视MP消耗、无咏唱延迟；每轮可利用附赠动作和自由行动额外释放两次任意等阶的魔法","万象解析: 受到魔法攻击时自动解析其术式结构，使该次伤害减免75%；同类魔法再次命中时，解析时间缩短至1轮，减免提升至85%","贤者之盾: 每轮开始自动生成一层可吸收100点伤害的魔力护盾","燃寿者: 每次全力展开万象真理领域，实际生理年龄跃升五年"],"ougis":[],"powers":["万象真理·贤者领域: 每轮额外瞬发1次魔法，自动生成100点贤者之盾，且绝对领域限制单次受击不超过最大HP的25%"],"mechanics":[],"tactic":"support","laws":[],"specialRules":[{"tier":"blessing","name":"贤者命格·真理刻印","effectType":"extra_actions","value":1,"value2":0,"desc":"无咏唱完美回路，每轮额外瞬发执行1次完整魔法行动"},{"tier":"power","name":"贤者之盾","effectType":"shield_regen","value":100,"value2":0,"desc":"每轮初自动生成100点魔力吸收护盾"},{"tier":"blessing","name":"万象解析","effectType":"dmg_reduce","value":45,"value2":0,"desc":"自动解析外来术式与攻势，减免45%伤害"},{"tier":"law","name":"法则编制·绝对领域","effectType":"dmg_cap_pct","value":25,"value2":0,"desc":"绝对领域内单次受击伤害不超过最大HP的25%"}],"equips":[{"slot":"双手","name":"六芒星律·真理法杖","effect":"传说制式·全系无咏唱瞬发（已计入面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"时钟塔大贤者礼袍","effect":"传说制式·防御18、魔力护盾共鸣（已计入面板）","bonus":{},"alreadyApplied":true}]},{"id":"post_char_勇者候选","name":"艾莉卡·冯·艾森（命格觉醒）","group":"当代四传奇","sideHint":"hero","race":"人类","title":"当代勇者 / 帝国魔导兵团第一师团长","faction":"奥尔德南帝国","rank":"传说","lv":19,"hp":313,"mp":0,"sp":120,"def":21,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":24,"敏捷":18,"体质":20,"智力":12,"感知":14,"魅力":16},"attacks":[{"name":"斩舰巨剑","type":"近战/力量","attr":"力量","hit":16,"dice":"3d10+12","cost":{},"hits":2,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"暴击范围18-20，无视目标护甲；每轮可连斩同一目标2次或横扫至多2名近战目标","role":"attack"},{"name":"战神之怒","type":"武技","attr":"力量","hit":16,"dice":"4d10+7","cost":{"SP":3},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP3，附带击退效果","role":"attack"},{"name":"帝国剑术·断钢","type":"武技","attr":"力量","hit":16,"dice":"5d8+7","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP4，摧毁目标非附魔防具","role":"attack"},{"name":"魔导过载·歼灭","type":"武技","attr":"力量","hit":16,"dice":"6d10+7","cost":{"SP":5},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP5，使用后下一轮无法移动","role":"attack"},{"name":"战意汲取","type":"被动","attr":"力量","hit":14,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"}],"abilities":["勇者命格·本源刻印: 对魔兽类敌人伤害额外+2d6；武技系SP消耗减半；常态近战可连斩2次或横扫2名近战目标","战神眷顾: HP低于50%时，力量检定优势，近战伤害+1d8","战略威压: 入场时等级低于12的敌对目标需通过意志豁免DC16，否则陷入恐惧","勇者之躯: 受到的所有非物理伤害减免30%","战神领域: 半径30尺内，敌方施法者每次施法需通过意志豁免DC18，失败则施法消耗翻倍"],"ougis":[],"powers":["勇者权能·不屈: 每日1次，HP归零时自动恢复至50%最大HP，并获得1轮完全无敌及额外完整回合","本源试炼(代价): 每晋升一个位阶触发一次强制试炼，对手为高于自身2级的单独敌人。败北则失去本次晋升的属性点"],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[{"tier":"power","name":"勇者权能·不屈","effectType":"revive","value":1,"value2":50,"invulnTurns":1,"extraTurn":true,"desc":"每日1次，HP归零时自动恢复至50%最大HP，并获得1轮完全无敌及额外完整回合"},{"tier":"blessing","name":"勇者之躯","effectType":"dmg_reduce","value":30,"value2":0,"desc":"受到的所有非物理伤害减免30%"},{"tier":"blessing","name":"勇者命格·斩舰暴击","effectType":"crit_boost","value":18,"value2":0,"desc":"斩舰巨剑暴击范围扩大至 18-20"}],"equips":[{"slot":"双手","name":"漆黑斩舰巨剑","effect":"传说制式·暴击18-20、无视目标护甲（已计入面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"帝国暗红附魔板甲","effect":"传说制式·防御21、非物理减伤（已计入面板）","bonus":{},"alreadyApplied":true}]},{"id":"pre_char_勇者候选","name":"艾莉卡·冯·艾森（未觉醒）","group":"当代四传奇","sideHint":"hero","race":"人类","title":"帝国魔导兵团第一师团长 / 勇者候选","faction":"奥尔德南帝国","rank":"史诗","lv":16,"hp":185,"mp":0,"sp":85,"def":21,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":24,"敏捷":18,"体质":20,"智力":12,"感知":14,"魅力":16},"attacks":[{"name":"斩舰巨剑","type":"近战/力量","attr":"力量","hit":13,"dice":"3d8+7","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"无视目标护甲","role":"attack"},{"name":"战神之怒","type":"武技","attr":"力量","hit":13,"dice":"4d10+7","cost":{"SP":5},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP5，附带击退效果","role":"attack"},{"name":"帝国剑术·断钢","type":"武技","attr":"力量","hit":13,"dice":"5d8+7","cost":{"SP":8},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP8，命中后摧毁目标非附魔武器或防具","role":"attack"},{"name":"魔导过载·歼灭","type":"武技","attr":"力量","hit":13,"dice":"6d10+7","cost":{"SP":10},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP10，使用后下一轮无法移动","role":"attack"},{"name":"✦奥义·奥义·终焉斩舰","type":"奥义大招","attr":"智力","hit":14,"dice":"10d10","cost":{"SP":25},"hits":1,"aoe":1,"auto":true,"elem":"wind","isHeal":false,"isUltimate":true,"eff":"奥义·终焉斩舰: 消耗全部剩余SP，蓄力1轮后将斗气尽数灌入巨剑发动贯穿斩：造成10d10+力量修正力场伤害，无视一切护甲与魔法抗性；命中后目标体质豁免DC20","role":"attack"}],"abilities":["勇者潜能: 每日一次，HP归零时自动恢复至1HP并解除所有负面状态。","战神眷顾: HP低于一半时，力量检定获得优势，近战伤害增加1d8。","战略威压: 入场时等级低于12的敌对目标需通过感知DC16豁免，否则陷入恐惧。"],"ougis":["奥义·终焉斩舰: 消耗全部剩余SP，蓄力1轮后将斗气尽数灌入巨剑发动贯穿斩：造成10d10+力量修正力场伤害，无视一切护甲与魔法抗性；命中后目标体质豁免DC20，失败则身负「斩舰烙印」3轮（期间受到的物理伤害+50%）。每场战斗限1次，使用后肌肉撕裂，力量-4持续2轮。"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"帝国斩舰巨剑","effect":"史诗制式·无视目标护甲（已计入面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"帝国暗红附魔铠甲","effect":"史诗制式·防御21（已计入面板）","bonus":{},"alreadyApplied":true}]},{"id":"pre_char_神龙候选","name":"科里维坦·库尔德（未觉醒）","group":"当代四传奇","sideHint":"hero","race":"龙裔","title":"隐居者 / 神龙候选","faction":"尼弗海姆","rank":"史诗","lv":16,"hp":224,"mp":40,"sp":110,"def":20,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":26,"敏捷":12,"体质":28,"智力":14,"感知":16,"魅力":10},"attacks":[{"name":"龙拳","type":"近战/力量","attr":"智力","hit":14,"dice":"3d8+8+2d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"ice","isHeal":false,"healDice":"","eff":"徒手攻击，自带冰属性","role":"attack"},{"name":"真·冰息","type":"特殊","attr":"敏捷","hit":11,"dice":"8d8","cost":{},"hits":3,"aoe":2,"auto":true,"elem":"ice","isHeal":false,"healDice":"","eff":"锥形60尺，敏捷豁免DC22减半，每日三次","role":"attack"},{"name":"龙尾横扫","type":"近战/力量","attr":"力量","hit":14,"dice":"2d10+8","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"命中所有相邻目标","role":"attack"},{"name":"✦奥义·奥义·古龙残响","type":"奥义大招","attr":"智力","hit":14,"dice":"7d10","cost":{"MP":15},"hits":1,"aoe":2,"auto":true,"elem":"ice","isHeal":false,"isUltimate":true,"eff":"奥义·古龙残响: 消耗SP70与MP30，远古龙血完全沸腾，3轮内变身古龙半身（龙鳞全覆盖、力量+8、体质+8、体型增大）：期间每轮可发动一次残响龙息（7d10","role":"attack"}],"abilities":["龙血觉醒: 可进入半龙形态，体型增大，力量和体质额外+4。","极寒领域: 周围15尺内非冰属性生物行动迟缓（移速-10尺）。"],"ougis":["奥义·古龙残响: 消耗SP70与MP30，远古龙血完全沸腾，3轮内变身古龙半身（龙鳞全覆盖、力量+8、体质+8、体型增大）：期间每轮可发动一次残响龙息（7d10冰冻，锥形80尺，体质豁免DC22减半），近战攻击附带3d8冰冻。每场战斗限1次，结束后返祖反噬，全身龙鳞剥落出血，全属性-4直至长休。"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"龙拳","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御20（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"pre_char_魔女候选","name":"莉莉丝·诺恩（未觉醒）","group":"当代四传奇","sideHint":"hero","race":"人类","title":"异端法师 / 魔女候选","faction":"无（被全大陆教会通缉）","rank":"史诗","lv":16,"hp":115,"mp":160,"sp":25,"def":16,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":18,"体质":12,"智力":28,"感知":14,"魅力":22},"attacks":[{"name":"灵魂剥离","type":"魔法","attr":"智力","hit":15,"dice":"8d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"射程60尺，命中后目标需进行感知豁免DC21，失败则最大HP上限永久扣除等同于伤害值的数值","role":"attack"},{"name":"绝望诅咒","type":"魔法","attr":"智力","hit":11,"dice":"3d10+6","cost":{},"hits":3,"aoe":1,"auto":true,"elem":"phys","isHeal":false,"healDice":"","eff":"单体目标，持续削弱全属性，每轮判定一次智力豁免DC21，连续失败三次则陷入无法行动的崩溃状态","role":"attack"},{"name":"✦奥义·奥义·禁咒·魂之归还","type":"奥义大招","attr":"智力","hit":14,"dice":"8d10","cost":{"MP":35},"hits":1,"aoe":1,"auto":true,"elem":"dark","isHeal":false,"isUltimate":true,"eff":"奥义·禁咒·魂之归还: 消耗MP100与自身20点HP上限（长休方可恢复），指定R60尺内至多4个目标，每个目标需通过意志豁免DC22，失败则灵魂被部分剥离——","role":"attack"}],"abilities":["阴影穿梭: 可以自由融入任何物理阴影中进行瞬间移动（距离120尺内），消耗MP3。","禁忌反噬抗性: 长期浸淫禁忌术式，对所有精神类攻击、即死魔法和诅咒免疫，但受到圣光系伤害时额外增加50%。"],"ougis":["奥义·禁咒·魂之归还: 消耗MP100与自身20点HP上限（长休方可恢复），指定R60尺内至多4个目标，每个目标需通过意志豁免DC22，失败则灵魂被部分剥离——受8d10暗耀伤害且全属性-4（持续至战斗结束），HP低于30%的目标直接陷入濒死。每场战斗限1次，使用后反噬涌来：受到30点不可减免伤害且施法消耗+50%持续1日。"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"灵魂剥离","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗附魔法袍","effect":"史诗制式防具·防御16（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"pre_char_贤者候选","name":"伊利亚·艾尔诺尔（未觉醒）","group":"当代四传奇","sideHint":"hero","race":"半精灵","title":"时钟塔特级学徒 / 大贤者候选","faction":"时钟塔","rank":"史诗","lv":14,"hp":75,"mp":210,"sp":0,"def":13,"init":5,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":16,"体质":12,"智力":28,"感知":16,"魅力":14},"attacks":[{"name":"六芒星爆","type":"魔法","attr":"智力","hit":14,"dice":"6d8","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"ice","isHeal":false,"healDice":"","eff":"暴击范围19-20；命中后目标需体质豁免DC19，否则陷入燃烧、冰冻或麻痹状态之一","role":"attack"},{"name":"重力阵列·瞬","type":"魔法","attr":"智力","hit":14,"dice":"4d10","cost":{"MP":2},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"范围30尺，范围内目标移动速度减半且无法飞行，消耗MP2","role":"attack"},{"name":"元素连弹·速","type":"魔法","attr":"敏捷","hit":14,"dice":"4d6","cost":{"MP":1},"hits":3,"aoe":1,"auto":false,"elem":"fire","isHeal":false,"healDice":"","eff":"一轮内可连续释放三次，每次随机切换火/水/风/土属性，消耗MP1","role":"attack"},{"name":"真理之眼·窥破（新增）","type":"魔法","attr":"智力","hit":11,"dice":"1d8+2","cost":{"MP":2},"hits":1,"aoe":2,"auto":true,"elem":"phys","isHeal":false,"healDice":"","eff":"消耗MP2，洞察目标身上的所有增益/减益状态、剩余MP/SP、弱点抗性，持续1轮；无咏唱，可自由动作释放","role":"attack"},{"name":"✦奥义·奥义·六芒星律","type":"奥义大招","attr":"智力","hit":14,"dice":"6d8","cost":{"MP":35},"hits":1,"aoe":1,"auto":true,"elem":"fire","isHeal":false,"isUltimate":true,"eff":"奥义·六芒星律: 消耗MP120，完美回路的禁忌用法：六系元素术式同时构筑同时释放，以自身为中心R40尺展开星律领域持续3轮——每轮对所有敌方自动造成6d8混合","role":"attack"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"abilities":["完美魔力回路（被动·核心）:","· 品阶：完美（世界最高等级，万中无一）。","· 效果：MP上限+100%（已计入210）；所有魔法消耗再-2（最低为1）；魔法伤害骰数+2（如4d6→6d6，已体现在攻击中）。","· 描述：魔力回路是先民时代传说中的“完美结构”，当代视为不可能存在的奇迹。能承受远超同阶法师的魔力负荷，也是时钟塔部分导师暗中恐惧他的原因。","无咏唱者（被动·核心）:","· 效果：所有魔法（不分学派、不分等级）施放无需咏唱，直接瞬发。"],"ougis":["奥义·六芒星律: 消耗MP120，完美回路的禁忌用法：六系元素术式同时构筑同时释放，以自身为中心R40尺展开星律领域持续3轮——每轮对所有敌方自动造成6d8混合元素伤害（属性随机，无视抗性减免），敌方施法者每轮需通过智力豁免DC21否则术式被强制打断。每场战斗限1次，使用后回路烧灼，MP上限减半、无法施法6小时。"],"powers":[],"mechanics":[],"tactic":"support","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"六芒星爆","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗附魔法袍","effect":"史诗制式防具·防御13（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_露易丝_维拉_拂晓余烬_","name":"露易丝·维拉","group":"拂晓余烬小队","sideHint":"hero","race":"人类","title":"拂晓余烬小队队长 / 魔剑士","faction":"冒险者公会（铁锚营注册小队·编号FE-01）","rank":"精英","lv":13,"hp":128,"mp":105,"sp":72,"def":18,"init":5,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":18,"敏捷":20,"体质":16,"智力":20,"感知":14,"魅力":10},"attacks":[{"name":"红焰斩","type":"近战/力量+火","attr":"力量","hit":10,"dice":"2d8+5+2d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"fire","isHeal":false,"healDice":"","eff":"命中后目标燃烧1轮（每轮1d6）","role":"attack"},{"name":"冰刺突进","type":"位移/魔法","attr":"智力","hit":10,"dice":"3d6","cost":{"MP":3,"SP":3},"hits":1,"aoe":1,"auto":false,"elem":"ice","isHeal":false,"healDice":"","eff":"SP3+MP3，瞬移30尺至目标身后，路径敌人受击并减速","role":"attack"},{"name":"魔刃·双重切割","type":"武技","attr":"力量","hit":10,"dice":"2d10+5+2d8","cost":{"SP":4},"hits":2,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP4，连续两次斩击，第二次无视目标5点防御","role":"attack"},{"name":"魔刃·断流","type":"武技","attr":"智力","hit":10,"dice":"3d8+5","cost":{"SP":5},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP5，精准斩断目标的施法动作，若目标正在咏唱/蓄力，该动作被强制打断且该法术被封印2轮","role":"attack"},{"name":"元素附魔·流转","type":"魔法/附魔","attr":"智力","hit":8,"dice":"2d6","cost":{"MP":2},"hits":1,"aoe":1,"auto":true,"elem":"fire","isHeal":false,"healDice":"","eff":"MP2，自由动作切换附魔属性（火/冰/雷），持续3轮","role":"attack"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"abilities":["冷静裁决（被动）: 免疫“混乱”“迷惑”；队友HP<30%时，露易丝攻击+2，伤害+1d10","双轨回路（被动）: 近战命中恢复2MP，施法命中恢复2SP","战术预判（主动）: MP3，指定一名敌人，预读其下一轮动向。若该目标在1轮内攻击或施法，露易丝对其闪避与格挡获得优势","拂晓号令（主动）: 每日1次，全队移速+10尺、防御+3，持续3轮","剑术·穿甲（被动）: 露易丝的斩击无视目标2点防御值；若目标为重甲单位，额外无视2点防御"],"ougis":[],"powers":[],"mechanics":[],"tactic":"support","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"红焰魔导长剑","effect":"精良制式·附魔元素斩击（已计入面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"黑红轻型锁甲","effect":"精良制式·防御18（已计入面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_杜根_布莱索_拂晓余烬_","name":"杜根·布莱索","group":"拂晓余烬小队","sideHint":"hero","race":"矮人","title":"拂晓余烬小队·盾卫 / 重装战士","faction":"冒险者公会（铁锚营注册小队·编号FE-01）","rank":"精英","lv":11,"hp":148,"mp":0,"sp":72,"def":19,"init":0,"regen":3,"hasCanonicalStats":true,"attrs":{"力量":18,"敏捷":10,"体质":18,"智力":10,"感知":14,"魅力":10},"attacks":[{"name":"盾击","type":"近战/力量","attr":"力量","hit":7,"dice":"1d10+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"命中后目标力量豁免DC15，失败击退10尺","role":"attack"},{"name":"战锤·碎甲","type":"近战/力量","attr":"力量","hit":7,"dice":"2d8+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"命中后目标护甲-2（可叠加，持续至战斗结束）","role":"attack"},{"name":"投掷手斧","type":"远程/力量","attr":"敏捷","hit":5,"dice":"1d8+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"射程20/60尺","role":"attack"},{"name":"铁砧壁垒·嘲讽守御","role":"defend","type":"防御/护盾","attr":"体质","hit":0,"dice":"2d8+12","cost":{"SP":4},"hits":1,"aoe":1,"auto":true,"elem":"earth","eff":"获得护盾、自身防御+4并嘲讽吸引敌方火力2轮"}],"abilities":["铁壁（被动）: 持盾时防御+2；免疫击退、击倒、强制位移","矮人坚毅（被动）: 体质豁免优势；免疫毒素与疾病；对石化效果抗性","以身为盾（主动）: SP3，指定一名相邻友军，本回合该友军所受所有伤害转移至杜根（减半）","阵线稳固（主动）: SP4，本轮不移动，自身防御+4，身后30尺直线内友军防御+2","铁砧之誓（被动）: 与露易丝同时在场时，”以身为盾”可额外指定第二名友军","矮人耐力（被动）: HP低于50%时每轮恢复3HP；低于25%时恢复量提升至6HP"],"ougis":[],"powers":[],"mechanics":[],"tactic":"tank","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"矮人碎甲战锤 & 铁砧塔盾","effect":"稀有制式·持盾防御+2（已计入面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"多尔海姆重板甲","effect":"稀有制式·防御19（已计入面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_莱恩_希尔斯卡_拂晓余烬_","name":"莱恩·希尔斯卡","group":"拂晓余烬小队","sideHint":"hero","race":"精灵","title":"拂晓余烬小队·射手 / 密林游侠","faction":"冒险者公会（铁锚营注册小队·编号FE-01）","rank":"精英","lv":11,"hp":78,"mp":0,"sp":58,"def":15,"init":6,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":12,"敏捷":22,"体质":14,"智力":12,"感知":18,"魅力":14},"attacks":[{"name":"远风长弓","type":"远程/敏捷","attr":"敏捷","hit":10,"dice":"2d8+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"wind","isHeal":false,"healDice":"","eff":"射程150/600尺，无视中距离掩体","role":"attack"},{"name":"三连矢","type":"武技","attr":"敏捷","hit":10,"dice":"3d6+6","cost":{"SP":4},"hits":3,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP4，一轮内连射三箭，可指定不同目标","role":"attack"},{"name":"穿风射击","type":"武技","attr":"敏捷","hit":10,"dice":"3d10+6","cost":{"SP":5},"hits":1,"aoe":1,"auto":false,"elem":"wind","isHeal":false,"healDice":"","eff":"SP5，蓄力一轮后射出：无视目标一半护甲，命中后目标移速减半2轮","role":"attack"},{"name":"风刃箭","type":"远程/风系","attr":"敏捷","hit":10,"dice":"2d8+6+1d8","cost":{"SP":3},"hits":1,"aoe":1,"auto":false,"elem":"wind","isHeal":false,"healDice":"","eff":"SP3，附带风刃切割，命中后目标敏捷豁免DC16否则额外受1d8风系伤害","role":"attack"},{"name":"标记射击","type":"武技","attr":"敏捷","hit":8,"dice":"1d8+2","cost":{"SP":2},"hits":1,"aoe":1,"auto":true,"elem":"phys","isHeal":false,"healDice":"","eff":"SP2，命中后标记目标3轮，全队对该目标的攻击检定+2","role":"attack"},{"name":"破绽袭扰·封锁牵制","role":"harass","type":"袭扰/减益","attr":"敏捷","hit":8,"dice":"2d6+4","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"wind","eff":"命中后破甲-3防、致盲-3命中持续2轮"}],"abilities":["精灵视觉（被动）: 在密林或高地处，察觉检定优势；夜间视力不受影响","自由之羽（被动）: 莱恩在开阔地形中移动不触发借机攻击；脱离近战范围时移动速度+10尺","风之指引（被动）: 远程攻击无视非魔法层面的风力、雨雾等环境惩罚","游侠直觉（主动）: SP3，在战斗开始前进行一次感知检定，若成功则获得“先手优势”——本场战斗中全队先攻+2","林地行者（被动）: 在森林或高地地形中，潜行与追踪检定自动成功（非对抗类）"],"ougis":[],"powers":[],"mechanics":[],"tactic":"harasser","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"远风紫衫长弓","effect":"精良制式·射程150/600尺（已计入面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"希尔凡蒂尔猎装皮甲","effect":"精良制式·防御15（已计入面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_塞拉娜_沃克_拂晓余烬_","name":"塞拉娜·沃克","group":"拂晓余烬小队","sideHint":"hero","race":"人类","title":"拂晓余烬小队·术士 / 水土系元素法师","faction":"冒险者公会（铁锚营注册小队·编号FE-01）","rank":"精英","lv":11,"hp":62,"mp":118,"sp":0,"def":14,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":14,"体质":12,"智力":22,"感知":16,"魅力":10},"attacks":[{"name":"水箭","type":"远程/水系","attr":"敏捷","hit":9,"dice":"3d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"water","isHeal":false,"healDice":"","eff":"R60尺，力量豁免DC16，失败击退15尺","role":"attack"},{"name":"石弹投射","type":"远程/土系","attr":"敏捷","hit":9,"dice":"3d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","isHeal":false,"healDice":"","eff":"R90尺，敏捷豁免DC16，失败减速1轮","role":"attack"},{"name":"泥沼术","type":"范围/土水复合","attr":"敏捷","hit":9,"dice":"1d8+2","cost":{"MP":5},"hits":1,"aoe":2,"auto":false,"elem":"water","isHeal":false,"healDice":"","eff":"MP5，R25尺变困难地形，敌人敏捷豁免DC17否则束缚","role":"attack"},{"name":"水雾屏障","type":"防御/水系","attr":"敏捷","hit":8,"dice":"1d8+2","cost":{"MP":4},"hits":1,"aoe":1,"auto":true,"elem":"water","isHeal":false,"healDice":"","eff":"MP4，R30尺浓雾持续3轮，远程攻击-2命中","role":"attack"},{"name":"裂地波","type":"范围/土系","attr":"敏捷","hit":9,"dice":"4d6","cost":{"MP":6},"hits":1,"aoe":2,"auto":false,"elem":"earth","isHeal":false,"healDice":"","eff":"MP6，R15尺直线，敏捷豁免DC16半伤，命中后地面变困难地形","role":"attack"},{"name":"潮汐涌动","type":"控制/水系","attr":"智力","hit":8,"dice":"1d8+2","cost":{"MP":5},"hits":1,"aoe":2,"auto":true,"elem":"water","isHeal":false,"healDice":"","eff":"MP5，R30尺区域所有敌人力量豁免DC17，失败被水流推动10尺并倒地","role":"attack"},{"name":"破绽袭扰·封锁牵制","role":"harass","type":"袭扰/减益","attr":"敏捷","hit":8,"dice":"2d6+4","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"wind","eff":"命中后破甲-3防、致盲-3命中持续2轮"}],"abilities":["水土共鸣（被动）: 水土双系MP消耗-2（最低1）；在水边或泥土地形施法检定+2","元素感知（被动）: 感知60尺内水土元素流动，自动发现陷阱、空洞或水源","复合塑形（主动）: MP5，一回合内连续释放两个低阶术式（水箭/石弹/泥沼/水雾），第二次消耗减半","地质记忆（被动）: 经过一个区域后，可在脑海构建该区域三维地形图","元素过载（主动）: 每日1次，下一发水土系法术伤害骰×1.5，消耗MP翻倍"],"ougis":[],"powers":[],"mechanics":[],"tactic":"harasser","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"水土双晶橡木法杖","effect":"精良制式·水土共鸣（已计入面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"荒野旅行法袍","effect":"精良制式·防御14（已计入面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_莉莉安_哈洛_拂晓余烬_","name":"莉莉安·哈洛","group":"拂晓余烬小队","sideHint":"hero","race":"人类","title":"拂晓余烬小队·牧师 / 新教徒","faction":"冒险者公会（铁锚营注册小队·编号FE-01）","rank":"精英","lv":10,"hp":55,"mp":88,"sp":0,"def":13,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":12,"体质":12,"智力":14,"感知":22,"魅力":16},"attacks":[{"name":"圣光弹","type":"远程/圣光","attr":"敏捷","hit":9,"dice":"3d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"R60尺，对不死伤害翻倍","role":"attack"},{"name":"净化触摸","type":"近战/神术","attr":"感知","hit":9,"dice":"2d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"接触，对不死额外造成目标等级×2光耀","role":"attack"},{"name":"光盾打击","type":"近战/神术","attr":"感知","hit":9,"dice":"1d10","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"盾击，命中后目标本轮攻击-2","role":"attack"},{"name":"圣光连射","type":"远程/圣光","attr":"敏捷","hit":9,"dice":"2d6+2+d6","cost":{"MP":5},"hits":2,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"MP5，连续释放两发圣光弹，可指定不同目标","role":"attack"},{"name":"治愈之手","type":"治疗/神术","attr":"感知","hit":0,"dice":"3d8","cost":{"MP":5},"hits":1,"aoe":1,"auto":true,"elem":"holy","isHeal":true,"healDice":"3d8","eff":"治愈之手（主动）: MP5，接触，恢复3d8+感知修正HP，解除一个普通负面状态（中毒/流血/诅咒）","role":"heal"},{"name":"群体庇护","type":"治疗/神术","attr":"感知","hit":0,"dice":"2d6","cost":{"MP":10},"hits":1,"aoe":2,"auto":true,"elem":"holy","isHeal":true,"healDice":"2d6","eff":"群体庇护（主动）: MP10，R25尺领域，持续3轮：友军每轮恢复2d6+感知修正HP，对不死与暗属性获得抗性","role":"heal"},{"name":"圣光爆发","type":"治疗/神术","attr":"感知","hit":0,"dice":"3d8","cost":{"MP":8},"hits":1,"aoe":2,"auto":true,"elem":"holy","isHeal":true,"healDice":"3d8","eff":"圣光爆发（主动）: MP8，R15尺圣光爆发：友军恢复3d8HP，不死承受3d8光耀伤害","role":"heal"}],"abilities":["新教祈祷（被动）: 圣光术不依赖教会体系，不受教廷干预；对教廷相关人员施法不受限制","治愈之手（主动）: MP5，接触，恢复3d8+感知修正HP，解除一个普通负面状态（中毒/流血/诅咒）","群体庇护（主动）: MP10，R25尺领域，持续3轮：友军每轮恢复2d6+感知修正HP，对不死与暗属性获得抗性","信仰壁垒（主动）: MP4，指定友军，获得可吸收25点伤害的圣光护盾，持续2轮；护盾存在时免疫恐惧","圣光爆发（主动）: MP8，R15尺圣光爆发：友军恢复3d8HP，不死承受3d8光耀伤害","地下教会联络（被动）: 可通过新教地下网络获取城邦与铁锚营周边情报，每日一次可向任意新教据点传递信息"],"ougis":[],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"无纹木十字圣徽","effect":"精良制式·新教圣光触媒（已计入面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"灰布新教修女袍","effect":"精良制式·防御13（已计入面板）","bonus":{},"alreadyApplied":true}]},{"id":"dk_omnis_3phase","name":"第五代魔王·奥姆尼斯（三阶段完全体）","group":"历代魔王（传说/神话级）","sideHint":"enemy","race":"魔族（魔潮意志具象化）","title":"一阶段·万象拟态（共三阶段）","faction":"莫尔加纳·魔王巢穴","rank":"神话","lv":21,"hp":450,"mp":500,"sp":200,"def":26,"init":5,"regen":0,"tactic":"attacker","hasCanonicalStats":true,"attrs":{"力量":22,"敏捷":22,"体质":22,"智力":26,"感知":20,"魅力":24},"attacks":[{"name":"拟态武装打击","role":"attack","type":"近战/自适应","attr":"力量","hit":15,"dice":"3d10+10","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","eff":"自适应武装强袭"},{"name":"拟态术式投射","role":"attack","type":"远程/魔法","attr":"智力","hit":18,"dice":"4d10+10","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"120尺魔导投射"},{"name":"创生刃雨","role":"attack","type":"武技/范围","attr":"智力","hit":18,"dice":"6d8+10","cost":{"MP":10},"hits":1,"aoe":2,"auto":false,"elem":"phys","eff":"高密度魔力兵器雨覆盖多目标"},{"name":"✦奥义·万象归流·终焉拟态","role":"attack","type":"神话奥义","attr":"智力","hit":20,"dice":"8d10+14","cost":{"MP":120},"hits":1,"aoe":4,"auto":true,"elem":"dark","isUltimate":true,"eff":"消耗大量MP，覆盖全场的强化复刻爆发"}],"abilities":["究极拟态：复刻对手技并附加2d6暗能","武装创生：瞬间构造高密度魔导兵器"],"ougis":["万象归流·终焉拟态：消耗MP120，必中全体8d10+14暗能爆发"],"powers":["拟态领域：反弹所受伤害的35%"],"laws":["法则·等价倒影：减免所受伤害15%，压制单一招式复读"],"mechanics":[],"specialRules":[{"tier":"power","name":"拟态领域","effectType":"reflect","value":18,"value2":0,"desc":"所受伤害的18%返还给攻击者"},{"tier":"law","name":"法则·等价倒影","effectType":"dmg_reduce","value":15,"value2":0,"desc":"一阶段底层规则：常规伤害减免15%"}],"phases":[{"phaseNum":2,"name":"奥姆尼斯·二阶段（万象术核）","rank":"神话","lv":22,"hp":480,"mp":1200,"sp":0,"def":20,"init":10,"regen":30,"attrs":{"力量":6,"敏捷":18,"体质":18,"智力":36,"感知":24,"魅力":20},"attacks":[{"name":"渊术·湮灭射线","role":"attack","type":"远程/力场","attr":"智力","hit":20,"dice":"5d10+4","cost":{"MP":15},"hits":1,"aoe":1,"auto":false,"elem":"thunder","eff":"无视一半抗性并压制施法者"},{"name":"渊术·万象裂解","role":"harass","type":"袭扰/暗蚀","attr":"智力","hit":20,"dice":"4d12+4","cost":{"MP":20},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"暗蚀裂解并削弱目标命中与防御"},{"name":"渊术·灾厄之潮","role":"attack","type":"范围/吸血","attr":"智力","hit":18,"dice":"4d10+6","cost":{"MP":30},"hits":1,"aoe":2,"auto":true,"elem":"fire","eff":"大范围火暗双潮，造成伤害15%回血"},{"name":"渊术·瞬发连锁","role":"attack","type":"必中/无视护盾","attr":"智力","hit":19,"dice":"3d8+18","cost":{},"hits":1,"aoe":1,"auto":true,"elem":"thunder","eff":"不可闪避、无视护盾"},{"name":"✦奥义·渊潮湮灭·万象归无","role":"attack","type":"神话奥义","attr":"智力","hit":22,"dice":"6d8+12","cost":{"MP":300},"hits":1,"aoe":4,"auto":true,"elem":"dark","isUltimate":true,"eff":"领域扩张全体精神毁灭"}],"specialRules":[{"tier":"power","name":"渊术领域·强制重启","effectType":"revive","value":1,"value2":50,"desc":"二阶段领域内被击破时强制重启并恢复50%HP（限1次）"},{"tier":"power","name":"万象解析","effectType":"dmg_reduce","value":25,"value2":0,"desc":"解析术式结构，减免25%外来伤害"},{"tier":"power","name":"渊术吸血潮汐","effectType":"lifesteal","value":15,"value2":0,"desc":"每次攻击伤害的15%转化为自身生命"},{"tier":"law","name":"法则·魔律征税","effectType":"debuff_aura","value":2,"value2":1,"desc":"压制全场敌方防御-2、命中-1"}],"announce":"魔王一阶段·万象拟态崩解！纯粹魔力坍缩重聚——进入【第二阶段·万象术核】！"},{"phaseNum":3,"name":"奥姆尼斯·三阶段（绝望相·终焉决战）","rank":"神话","lv":25,"hp":2500,"mp":0,"sp":0,"def":21,"init":0,"regen":75,"attrs":{"力量":30,"敏捷":10,"体质":30,"智力":10,"感知":10,"魅力":10},"attacks":[{"name":"触须横扫","role":"attack","type":"近战/钝击","attr":"力量","hit":18,"dice":"4d10+8","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"phys","eff":"30尺范围巨力横扫"},{"name":"酸液喷吐","role":"harass","type":"范围/破甲酸蚀","attr":"体质","hit":18,"dice":"4d8+8","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"dark","eff":"锥形60尺酸蚀并腐蚀破甲"},{"name":"遗民哀嚎","role":"harass","type":"必中/恐惧袭扰","attr":"力量","hit":18,"dice":"3d8+6","cost":{},"hits":1,"aoe":4,"auto":true,"elem":"dark","eff":"百尺范围精神哀嚎，削弱敌方全员"},{"name":"✦奥义·终焉万骸归葬","role":"attack","type":"终焉奥义","attr":"力量","hit":20,"dice":"6d10+12","cost":{},"hits":1,"aoe":4,"auto":true,"elem":"dark","isUltimate":true,"eff":"万骸坟场全体毁灭爆发"}],"specialRules":[{"tier":"power","name":"残渣的绝望·霸体","effectType":"control_immune","value":1,"value2":0,"desc":"免疫一切袭扰、控制与打断"},{"tier":"power","name":"残渣的绝望·领域暗蚀","effectType":"true_dmg_aura","value":10,"value2":0,"desc":"每轮对所有敌方单位造成10点暗蚀真实伤害"},{"tier":"power","name":"概念侵蚀·反伤","effectType":"reflect","value":10,"value2":0,"desc":"受到攻击时反弹10%真实伤害"},{"tier":"law","name":"法则·终末零点","effectType":"debuff_aura","value":2,"value2":1,"desc":"空间锁死，全场敌方防御-2、命中-1"}],"announce":"魔王二阶段·万象术核彻底破碎！千万年魔潮残骸化作不可名状肉山——进入【第三阶段·绝望相·终焉决战（2500 HP）】！"}],"equips":[{"slot":"双手","name":"拟态武装打击","effect":"神话制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"神话制式板甲","effect":"神话制式防具·防御26（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"dk_初代魔王_霸王加尔巴罗斯","name":"初代魔王·霸王加尔巴罗斯","group":"历代魔王（传说/神话级）","sideHint":"enemy","race":"魔王","title":"霸王·毁灭之斧","faction":"莫尔加纳·魔王巢穴","rank":"传说","lv":20,"hp":520,"mp":100,"sp":220,"def":27,"init":4,"regen":15,"tactic":"attacker","hasCanonicalStats":true,"attrs":{"力量":28,"敏捷":18,"体质":28,"智力":14,"感知":18,"魅力":20},"attacks":[{"name":"魔王威压重击","role":"attack","type":"魔潮/物理","attr":"力量","hit":16,"dice":"4d10+12","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"fire","isHeal":false,"eff":"传说级魔王常规强袭"},{"name":"✦权能·灭世魔潮","role":"attack","type":"权能领域","attr":"智力","hit":18,"dice":"7d10+12","cost":{"MP":35},"hits":1,"aoe":2,"auto":true,"elem":"fire","isHeal":false,"isUltimate":true,"eff":"消耗35MP，全范围魔潮毁灭冲击"}],"abilities":["魔潮再生：每轮恢复 15 HP","霸体：免疫普通控制"],"ougis":["灭世魔潮：传说级大范围必中毁灭冲击"],"powers":["魔王权能：压制低阶位格"],"laws":[],"mechanics":[],"specialRules":[{"tier":"power","name":"魔王霸体","effectType":"control_immune","value":1,"value2":0,"desc":"免疫普通袭扰与控制"}],"equips":[{"slot":"双手","name":"魔王威压重击","effect":"传说制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"传说制式板甲","effect":"传说制式防具·防御27（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"dk_二代魔王_理之主奥斯维尔","name":"二代魔王·理之主奥斯维尔","group":"历代魔王（传说/神话级）","sideHint":"enemy","race":"魔王","title":"理之主·法则解析者","faction":"莫尔加纳·魔王巢穴","rank":"传说","lv":20,"hp":380,"mp":340,"sp":80,"def":22,"init":7,"regen":15,"tactic":"attacker","hasCanonicalStats":true,"attrs":{"力量":14,"敏捷":20,"体质":20,"智力":30,"感知":26,"魅力":22},"attacks":[{"name":"魔王威压重击","role":"attack","type":"魔潮/物理","attr":"力量","hit":16,"dice":"6d8+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"thunder","isHeal":false,"eff":"传说级魔王常规强袭"},{"name":"✦权能·灭世魔潮","role":"attack","type":"权能领域","attr":"智力","hit":18,"dice":"7d10+12","cost":{"MP":35},"hits":1,"aoe":2,"auto":true,"elem":"thunder","isHeal":false,"isUltimate":true,"eff":"消耗35MP，全范围魔潮毁灭冲击"}],"abilities":["魔潮再生：每轮恢复 15 HP","霸体：免疫普通控制"],"ougis":["灭世魔潮：传说级大范围必中毁灭冲击"],"powers":["魔王权能：压制低阶位格"],"laws":[],"mechanics":[],"specialRules":[{"tier":"power","name":"魔王霸体","effectType":"control_immune","value":1,"value2":0,"desc":"免疫普通袭扰与控制"}],"equips":[{"slot":"双手","name":"魔王威压重击","effect":"传说制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"传说制式板甲","effect":"传说制式防具·防御22（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"dk_四代魔王_万兽之门亚斯塔禄","name":"四代魔王·万兽之门亚斯塔禄","group":"历代魔王（传说/神话级）","sideHint":"enemy","race":"魔王","title":"万兽之门·极端召唤流灾潮主宰","faction":"莫尔加纳·魔王巢穴","rank":"传说","lv":20,"hp":340,"mp":260,"sp":180,"def":21,"init":5,"regen":15,"tactic":"summoner","hasCanonicalStats":true,"attrs":{"力量":22,"敏捷":20,"体质":24,"智力":24,"感知":22,"魅力":18},"attacks":[{"name":"万兽之门·裂隙兽潮","role":"summon","type":"召唤/精英魔兽潮","attr":"智力","hit":0,"dice":"1d6","cost":{"MP":22},"hits":1,"aoe":1,"auto":true,"elem":"dark","eff":"每2轮开启空间裂隙召唤2只莫尔加纳精英魔兽（场上上限4只）","summon":{"name":"裂隙精英魔兽","rank":"精英","hp":110,"def":17,"dice":"3d8+6","hit":10,"role":"attacker","elem":"dark","triggerMode":"every_n","triggerRound":2,"count":2,"maxActive":4,"duration":5}},{"name":"空间折跃撕裂","role":"attack","type":"魔潮/空间","attr":"智力","hit":16,"dice":"5d10+9","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"多面体结晶裂隙远程打击"},{"name":"✦权能·万兽自爆洪流","role":"attack","type":"权能领域","attr":"智力","hit":18,"dice":"7d10+12","cost":{"MP":35},"hits":1,"aoe":3,"auto":true,"elem":"dark","isUltimate":true,"eff":"引爆高阶魔兽群造成全范围毁灭冲击"}],"abilities":["空间寄生：本体藏匿于无穷裂隙之后持续倾泻兽潮","魔潮再生：每轮恢复 15 HP"],"ougis":["万兽自爆洪流：传说级大范围必中魔兽自爆冲击"],"powers":["万兽之门权能：持续召唤裂隙精英魔兽群"],"laws":[],"mechanics":[],"specialRules":[{"tier":"power","name":"魔王霸体","effectType":"control_immune","value":1,"value2":0,"desc":"免疫普通袭扰与控制"}],"equips":[{"slot":"双手","name":"空间折跃撕裂","effect":"传说制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"传说制式板甲","effect":"传说制式防具·防御21（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"dk_三代魔王_残壳伊莉丝","name":"三代魔王·残壳伊莉丝","group":"历代魔王（传说/神话级）","sideHint":"enemy","race":"魔潮早产本源体","title":"第三代魔王·残壳（陷阱与替身召唤流）","faction":"莫尔加纳·蚀骨域","rank":"传说","lv":19,"hp":260,"mp":310,"sp":95,"def":19,"init":7,"regen":0,"tactic":"summoner","hasCanonicalStats":true,"attrs":{"力量":10,"敏捷":22,"体质":15,"智力":22,"感知":21,"魅力":14},"attacks":[{"name":"残壳诱饵·分身投影","role":"summon","type":"召唤/诱饵分身","attr":"智力","hit":0,"dice":"1d6","cost":{"MP":20,"SP":12},"hits":1,"aoe":1,"auto":true,"elem":"dark","eff":"每2轮召唤1具HP60的残壳诱饵分身嘲讽替死（场上最多2具）","summon":{"name":"残壳诱饵分身","rank":"超凡","hp":60,"def":16,"dice":"2d6+4","hit":7,"role":"tank","elem":"dark","triggerMode":"every_n","triggerRound":2,"count":1,"maxActive":2,"duration":4}},{"name":"灵魂污染·骸骨驱使","role":"summon","type":"召唤/低阶兽潮","attr":"智力","hit":0,"dice":"1d6","cost":{"MP":14},"hits":1,"aoe":1,"auto":true,"elem":"dark","eff":"每3轮驱使2具蚀骨域骸骨炮灰缠斗袭扰（场上最多3具）","summon":{"name":"蚀骨域骸骨炮灰","rank":"超凡","hp":55,"def":14,"dice":"2d6+4","hit":6,"role":"harasser","elem":"dark","triggerMode":"every_n","triggerRound":3,"count":2,"maxActive":3,"duration":4}},{"name":"蚀骨连环机关网","role":"control","type":"陷阱/定身控制","attr":"智力","hit":14,"dice":"4d10+6","cost":{"MP":18},"hits":1,"aoe":2,"auto":false,"elem":"dark","eff":"引爆魔化捕兽夹与毒针骨坑，命中附加定身眩晕1轮"},{"name":"晶裂暗针","role":"attack","type":"远程/三连射","attr":"敏捷","hit":13,"dice":"2d8+5","cost":{"MP":10},"hits":3,"aoe":1,"auto":false,"elem":"dark","eff":"阴影死角连射3枚魔潮骨针，专打后排施法者"},{"name":"✦奥义·千骸绝阵·诱杀回廊","role":"dot","type":"传说奥义/毒雾阵","attr":"智力","hit":16,"dice":"4d8+8","cost":{"MP":40},"hits":1,"aoe":4,"auto":true,"elem":"dark","isUltimate":true,"eff":"引爆三条预设机关带与45尺迷障毒雾持续侵蚀"}],"abilities":["残壳蜕身（替死诱饵）：受击减免伤害并展开暗影残壳护盾","蚀骨域主场：擅长以分身诱饵、低阶骸骨与连环陷阱拖延强敌"],"ougis":["千骸绝阵·诱杀回廊：引爆预设机关带并降下迷障毒雾"],"powers":["残壳权能·孤幼之抗：绝境倾泻7d10+6暗影碎骨风暴"],"laws":[],"mechanics":[],"specialRules":[{"tier":"power","name":"残壳蜕身·替死减伤","effectType":"dmg_reduce","value":30,"value2":0,"desc":"残壳诱饵分担伤害，减免30%外来伤害"},{"tier":"power","name":"残壳暗纱护盾","effectType":"shield_regen","value":30,"value2":0,"desc":"每回合初依托残壳与掩体生成30点护盾"},{"tier":"power","name":"残壳权能·孤幼之抗","effectType":"burst_ult","value":1,"value2":3,"dice":"7d10+6","elem":"dark","desc":"绝境倾泻碎骨风暴，必中群体爆发"}],"equips":[{"slot":"双手","name":"蚀骨连环机关网","effect":"传说制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"传说制式板甲","effect":"传说制式防具·防御19（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"prequel_valdra","name":"瓦尔德拉（第三代神龙）","group":"前传DLC·三代传奇与统帅","sideHint":"hero","race":"真龙（霜铁古龙）","title":"第三代神龙 / 远古抗魔盟约守望者","faction":"极北霜峰","rank":"传说","lv":22,"hp":475,"mp":240,"sp":150,"def":27,"init":4,"regen":10,"tactic":"tank","hasCanonicalStats":true,"attrs":{"力量":26,"敏捷":16,"体质":26,"智力":19,"感知":20,"魅力":18},"attacks":[{"name":"古龙裂爪","role":"attack","type":"近战/极寒","attr":"力量","hit":16,"dice":"5d10+10+2d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"ice","eff":"极寒铁爪重击并击退15尺"},{"name":"霜铁龙息","role":"attack","type":"范围吐息","attr":"体质","hit":16,"dice":"8d10","cost":{"MP":35},"hits":1,"aoe":3,"auto":true,"elem":"ice","eff":"80尺锥形极寒金属风暴"},{"name":"龙威镇场","role":"harass","type":"领域压制","attr":"魅力","hit":15,"dice":"3d8+6","cost":{"SP":10},"hits":1,"aoe":3,"auto":true,"elem":"ice","eff":"孤穹霜威压制敌方攻防"},{"name":"霜铁翼幕","role":"shield_ally","type":"古约庇护/群盾","attr":"体质","hit":0,"dice":"5d10+16","cost":{"SP":15},"hits":1,"aoe":5,"auto":true,"elem":"ice","eff":"展开霜铁翼幕为全队套上巨额护盾"},{"name":"铁砧壁垒·嘲讽守御","role":"defend","type":"防御/护盾","attr":"体质","hit":0,"dice":"2d8+12","cost":{"SP":4},"hits":1,"aoe":1,"auto":true,"elem":"earth","eff":"获得护盾、自身防御+4并嘲讽吸引敌方火力2轮"}],"specialRules":[{"tier":"blessing","name":"第三代神龙命格·霜铁古约","effectType":"control_immune","value":1,"value2":0,"desc":"免疫寒冷、心智控制与陷阱束缚"},{"tier":"power","name":"霜铁龙鳞天甲","effectType":"dmg_reduce","value":35,"value2":0,"desc":"天生霜铁龙鳞减免35%伤害"},{"tier":"power","name":"传说权能·霜铁穹壁","effectType":"true_dmg_aura","value":12,"value2":0,"desc":"每轮3d6(约12点)寒铁风暴真伤"}],"laws":[],"equips":[{"slot":"双手","name":"古龙裂爪","effect":"传说制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"传说制式板甲","effect":"传说制式防具·防御27（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"prequel_adrian","name":"阿德里安·莫里斯（第三代贤者）","group":"前传DLC·三代传奇与统帅","sideHint":"hero","race":"人类","title":"第三代贤者 / 南境自由港总参谋长","faction":"南境自由港同盟","rank":"传说","lv":20,"hp":225,"mp":380,"sp":70,"def":19,"init":5,"regen":0,"tactic":"support","hasCanonicalStats":true,"attrs":{"力量":12,"敏捷":16,"体质":17,"智力":28,"感知":22,"魅力":17},"attacks":[{"name":"析理射线","role":"execute","type":"奥术/破盾真伤","attr":"智力","hit":17,"dice":"9d10+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"thunder","eff":"纯粹魔力无视普通护甲与护盾"},{"name":"潮汐封锁阵","role":"control","type":"战术结界/控场","attr":"智力","hit":16,"dice":"4d8+6","cost":{"MP":24},"hits":1,"aoe":2,"auto":false,"elem":"water","eff":"战场法阵延迟并定身控制目标1轮"},{"name":"真理破构","role":"dispel","type":"反制净化","attr":"智力","hit":0,"dice":"3d8+6","cost":{"MP":16},"hits":1,"aoe":3,"auto":true,"elem":"thunder","eff":"解析瓦解敌方负面与异常状态"},{"name":"✦奥义·星轨演算·绝对死局","role":"attack","type":"传说奥义","attr":"智力","hit":18,"dice":"6d10+12","cost":{"MP":32},"hits":1,"aoe":3,"auto":true,"elem":"thunder","isUltimate":true,"eff":"多重奥术折射光束锁定3名敌人"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"specialRules":[{"tier":"blessing","name":"第三代贤者命格·奥术析理盾","effectType":"shield_regen","value":75,"value2":0,"desc":"每轮自动生成75点奥术析理护盾"},{"tier":"power","name":"冷骸析理·法术减免","effectType":"dmg_reduce","value":40,"value2":0,"desc":"解析术式减免外来伤害40%"},{"tier":"power","name":"传说权能·无悔沙盘","effectType":"team_buff","value":2,"value2":18,"desc":"推演沙盘强化全队防御+2、伤害+18%"}],"laws":[],"equips":[{"slot":"双手","name":"析理射线","effect":"传说制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"传说附魔法袍","effect":"传说制式防具·防御19（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"prequel_leonhard","name":"莱昂哈特·冯·韦斯特（第三代勇者）","group":"前传DLC·三代传奇与统帅","sideHint":"hero","race":"人类","title":"第三代圣光勇者 / 阿尔比恩圣骑士","faction":"阿尔比恩王国·圣光教廷","rank":"传说","lv":20,"hp":335,"mp":120,"sp":120,"def":23,"init":4,"regen":0,"tactic":"attacker","hasCanonicalStats":true,"attrs":{"力量":24,"敏捷":18,"体质":22,"智力":14,"感知":18,"魅力":19},"attacks":[{"name":"晨誓圣斩","role":"attack","type":"近战/神圣","attr":"力量","hit":15,"dice":"5d10+8+3d6","cost":{},"hits":1,"aoe":1,"auto":false,"critMin":18,"elem":"holy","eff":"无视非传说物理抗性"},{"name":"圣光裁决枪","role":"attack","type":"圣术武技","attr":"力量","hit":15,"dice":"6d8+8","cost":{"SP":6,"MP":12},"hits":1,"aoe":1,"auto":false,"elem":"holy","eff":"60尺贯穿光矛"},{"name":"誓约壁垒","role":"support","type":"防御增益","attr":"魅力","hit":0,"dice":"2d8+12","cost":{"SP":5},"hits":1,"aoe":4,"auto":true,"elem":"holy","eff":"自身及友军防御+3、获护盾2轮"},{"name":"✦奥义·圣辉断恶剑","role":"attack","type":"传说奥义","attr":"力量","hit":17,"dice":"8d10+8+4d8","cost":{"SP":15,"MP":15},"hits":1,"aoe":2,"auto":true,"elem":"holy","isUltimate":true,"eff":"必中神圣孤弧斩击，撕裂护盾与减伤"}],"specialRules":[{"tier":"blessing","name":"第三代勇者命格·负罪不屈","effectType":"crit_boost","value":18,"value2":0,"desc":"暴击范围扩大至18-20"},{"tier":"power","name":"晨誓之枷·圣躯","effectType":"dmg_reduce","value":25,"value2":0,"desc":"非物理伤害减免25%"},{"tier":"power","name":"传说权能·晨誓断罪","effectType":"revive","value":1,"value2":40,"desc":"HP归零时以40%最大HP强制矗立反击（每场1次）"}],"laws":[],"equips":[{"slot":"双手","name":"晨誓圣斩","effect":"传说制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"传说制式板甲","effect":"传说制式防具·防御23（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"prequel_eve","name":"伊芙·卡斯特尔（第三代魔女）","group":"前传DLC·三代传奇与统帅","sideHint":"hero","race":"人类","title":"第三代堕落魔女 / 原奥雷利亚圣女","faction":"孤身复仇者","rank":"传说","lv":20,"hp":275,"mp":360,"sp":60,"def":19,"init":4,"regen":0,"tactic":"harasser","hasCanonicalStats":true,"attrs":{"力量":11,"敏捷":18,"体质":16,"智力":27,"感知":23,"魅力":18},"attacks":[{"name":"枯穗怨枪","role":"attack","type":"暗法/智力","attr":"智力","hit":16,"dice":"7d10+8","cost":{"MP":16},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"穿透怨念骨枪并压制回复"},{"name":"焦烬挽歌","role":"harass","type":"范围禁忌/破甲","attr":"智力","hit":16,"dice":"6d10+8","cost":{"MP":28},"hits":1,"aoe":3,"auto":false,"elem":"dark","eff":"腐朽黑灰群体腐蚀护甲与致盲"},{"name":"残圣逆流","role":"dot","type":"扭曲神术/暗蚀","attr":"智力","hit":15,"dice":"5d8+6","cost":{"MP":18},"hits":1,"aoe":1,"auto":true,"elem":"dark","eff":"持续3轮深渊怨毒暗蚀"},{"name":"✦奥义·神陨哀歌·枯穗焚域","role":"attack","type":"传说奥义","attr":"智力","hit":18,"dice":"9d10+10","cost":{"MP":36},"hits":1,"aoe":3,"auto":true,"elem":"dark","isUltimate":true,"eff":"引爆残存神选余烬降下黑焰风暴"}],"specialRules":[{"tier":"blessing","name":"第三代魔女命格·逆圣枯穗","effectType":"dmg_reduce","value":45,"value2":0,"desc":"非圣光魔伤减免（综合折算45%）"},{"tier":"power","name":"传说权能·焦土枯穗领域","effectType":"true_dmg_aura","value":14,"value2":0,"desc":"焚毁神殿幻域，每轮对敌方全体造成2d10(约14点)法则暗蚀真伤"}],"laws":[],"equips":[{"slot":"双手","name":"枯穗怨枪","effect":"传说制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"传说附魔法袍","effect":"传说制式防具·防御19（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"prequel_edmund","name":"埃德蒙·瓦尔顿（南境军神·俺汪汪）","group":"前传DLC·三代传奇与统帅","sideHint":"hero","race":"人类（无命格凡人极境）","title":"南境自由港联军总帅 / 百战零败绩军神","faction":"南境自由港同盟","rank":"史诗","lv":19,"hp":340,"mp":0,"sp":210,"def":22,"init":7,"regen":0,"tactic":"support","hasCanonicalStats":true,"attrs":{"力量":19,"敏捷":20,"体质":20,"智力":24,"感知":22,"魅力":22},"attacks":[{"name":"凡人极限剑势","role":"attack","type":"近战/力量","attr":"力量","hit":15,"dice":"4d10+7","cost":{},"hits":1,"aoe":1,"auto":false,"critMin":19,"elem":"phys","eff":"阵前铁壁极简剑术"},{"name":"现代统帅号令·纵深算账","role":"support","type":"统帅光环","attr":"魅力","hit":0,"dice":"3d8+14","cost":{"SP":10},"hits":1,"aoe":5,"auto":true,"elem":"phys","eff":"全队防御+3、命中+2、伤害+20%并获护盾"},{"name":"阵前铁壁·反击卸力","role":"counter","type":"反击架势","attr":"力量","hit":0,"dice":"4d8+7","cost":{"SP":8},"hits":1,"aoe":1,"auto":true,"elem":"phys","eff":"硬顶重骑冲锋并招架反击"},{"name":"绝境冷血裁决","role":"execute","type":"歼灭处决","attr":"力量","hit":16,"dice":"5d8+10","cost":{"SP":16},"hits":1,"aoe":1,"auto":false,"elem":"phys","eff":"无视护盾，残血斩杀并挂易伤"}],"specialRules":[{"tier":"power","name":"百战统帅光环","effectType":"team_buff","value":2,"value2":20,"desc":"麾下友军免疫溃逃，常驻防御+2、伤害+20%"},{"tier":"power","name":"现代算账直觉","effectType":"reroll","value":2,"value2":0,"desc":"极度冷静的战局预判（每场2次未命中重投）"}],"laws":[],"equips":[{"slot":"双手","name":"凡人极限剑势","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御22（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"prequel_clara","name":"克拉拉·索菲亚（第三代圣女）","group":"前传DLC·三代传奇与统帅","sideHint":"hero","race":"人类","title":"第三代索利昂圣女 / 白崖修道院清流派","faction":"圣光教廷·白崖修道院","rank":"史诗","lv":17,"hp":145,"mp":240,"sp":45,"def":15,"init":2,"regen":0,"tactic":"healer","hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":12,"体质":13,"智力":16,"感知":22,"魅力":20},"attacks":[{"name":"晨曦圣祷","role":"heal","type":"范围治愈","attr":"感知","hit":0,"dice":"4d8+6","cost":{"MP":14},"hits":1,"aoe":4,"auto":true,"elem":"holy","isHeal":true,"healDice":"4d8+6","eff":"回复至多4名友军HP"},{"name":"无垢圣幕","role":"shield_ally","type":"护佑结界","attr":"感知","hit":0,"dice":"4d8+12","cost":{"MP":18},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"金辉圣幕为全队附加护盾"},{"name":"净光驱散","role":"dispel","type":"净化解控","attr":"感知","hit":0,"dice":"3d6+4","cost":{"MP":10},"hits":1,"aoe":4,"auto":true,"elem":"holy","eff":"清除全队异常与诅咒"},{"name":"圣言震慑","role":"control","type":"圣光/控制","attr":"魅力","hit":11,"dice":"3d8+5","cost":{"MP":12},"hits":1,"aoe":1,"auto":false,"elem":"holy","eff":"意志震慑使敌方本轮无法进攻"},{"name":"✦奥义·怜悯之光·白崖终祷","role":"heal","type":"史诗奥义","attr":"感知","hit":0,"dice":"8d8+16","cost":{"MP":34},"hits":1,"aoe":5,"auto":true,"elem":"holy","isHeal":true,"healDice":"8d8+16","isUltimate":true,"eff":"透支圣印本源瞬间抬升全队血线"}],"specialRules":[{"tier":"power","name":"索利昂清流圣印","effectType":"team_buff","value":3,"value2":10,"desc":"全队防御+3、伤害+10%"}],"laws":[],"equips":[{"slot":"双手","name":"无垢圣幕","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗附魔法袍","effect":"史诗制式防具·防御15（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"prequel_paul3","name":"教皇·保罗三世","group":"前传DLC·三代传奇与统帅","sideHint":"hero","race":"人类","title":"圣光神教会教皇 / 扩张派领袖","faction":"圣光教廷","rank":"史诗","lv":16,"hp":160,"mp":260,"sp":40,"def":16,"init":2,"regen":0,"tactic":"support","hasCanonicalStats":true,"attrs":{"力量":10,"敏捷":12,"体质":14,"智力":20,"感知":22,"魅力":24},"attacks":[{"name":"西征圣誓敕令","role":"support","type":"教廷动员","attr":"魅力","hit":0,"dice":"3d8+10","cost":{"MP":14},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"鼓舞圣光联军全员攻防"},{"name":"圣都辉光裁决","role":"attack","type":"圣光高阶术式","attr":"感知","hit":12,"dice":"5d8+6","cost":{"MP":12},"hits":1,"aoe":2,"auto":false,"elem":"holy","eff":"高阶圣光惩戒"},{"name":"圣殿治愈祷言","role":"heal","type":"神术治愈","attr":"感知","hit":0,"dice":"3d8+8","cost":{"MP":12},"hits":1,"aoe":3,"auto":true,"elem":"holy","isHeal":true,"healDice":"3d8+8","eff":"群体恢复友军生命"}],"specialRules":[{"tier":"power","name":"教皇权柄·什一压制","effectType":"debuff_aura","value":2,"value2":1,"desc":"宗教威压降低敌方防御-2、命中-1"}],"laws":[],"equips":[{"slot":"双手","name":"西征圣誓敕令","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗附魔法袍","effect":"史诗制式防具·防御16（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"prequel_richard4","name":"国王·理查四世","group":"前传DLC·三代传奇与统帅","sideHint":"hero","race":"人类","title":"阿尔比恩王国国王","faction":"阿尔比恩王室","rank":"精英","lv":14,"hp":170,"mp":30,"sp":90,"def":18,"init":2,"regen":0,"tactic":"balanced","hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":14,"体质":16,"智力":15,"感知":14,"魅力":20},"attacks":[{"name":"王室狮心剑","role":"attack","type":"近战/王权","attr":"力量","hit":10,"dice":"3d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","eff":"阿尔比恩王室礼仪重剑"},{"name":"平叛讨逆诏","role":"support","type":"王权号令","attr":"魅力","hit":0,"dice":"2d8+8","cost":{"SP":8},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"动员贵族联军提升士气与防御"}],"specialRules":[],"laws":[],"equips":[{"slot":"双手","name":"王室狮心剑","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式板甲","effect":"精英制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"if_kara","name":"狂战·卡拉（终焉IF）","group":"终焉纪元IF·勇者小队与火种","sideHint":"hero","race":"兽人混血","title":"火种突击分队长 / 狂战残缺命格","faction":"火种","rank":"史诗","lv":14,"hp":285,"mp":0,"sp":110,"def":18,"init":2,"regen":0,"tactic":"tank","hasCanonicalStats":true,"attrs":{"力量":24,"敏捷":14,"体质":26,"智力":10,"感知":14,"魅力":14},"attacks":[{"name":"双手战斧·碎甲","role":"attack","type":"近战/斩击","attr":"力量","hit":13,"dice":"3d10+7","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","eff":"重斧碎甲"},{"name":"逆鳞血怒·嘲讽承伤","role":"defend","type":"嘲讽护盾","attr":"体质","hit":0,"dice":"4d10+16","cost":{"SP":12},"hits":1,"aoe":1,"auto":true,"elem":"fire","eff":"嘲讽吸引敌方火力并援护队友"},{"name":"✦奥义·血怒终焉","role":"attack","type":"史诗奥义/法则狂攻","attr":"力量","hit":16,"dice":"7d10+12","cost":{"SP":55},"hits":1,"aoe":2,"auto":true,"elem":"fire","isUltimate":true,"eff":"无视护甲与再生的终焉狂战一击"}],"specialRules":[{"tier":"blessing","name":"狂战残缺·龙骸之躯","effectType":"control_immune","value":1,"value2":0,"desc":"免疫强制位移与控制"},{"tier":"power","name":"狂战残缺·痛觉熔炉","effectType":"dmg_reduce","value":20,"value2":0,"desc":"巨龙遗骸体魄减伤20%"}],"laws":[],"equips":[{"slot":"双手","name":"双手战斧·碎甲","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"if_finn","name":"神射·菲恩（终焉IF）","group":"终焉纪元IF·勇者小队与火种","sideHint":"hero","race":"人类","title":"火种狙击手 / 神射残缺命格","faction":"火种","rank":"史诗","lv":14,"hp":82,"mp":0,"sp":60,"def":17,"init":5,"regen":0,"tactic":"assassin","hasCanonicalStats":true,"attrs":{"力量":12,"敏捷":24,"体质":12,"智力":16,"感知":22,"魅力":16},"attacks":[{"name":"符文长弓","role":"attack","type":"远程/穿刺","attr":"敏捷","hit":13,"dice":"3d8+7","cost":{},"hits":1,"aoe":1,"auto":false,"critMin":19,"elem":"wind","eff":"300尺无视风向遮蔽"},{"name":"陨星死劫·破甲狙击","role":"execute","type":"破盾斩杀","attr":"敏捷","hit":15,"dice":"4d10+8","cost":{"SP":14},"hits":1,"aoe":1,"auto":false,"elem":"thunder","eff":"粉碎魔导护盾并挂易伤"},{"name":"✦奥义·流星送葬","role":"attack","type":"史诗奥义/超视距真伤","attr":"敏捷","hit":18,"dice":"10d10","cost":{"SP":45},"hits":1,"aoe":1,"auto":true,"elem":"thunder","isUltimate":true,"eff":"无限射程无视屏障真实穿刺"}],"specialRules":[{"tier":"blessing","name":"神射残缺·真龙之瞳","effectType":"hit_def_amp","value":3,"value2":0,"desc":"超视距锁定，命中永久+3"}],"laws":[],"equips":[{"slot":"双手","name":"符文长弓","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式护甲","effect":"史诗制式防具·防御17（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"if_elea","name":"圣女·艾蕾亚·索菲亚（终焉IF）","group":"终焉纪元IF·勇者小队与火种","sideHint":"hero","race":"人类","title":"火种第17代主祭 / 圣女残缺命格","faction":"火种","rank":"史诗","lv":14,"hp":95,"mp":120,"sp":20,"def":14,"init":2,"regen":0,"tactic":"healer","hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":12,"体质":14,"智力":16,"感知":26,"魅力":22},"attacks":[{"name":"审判之光","role":"attack","type":"光辉神术","attr":"感知","hit":13,"dice":"5d8+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","eff":"高额圣光惩戒"},{"name":"索利昂之泪·全队愈合","role":"heal","type":"群体治疗","attr":"感知","hit":0,"dice":"4d8+8","cost":{"MP":14},"hits":1,"aoe":5,"auto":true,"elem":"holy","isHeal":true,"healDice":"4d8+8","eff":"光雨全队治愈"},{"name":"神圣链接·净化","role":"dispel","type":"群体驱散","attr":"感知","hit":0,"dice":"3d8+6","cost":{"MP":10},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"驱散全队魔潮污染与负面"},{"name":"✦奥义·终焉晨祷","role":"shield_ally","type":"史诗奥义/免死圣域","attr":"感知","hit":0,"dice":"6d10+20","cost":{"MP":60},"hits":1,"aoe":5,"auto":true,"elem":"holy","isUltimate":true,"eff":"展开终焉晨祷圣域赐予全队高额壁垒"}],"specialRules":[{"tier":"blessing","name":"圣女命格·绝对无垢","effectType":"control_immune","value":1,"value2":0,"desc":"免疫魔潮污染、即死诅咒与精神控制"},{"tier":"power","name":"神圣链接·全队护佑","effectType":"team_buff","value":3,"value2":15,"desc":"全队防御+3、伤害+15%"}],"laws":[],"equips":[{"slot":"双手","name":"审判之光","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗附魔法袍","effect":"史诗制式防具·防御14（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"if_sylvia","name":"贤者·希尔薇娅·艾恩诺尔（终焉IF）","group":"终焉纪元IF·勇者小队与火种","sideHint":"hero","race":"精灵","title":"火种魔法支援 / 贤者残缺命格","faction":"火种","rank":"史诗","lv":14,"hp":72,"mp":145,"sp":0,"def":15,"init":3,"regen":0,"tactic":"harasser","hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":16,"体质":12,"智力":24,"感知":16,"魅力":16},"attacks":[{"name":"元素重构射线","role":"attack","type":"瞬发混合元素","attr":"智力","hit":13,"dice":"5d8+7","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"thunder","eff":"无咏唱混合元素射线"},{"name":"万象真理·弱点暴露","role":"harass","type":"法则破防","attr":"智力","hit":15,"dice":"3d8+6","cost":{"MP":15},"hits":1,"aoe":2,"auto":true,"elem":"thunder","eff":"暴露弱点破甲-3、致盲-3、削弱"},{"name":"✦奥义·万象补完","role":"support","type":"史诗奥义/真理领域","attr":"智力","hit":0,"dice":"4d8+14","cost":{"MP":65},"hits":1,"aoe":5,"auto":true,"elem":"thunder","isUltimate":true,"eff":"展开完全真理领域强化全队并护盾"}],"specialRules":[{"tier":"blessing","name":"贤者残缺·元素重构","effectType":"debuff_aura","value":2,"value2":1,"desc":"拆解敌方术式，全场敌方防御-2、命中-1"}],"laws":[],"equips":[{"slot":"双手","name":"元素重构射线","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗附魔法袍","effect":"史诗制式防具·防御15（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"if_kyle","name":"勇者·凯尔（终焉IF）","group":"终焉纪元IF·勇者小队与火种","sideHint":"hero","race":"人类","title":"火种前线突击兵 / 勇者残缺命格","faction":"火种","rank":"史诗","lv":14,"hp":180,"mp":0,"sp":95,"def":19,"init":3,"regen":0,"tactic":"assassin","hasCanonicalStats":true,"attrs":{"力量":22,"敏捷":16,"体质":18,"智力":10,"感知":14,"魅力":14},"attacks":[{"name":"黑铁大剑","role":"attack","type":"近战/斩击","attr":"力量","hit":12,"dice":"3d8+6","cost":{},"hits":1,"aoe":1,"auto":false,"critMin":18,"elem":"phys","eff":"18-20暴击"},{"name":"绝境斩杀","role":"execute","type":"破盾斩杀","attr":"力量","hit":14,"dice":"4d10+8","cost":{"SP":12},"hits":1,"aoe":1,"auto":false,"elem":"phys","eff":"无视护盾，残血触发斩杀并挂易伤"},{"name":"✦奥义·守护之刃","role":"attack","type":"史诗奥义/真伤反击","attr":"力量","hit":16,"dice":"8d10+10","cost":{"SP":45},"hits":1,"aoe":1,"auto":true,"elem":"holy","isUltimate":true,"eff":"无视防御与抗性的终极守护斩击"}],"specialRules":[{"tier":"blessing","name":"勇者残缺·不屈残响","effectType":"revive","value":1,"value2":35,"desc":"HP归零时锁血复活重返战场（每场1次）"},{"tier":"blessing","name":"勇者残缺·兵刃共鸣","effectType":"crit_boost","value":18,"value2":0,"desc":"暴击范围扩大至18-20"}],"laws":[],"equips":[{"slot":"双手","name":"黑铁大剑","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御19（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"ifnpc_char_终焉纪元_查理曼_阿尔比恩","name":"查理曼·阿尔比恩","group":"终焉纪元IF·勇者小队与火种","sideHint":"hero","race":"人类","title":"火种·地下圣殿骑士 / 阿尔比恩王室遗脉","faction":"火种","rank":"精英","lv":11,"hp":115,"mp":30,"sp":45,"def":18,"init":1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":18,"敏捷":12,"体质":16,"智力":14,"感知":16,"魅力":14},"attacks":[{"name":"破誓长剑","type":"近战/力量","attr":"力量","hit":8,"dice":"1d10+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"对教廷圣卫额外造成1d6破甲伤害","role":"attack"},{"name":"铁砧壁垒·嘲讽守御","role":"defend","type":"防御/护盾","attr":"体质","hit":0,"dice":"2d8+12","cost":{"SP":4},"hits":1,"aoe":1,"auto":true,"elem":"earth","eff":"获得护盾、自身防御+4并嘲讽吸引敌方火力2轮"}],"abilities":["绝境守护: 周围有友方HP低于30%时，可消耗反应动作代其承受一次攻击。","圣印共鸣: 在艾蕾亚半径50尺内，全豁免检定获得优势。"],"ougis":[],"powers":[],"mechanics":[],"tactic":"tank","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"破誓长剑","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式板甲","effect":"精英制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"ifnpc_char_终焉纪元_莉莉安_艾尔西尔","name":"莉莉安·艾尔西尔","group":"终焉纪元IF·勇者小队与火种","sideHint":"hero","race":"精灵","title":"火种·魔导助手 / 星辉之树残存容器 / 活体古籍","faction":"火种","rank":"精英","lv":10,"hp":65,"mp":140,"sp":55,"def":14,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":16,"体质":10,"智力":18,"感知":22,"魅力":16},"attacks":[{"name":"星辉残光","type":"神术/感知","attr":"感知","hit":10,"dice":"3d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"附带轻微荧光标记，消除目标隐蔽","role":"attack"}],"abilities":["星树微鸣: 感知方圆十里内所有植物的枯荣状态，对魔潮污染有极高敏感度。","古籍共鸣: 协助施法时，使主施法者（如希尔薇娅）的MP消耗降低20%。"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"星辉残光","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英附魔法袍","effect":"精英制式防具·防御14（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"ifnpc_char_终焉纪元_加洛_戈尔卡","name":"加洛·戈尔卡","group":"终焉纪元IF·勇者小队与火种","sideHint":"hero","race":"兽人（狼族返祖后裔）","title":"火种·突击兵 / 乌尔加特大汗遗孤","faction":"火种","rank":"超凡","lv":8,"hp":85,"mp":30,"sp":35,"def":15,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":16,"体质":16,"智力":10,"感知":14,"魅力":10},"attacks":[{"name":"缺口双斧","type":"近战/力量","attr":"力量","hit":7,"dice":"1d8+3","cost":{},"hits":2,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"双持武器，每轮可攻击两次","role":"attack"}],"abilities":["狼族嗅觉: 察觉检定（嗅觉）获得优势，能闻出方圆两里内魔兽的血腥味。","追赶者的执念: 目视卡拉进入战斗时，移动速度提升10尺，第一次攻击获得优势。"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"缺口双斧","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式护甲","effect":"超凡制式防具·防御15（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"ifnpc_char_终焉纪元_雷诺_弗拉克拉","name":"雷诺·弗拉克拉","group":"终焉纪元IF·勇者小队与火种","sideHint":"hero","race":"龙裔（极度稀薄混血）","title":"火种·前线重装步兵 / 尼弗海姆王族后裔 / 龙血寻回者","faction":"火种","rank":"超凡","lv":7,"hp":92,"mp":30,"sp":40,"def":17,"init":0,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":18,"敏捷":10,"体质":18,"智力":10,"感知":12,"魅力":10},"attacks":[{"name":"铁制战锤","type":"近战/力量","attr":"力量","hit":6,"dice":"1d8+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"对装甲目标有较好击碎效果","role":"attack"},{"name":"铁砧壁垒·嘲讽守御","role":"defend","type":"防御/护盾","attr":"体质","hit":0,"dice":"2d8+12","cost":{"SP":4},"hits":1,"aoe":1,"auto":true,"elem":"earth","eff":"获得护盾、自身防御+4并嘲讽吸引敌方火力2轮"}],"abilities":["凡人之躯: 没有龙鳞与龙息，但保留微弱的抗寒能力。","盾墙: 消耗动作举起巨盾，为身后友军提供全掩蔽，自身防御值+2、移动速度降为0。"],"ougis":[],"powers":[],"mechanics":[],"tactic":"tank","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"铁制战锤","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式板甲","effect":"超凡制式防具·防御17（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"if_omnis_3phase","name":"终焉渊神·奥姆尼斯（IF三阶段）","group":"终焉纪元IF·渊神与七大统领","sideHint":"enemy","race":"魔族（渊神神格化）","title":"一阶段·镜像之影（IF终焉神格完全体）","faction":"魔临帝国·渊神之池","rank":"神话","lv":22,"hp":580,"mp":800,"sp":250,"def":26,"init":6,"regen":15,"tactic":"summoner","hasCanonicalStats":true,"attrs":{"力量":24,"敏捷":24,"体质":24,"智力":28,"感知":22,"魅力":26},"attacks":[{"name":"法则拟态武装","role":"execute","type":"自适应真伤","attr":"力量","hit":19,"dice":"5d10+12","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"无视护盾的法则拟态强击"},{"name":"魔潮指令·渊兵降临","role":"summon","type":"召唤/魔潮","attr":"智力","hit":0,"dice":"","cost":{"MP":20},"hits":1,"aoe":1,"auto":true,"elem":"dark","eff":"每2轮召唤2只渊神眷属魔兽","summon":{"name":"渊神魔潮眷属","rank":"精英","hp":120,"def":17,"dice":"3d8+6","hit":10,"role":"attacker","elem":"dark","triggerMode":"every_n","triggerRound":2,"count":2,"maxActive":4,"duration":4}},{"name":"✦奥义·镜像篡夺·渊潮降世","role":"attack","type":"神话奥义","attr":"智力","hit":20,"dice":"7d10+14","cost":{"MP":120},"hits":1,"aoe":4,"auto":true,"elem":"dark","isUltimate":true,"eff":"覆盖全场的渊神镜像爆发"}],"specialRules":[{"tier":"power","name":"绝对遮蔽·神域护佑","effectType":"dmg_reduce","value":25,"value2":0,"desc":"偏移预判与探查，减伤25%"},{"tier":"power","name":"镜像倒影·反伤","effectType":"reflect","value":20,"value2":0,"desc":"反弹20%外来伤害"}],"phases":[{"phaseNum":2,"name":"终焉渊神·二阶段（完美渊神）","rank":"神话","lv":25,"hp":980,"mp":1200,"sp":100,"def":28,"init":8,"regen":55,"attrs":{"力量":20,"敏捷":20,"体质":26,"智力":32,"感知":30,"魅力":30},"attacks":[{"name":"渊神制裁","role":"attack","type":"扭曲光辉","attr":"智力","hit":20,"dice":"7d10+14","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"holy","eff":"无视抗性的扭曲神光"},{"name":"异端剥夺","role":"control","type":"神格剥夺/真伤","attr":"智力","hit":20,"dice":"8d10+10","cost":{"MP":40},"hits":1,"aoe":1,"auto":true,"elem":"dark","eff":"强制剥夺加护与行动1轮"},{"name":"✦奥义·渊神之池·净世潮汐","role":"attack","type":"神话奥义","attr":"智力","hit":22,"dice":"8d10+16","cost":{"MP":180},"hits":1,"aoe":5,"auto":true,"elem":"dark","isUltimate":true,"eff":"神格降临全体深渊制裁"}],"specialRules":[{"tier":"power","name":"渊神之池·神格重构","effectType":"revive","value":1,"value2":50,"desc":"魔临三百年信仰托底，二阶段被击破时强制重构恢复50%HP（限1次）"},{"tier":"power","name":"神明躯壳·免疫减伤","effectType":"control_immune","value":1,"value2":0,"desc":"免疫暴击、异常、即死与物理破甲"},{"tier":"power","name":"完美神躯·减免","effectType":"dmg_reduce","value":25,"value2":0,"desc":"减免25%伤害"},{"tier":"power","name":"渊神领域·真伤压制","effectType":"true_dmg_aura","value":15,"value2":0,"desc":"每轮对敌方全员造成15点精神污染真伤"},{"tier":"law","name":"渊神领域·神威","effectType":"debuff_aura","value":2,"value2":2,"desc":"压制敌方全员防御-2、命中-2"}],"announce":"镜像之影破碎！渊神之池三百年信仰汇聚——进入【二阶段·完美渊神（HP 980 · 神格重构1次）】！"},{"phaseNum":3,"name":"终焉渊神·三阶段（种族残渣·绝望相）","rank":"神话","lv":25,"hp":2800,"mp":0,"sp":0,"def":21,"init":0,"regen":95,"attrs":{"力量":30,"敏捷":10,"体质":30,"智力":10,"感知":10,"魅力":10},"attacks":[{"name":"腐败触须横扫","role":"attack","type":"巨力范围","attr":"力量","hit":20,"dice":"6d12+16","cost":{},"hits":1,"aoe":3,"auto":false,"elem":"phys","eff":"30尺范围吞噬横扫"},{"name":"遗民哀嚎","role":"harass","type":"精神哀嚎","attr":"力量","hit":20,"dice":"6d8+10","cost":{},"hits":1,"aoe":5,"auto":true,"elem":"dark","eff":"百尺范围精神哀嚎压制全员"},{"name":"✦奥义·渊海永劫·残渣葬送","role":"attack","type":"终焉奥义","attr":"力量","hit":22,"dice":"8d10+18","cost":{},"hits":1,"aoe":5,"auto":true,"elem":"dark","isUltimate":true,"eff":"吞噬万千信仰残骸的终极爆发"}],"specialRules":[{"tier":"power","name":"三源命核·概念侵蚀","effectType":"reflect","value":22,"value2":0,"desc":"受击反伤22%概念腐蚀"},{"tier":"power","name":"绝望相·霸体","effectType":"control_immune","value":1,"value2":0,"desc":"免疫控制"},{"tier":"power","name":"终焉绝望领域","effectType":"true_dmg_aura","value":16,"value2":0,"desc":"每轮对所有敌方单位造成16点绝望暗蚀真伤"},{"tier":"law","name":"法则·魔临永夜","effectType":"debuff_aura","value":3,"value2":2,"desc":"空间死锁，敌方防御-3、命中-2"}],"announce":"完美神躯剥落！三源命核终末暴露——进入【三阶段·终焉绝望相（HP 2800）】！"}],"laws":[],"equips":[{"slot":"双手","name":"法则拟态武装","effect":"神话制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"神话制式板甲","effect":"神话制式防具·防御26（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"if_cmd_7","name":"第七统领·「苍骸」阿斯蒙蒂斯","group":"终焉纪元IF·渊神与七大统领","sideHint":"enemy","race":"霜死龙无头骑士","title":"终焉七大统领之一 / 极北霜骸之主","faction":"渊神七统领","rank":"史诗","lv":16,"hp":290,"mp":80,"sp":110,"def":26,"init":4,"regen":0,"tactic":"harasser","hasCanonicalStats":true,"attrs":{"力量":19,"敏捷":18,"体质":18,"智力":14,"感知":16,"魅力":12},"attacks":[{"name":"冻魂长枪","role":"execute","type":"无视物甲/冰穿","attr":"力量","hit":13,"dice":"2d10+8+2d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"ice","eff":"无视物甲与护盾"},{"name":"霜死龙啃咬","role":"harass","type":"寒冷减速","attr":"力量","hit":12,"dice":"3d8+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"ice","eff":"龙咬破甲致盲"},{"name":"✦奥义·霜死龙·冻魂风暴","role":"control","type":"史诗奥义/冻魂控制","attr":"智力","hit":16,"dice":"5d8+10","cost":{"SP":55},"hits":1,"aoe":3,"auto":true,"elem":"ice","isUltimate":true,"eff":"60尺锥形极寒冻魂风暴冻结1轮"}],"specialRules":[{"tier":"power","name":"死亡暴风雪","effectType":"true_dmg_aura","value":10,"value2":0,"desc":"每轮对所有敌人造成10点极寒真伤"}],"laws":[],"equips":[{"slot":"双手","name":"冻魂长枪","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御26（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"if_cmd_1","name":"第一统领·「篡权者」贝利亚尔","group":"终焉纪元IF·渊神与七大统领","sideHint":"enemy","race":"魔化黑骑士","title":"终焉七大统领之一 / 帝国腹地统治者","faction":"渊神七统领","rank":"史诗","lv":16,"hp":320,"mp":40,"sp":120,"def":28,"init":4,"regen":0,"tactic":"tank","hasCanonicalStats":true,"attrs":{"力量":20,"敏捷":16,"体质":20,"智力":14,"感知":12,"魅力":15},"attacks":[{"name":"渊金重剑","role":"attack","type":"近战/斩击","attr":"力量","hit":14,"dice":"2d10+9","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","eff":"重剑斩击"},{"name":"肩甲魔导炮","role":"attack","type":"远程/力场","attr":"智力","hit":12,"dice":"3d8+6","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"thunder","eff":"贯穿魔导炮"},{"name":"过载冲锋","role":"control","type":"突进击倒","attr":"力量","hit":14,"dice":"2d10+9","cost":{"SP":10},"hits":1,"aoe":1,"auto":false,"elem":"phys","eff":"击倒眩晕1轮"},{"name":"✦奥义·破晓者的终誓","role":"execute","type":"史诗奥义","attr":"力量","hit":16,"dice":"4d12+12","cost":{"SP":50},"hits":1,"aoe":2,"auto":true,"elem":"thunder","isUltimate":true,"eff":"无视护盾与减伤的终誓重斩"},{"name":"铁砧壁垒·嘲讽守御","role":"defend","type":"防御/护盾","attr":"体质","hit":0,"dice":"2d8+12","cost":{"SP":4},"hits":1,"aoe":1,"auto":true,"elem":"earth","eff":"获得护盾、自身防御+4并嘲讽吸引敌方火力2轮"}],"specialRules":[{"tier":"power","name":"渊金黑骑士甲","effectType":"dmg_reduce","value":20,"value2":0,"desc":"渊金装甲减伤20%"},{"tier":"power","name":"装甲免控","effectType":"control_immune","value":1,"value2":0,"desc":"免疫恐惧魅惑毒素"}],"laws":[],"equips":[{"slot":"双手","name":"渊金重剑","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御28（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"if_cmd_2","name":"第二统领·「伪圣」萨麦尔","group":"终焉纪元IF·渊神与七大统领","sideHint":"enemy","race":"畸变堕天使","title":"终焉七大统领之一 / 王国异端审判者","faction":"渊神七统领","rank":"史诗","lv":15,"hp":260,"mp":120,"sp":150,"def":22,"init":3,"regen":0,"tactic":"summoner","hasCanonicalStats":true,"attrs":{"力量":14,"敏捷":16,"体质":16,"智力":20,"感知":18,"魅力":22},"attacks":[{"name":"盲信者傀儡召唤","role":"summon","type":"召唤/自爆傀儡","attr":"魅力","hit":0,"dice":"1d6","cost":{"SP":12},"hits":1,"aoe":1,"auto":true,"elem":"dark","eff":"每2轮召唤2具HP40盲信者傀儡","summon":{"name":"盲信者傀儡","rank":"普通","hp":45,"def":13,"dice":"3d6+3","hit":8,"role":"attacker","elem":"dark","triggerMode":"every_n","triggerRound":2,"count":2,"maxActive":4,"duration":4}},{"name":"黑泥鞭","role":"harass","type":"心灵/削弱","attr":"魅力","hit":12,"dice":"2d8+7","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"心灵鞭笞削弱命中"},{"name":"渊神祈祷","role":"control","type":"精神压制","attr":"魅力","hit":13,"dice":"2d6+6","cost":{"SP":12},"hits":1,"aoe":2,"auto":false,"elem":"dark","eff":"令敌方1轮无法攻击"},{"name":"✦奥义·万脸圣咏","role":"dot","type":"史诗奥义/心灵毒咏","attr":"魅力","hit":15,"dice":"4d8+8","cost":{"SP":60},"hits":1,"aoe":4,"auto":true,"elem":"dark","isUltimate":true,"eff":"群体狂信持续心灵侵蚀"}],"specialRules":[],"laws":[],"equips":[{"slot":"双手","name":"黑泥鞭","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御22（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"if_cmd_6","name":"第六统领·「兽主」玛门","group":"终焉纪元IF·渊神与七大统领","sideHint":"enemy","race":"百兽缝合巨兽","title":"终焉七大统领之一 / 兽人荒原暴君","faction":"渊神七统领","rank":"史诗","lv":15,"hp":300,"mp":0,"sp":70,"def":24,"init":3,"regen":0,"tactic":"berserker","hasCanonicalStats":true,"attrs":{"力量":21,"敏捷":18,"体质":20,"智力":6,"感知":14,"魅力":10},"attacks":[{"name":"铁角冲撞","role":"attack","type":"巨力冲撞","attr":"力量","hit":12,"dice":"2d10+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","eff":"狂暴冲撞"},{"name":"鹰翼蛇尾连击","role":"attack","type":"双段连击","attr":"力量","hit":12,"dice":"2d8+7","cost":{"SP":6},"hits":2,"aoe":1,"auto":false,"elem":"phys","eff":"高速俯击与绞杀二连"},{"name":"✦奥义·百兽尸山·狂乱","role":"attack","type":"史诗奥义","attr":"力量","hit":15,"dice":"4d10+12","cost":{"SP":40},"hits":2,"aoe":2,"auto":true,"elem":"phys","isUltimate":true,"eff":"全速狂乱连斩"}],"specialRules":[{"tier":"power","name":"百兽之躯","effectType":"lifesteal","value":15,"value2":0,"desc":"嗜血狂性吸血15%"}],"laws":[],"equips":[{"slot":"双手","name":"铁角冲撞","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御24（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"if_cmd_3","name":"第三统领·「贪餮」利维坦","group":"终焉纪元IF·渊神与七大统领","sideHint":"enemy","race":"深海舰骸巨兽","title":"终焉七大统领之一 / 近海封锁主宰","faction":"渊神七统领","rank":"史诗","lv":15,"hp":340,"mp":60,"sp":90,"def":26,"init":1,"regen":0,"tactic":"tank","hasCanonicalStats":true,"attrs":{"力量":22,"敏捷":10,"体质":22,"智力":12,"感知":14,"魅力":10},"attacks":[{"name":"舰桥巨口","role":"execute","type":"穿刺/吞噬斩杀","attr":"力量","hit":13,"dice":"4d8+10","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"water","eff":"残血直接吞噬斩杀"},{"name":"触手横扫","role":"attack","type":"范围钝击","attr":"力量","hit":12,"dice":"2d10+8","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"phys","eff":"巨鱿触手横扫"},{"name":"毒潮吐息","role":"dot","type":"剧毒锥形","attr":"体质","hit":12,"dice":"4d6+4","cost":{"SP":10},"hits":1,"aoe":3,"auto":true,"elem":"dark","eff":"毒潮持续侵蚀"},{"name":"✦奥义·深渊之喉","role":"attack","type":"史诗奥义/漩涡吸血","attr":"力量","hit":15,"dice":"5d10+10","cost":{"SP":45},"hits":1,"aoe":4,"auto":true,"elem":"water","isUltimate":true,"eff":"漩涡拖曳全体穿刺并回复生命"},{"name":"铁砧壁垒·嘲讽守御","role":"defend","type":"防御/护盾","attr":"体质","hit":0,"dice":"2d8+12","cost":{"SP":4},"hits":1,"aoe":1,"auto":true,"elem":"earth","eff":"获得护盾、自身防御+4并嘲讽吸引敌方火力2轮"}],"specialRules":[{"tier":"power","name":"沉船装甲","effectType":"dmg_reduce","value":18,"value2":0,"desc":"铁甲船骸减伤18%"},{"tier":"power","name":"深渊吞噬吸血","effectType":"lifesteal","value":25,"value2":0,"desc":"伤害25%转化为生命"}],"laws":[],"equips":[{"slot":"双手","name":"舰桥巨口","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御26（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"if_cmd_4","name":"第四统领·「枯蚀」亚巴顿","group":"终焉纪元IF·渊神与七大统领","sideHint":"enemy","race":"蚀秽树魔领主","title":"终焉七大统领之一 / 密林腐化者","faction":"渊神七统领","rank":"史诗","lv":14,"hp":250,"mp":90,"sp":100,"def":20,"init":2,"regen":0,"tactic":"summoner","hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":12,"体质":18,"智力":16,"感知":16,"魅力":8},"attacks":[{"name":"蚀秽树魔群召唤","role":"summon","type":"召唤/树魔群","attr":"智力","hit":0,"dice":"1d6","cost":{"SP":10},"hits":1,"aoe":1,"auto":true,"elem":"dark","eff":"每2轮召唤3只蚀秽树魔缠抱下毒","summon":{"name":"蚀秽树魔","rank":"普通","hp":35,"def":13,"dice":"2d6+3","hit":8,"role":"harasser","elem":"dark","triggerMode":"every_n","triggerRound":2,"count":3,"maxActive":5,"duration":4}},{"name":"荆棘骨爪","role":"attack","type":"穿刺","attr":"力量","hit":11,"dice":"2d8+7","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","eff":"黑荆棘骨爪穿刺"},{"name":"孢子喷吐","role":"dot","type":"毒雾持续","attr":"智力","hit":10,"dice":"2d6+5","cost":{},"hits":1,"aoe":2,"auto":true,"elem":"dark","eff":"毒孢子持续腐化"},{"name":"✦奥义·灰绿安魂曲","role":"dot","type":"史诗奥义","attr":"智力","hit":14,"dice":"4d8+8","cost":{"SP":55},"hits":1,"aoe":4,"auto":true,"elem":"dark","isUltimate":true,"eff":"群体吸毒回血"}],"specialRules":[{"tier":"power","name":"枯萎汲取","effectType":"lifesteal","value":20,"value2":0,"desc":"汲取20%生命"}],"laws":[],"equips":[{"slot":"双手","name":"荆棘骨爪","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御20（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"if_cmd_5","name":"第五统领·「熔火」贝鲁塞巴布","group":"终焉纪元IF·渊神与七大统领","sideHint":"enemy","race":"熔岩黑曜石炎魔","title":"终焉七大统领之一 / 大锻炉霸主","faction":"渊神七统领","rank":"史诗","lv":14,"hp":280,"mp":50,"sp":80,"def":24,"init":0,"regen":12,"tactic":"berserker","hasCanonicalStats":true,"attrs":{"力量":22,"敏捷":8,"体质":20,"智力":10,"感知":12,"魅力":12},"attacks":[{"name":"万吨巨锤","role":"attack","type":"钝击震波","attr":"力量","hit":12,"dice":"3d10+9","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"fire","eff":"5尺震波重锤"},{"name":"烙铁锁链","role":"dot","type":"火焰缠绕","attr":"力量","hit":11,"dice":"2d6+7","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"fire","eff":"炽热锁链持续灼烧"},{"name":"锻炉汲取","role":"heal","type":"岩浆自愈","attr":"体质","hit":0,"dice":"3d10+6","cost":{"SP":8},"hits":1,"aoe":1,"auto":true,"elem":"fire","isHeal":true,"healDice":"3d10+6","eff":"汲取岩浆回血"},{"name":"✦奥义·大锻炉·万吨锤落","role":"attack","type":"史诗奥义","attr":"力量","hit":15,"dice":"6d10+10","cost":{"SP":45},"hits":1,"aoe":3,"auto":true,"elem":"fire","isUltimate":true,"eff":"岩浆喷涌全体钝火爆发"}],"specialRules":[{"tier":"power","name":"熔岩之躯","effectType":"reflect","value":15,"value2":0,"desc":"炽热岩浆反弹15%近身灼伤"}],"laws":[],"equips":[{"slot":"双手","name":"万吨巨锤","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御24（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"boss_阿兹_泰拉","name":"阿兹·泰拉","group":"魔物BOSS","sideHint":"enemy","race":"火山巨蜥（远古霸主）","title":"传说级（非人类法则）","faction":"乌尔坎·中部死火山底部","rank":"传说","lv":20,"hp":560,"mp":180,"sp":110,"def":26,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":32,"敏捷":12,"体质":30,"智力":8,"感知":14,"魅力":18},"attacks":[{"name":"熔岩吐息","type":"火","attr":"敏捷","hit":14,"dice":"8d10","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"fire","isHeal":false,"healDice":"","eff":"敏捷DC21半伤，地面留下熔岩每轮2d6","role":"attack"},{"name":"六翼风压","type":"风","attr":"敏捷","hit":13,"dice":"4d10","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"wind","isHeal":false,"healDice":"","eff":"力量DC20，失败被吹飞","role":"attack"},{"name":"尾击","type":"物理","attr":"力量","hit":14,"dice":"4d10+10","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"半径25尺","role":"attack"},{"name":"火山灰暴","type":"环境","attr":"力量","hit":14,"dice":"2d8","cost":{},"hits":1,"aoe":1,"auto":true,"elem":"fire","isHeal":false,"healDice":"","eff":"命中-2，持续整场","role":"attack"}],"abilities":["火山之躯: 免疫火焰并吸收火焰伤害回复等量HP","远古威压: 半径100尺内意志DC21，失败恐惧2轮","机制·熔核: 胸口熔核是唯一弱点，以-6命中攻击熔核时伤害翻倍并使其冷却1轮"],"ougis":[],"powers":["火山领域·泰拉: 以自身为中心半径300尺化为活火山，每轮随机喷发4d10火，持续5轮，每场1次。"],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"boss_熔炉残神","name":"熔炉残神·失控古偶","group":"魔物BOSS","sideHint":"enemy","race":"先民神性构装（古代魔导机甲）","title":"五阶·古代遗迹终极守卫","faction":"奥尔德南旧矿脉 / 先民遗迹（无主失控）","rank":"传说","lv":18,"hp":430,"mp":180,"sp":110,"def":23,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":26,"敏捷":10,"体质":25,"智力":9,"感知":14,"魅力":14},"attacks":[{"name":"熔岩重锤","type":"物理/火焰","attr":"智力","hit":13,"dice":"3d12+8+2d6","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"fire","isHeal":false,"healDice":"","eff":"半径10尺震荡，力量DC19失败击退10尺","role":"attack"},{"name":"炉心光束","type":"火焰/神圣力场","attr":"敏捷","hit":12,"dice":"5d10","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"fire","isHeal":false,"healDice":"","eff":"敏捷DC19半伤，冷却2轮","role":"attack"},{"name":"蒸汽排爆","type":"火焰","attr":"智力","hit":14,"dice":"3d8","cost":{},"hits":1,"aoe":2,"auto":true,"elem":"fire","isHeal":false,"healDice":"","eff":"体质DC18半伤，仅在过热切换冷却时喷发","role":"attack"},{"name":"✦奥义·先民协议·神火熔毁","type":"奥义大招","attr":"敏捷","hit":17,"dice":"8d10","cost":{"MP":35},"hits":1,"aoe":2,"auto":true,"elem":"fire","isHeal":false,"isUltimate":true,"eff":"先民协议·神火熔毁: HP低于150时启动1次；炉心抽干古神残辉超频蓄能1轮，下轮向半径40尺倾泻鎏金火雨与神性力场冲击，造成8d10火焰/力场混合伤害（敏捷D","role":"attack"}],"abilities":["机制·过热循环: 战斗按3轮一周期循环——前2轮为「炽热炉心」形态（攻击额外+2d6火焰，防御23）；第3轮强制进入「排热冷却」形态，背部散热阀完全开启（防御骤降至17，精准攻击散热阀伤害翻倍），持续1轮后恢复","机制·残存神性威压: 体内封装的古神能源赋予其微弱神格余威——每轮开始时，半径30尺内所有非传说级生物需意志DC18，失败陷入「震慑压迫」1轮（命中-2）；且所有常规低阶法术（Lv.5以下）对其伤害减免8点","弱点与抗性: 弱点雷电（过载干扰晶管，命中后使其下轮命中-2）、寒冷（可将其冷却期延长1轮）；免疫火焰、毒素、流血、精神控制"],"ougis":["先民协议·神火熔毁: HP低于150时启动1次；炉心抽干古神残辉超频蓄能1轮，下轮向半径40尺倾泻鎏金火雨与神性力场冲击，造成8d10火焰/力场混合伤害（敏捷DC21半伤），发动后自身直接过热瘫痪1轮（防御降至15），每场1次"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"boss_朽龙","name":"朽龙","group":"魔物BOSS","sideHint":"enemy","race":"朽龙（远古龙骸）","title":"五阶·灾兽（亡灵龙）","faction":"莫尔加纳·黯渊","rank":"史诗","lv":17,"hp":380,"mp":110,"sp":80,"def":21,"init":2,"regen":15,"hasCanonicalStats":true,"attrs":{"力量":24,"敏捷":10,"体质":22,"智力":4,"感知":10,"魅力":16},"attacks":[{"name":"腐龙息","type":"死蚀","attr":"智力","hit":11,"dice":"5d8","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"体质DC19半伤，伤口腐烂每轮1d6持续3轮","role":"attack"},{"name":"骨尾横扫","type":"物理","attr":"敏捷","hit":12,"dice":"3d10+7","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"半径15尺，敏捷DC17半伤","role":"attack"},{"name":"咬碎","type":"物理","attr":"智力","hit":12,"dice":"2d10+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"命中后附加1d8死蚀","role":"attack"},{"name":"✦奥义·灾兽·朽世龙息","type":"奥义大招","attr":"智力","hit":14,"dice":"8d10","cost":{"MP":33},"hits":1,"aoe":2,"auto":true,"elem":"dark","isHeal":false,"isUltimate":true,"eff":"灾兽·朽世龙息：蓄力一轮，下一轮60尺锥形8d10死蚀（体质DC20半伤），每场1次","role":"attack"}],"abilities":["龙威·朽: 半径60尺内敌人意志DC18，失败攻击-2","亡骸再生: 每轮回15HP；本回合受到火焰或圣光伤害则无法再生","机制·龙骸核心: 胸口腐肉下露出龙晶，以-4命中精准攻击龙晶可使其暴露，暴露期间受到伤害翻倍"],"ougis":["灾兽·朽世龙息：蓄力一轮，下一轮60尺锥形8d10死蚀（体质DC20半伤），每场1次"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"boss_渊泥吞噬者","name":"渊泥吞噬者","group":"魔物BOSS","sideHint":"enemy","race":"渊泥巨怪","title":"五阶·灾兽（无定形）","faction":"乌尔坎·南部大沼泽","rank":"史诗","lv":17,"hp":450,"mp":110,"sp":80,"def":18,"init":-4,"regen":20,"hasCanonicalStats":true,"attrs":{"力量":30,"敏捷":4,"体质":32,"智力":2,"感知":10,"魅力":4},"attacks":[{"name":"酸沼吞噬","type":"酸蚀","attr":"敏捷","hit":12,"dice":"4d10","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"敏捷DC18，失败被拖入泥中窒息","role":"attack"},{"name":"骨潮拍击","type":"物理","attr":"力量","hit":11,"dice":"3d10+10","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"water","isHeal":false,"healDice":"","eff":"半径20尺，击退","role":"attack"},{"name":"泥陷","type":"环境","attr":"体质","hit":11,"dice":"2d6","cost":{},"hits":1,"aoe":1,"auto":true,"elem":"phys","isHeal":false,"healDice":"","eff":"每轮对区域内目标，移动力减半","role":"attack"},{"name":"✦奥义·灾兽·渊泥灭顶","type":"奥义大招","attr":"敏捷","hit":14,"dice":"6d10","cost":{"MP":33},"hits":1,"aoe":2,"auto":true,"elem":"water","isHeal":false,"isUltimate":true,"eff":"灾兽·渊泥灭顶：整片沼泽液化为酸海，半径150尺内6d10酸蚀（敏捷DC19半伤），每场1次","role":"attack"}],"abilities":["沼泽化身: 物理伤害减半；免疫击倒与擒抱；处于沼泽中每轮回20HP","无定形: 无法被背刺或精准打击","机制·沼泽即本体: 离开沼泽区域后防御-6且每轮失去15HP；冻结沼泽可使其减速"],"ougis":["灾兽·渊泥灭顶：整片沼泽液化为酸海，半径150尺内6d10酸蚀（敏捷DC19半伤），每场1次"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"boss_震地羽蛇","name":"震地羽蛇","group":"魔物BOSS","sideHint":"enemy","race":"羽蛇","title":"五阶·灾兽（图腾级）","faction":"乌尔坎·最深处","rank":"史诗","lv":17,"hp":360,"mp":110,"sp":80,"def":19,"init":4,"regen":20,"hasCanonicalStats":true,"attrs":{"力量":22,"敏捷":16,"体质":20,"智力":8,"感知":16,"魅力":20},"attacks":[{"name":"风暴吐息","type":"雷风","attr":"敏捷","hit":12,"dice":"4d10","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"thunder","isHeal":false,"healDice":"","eff":"敏捷DC18半伤，击退10尺","role":"attack"},{"name":"缠绕绞杀","type":"物理","attr":"力量","hit":11,"dice":"3d8+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"力量DC19挣脱，命中后被擒抱","role":"attack"},{"name":"尾击","type":"物理","attr":"力量","hit":10,"dice":"2d10+6","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"半径20尺","role":"attack"},{"name":"✦奥义·灾兽·震地天倾","type":"奥义大招","attr":"敏捷","hit":14,"dice":"4d10","cost":{"MP":33},"hits":1,"aoe":2,"auto":true,"elem":"thunder","isHeal":false,"isUltimate":true,"eff":"灾兽·震地天倾：蓄力一轮，下一轮半径80尺内4d10钝击+4d10雷（敏捷DC19半伤），地形化为震颤地带，每场1次","role":"attack"}],"abilities":["行云布雨: 半径120尺内降下暴雨，远程攻击-2，火焰伤害减半","蜕皮: 每场一次，移除全部负面状态并回复80HP","机制·图腾共鸣: 战场上存在图腾或祭坛时，羽蛇每轮回20HP；摧毁图腾可停止"],"ougis":["灾兽·震地天倾：蓄力一轮，下一轮半径80尺内4d10钝击+4d10雷（敏捷DC19半伤），地形化为震颤地带，每场1次"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"boss_赤岩天星","name":"赤岩天星","group":"魔物BOSS","sideHint":"enemy","race":"硅基晶石生命","title":"五阶·灾兽（硅基生命）","faction":"乌尔坎·红土高原上空","rank":"史诗","lv":16,"hp":300,"mp":110,"sp":80,"def":26,"init":0,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":20,"敏捷":6,"体质":28,"智力":10,"感知":14,"魅力":8},"attacks":[{"name":"重力反转","type":"力场","attr":"力量","hit":10,"dice":"3d10","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"力量DC19，失败升空后摔落受4d6","role":"attack"},{"name":"百倍重力","type":"力场","attr":"体质","hit":10,"dice":"5d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"体质DC20半伤并击倒","role":"attack"},{"name":"晶棱射线","type":"光热","attr":"敏捷","hit":11,"dice":"4d10","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"敏捷DC18半伤","role":"attack"},{"name":"✦奥义·灾兽·坠星","type":"奥义大招","attr":"敏捷","hit":14,"dice":"8d10","cost":{"MP":33},"hits":1,"aoe":2,"auto":true,"elem":"fire","isHeal":false,"isUltimate":true,"eff":"灾兽·坠星：升空后坠落，半径100尺内8d10钝击+4d10火（敏捷DC20半伤），每场1次","role":"attack"}],"abilities":["硅基躯体: 免疫流血、毒素、疾病；物理伤害-4","魔力辐射: 半径30尺内施法者每轮MP-2","机制·晶格共振: 受到雷系伤害后内部共振，下一轮防御-8"],"ougis":["灾兽·坠星：升空后坠落，半径100尺内8d10钝击+4d10火（敏捷DC20半伤），每场1次"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"boss_蚀甲","name":"蚀甲","group":"魔物BOSS","sideHint":"enemy","race":"蚀甲兽（五阶灾兽）","title":"三大灾兽之一 / 蚀骨域领主","faction":"莫尔加纳","rank":"史诗","lv":16,"hp":340,"mp":110,"sp":80,"def":23,"init":-1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":26,"敏捷":8,"体质":26,"智力":3,"感知":12,"魅力":6},"attacks":[{"name":"巨螯碾压","type":"近战/物理","attr":"力量","hit":11,"dice":"3d10+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"命中后力量对抗DC18，失败被钳住直至挣脱","role":"attack"},{"name":"腐甲酸喷","type":"锥形30尺/酸蚀","attr":"力量","hit":9,"dice":"4d8","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"体质DC18半伤，护甲值-2可叠加","role":"attack"},{"name":"万足践踏","type":"半径20尺/物理","attr":"敏捷","hit":8,"dice":"3d6+6","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"敏捷DC16半伤","role":"attack"},{"name":"✦奥义·灾兽·蚀潮灭城","type":"奥义大招","attr":"敏捷","hit":14,"dice":"6d10","cost":{"MP":33},"hits":1,"aoe":1,"auto":true,"elem":"water","isHeal":false,"isUltimate":true,"eff":"灾兽·蚀潮灭城: 蓄力一轮，下一轮对120尺内所有目标造成6d10酸蚀（敏捷DC19半伤），每场1次。","role":"attack"}],"abilities":["蚀骨甲壳: 物理伤害减半；免疫流血与毒素。","潮汐甲群: 每轮开始回复10HP，处于海水或潮湿环境时回复20HP。","机制·甲壳缝隙: 累计承受50点雷系或圣光伤害后甲壳开裂2轮，防御-6且不再减免物理伤害。"],"ougis":["灾兽·蚀潮灭城: 蓄力一轮，下一轮对120尺内所有目标造成6d10酸蚀（敏捷DC19半伤），每场1次。"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"boss_霜陨暴君","name":"霜陨暴君","group":"魔物BOSS","sideHint":"enemy","race":"亚龙（极寒畸变龙裔兽）","title":"四阶·冰原霸主","faction":"尼弗海姆极北冻土","rank":"史诗","lv":16,"hp":360,"mp":110,"sp":80,"def":21,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":25,"敏捷":11,"体质":24,"智力":6,"感知":14,"魅力":13},"attacks":[{"name":"霜爪崩地","type":"物理/寒冷","attr":"敏捷","hit":12,"dice":"3d8+7+1d8","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"ice","isHeal":false,"healDice":"","eff":"震裂脚下冰层，半径10尺敏捷DC17免于滑倒","role":"attack"},{"name":"冰颌撕咬","type":"物理","attr":"力量","hit":12,"dice":"3d10+7","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"ice","isHeal":false,"healDice":"","eff":"命中后附加「冻伤」（下轮移动速度减半）","role":"attack"},{"name":"极寒吐息","type":"寒冷","attr":"智力","hit":11,"dice":"5d8","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"ice","isHeal":false,"healDice":"","eff":"体质DC18半伤，地面冻结成滑冰地形3轮，冷却3轮","role":"attack"},{"name":"✦奥义·冰陨践踏","type":"奥义大招","attr":"敏捷","hit":14,"dice":"6d8","cost":{"MP":33},"hits":1,"aoe":2,"auto":true,"elem":"ice","isHeal":false,"isUltimate":true,"eff":"冰陨践踏: 跃起砸碎冻土引发半径30尺冰柱喷涌，造成6d8寒冷与钝击混合伤害（敏捷DC19半伤），并在战场留下3根可作掩体的冰柱，每场1次","role":"attack"}],"abilities":["机制·碎冰甲壳: 周身覆有3层玄冰甲壳（每层提供+1防御值）；每当单次承受≥25点火焰或重击伤害时崩碎1层，崩碎瞬间向半径10尺溅射2d6冰片穿刺伤（敏捷DC16避开）；3层全破后陷入「裸甲」2轮（防御值降至17）","冻土威压: 半径40尺内温度骤降，非极寒抗性生物每轮结束需体质DC15，失败敏捷检定-2","弱点与抗性: 弱点火焰（伤害额外+8且可直接融化1层甲壳）；免疫寒冷、冰冻"],"ougis":["冰陨践踏: 跃起砸碎冻土引发半径30尺冰柱喷涌，造成6d8寒冷与钝击混合伤害（敏捷DC19半伤），并在战场留下3根可作掩体的冰柱，每场1次"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"boss_雾嚎","name":"雾嚎","group":"魔物BOSS","sideHint":"enemy","race":"雾灵（五阶灾兽·无形体）","title":"三大灾兽之一 / 雾穴之主","faction":"莫尔加纳","rank":"史诗","lv":16,"hp":280,"mp":110,"sp":80,"def":16,"init":7,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":6,"敏捷":20,"体质":16,"智力":6,"感知":16,"魅力":20},"attacks":[{"name":"穿魂嚎叫","type":"精神","attr":"智力","hit":10,"dice":"4d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"意志DC18半伤，失败陷入恐惧1轮","role":"attack"},{"name":"雾触缠绕","type":"暗蚀","attr":"力量","hit":9,"dice":"2d10+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"力量DC17挣脱，命中后目标视野被雾遮蔽","role":"attack"},{"name":"噬忆低语","type":"精神","attr":"智力","hit":11,"dice":"2d6","cost":{},"hits":1,"aoe":2,"auto":true,"elem":"phys","isHeal":false,"healDice":"","eff":"每轮对半径30尺内一个目标","role":"attack"},{"name":"✦奥义·灾兽·万嚎之夜","type":"奥义大招","attr":"智力","hit":14,"dice":"2d8","cost":{"MP":33},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"isUltimate":true,"eff":"灾兽·万嚎之夜: 半径60尺内所有目标意志DC19，失败陷入恐惧并每轮受2d8精神伤害，持续3轮，每场1次。","role":"attack"},{"name":"破绽袭扰·封锁牵制","role":"harass","type":"袭扰/减益","attr":"敏捷","hit":8,"dice":"2d6+4","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"wind","eff":"命中后破甲-3防、致盲-3命中持续2轮"}],"abilities":["无形体: 物理攻击伤害减半；无法被擒抱或绊摔。","雾中潜行: 处于雾中时完全隐形，仅能通过声音与气流判断位置。","机制·风驱散: 强风（风力6级以上或风系法术）使雾嚎显形，显形期间受到伤害翻倍，持续2轮。"],"ougis":["灾兽·万嚎之夜: 半径60尺内所有目标意志DC19，失败陷入恐惧并每轮受2d8精神伤害，持续3轮，每场1次。"],"powers":[],"mechanics":[],"tactic":"harasser","laws":[],"specialRules":[]},{"id":"boss_源血古树","name":"源血古树","group":"魔物BOSS","sideHint":"enemy","race":"源血古树","title":"五阶·灾兽（植物型）","faction":"乌尔坎·巨木密林最深处","rank":"史诗","lv":16,"hp":400,"mp":110,"sp":80,"def":20,"init":-3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":28,"敏捷":4,"体质":30,"智力":6,"感知":16,"魅力":10},"attacks":[{"name":"根须绞杀","type":"物理","attr":"力量","hit":12,"dice":"3d10+8","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"力量DC19挣脱，失败被拖拽","role":"attack"},{"name":"骨刺枝鞭","type":"物理","attr":"力量","hit":11,"dice":"3d8+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"15尺触及，流血1d6每轮","role":"attack"},{"name":"血色花粉","type":"毒素精神","attr":"智力","hit":11,"dice":"2d8","cost":{},"hits":1,"aoe":2,"auto":true,"elem":"dark","isHeal":false,"healDice":"","eff":"体质DC18，失败狂化（攻击+2、防御-4，持续2轮）","role":"attack"},{"name":"✦奥义·灾兽·万根噬地","type":"奥义大招","attr":"敏捷","hit":14,"dice":"5d10","cost":{"MP":33},"hits":1,"aoe":2,"auto":false,"elem":"earth","isHeal":false,"isUltimate":true,"eff":"灾兽·万根噬地：蓄力一轮，下一轮半径80尺内5d10穿刺并擒抱（力量DC20），每场1次","role":"attack"}],"abilities":["根系领域: 半径100尺内视为困难地形；古树能感知领域内一切震动","尸傀操控: 每轮操控2具尸体（HP20/防御10）作战","机制·树心: 树干中央的肉质核心，受到火焰伤害后再生停止"],"ougis":["灾兽·万根噬地：蓄力一轮，下一轮半径80尺内5d10穿刺并擒抱（力量DC20），每场1次"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"boss_苍白绞刑架","name":"苍白绞刑架","group":"魔物BOSS","sideHint":"enemy","race":"魔兽/灾兽","title":"魔兽/灾兽·史诗","faction":"莫尔加纳/荒野","rank":"史诗","lv":14,"hp":220,"mp":110,"sp":80,"def":19,"init":5,"regen":0,"hasCanonicalStats":false,"attrs":{"力量":20,"敏捷":20,"体质":20,"智力":20,"感知":20,"魅力":20},"attacks":[{"name":"重刃斩击","type":"物理","attr":"力量","hit":11,"dice":"3d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"基础标准攻击","role":"attack"}],"abilities":[],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"boss_沉渊巨齿","name":"沉渊巨齿","group":"魔物BOSS","sideHint":"enemy","race":"魔兽/灾兽","title":"魔兽/灾兽·史诗","faction":"莫尔加纳/荒野","rank":"史诗","lv":14,"hp":220,"mp":110,"sp":80,"def":19,"init":5,"regen":0,"hasCanonicalStats":false,"attrs":{"力量":20,"敏捷":20,"体质":20,"智力":20,"感知":20,"魅力":20},"attacks":[{"name":"重刃斩击","type":"物理","attr":"力量","hit":11,"dice":"3d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"基础标准攻击","role":"attack"}],"abilities":[],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"boss_苍穹雷喙","name":"苍穹雷喙·风暴古鹫","group":"魔物BOSS","sideHint":"enemy","race":"风暴魔兽（巨型猛禽）","title":"三阶顶峰·空域霸主","faction":"艾瑟尔邦联高空云海","rank":"精英","lv":13,"hp":255,"mp":55,"sp":55,"def":19,"init":5,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":19,"敏捷":22,"体质":18,"智力":8,"感知":18,"魅力":12},"attacks":[{"name":"雷喙贯刺","type":"物理/雷电","attr":"智力","hit":10,"dice":"2d10+5+1d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"thunder","isHeal":false,"healDice":"","eff":"高空俯冲40尺以上发动时命中+2、额外+1d8伤害","role":"attack"},{"name":"暴风双翼","type":"风元素","attr":"敏捷","hit":9,"dice":"2d8+4","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"wind","isHeal":false,"healDice":"","eff":"力量DC16，失败被吹退15尺并吹散烟雾/轻型投射物","role":"attack"},{"name":"落雷羽矢","type":"雷电","attr":"智力","hit":10,"dice":"2d8+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"thunder","isHeal":false,"healDice":"","eff":"可选至多3名目标各射出一枚带电飞羽","role":"attack"},{"name":"✦奥义·苍穹雷暴俯冲","type":"奥义大招","attr":"敏捷","hit":11,"dice":"4d10","cost":{"MP":16},"hits":1,"aoe":2,"auto":true,"elem":"thunder","isHeal":false,"isUltimate":true,"eff":"苍穹雷暴俯冲: 升至高空蓄势1轮，随后化作青白雷枪直贯目标区域（半径20尺），造成4d10雷电与风压混合伤害（敏捷DC18半伤），发动后需停驻地面喘息1轮，每场","role":"attack"}],"abilities":["机制·静电羽域: 战斗中洒落的雷羽在半径30尺内形成静电场；身着金属重甲的目标每轮额外承受1d6雷电感电伤害，地面角色可通过远程攻击击碎落羽削弱领域","机制·折翼坠空: 对其双翼进行精准打击（命中-3）或施加强效冰冻/束缚使其失速落地，落地期间其移动降至20尺、防御值降至15，持续2轮","弱点与抗性: 弱点土系/重力束缚（强制坠地）；抗性风、雷电（伤害-6）；免疫坠落伤害"],"ougis":["苍穹雷暴俯冲: 升至高空蓄势1轮，随后化作青白雷枪直贯目标区域（半径20尺），造成4d10雷电与风压混合伤害（敏捷DC18半伤），发动后需停驻地面喘息1轮，每场1次"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_毒牙蛇","name":"毒牙蛇","group":"常规魔兽（一阶）","sideHint":"enemy","race":"魔兽","title":"一阶魔兽","faction":"野外/莫尔加纳","rank":"普通","lv":3,"hp":35,"mp":10,"sp":20,"def":12,"init":1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":13,"敏捷":11,"体质":12,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":3,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"eff":"毒腺因魔力增强的各类蛇，毒性远超原型","role":"attack"}],"abilities":["毒腺因魔力增强的各类蛇，毒性远超原型"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_角兔","name":"角兔","group":"常规魔兽（一阶）","sideHint":"enemy","race":"魔兽","title":"一阶魔兽","faction":"野外/莫尔加纳","rank":"普通","lv":3,"hp":35,"mp":0,"sp":20,"def":12,"init":1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":13,"敏捷":11,"体质":12,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":3,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","isHeal":false,"eff":"额头生出骨质尖角的野兔，体型比普通兔大一倍，领地意识强","role":"attack"}],"abilities":["额头生出骨质尖角的野兔，体型比普通兔大一倍，领地意识强"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_绞藤","name":"绞藤","group":"常规魔兽（一阶）","sideHint":"enemy","race":"魔兽","title":"一阶魔兽","faction":"野外/莫尔加纳","rank":"普通","lv":3,"hp":35,"mp":0,"sp":20,"def":12,"init":1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":13,"敏捷":11,"体质":12,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":3,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"可主动缠绕猎物的藤蔓，长于密林","role":"attack"}],"abilities":["可主动缠绕猎物的藤蔓，长于密林"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_刃鳍鱼","name":"刃鳍鱼","group":"常规魔兽（一阶）","sideHint":"enemy","race":"魔兽","title":"一阶魔兽","faction":"野外/莫尔加纳","rank":"普通","lv":3,"hp":35,"mp":0,"sp":20,"def":12,"init":1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":13,"敏捷":11,"体质":12,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":3,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"water","isHeal":false,"eff":"鳍部锋利如刀的群居淡水鱼","role":"attack"}],"abilities":["鳍部锋利如刀的群居淡水鱼"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_铁甲虫","name":"铁甲虫","group":"常规魔兽（一阶）","sideHint":"enemy","race":"魔兽","title":"一阶魔兽","faction":"野外/莫尔加纳","rank":"普通","lv":3,"hp":35,"mp":0,"sp":20,"def":12,"init":1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":13,"敏捷":11,"体质":12,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":3,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"甲壳硬度接近铁质的大型甲虫，体长约半米","role":"attack"}],"abilities":["甲壳硬度接近铁质的大型甲虫，体长约半米"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_铁毛狼","name":"铁毛狼","group":"常规魔兽（一阶）","sideHint":"enemy","race":"魔兽","title":"一阶魔兽","faction":"野外/莫尔加纳","rank":"普通","lv":3,"hp":35,"mp":0,"sp":20,"def":12,"init":1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":13,"敏捷":11,"体质":12,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":3,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"毛发硬化如铁丝的灰狼，成群活动，十至二十只为一群","role":"attack"}],"abilities":["毛发硬化如铁丝的灰狼，成群活动，十至二十只为一群"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_岩皮蜥","name":"岩皮蜥","group":"常规魔兽（一阶）","sideHint":"enemy","race":"魔兽","title":"一阶魔兽","faction":"野外/莫尔加纳","rank":"普通","lv":3,"hp":35,"mp":0,"sp":20,"def":12,"init":1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":13,"敏捷":11,"体质":12,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":3,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","isHeal":false,"eff":"皮肤�ite化的蜥蜴，防御力高但速度慢","role":"attack"}],"abilities":["皮肤�ite化的蜥蜴，防御力高但速度慢"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_低语影","name":"低语影","group":"常规魔兽（二阶）","sideHint":"enemy","race":"魔兽","title":"二阶魔兽","faction":"野外/莫尔加纳","rank":"超凡","lv":6,"hp":65,"mp":30,"sp":35,"def":14,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":14,"体质":15,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"恐惧嚎叫","type":"物理","attr":"智力","hit":5,"dice":"2d6+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"eff":"栖息于废墟中的精神体，以恐惧为食","role":"attack"}],"abilities":["栖息于废墟中的精神体，以恐惧为食"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_风刃鹰","name":"风刃鹰","group":"常规魔兽（二阶）","sideHint":"enemy","race":"魔兽","title":"二阶魔兽","faction":"野外/莫尔加纳","rank":"超凡","lv":6,"hp":65,"mp":0,"sp":35,"def":14,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":14,"体质":15,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":5,"dice":"2d6+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"wind","isHeal":false,"eff":"羽翼可释放切割气流的大型猛禽","role":"attack"}],"abilities":["羽翼可释放切割气流的大型猛禽"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_火鬃狮","name":"火鬃狮","group":"常规魔兽（二阶）","sideHint":"enemy","race":"魔兽","title":"二阶魔兽","faction":"野外/莫尔加纳","rank":"超凡","lv":6,"hp":65,"mp":0,"sp":35,"def":14,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":14,"体质":15,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":5,"dice":"2d6+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"fire","isHeal":false,"eff":"鬃毛可燃烧释放高温的大型狮类，独居，领地范围广","role":"attack"}],"abilities":["鬃毛可燃烧释放高温的大型狮类，独居，领地范围广"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_雷喙鸟","name":"雷喙鸟","group":"常规魔兽（二阶）","sideHint":"enemy","race":"魔兽","title":"二阶魔兽","faction":"野外/莫尔加纳","rank":"超凡","lv":6,"hp":65,"mp":30,"sp":35,"def":14,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":14,"体质":15,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"元素吐息","type":"元素吐息","attr":"智力","hit":5,"dice":"2d6+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"thunder","isHeal":false,"eff":"喙部蓄积雷电的群居鸟类","role":"attack"}],"abilities":["喙部蓄积雷电的群居鸟类"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_食人花","name":"食人花","group":"常规魔兽（二阶）","sideHint":"enemy","race":"魔兽","title":"二阶魔兽","faction":"野外/莫尔加纳","rank":"超凡","lv":6,"hp":65,"mp":0,"sp":35,"def":14,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":14,"体质":15,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":5,"dice":"2d6+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"体型巨大且可释放麻痹孢子的肉食植物","role":"attack"}],"abilities":["体型巨大且可释放麻痹孢子的肉食植物"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_酸液蜈蚣","name":"酸液蜈蚣","group":"常规魔兽（二阶）","sideHint":"enemy","race":"魔兽","title":"二阶魔兽","faction":"野外/莫尔加纳","rank":"超凡","lv":6,"hp":65,"mp":0,"sp":35,"def":14,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":14,"体质":15,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"元素吐息","type":"元素吐息","attr":"智力","hit":5,"dice":"2d6+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"water","isHeal":false,"eff":"可喷射强酸体液的巨型蜈蚣，体长两米以上","role":"attack"}],"abilities":["可喷射强酸体液的巨型蜈蚣，体长两米以上"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_巡逻傀儡","name":"巡逻傀儡","group":"常规魔兽（二阶）","sideHint":"enemy","race":"魔兽","title":"二阶魔兽","faction":"野外/莫尔加纳","rank":"超凡","lv":6,"hp":65,"mp":0,"sp":35,"def":14,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":14,"体质":15,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":5,"dice":"2d6+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"遗迹走廊中巡逻的人形机械","role":"attack"},{"name":"破绽袭扰·封锁牵制","role":"harass","type":"袭扰/减益","attr":"敏捷","hit":8,"dice":"2d6+4","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"wind","eff":"命中后破甲-3防、致盲-3命中持续2轮"}],"abilities":["遗迹走廊中巡逻的人形机械"],"ougis":[],"powers":[],"mechanics":[],"tactic":"harasser","laws":[],"specialRules":[]},{"id":"beast_影豹","name":"影豹","group":"常规魔兽（二阶）","sideHint":"enemy","race":"魔兽","title":"二阶魔兽","faction":"野外/莫尔加纳","rank":"超凡","lv":6,"hp":65,"mp":0,"sp":35,"def":14,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":14,"体质":15,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":5,"dice":"2d6+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"eff":"可短暂隐身的黑豹，伏击型猎手，动作极快","role":"attack"}],"abilities":["可短暂隐身的黑豹，伏击型猎手，动作极快"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_暴风翼蛇","name":"暴风翼蛇","group":"常规魔兽（三阶）","sideHint":"enemy","race":"魔兽","title":"三阶魔兽","faction":"野外/莫尔加纳","rank":"精英","lv":12,"hp":126,"mp":0,"sp":63,"def":16,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":19,"敏捷":17,"体质":18,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":8,"dice":"2d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"wind","isHeal":false,"eff":"长有翼膜可滑翔的巨蛇，可操控气流","role":"attack"}],"abilities":["长有翼膜可滑翔的巨蛇，可操控气流"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_潮兽","name":"潮兽","group":"常规魔兽（三阶）","sideHint":"enemy","race":"魔兽","title":"三阶魔兽","faction":"野外/莫尔加纳","rank":"精英","lv":12,"hp":126,"mp":0,"sp":63,"def":16,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":19,"敏捷":17,"体质":18,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":8,"dice":"2d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"water","isHeal":false,"eff":"近海出没的大型甲壳类，偶尔袭击沿海渔村","role":"attack"}],"abilities":["近海出没的大型甲壳类，偶尔袭击沿海渔村"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_地底蠕虫","name":"地底蠕虫","group":"常规魔兽（三阶）","sideHint":"enemy","race":"魔兽","title":"三阶魔兽","faction":"野外/莫尔加纳","rank":"精英","lv":12,"hp":126,"mp":0,"sp":63,"def":16,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":19,"敏捷":17,"体质":18,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":8,"dice":"2d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","isHeal":false,"eff":"地下穿行的巨型蠕虫，体长可达十余米，吞噬一切","role":"attack"}],"abilities":["地下穿行的巨型蠕虫，体长可达十余米，吞噬一切"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_熔岩蜥","name":"熔岩蜥","group":"常规魔兽（三阶）","sideHint":"enemy","race":"魔兽","title":"三阶魔兽","faction":"野外/莫尔加纳","rank":"精英","lv":12,"hp":126,"mp":63,"sp":63,"def":16,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":19,"敏捷":17,"体质":18,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"元素吐息","type":"元素吐息","attr":"智力","hit":8,"dice":"2d8+5","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"fire","isHeal":false,"eff":"体内产生高温岩浆的巨型蜥蜴，喷吐攻击","role":"attack"}],"abilities":["体内产生高温岩浆的巨型蜥蜴，喷吐攻击"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_双头巨狼","name":"双头巨狼","group":"常规魔兽（三阶）","sideHint":"enemy","race":"魔兽","title":"三阶魔兽","faction":"野外/莫尔加纳","rank":"精英","lv":12,"hp":126,"mp":0,"sp":63,"def":16,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":19,"敏捷":17,"体质":18,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":8,"dice":"2d8+5","cost":{},"hits":2,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"体型如马的双头狼，两个头可独立思考配合攻击","role":"attack"}],"abilities":["体型如马的双头狼，两个头可独立思考配合攻击"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_岩鹫","name":"岩鹫","group":"常规魔兽（三阶）","sideHint":"enemy","race":"魔兽","title":"三阶魔兽","faction":"野外/莫尔加纳","rank":"精英","lv":12,"hp":126,"mp":0,"sp":63,"def":16,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":19,"敏捷":17,"体质":18,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":8,"dice":"2d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","isHeal":false,"eff":"体型如马车的巨型鹫，可携带牛羊飞行","role":"attack"}],"abilities":["体型如马车的巨型鹫，可携带牛羊飞行"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_冰原巨象","name":"冰原巨象","group":"常规魔兽（四阶）","sideHint":"enemy","race":"魔兽","title":"四阶魔兽","faction":"野外/莫尔加纳","rank":"精英","lv":15,"hp":160,"mp":0,"sp":80,"def":18,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":19,"敏捷":17,"体质":18,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":8,"dice":"2d8+5","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"ice","isHeal":false,"eff":"极北冻土巨型长毛象，体型如小山，踩踏即可摧毁建筑","role":"attack"}],"abilities":["极北冻土巨型长毛象，体型如小山，踩踏即可摧毁建筑"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_巨树精","name":"巨树精","group":"常规魔兽（四阶）","sideHint":"enemy","race":"魔兽","title":"四阶魔兽","faction":"野外/莫尔加纳","rank":"精英","lv":15,"hp":160,"mp":0,"sp":80,"def":18,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":19,"敏捷":17,"体质":18,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":8,"dice":"2d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"获得完整自主意识的古树，可操控周围植物","role":"attack"}],"abilities":["获得完整自主意识的古树，可操控周围植物"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_深海蛟","name":"深海蛟","group":"常规魔兽（四阶）","sideHint":"enemy","race":"魔兽","title":"四阶魔兽","faction":"野外/莫尔加纳","rank":"精英","lv":15,"hp":160,"mp":0,"sp":80,"def":18,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":19,"敏捷":17,"体质":18,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":8,"dice":"2d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"water","isHeal":false,"eff":"近海深处的巨型蛇形水生魔兽","role":"attack"}],"abilities":["近海深处的巨型蛇形水生魔兽"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"beast_守卫巨像","name":"守卫巨像","group":"常规魔兽（四阶）","sideHint":"enemy","race":"魔兽","title":"四阶魔兽","faction":"野外/莫尔加纳","rank":"精英","lv":15,"hp":160,"mp":0,"sp":80,"def":18,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":19,"敏捷":17,"体质":18,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":8,"dice":"2d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"遗迹核心区域的大型战争机械","role":"attack"},{"name":"铁砧壁垒·嘲讽守御","role":"defend","type":"防御/护盾","attr":"体质","hit":0,"dice":"2d8+12","cost":{"SP":4},"hits":1,"aoe":1,"auto":true,"elem":"earth","eff":"获得护盾、自身防御+4并嘲讽吸引敌方火力2轮"}],"abilities":["遗迹核心区域的大型战争机械"],"ougis":[],"powers":[],"mechanics":[],"tactic":"tank","laws":[],"specialRules":[]},{"id":"beast_幼龙","name":"幼龙","group":"常规魔兽（四阶）","sideHint":"enemy","race":"魔兽","title":"四阶魔兽","faction":"野外/莫尔加纳","rank":"精英","lv":15,"hp":160,"mp":80,"sp":80,"def":18,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":19,"敏捷":17,"体质":18,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"元素吐息","type":"物理","attr":"力量","hit":8,"dice":"2d8+5","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"eff":"原生种龙类幼体，已具备喷吐龙息的能力","role":"attack"}],"abilities":["原生种龙类幼体，已具备喷吐龙息的能力"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"char_尤里乌斯_范_施泰因","name":"尤里斯·范·施泰因","group":"奥尔德南帝国","sideHint":"hero","race":"人类","title":"断剑卫最高统帅","faction":"奥尔德南帝国（断剑卫）","rank":"史诗","lv":16,"hp":245,"mp":0,"sp":95,"def":22,"init":5,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":24,"敏捷":20,"体质":24,"智力":16,"感知":16,"魅力":14},"attacks":[{"name":"制式斩首军刀","type":"近战/力量","attr":"力量","hit":13,"dice":"1d12+7","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"命中后目标护甲-1持续2轮","role":"attack"},{"name":"义体微操·瞬压","type":"武技","attr":"力量","hit":13,"dice":"3d10+6","cost":{"SP":2},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP2","role":"attack"},{"name":"喷射突进: SP3，右腿义肢弹射瞬移至40尺内指定位","type":"物理","attr":"力量","hit":11,"dice":"1d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"义肢过载·碎甲: SP5，左臂义肢汽缸极限爆发，单次","type":"物理","attr":"力量","hit":11,"dice":"3d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"战术·断链: SP3，精准斩击，命中封印目标一个主动","type":"物理","attr":"力量","hit":11,"dice":"3d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"✦奥义·奥义·零式处刑","type":"奥义大招","attr":"敏捷","hit":14,"dice":"1d12+7","cost":{"SP":25},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"isUltimate":true,"eff":"奥义·零式处刑: 耗SP50，义肢锅炉全部殉爆式输出，瞬移至40尺内目标发动九连斩（每斩1d12+7真实切割，总伤害视为单次攻击）；期间免疫一切伤害，用后义肢完","role":"attack"},{"name":"破绽袭扰·封锁牵制","role":"harass","type":"袭扰/减益","attr":"敏捷","hit":8,"dice":"2d6+4","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"wind","eff":"命中后破甲-3防、致盲-3命中持续2轮"}],"abilities":["魔导义肢·融合（被动）: 左小臂与右小腿义肢常驻：力量+2、敏捷+2（已计入属性）；部分肢体损伤不影响战斗（断肢惩罚减半）；免疫肢体受伤导致的缴械/失衡","机械之躯（被动）: 毒素、疾病、流血抗性（伤害/效果减半）；无需呼吸，可无氧作战","断剑卫统帅（被动·指挥）: 麾下断剑卫全员攻击+1、先攻+1、士气锁定；自身30尺内友军防御+2","精准处决（被动）: 对HP<25%目标攻击检定自动优势且暴击范围16-20；目标失衡或被控时攻击直接暴击","蒸汽爆发（主动）: 每日1次，义肢全功率过载：本回合移速翻倍、攻击次数+2、攻击附带2d6力场；用后义肢冷却1轮（敏捷-4、移速减半）"],"ougis":["奥义·零式处刑: 耗SP50，义肢锅炉全部殉爆式输出，瞬移至40尺内目标发动九连斩（每斩1d12+7真实切割，总伤害视为单次攻击）；期间免疫一切伤害，用后义肢完全烧毁（力量/敏捷-6、移速减半），需帝国军工体系维护方可恢复。每场限1次"],"powers":[],"mechanics":[],"tactic":"harasser","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"制式斩首军刀","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御22（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_克劳斯_里希特","name":"克劳斯·里希特","group":"奥尔德南帝国","sideHint":"hero","race":"人类","title":"军神殿最高主祭 / 战神神选（断剑使徒）","faction":"奥尔德南帝国（军神殿）","rank":"史诗","lv":15,"hp":230,"mp":140,"sp":40,"def":18,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":18,"敏捷":12,"体质":22,"智力":14,"感知":24,"魅力":16},"attacks":[{"name":"司祭书·审判","type":"神术/感知","attr":"感知","hit":12,"dice":"2d10+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"射程60尺，命中则目标意志豁免DC18，失败下轮攻击劣化","role":"attack"},{"name":"战锤·碎骨","type":"近战/力量","attr":"力量","hit":10,"dice":"2d8+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"命中则目标体质豁免DC16，失败防御-2持续2轮","role":"attack"},{"name":"神选印记·强制承载（被动）: 常驻感知十里内濒死友军","type":"物理","attr":"力量","hit":11,"dice":"3d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"沉重泥泞（神术）: 耗MP10，半径60尺领域3轮。","type":"物理","attr":"力量","hit":11,"dice":"3d10+6","cost":{},"hits":3,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"残缺理祭（神术）: 耗MP25，指定半径40尺区域降","type":"物理","attr":"力量","hit":11,"dice":"8d10+15","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"战神之拥（神术·新增）: 耗MP8，指定友军，3轮内","type":"物理","attr":"力量","hit":11,"dice":"1d8","cost":{},"hits":2,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"战场共鸣（被动·新增）: 每有一名友军在60尺内倒下","type":"物理","attr":"力量","hit":11,"dice":"3d10+6","cost":{},"hits":2,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"神明权柄·血战领域","type":"治疗/神术","attr":"感知","hit":0,"dice":"1d6","cost":{"MP":5},"hits":1,"aoe":2,"auto":true,"elem":"holy","isHeal":true,"healDice":"1d6","eff":"神明权柄·血战领域（神选·第二层·主动）: 每日2次，半径40尺领域3轮。友军获“不死”状态（HP最低保留1点），攻击附带1d6","role":"heal"},{"name":"✦奥义·奥义·断剑归鞘","type":"奥义大招","attr":"敏捷","hit":14,"dice":"6d10","cost":{"MP":35},"hits":1,"aoe":2,"auto":true,"elem":"holy","isHeal":false,"isUltimate":true,"eff":"奥义·断剑归鞘: 耗MP60，巴尔迦斯权柄短暂完全降临：半径60尺内所有武器（含敌方的）悬浮并由战神意志操控，1轮内对所有敌方造成三段6d10力场伤害（自动命中","role":"attack"}],"abilities":["断剑使徒（神选·第一层·被动）: 感知+2、体质+2（已计入属性）；免疫恐惧与精神控制；巴尔迦斯神术消耗减半","神明权柄·血战领域（神选·第二层·主动）: 每日2次，半径40尺领域3轮。友军获“不死”状态（HP最低保留1点），攻击附带1d6真实伤害；领域结束时存活友军恢复2d8+感知修正HP","神威显现·残缺理祭（神选·第三层·主动）: 每周1次，指定半径40尺区域：域内所有单位体质豁免DC20，失败承受8d10+15真实碾压伤害（不可减免），成功减半。用后自身力竭1轮","战神凝视（被动）: 攻击者意志低于16时，对克劳斯的攻击检定劣化"],"ougis":["奥义·断剑归鞘: 耗MP60，巴尔迦斯权柄短暂完全降临：半径60尺内所有武器（含敌方的）悬浮并由战神意志操控，1轮内对所有敌方造成三段6d10力场伤害（自动命中，敏捷豁免DC20减半）。每周限1次，用后神格碎片过热，昏迷1日且3日无法施展神术"],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"司祭书·审判","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_白烬_第柒序列","name":"白烬·第柒序列","group":"奥尔德南帝国","sideHint":"hero","race":"械灵（先民造物）","title":"先民「第七真理档案库」巡录管钥 / 行走的先民活体魔导通典","faction":"无所属（被时钟塔、帝国魔导院、机械教团同时追猎）","rank":"精英","lv":12,"hp":64,"mp":90,"sp":40,"def":17,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":13,"敏捷":15,"体质":15,"智力":16,"感知":14,"魅力":11},"attacks":[{"name":"万用工钥·律规（力场刃形态）","type":"近战/力场","attr":"智力","hit":7,"dice":"1d8+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"无视非魔法护甲的物理减免","role":"attack"},{"name":"超频谐振脉冲","type":"远程/力场","attr":"敏捷","hit":7,"dice":"2d8+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"R30尺，命中后目标下一轮命中-2","role":"attack"},{"name":"力场探针齐射","type":"远程/物理","attr":"敏捷","hit":6,"dice":"2d6+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"R60尺，对构装体与魔导器械可指定瘫痪其一轮","role":"attack"},{"name":"哑光瓷质相变装甲","type":"治疗/神术","attr":"感知","hit":0,"dice":"2d8","cost":{"MP":5},"hits":1,"aoe":1,"auto":true,"elem":"holy","isHeal":true,"healDice":"2d8","eff":"哑光瓷质相变装甲（被动·种族）: 来自先民的绝密合成材质。受到的非魔法物理伤害固定减少3点；免疫毒素、疾病、流血与窒息状态；受材","role":"heal"}],"abilities":["哑光瓷质相变装甲（被动·种族）: 来自先民的绝密合成材质。受到的非魔法物理伤害固定减少3点；免疫毒素、疾病、流血与窒息状态；受材质限制，圣光与自然治愈术对她仅恢复四分之一效果；躯体破损需炼金修复（长休自修2d8，消耗约2银盾材料）","超频谐振脉冲（主动）: 消耗SP3。从指尖射出一道30尺魔力谐振束。对构装体或魔导器械：强制瘫痪2轮，或夺取一台无主装置的控制权3轮；对血肉生物：造成2d8+4力场伤害","巡录特权·第七协议（主动·核心）: 消耗SP4。激活先民最高权限认证代码，立即破译并接管30尺内处于停滞状态的先民遗迹设施或防御矩阵；与基于先民残片仿造的魔导武器交战时，洞悉其底层逻辑缺陷——自身攻击+3、受此类伤害-3，持续5轮","档案馆检索（被动）: 灵枢内保存整座第七档案馆的三千卷魔导拓扑。对先民符文、遗迹铭文、失传语种、构装类生物进行智力检定时获得优势；接触任何先民造物即可判定其用途、年代与操作方式","记忆锈蚀抗性（被动）: 意识核心的衰变被先民工艺大幅延缓，但并未停止。她比任何械灵都更恐惧遗忘——这也是她不断记录当代世界的原因"],"ougis":[],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"万用工钥·律规（力场刃形态）","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式护甲","effect":"精英制式防具·防御17（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_海因茨_冯_格伦茨","name":"海因茨·冯·格伦茨","group":"奥尔德南帝国","sideHint":"hero","race":"人类","title":"交还佩剑的老元帅","faction":"奥尔德南帝国","rank":"精英","lv":12,"hp":95,"mp":0,"sp":40,"def":18,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":18,"敏捷":12,"体质":17,"智力":15,"感知":16,"魅力":15},"attacks":[{"name":"元帅佩剑","type":"近战/力量","attr":"力量","hit":9,"dice":"2d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"帝国皇室所赐仪式佩剑，锋利依旧","role":"attack"},{"name":"演习老手","type":"武技","attr":"力量","hit":9,"dice":"3d8+5","cost":{"SP":3},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP3，一击破防：命中后目标防御值-2持续2轮","role":"attack"}],"abilities":["西境活地图: 涉及西境地形、驻军、后勤的智力/感知检定+4","威慑仪态: 对等级低于自己的敌人魅力检定自动成功（演习场上长大的孩子不怕血，怕他的平静）","老兵调度: 30尺内友军先攻+1、防御+1；可当场调动一支帝国边防小队"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"元帅佩剑","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式板甲","effect":"精英制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_弗里德里希三世","name":"弗里德里希·冯·艾森哈特","group":"奥尔德南帝国","sideHint":"hero","race":"人类","title":"奥尔德南帝·帝国最高决策者","faction":"奥尔德南帝国","rank":"精英","lv":10,"hp":112,"mp":55,"sp":56,"def":18,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":18,"敏捷":14,"体质":16,"智力":18,"感知":14,"魅力":20},"attacks":[{"name":"皇帝佩剑“帝冠”","type":"近战/力量","attr":"力量","hit":8,"dice":"2d8+4+1d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"魔导附魔武器，帝国皇权象征","role":"attack"},{"name":"帝国剑术·裁决","type":"武技","attr":"魅力","hit":8,"dice":"3d8+4","cost":{"SP":3},"hits":1,"aoe":1,"auto":false,"elem":"wind","isHeal":false,"healDice":"","eff":"SP3，命中则目标意志豁免DC16否则士气崩溃","role":"attack"}],"abilities":["帝国武学·熟: 年轻时为帝国军官，剑术在精英级中属中上","皇帝威压: 魅力检定+4额外修正（帝位光环）","战略视野: 智力检定涉军事与政治时有优势"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"皇帝佩剑“帝冠”","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式板甲","effect":"精英制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_伊尔莎","name":"伊尔莎·霍尔曼","group":"奥尔德南帝国","sideHint":"hero","race":"人类","title":"帝国魔导学院毕业生 / 逃逸的符文师","faction":"奥尔德南帝国（逃逸中，被追查）","rank":"超凡","lv":5,"hp":38,"mp":36,"sp":35,"def":13,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":14,"体质":12,"智力":18,"感知":15,"魅力":11},"attacks":[{"name":"符文刻刀","type":"近战/物理或魔法","attr":"智力","hit":5,"dice":"1d6+1","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"学院制式刻刀，握柄刻储能符文","role":"attack"}],"abilities":["符文刻印（符文师术式）: 耗MP2+矿石粉末。将单效果术式刻于武器/防具，激活即释放——逃亡路上以此给同伴武器临时附魔","附魔基础（符文师术式）: 耗MP3+矿石粉末。为一件装备附加+1属性（攻击/防御/元素抗性选一），至下次长休","储存符文（符文师术式）: 耗MP2+符文石。将一道已知术式存入空符文石，持有者以动作捏碎激活——她的保命底牌","符文护壁（符文师术式）: 耗MP6 [反应]。受攻击前展开发光阵列，获临时充能白甲，吸收伤害=智力修正×5","结界术（符文师术式）: 耗MP4~6。布置警戒/防御/伤害结界阵列，用于扎营警戒或封锁路线"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"符文刻刀","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡附魔法袍","effect":"超凡制式防具·防御13（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_维克托_冯_施泰因贝克","name":"维克托·冯·施泰因贝克","group":"奥尔德南帝国","sideHint":"hero","race":"人类","title":"病逝前的暮年宰相","faction":"奥尔德南帝国","rank":"普通","lv":4,"hp":26,"mp":10,"sp":20,"def":9,"init":0,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":11,"敏捷":11,"体质":11,"智力":11,"感知":11,"魅力":11},"attacks":[{"name":"重刃斩击","type":"物理","attr":"力量","hit":3,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"基础标准攻击","role":"attack"}],"abilities":[],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"重刃斩击","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通制式护甲","effect":"普通制式防具·防御9（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_加雷斯_兰斯洛特","name":"加雷斯·兰斯洛特","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"圣殿骑士团大团长 / 教会异端审判庭最高行刑官","faction":"圣光神教会","rank":"史诗","lv":16,"hp":220,"mp":60,"sp":70,"def":24,"init":2,"regen":5,"hasCanonicalStats":true,"attrs":{"力量":22,"敏捷":12,"体质":20,"智力":14,"感知":24,"魅力":18},"attacks":[{"name":"制裁重剑","type":"近战/物理","attr":"感知","hit":12,"dice":"2d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"对不死/异端额外+1d8光耀","role":"attack"},{"name":"圣光连斩","type":"武技","attr":"感知","hit":12,"dice":"2d8+6+2d6","cost":{"SP":3},"hits":2,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"SP3，连续两次攻击，可分别指定目标","role":"attack"},{"name":"制裁冲锋","type":"武技","attr":"感知","hit":12,"dice":"3d10+6","cost":{"SP":4},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP4，直线冲锋30尺，路径敌人受击并击退10尺；命中则目标意志豁免DC17否则恐惧1轮","role":"attack"},{"name":"信仰壁垒","type":"武技","attr":"感知","hit":11,"dice":"3d10+6","cost":{"SP":3},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"大十字·神罚（史诗神术武技）: SP3+MP4，重剑","type":"物理","attr":"力量","hit":11,"dice":"6d8+4d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"最终清算（神术）: MP6，锁定单体，无视护甲，自目","type":"物理","attr":"力量","hit":11,"dice":"5d10","cost":{},"hits":2,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"✦奥义·奥义·审判之国","type":"奥义大招","attr":"感知","hit":14,"dice":"4d8","cost":{"MP":18},"hits":1,"aoe":1,"auto":false,"elem":"thunder","isHeal":false,"isUltimate":true,"eff":"奥义·审判之国: 耗SP30+MP20，以自身为中心降R50尺审判领域3轮：域内敌方每轮受4d8光耀伤害且攻击劣化，不死与异端每轮额外2d10真实伤害；加雷斯在","role":"attack"},{"name":"铁砧壁垒·嘲讽守御","role":"defend","type":"防御/护盾","attr":"体质","hit":0,"dice":"2d8+12","cost":{"SP":4},"hits":1,"aoe":1,"auto":true,"elem":"earth","eff":"获得护盾、自身防御+4并嘲讽吸引敌方火力2轮"}],"abilities":["圣光之盾（被动）: 常驻防御+2；所受光耀/圣光伤害减半；对暗属性/死灵攻击有抗性（伤害×0.75）","信仰审判者（被动）: 对异端、不死、魔族、深渊信徒攻击检定优势；此类目标无法对加雷斯借机攻击","大团长威势（被动）: 30尺内友军意志豁免+2、恐惧免疫；圣殿骑士团成员额外攻击+1","苦修之躯（被动）: HP<50%时防御+2且每轮恢复5HP；HP<25%时所有攻击附带2d6光耀伤害","制裁宣告（主动）: 每日1次，自由动作宣告目标为“异端”：此后对其攻击自动优势，至目标死亡或战斗结束"],"ougis":["奥义·审判之国: 耗SP30+MP20，以自身为中心降R50尺审判领域3轮：域内敌方每轮受4d8光耀伤害且攻击劣化，不死与异端每轮额外2d10真实伤害；加雷斯在域内免疫一切控制。每场限1次，用后神术反噬，MP上限减半至长休"],"powers":[],"mechanics":[],"tactic":"tank","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"制裁重剑","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御24（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_兰斯_加兰德","name":"兰斯·加兰德","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"王室禁卫军团长 / 皇家第一席剑士","faction":"阿尔比恩王国（绝对保皇派）","rank":"史诗","lv":16,"hp":205,"mp":0,"sp":85,"def":22,"init":6,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":20,"敏捷":22,"体质":18,"智力":14,"感知":20,"魅力":18},"attacks":[{"name":"誓约之钢·刺剑","type":"近战/敏捷","attr":"敏捷","hit":13,"dice":"1d10+6","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"暴击范围18-20","role":"attack"},{"name":"王道连瞬·百华","type":"武技","attr":"敏捷","hit":13,"dice":"1d10+6+4d6","cost":{"SP":5},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP5，对单体连续4次高速刺击；4击全中追加4d6真实撕裂","role":"attack"},{"name":"绝对截击（反应技）: SP2，敌方攻击时强行介入格挡","type":"物理","attr":"力量","hit":11,"dice":"1d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"剑气·裂空（新增）: SP3，R30尺直线剑气，路径","type":"物理","attr":"力量","hit":11,"dice":"2d8+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"wind","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"突进·穿心（新增）: SP4，瞬移至30尺内目标身前","type":"物理","attr":"力量","hit":11,"dice":"3d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"王室剑术·终焉（新增）: SP6，对单体全力贯穿：4","type":"物理","attr":"力量","hit":11,"dice":"4d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"✦奥义·奥义·不动之卫","type":"奥义大招","attr":"敏捷","hit":14,"dice":"1d10+6","cost":{"SP":25},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"isUltimate":true,"eff":"奥义·不动之卫: 耗SP40，剑速至肉眼不可见领域，1轮内可对射程内所有敌方攻击无限次「绝对截击」，每次格挡后反击1d10+6真实伤害；期间自身与指定盟友所受单","role":"attack"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"abilities":["王室誓言（被动）: 王座或王室成员100尺内，全属性检定+2、防御+2、先攻+2","誓约之剑（被动）: 刺剑常驻“破法”——对魔法护盾与结界类防御双倍伤害；可斩断非传说级魔法连线（召唤契约、控制法术等）","绝对忠诚（被动）: 免疫一切魅惑、胁迫、精神控制；对企图伤害王室者的攻击检定自动优势","皇家剑术·极致（被动）: 暴击范围扩至17-20；暴击时额外造成目标最大HP5%真实伤害","禁卫军令（被动·指挥）: 麾下禁卫军士气锁定最大；30尺内友军先攻+1、防御+1"],"ougis":["奥义·不动之卫: 耗SP40，剑速至肉眼不可见领域，1轮内可对射程内所有敌方攻击无限次「绝对截击」，每次格挡后反击1d10+6真实伤害；期间自身与指定盟友所受单次伤害超最大HP50%的部分无效。每场限1次，用后手腕筋腱拉伤，攻击检定劣化2轮"],"powers":[],"mechanics":[],"tactic":"support","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"誓约之钢·刺剑","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御22（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_内扎特尔","name":"内扎特尔","group":"阿尔比恩与教会","sideHint":"hero","race":"蜥蜴种（羽蛇血裔）","title":"希索拉·羽蛇联合王国大祭司王 / \"羽蛇之喉\"","faction":"希索拉·羽蛇联合王国（祭司阶层顶点·羽蛇血裔）","rank":"史诗","lv":16,"hp":235,"mp":180,"sp":60,"def":16,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":10,"体质":14,"智力":22,"感知":20,"魅力":23},"attacks":[{"name":"羽蛇法杖·献祭之心","type":"近战/魔法","attr":"智力","hit":6,"dice":"1d6+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","isHeal":false,"healDice":"","eff":"杖首黑曜石蛇首，法术攻击时视为神谕媒介","role":"attack"},{"name":"蛇瞳·锁视","type":"神术","attr":"感知","hit":11,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":true,"elem":"holy","isHeal":false,"healDice":"","eff":"感知对抗，失败者被金瞳锁定：下一轮对其发动的首项神术无法被反制","role":"attack"},{"name":"毒雾祈降","type":"神术","attr":"感知","hit":8,"dice":"4d8","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"体质豁免DC17失败中毒：全属性检定劣势1轮","role":"attack"},{"name":"万蛇缠身","type":"神术","attr":"感知","hit":10,"dice":"5d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"感知豁免DC17减半；失败者被幻蛇缠绕，移动速度减半1轮","role":"attack"},{"name":"✦奥义·奥义·羽蛇临世","type":"奥义大招","attr":"敏捷","hit":14,"dice":"7d10","cost":{"MP":35},"hits":1,"aoe":1,"auto":true,"elem":"wind","isHeal":false,"isUltimate":true,"eff":"奥义·羽蛇临世: 耗MP60，以自身为\"喉\"降下羽蛇神影：R40尺 7d10力场+4d8毒，敏捷豁免DC18减半；所有蜥蜴种友军士气锁定最大并攻击+1持续2轮；","role":"attack"}],"abilities":["羽蛇血裔（被动）: 毒素免疫；对蛇类生物的沟通如同母语；蜥蜴种臣民对他的威压/说服检定自动劣势","神谕预知（被动）: 每场1次，提前\"看\"过一轮未来——下一轮他的先攻视为最高，且对所有攻击的豁免获得优势","圣城权柄（被动）: 于翼蛇圣城内全属性检定+2、每轮回复10MP；帝国内任何城邦的祭司体系为他所用","蛇羽不和（被动·阵营）: 与克洛索克派（奥托坎·兹特利等）同场时，双方指挥的部队士气各降一档——帝国最大的裂痕具象化","神术（大蛇母·希索拉大祭司系，消耗MP）: - 蜕变术·王祷: 以大祭司权柄大幅强化——目标再生2d10/轮持续1轮（传统蜕变术的王庭版本）","鳞甲·仪仗: 为至多六名目标凝聚神性鳞片，防御+2持续1轮"],"ougis":["奥义·羽蛇临世: 耗MP60，以自身为\"喉\"降下羽蛇神影：R40尺 7d10力场+4d8毒，敏捷豁免DC18减半；所有蜥蜴种友军士气锁定最大并攻击+1持续2轮；非蜥蜴种友军恐惧豁免DC16。每场限1次，用后一周内无法施展任何预言类神术（\"喉\"暂时喑哑）"],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"羽蛇法杖·献祭之心","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗附魔法袍","effect":"史诗制式防具·防御16（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_尤瑟","name":"尤瑟（无称号）","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"老王宫下水道敲钟人 / 前代第一暗卫","faction":"阿尔比恩王国","rank":"史诗","lv":16,"hp":45,"mp":110,"sp":80,"def":11,"init":6,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":24,"体质":6,"智力":14,"感知":20,"魅力":9},"attacks":[{"name":"无名短刃","type":"近战/物理","attr":"力量","hit":12,"dice":"1d4+7","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"没有花哨动作","role":"attack"},{"name":"✦奥义·奥义·百鬼夜行","type":"奥义大招","attr":"敏捷","hit":14,"dice":"5d10","cost":{"MP":33},"hits":1,"aoe":1,"auto":true,"elem":"dark","isHeal":false,"isUltimate":true,"eff":"奥义·百鬼夜行: 耗当前HP的90%，残影分身七道，同瞬对视野内至多7目标绞杀，每目标5d10真实伤害且下轮无法行动（体质豁免DC20）。用后彻底力竭昏迷。灯枯","role":"attack"},{"name":"破绽袭扰·封锁牵制","role":"harass","type":"袭扰/减益","attr":"敏捷","hit":8,"dice":"2d6+4","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"wind","eff":"命中后破甲-3防、致盲-3命中持续2轮"}],"abilities":["影之绝命（史诗暗杀术）: 耗当前所有剩余HP（保留1点强制濒死，无法豁免），彻底溶解存在感瞬移至目标视觉盲区，发动单次破防御上限的致命绞杀，12d10+敏捷修正弱点真实伤害。即便对手是灾兽或传奇也极可能脏器碎裂、永久创伤"],"ougis":["奥义·百鬼夜行: 耗当前HP的90%，残影分身七道，同瞬对视野内至多7目标绞杀，每目标5d10真实伤害且下轮无法行动（体质豁免DC20）。用后彻底力竭昏迷。灯枯之躯的余晖，一生仅3次"],"powers":[],"mechanics":[],"tactic":"harasser","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"无名短刃","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗附魔法袍","effect":"史诗制式防具·防御11（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_亚瑟_格洛斯特","name":"亚瑟·格罗斯特","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"西境公爵 / 边境总长 / 西境私军最高统帅","faction":"阿尔比恩王国（西境大贵族）","rank":"史诗","lv":15,"hp":210,"mp":110,"sp":80,"def":17,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":22,"敏捷":16,"体质":20,"智力":13,"感知":15,"魅力":16},"attacks":[{"name":"公国斩马巨刃","type":"近战/物理","attr":"力量","hit":11,"dice":"2d6+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"巨大动能直接撕裂板甲","role":"attack"},{"name":"✦奥义·奥义·孤注横断","type":"奥义大招","attr":"力量","hit":14,"dice":"6d10+8","cost":{"MP":33},"hits":1,"aoe":1,"auto":true,"elem":"dark","isHeal":false,"isUltimate":true,"eff":"奥义·孤注横断: 耗全部SP，长100尺宽20尺死亡冲锋，路径所有敌人6d10+8钝击/斩击混合伤害并强制撞飞；被击飞者体质豁免DC19，失败眩晕2轮。每场限1","role":"attack"}],"abilities":["军阀怒涛（史诗武技）: 耗SP4。长40尺宽10尺直线冲锋肉搏，对路径所有单位无差别物理碾压，4d10+6钝击/斩击混合伤害，体型小于大型的生物全部撞飞","领地割据（统治光环）: 被动。位于西境封地时所有攻击检定优势；抗帝国只为保私产，但这股凶狠令麾下私军士气恒定"],"ougis":["奥义·孤注横断: 耗全部SP，长100尺宽20尺死亡冲锋，路径所有敌人6d10+8钝击/斩击混合伤害并强制撞飞；被击飞者体质豁免DC19，失败眩晕2轮。每场限1次，用后防御-4持续2轮"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"公国斩马巨刃","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御17（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_伊莲娜_索菲亚","name":"伊莲娜·索菲亚","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"当代圣女（索利昂神选）","faction":"圣光神教会","rank":"史诗","lv":15,"hp":116,"mp":122,"sp":80,"def":15,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":12,"体质":12,"智力":14,"感知":26,"魅力":23},"attacks":[{"name":"审判之光","type":"神术/感知","attr":"感知","hit":11,"dice":"6d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"对不死和暗属性伤害翻倍","role":"attack"},{"name":"神明权柄·大治愈","type":"治疗/神术","attr":"感知","hit":0,"dice":"4d8","cost":{"MP":5},"hits":1,"aoe":1,"auto":true,"elem":"holy","isHeal":true,"healDice":"4d8","eff":"神明权柄·大治愈（主动·第二层）: 3次/日，耗神格碎片储能（不耗MP）。极高浓度圣光恢复单体4d8+感知修正HP，解除所有流血","role":"heal"},{"name":"✦奥义·奥义·黎明圣域","type":"奥义大招","attr":"感知","hit":14,"dice":"4d8","cost":{"MP":35},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"isUltimate":true,"eff":"奥义·黎明圣域: 耗MP90，不向索利昂请求、仅凭自身圣光亲和自悟的领域：R40尺黎明圣域5轮，域内友方每轮恢复4d8HP、负面状态每轮消散一层，敌方不死与暗属","role":"attack"}],"abilities":["神格基底·圣光亲和（被动·第一层）: 感知、魅力各+2（已计入属性）。信仰之池对她的“请求”效率是普通神官五倍；圣光系神术无需咏唱，经圣印共鸣直接释放。右肩七翼圣印无法伪造无法消除，触碰圣印可辨别谎言","神明权柄·大治愈（主动·第二层）: 3次/日，耗神格碎片储能（不耗MP）。极高浓度圣光恢复单体4d8+感知修正HP，解除所有流血、中毒、疾病及低阶诅咒；濒死目标额外恢复50%最大HP","神明权柄·净化领域（主动·第二层）: 2次/日。以自身为中心R20尺光辉结界3轮：域内低阶诅咒与毒素自动消散，中阶以上每轮削一层；对不死与暗属性每轮3d8光辉伤害，无法抗性减免","神威显现·索利昂之泪（切牌·第三层）: 1次/月。割指以血触圣印，短暂成索利昂意志的完全容器：双瞳纯白，背后现七翼虚影。半径100尺降光雨：友方恢复全部HP并解除一切负面状态；敌方DC22感知豁免，失败被强制净化——不死直接超度，活物失去一切加护与增益3轮。用后7日深度虚弱（全属性-4、神术不可用），未来一周信仰之池对所有神官回应效率减半"],"ougis":["奥义·黎明圣域: 耗MP90，不向索利昂请求、仅凭自身圣光亲和自悟的领域：R40尺黎明圣域5轮，域内友方每轮恢复4d8HP、负面状态每轮消散一层，敌方不死与暗属性每轮受5d8光辉伤害。不耗信仰之池。每日限1次，用后魔力透支，MP无法恢复2日"],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"审判之光","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗附魔法袍","effect":"史诗制式防具·防御15（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_因蒂坎","name":"因蒂坎","group":"阿尔比恩与教会","sideHint":"hero","race":"人类（乌尔坎原住民）","title":"赤岩城·烈日王座之王 / 恩达卡神选 / 号\"萨帕\"（唯一者）","faction":"乌尔坎赤岩城王国","rank":"史诗","lv":15,"hp":255,"mp":50,"sp":105,"def":19,"init":6,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":21,"敏捷":20,"体质":20,"智力":10,"感知":17,"魅力":15},"attacks":[{"name":"烈日猎矛·辰蚀","type":"近战/力量","attr":"力量","hit":13,"dice":"3d8+9+1d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"矛尖永续微燃（正午出猎受神眷的证明）","role":"attack"},{"name":"猎王三掷","type":"远程/力量","attr":"敏捷","hit":13,"dice":"1d10+9","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP4，三支短矛连续掷出，可分别指定目标","role":"attack"},{"name":"日曝斩","type":"武技","attr":"力量","hit":13,"dice":"4d8+9","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP4，斩击带烈日余晖，目标下次感知检定劣势","role":"attack"},{"name":"猎者之眼·锁定","type":"神术/感知","attr":"感知","hit":11,"dice":"3d10+6","cost":{"MP":5},"hits":1,"aoe":2,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"锁定一名目标至战斗结束：他对因蒂坎的所有躲藏与拉开距离手段失效","role":"attack"},{"name":"✦奥义·奥义·正午·万猎齐喑","type":"奥义大招","attr":"智力","hit":14,"dice":"2d8","cost":{"MP":15},"hits":1,"aoe":1,"auto":false,"elem":"fire","isHeal":false,"isUltimate":true,"eff":"奥义·正午·万猎齐喑: 耗SP30+MP20，重现他猎杀裂谷巨兽的\"那一正午\"——烈日当空化为领域：R40尺明亮领域持续1轮，域内所有敌人目眩（攻击检定劣势）且","role":"attack"}],"abilities":["恩达卡神选（被动）: 烈日、狩猎与强者之神在世的唯一代言人——正午时段（游戏内午间）所有攻击检定+2；对魔兽类目标伤害+1d8","烈日王座·萨帕（被动）: \"唯一者\"——赤岩城战士全民皆兵，他的王令即军令；赤岩城范围内意志豁免+2","裂谷猎手（被动）: 红土高原与裂谷地形全检定+2；追踪检定自动成功（曾猎杀的目标）","恩达卡不认你（被动·威压）: 未通过成年礼的敌对者（无\"猎杀魔兽\"资历）面对他时意志豁免劣势","神术（赤日猎主·恩达卡术列表，消耗MP）: - 烈矛: 召唤炽热光矛掷出，2d10火焰穿刺（可对空）","影缚: 操控目标脚下的影子将其禁锢原地，感知豁免DC16挣脱"],"ougis":["奥义·正午·万猎齐喑: 耗SP30+MP20，重现他猎杀裂谷巨兽的\"那一正午\"——烈日当空化为领域：R40尺明亮领域持续1轮，域内所有敌人目眩（攻击检定劣势）且每轮受2d8火焰；因蒂坎本轮每击杀/重创一名敌人，立即获得一次额外移动。每场限1次，用后背上烈日烙印黯淡至次日"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"烈日猎矛·辰蚀","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御19（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_兹托克_阿茨兰","name":"兹托克·阿茨兰","group":"阿尔比恩与教会","sideHint":"hero","race":"蜥蜴种","title":"蛇羽战士团战首 / 克洛索克神眷 / \"蓝光谷之钉\"","faction":"希索拉·羽蛇联合王国（军方·克洛索克派顶点）","rank":"史诗","lv":15,"hp":260,"mp":0,"sp":95,"def":18,"init":5,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":21,"敏捷":19,"体质":21,"智力":10,"感知":15,"魅力":13},"attacks":[{"name":"黑曜石巨刃·献祭之脊","type":"近战/力量","attr":"力量","hit":12,"dice":"2d10+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","isHeal":false,"healDice":"","eff":"暴击时目标流血：每轮1d6，持续3轮","role":"attack"},{"name":"沼泽突袭","type":"武技","attr":"力量","hit":13,"dice":"3d8+8","cost":{"SP":3},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP3，自隐蔽/伏击状态发起的首击伤害翻倍","role":"attack"},{"name":"毒牙锁咬","type":"武技","attr":"敏捷","hit":11,"dice":"2d6+8","cost":{"SP":3},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"SP3，体质豁免DC15失败则中毒：力量与敏捷-1d4持续1轮","role":"attack"},{"name":"鳞尾横扫","type":"武技","attr":"敏捷","hit":10,"dice":"2d8+8","cost":{"SP":2},"hits":1,"aoe":2,"auto":false,"elem":"earth","isHeal":false,"healDice":"","eff":"SP2，所有近身目标敏捷豁免DC15否则倒地","role":"attack"},{"name":"✦奥义·奥义·万骨归巢","type":"奥义大招","attr":"敏捷","hit":14,"dice":"6d10","cost":{"SP":25},"hits":1,"aoe":1,"auto":true,"elem":"wind","isHeal":false,"isUltimate":true,"eff":"奥义·万骨归巢: 耗SP25，引爆披肩上历年献祭骨饰化为骨刺风暴：自身周围30尺 6d10穿刺，敏捷豁免DC17减半；被骨刺命中的目标被克洛索克的饥饿\"标记\"—","role":"attack"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"abilities":["蜥蜴种体质（被动）: 水下呼吸与水中作战无惩罚；每场1次，受到致命伤时蜕皮保命——回复至半HP，蜕皮后7日内防御-2","克洛索克神眷（被动）: 伏击/追猎/野外生存检定自动优势；每次击杀恢复5SP","百战之将（被动·指挥）: 30尺内蛇羽战士团攻击+1；布置战场伏击的耗时减半","鳞甲如壁（被动）: 黑曜石鳞甲与皮甲骨多层叠加，受到远程攻击时防御+2"],"ougis":["奥义·万骨归巢: 耗SP25，引爆披肩上历年献祭骨饰化为骨刺风暴：自身周围30尺 6d10穿刺，敏捷豁免DC17减半；被骨刺命中的目标被克洛索克的饥饿\"标记\"——他的下轮攻击对其自动命中。每场限1次"],"powers":[],"mechanics":[],"tactic":"support","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"黑曜石巨刃·献祭之脊","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_恩巴拉_马尔库","name":"恩巴拉·马尔库","group":"阿尔比恩与教会","sideHint":"hero","race":"人类（乌尔坎原住民）","title":"泥心城国王（乌尔坎人类王国）","faction":"乌尔坎泥心城王国","rank":"史诗","lv":13,"hp":195,"mp":110,"sp":85,"def":18,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":24,"敏捷":16,"体质":22,"智力":12,"感知":18,"魅力":16},"attacks":[{"name":"王矛“铁矛”","type":"近战/力量","attr":"力量","hit":12,"dice":"3d10+9","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"乌尔坎陨铁锻造，王权象征","role":"attack"},{"name":"投掷短矛","type":"远程/力量","attr":"敏捷","hit":12,"dice":"2d8+9","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"fire","isHeal":false,"healDice":"","eff":"恩达卡祝福，命中后灼烧1d4","role":"attack"},{"name":"大地脉动·震足","type":"神术/感知","attr":"敏捷","hit":10,"dice":"4d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","isHeal":false,"healDice":"","eff":"跺足震地，目标敏捷豁免DC18否则倒地","role":"attack"},{"name":"✦奥义·奥义·大地回响","type":"奥义大招","attr":"敏捷","hit":14,"dice":"6d8","cost":{"MP":33},"hits":1,"aoe":1,"auto":true,"elem":"earth","isHeal":false,"isUltimate":true,"eff":"奥义·大地回响: 耗SP25，将王矛插入大地借奥姆巴拉脉动掀起土浪：R30尺 6d8钝击——大地分辨敌我，仅敌方受创；命中者敏捷豁免DC17否则倒地且移动速度减","role":"attack"}],"abilities":["猎王体魄: 乌尔坎成年礼最高成就者，身体机能远超常人","大地父恩赐: 获奥姆巴拉恩赐级加护，双脚触地时体力持续缓复；每场1次，致命伤使HP归零时大地托住他——稳在1HP并解除倒地","丛林之王: 密林与沼泽环境中所有检定+2","部落联合: 可号召三大直属附属部落与十余村寨参战，战时动员近万"],"ougis":["奥义·大地回响: 耗SP25，将王矛插入大地借奥姆巴拉脉动掀起土浪：R30尺 6d8钝击——大地分辨敌我，仅敌方受创；命中者敏捷豁免DC17否则倒地且移动速度减半1轮。每场限1次，用后至战斗结束神术失效（大地沉眠）"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"王矛“铁矛”","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_阿普_帕查尔","name":"阿普·帕查尔","group":"阿尔比恩与教会","sideHint":"hero","race":"人类（乌尔坎原住民）","title":"泥心城大祭司 / 奥姆巴拉神殿主持 / \"地脉听者\"","faction":"乌尔坎泥心城王国（祭司阶层之首）","rank":"精英","lv":12,"hp":128,"mp":125,"sp":55,"def":15,"init":1,"regen":3,"hasCanonicalStats":true,"attrs":{"力量":13,"敏捷":10,"体质":17,"智力":16,"感知":20,"魅力":17},"attacks":[{"name":"大地脉动·裂地","type":"神术/感知","attr":"敏捷","hit":10,"dice":"4d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","isHeal":false,"healDice":"","eff":"脚下土地掀起脉动波，敏捷豁免DC16否则倒地","role":"attack"},{"name":"泥铠·缚足","type":"神术/感知","attr":"敏捷","hit":10,"dice":"2d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"目标敏捷豁免DC16否则被泥沼拖住（移动速度归零，力量DC14挣脱）","role":"attack"},{"name":"祖灵之手","type":"神术/感知","attr":"感知","hit":10,"dice":"3d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"召唤祖先虚掌拍击，对亡灵类目标伤害翻倍","role":"attack"},{"name":"✦奥义·奥义·奥姆巴拉翻身","type":"奥义大招","attr":"敏捷","hit":11,"dice":"6d8","cost":{"MP":35},"hits":1,"aoe":2,"auto":true,"elem":"earth","isHeal":false,"isUltimate":true,"eff":"奥义·奥姆巴拉翻身: 耗MP35，请大地父在此地\"翻个身\"：R60尺剧烈地动，所有非泥心城目标 6d8钝击且敏捷豁免DC17否则倒地，建筑类目标受结构重创；己方","role":"attack"}],"abilities":["地脉听者（被动）: 手按泥土可听见半径数十里的大地动静——行军、挖掘、巨兽移动尽在掌中；泥心城因此从未被大军偷袭","奥姆巴拉神选候补（被动）: 恩赐加护（次级）——站于裸露泥土上每轮回复3HP；大地父的\"心跳\"与他同频","泥沼变体通译（被动）: 通晓沉木城\"泥沼之口\"变体信仰的祷文——与沉木城的外交由他主持","祖先之庭（被动·仪式）: 神殿地下埋着历代泥心城王——举行仪式可请先王之灵答疑（每月一次，答案简短晦涩）","神术（大地父·奥姆巴拉术列表，消耗MP）: - 大地脉动: 感知与操控大地震动；持续专注可监视一片区域的地面动静","泥铠: 以泥浆岩层覆盖己身或盟友，防御临时+2（1轮）"],"ougis":["奥义·奥姆巴拉翻身: 耗MP35，请大地父在此地\"翻个身\"：R60尺剧烈地动，所有非泥心城目标 6d8钝击且敏捷豁免DC17否则倒地，建筑类目标受结构重创；己方全员不受影响（大地认得自己的孩子）。每场限1次，用后一周内神术位减半（大地需要安眠）"],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"大地脉动·裂地","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英附魔法袍","effect":"精英制式防具·防御15（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_蒂卡娅","name":"蒂卡娅","group":"阿尔比恩与教会","sideHint":"hero","race":"人类（乌尔坎原住民）","title":"沉木城毒师之首 / 巨树根系议会首席 / \"泥沼之口\"的祭司","faction":"乌尔坎沉木城王国","rank":"精英","lv":12,"hp":145,"mp":40,"sp":55,"def":14,"init":7,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":10,"敏捷":21,"体质":16,"智力":17,"感知":19,"魅力":15},"attacks":[{"name":"淬毒吹箭·七息眠","type":"远程/敏捷","attr":"敏捷","hit":12,"dice":"1d4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"射程30尺，目标体质豁免DC16失败则1d4轮后昏睡（\"七次呼吸内睡着\"）","role":"attack"},{"name":"三连吹矢","type":"远程/敏捷","attr":"敏捷","hit":12,"dice":"1d4","cost":{"SP":2},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"SP2，一轮内连吹三箭，可分别涂抹三种毒","role":"attack"},{"name":"泥沼之口","type":"特殊","attr":"敏捷","hit":4,"dice":"2d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"沼泽张口吞没：目标敏捷豁免DC16陷入泥沼被束缚，每轮1d8毒伤","role":"attack"},{"name":"蚀骨雾","type":"神术/感知","attr":"感知","hit":10,"dice":"3d8","cost":{"MP":6},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"MP6，\"泥沼之口\"呼出的雾，雾内目标感知检定劣势","role":"attack"}],"abilities":["毒师宗师（被动）: 通晓乌尔坎全部沼泽毒物；涂毒武器豁免难度+4；可现场调配解毒剂（对已知毒素）","泥沼之子（被动）: 沼泽/深泥地形全检定+2、移动无减损；进入隐蔽后即使无遮蔽也仅可被10尺内发现","泥沼之口的祭司（被动）: 沉木城信仰她为\"大地父的嘴\"——沉木城全城毒师与猎手听其号令","巨树根系路网（被动·地利）: 敌人在沉木城周边沼泽的追击/侦察检定劣势；她随时可从根系路网脱离战斗"],"ougis":["奥义·沉眠之口: 耗SP20，以毕生调配的\"七息眠·原浆\"污染一片水域/沼面：R30尺，接触者体质豁免DC17，失败即昏睡至被泼醒或受伤害；昏睡者的梦境会被她\"聆听\"（套出只言片语）。每场限1次，原浆调制需一整夜（不可连续两场使用）"],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"淬毒吹箭·七息眠","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英附魔法袍","effect":"精英制式防具·防御14（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_加尔_洛文","name":"加尔·洛文","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"新教改革激进派领袖","faction":"新教改革派（激进派领袖｜王国头号宗教通缉犯）","rank":"精英","lv":9,"hp":110,"mp":55,"sp":55,"def":16,"init":3,"regen":0,"hasCanonicalStats":false,"attrs":{"力量":17,"敏捷":17,"体质":17,"智力":17,"感知":17,"魅力":17},"attacks":[{"name":"重刃斩击","type":"物理","attr":"力量","hit":8,"dice":"2d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"基础标准攻击","role":"attack"}],"abilities":[],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"重刃斩击","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式护甲","effect":"精英制式防具·防御16（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_安塞姆","name":"安塞姆","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"边防骑士·操典作者","faction":"圣光神教会（圣殿骑士团）","rank":"精英","lv":8,"hp":110,"mp":55,"sp":55,"def":17,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":17,"敏捷":17,"体质":17,"智力":17,"感知":17,"魅力":17},"attacks":[{"name":"重刃斩击","type":"物理","attr":"力量","hit":8,"dice":"2d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"基础标准攻击","role":"attack"}],"abilities":[],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"重刃斩击","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式板甲","effect":"精英制式防具·防御17（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_本尼迪克图斯十三世","name":"本尼迪克图斯十三世（本名：阿尔贝特·万德海姆）","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"当代教皇","faction":"圣光神教会","rank":"精英","lv":7,"hp":32,"mp":44,"sp":55,"def":10,"init":-1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":6,"敏捷":6,"体质":8,"智力":12,"感知":16,"魅力":14},"attacks":[{"name":"无有效战斗能力","type":"物理","attr":"力量","hit":8,"dice":"2d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"}],"abilities":["教皇权柄: 名义上教会最高命令权，实际被大主教集团架空","索利昂残恩: 年轻时的圣光能力残留，可勉强施展低阶祝福"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"无有效战斗能力","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式护甲","effect":"精英制式防具·防御10（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_理查德_阿尔比恩","name":"理查德·阿尔比恩","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"西境军团指挥官","faction":"阿尔比恩王国（军事贵族派）","rank":"超凡","lv":7,"hp":72,"mp":30,"sp":36,"def":16,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":18,"敏捷":14,"体质":16,"智力":12,"感知":12,"魅力":14},"attacks":[{"name":"双手阔剑","type":"近战/力量","attr":"力量","hit":7,"dice":"2d6+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"战场实用武器","role":"attack"},{"name":"王子剑术·压制","type":"武技","attr":"力量","hit":7,"dice":"3d6+4","cost":{"SP":2},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP2，命中则目标力量豁免DC15否则击退5尺","role":"attack"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"abilities":["战场指挥: 统率己方单位时，友军攻击检定+1","军人意志: 恐惧与压制类精神效果豁免优势"],"ougis":[],"powers":[],"mechanics":[],"tactic":"support","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"双手阔剑","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式护甲","effect":"超凡制式防具·防御16（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_艾琳","name":"艾琳","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"基层修女 / 见习神官","faction":"圣光神教会（基层边缘）","rank":"超凡","lv":5,"hp":32,"mp":30,"sp":35,"def":11,"init":1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":9,"敏捷":12,"体质":14,"智力":12,"感知":18,"魅力":15},"attacks":[{"name":"祈祷轻锤","type":"近战/物理","attr":"力量","hit":2,"dice":"1d4+0","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"礼仪用法器，几乎无杀伤力","role":"attack"},{"name":"索利昂的微光","type":"治疗/神术","attr":"感知","hit":0,"dice":"1d8+4","cost":{"MP":3},"hits":1,"aoe":1,"auto":true,"elem":"holy","isHeal":true,"healDice":"1d8+4","eff":"索利昂的微光（超凡级神术）: 消耗MP3。向信仰之池请求怜悯，散发治愈光芒：恢复单体1d8+4 HP，且3轮内该目标所有豁免检定","role":"heal"}],"abilities":["索利昂的微光（超凡级神术）: 消耗MP3。向信仰之池请求怜悯，散发治愈光芒：恢复单体1d8+4 HP，且3轮内该目标所有豁免检定+1信仰护佑加值"],"ougis":[],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"祈祷轻锤","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式护甲","effect":"超凡制式防具·防御11（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_艾伦","name":"艾伦·弗林特","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"蔷薇镇出身 / 见习勇者·战士","faction":"阿尔比恩王国·蔷薇镇（领主雇佣工匠之子）","rank":"普通","lv":4,"hp":48,"mp":0,"sp":16,"def":14,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":17,"敏捷":14,"体质":16,"智力":8,"感知":10,"魅力":14},"attacks":[{"name":"家传铁剑","type":"近战/物理","attr":"力量","hit":5,"dice":"1d8+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"父亲亲手锻造，剑刃刻有蔷薇纹","role":"attack"}],"abilities":["战吼（战士武技）: 消耗SP2。全力吼叫鼓舞士气：周围友军下一轮攻击检定+1","横扫（战士武技）: 消耗SP2。力量检定成功后，抡剑单次近战同时命中相邻的两个目标","热血冲锋（战士武技）: 消耗SP2。冲向敌人，本轮移动距离翻倍且首次近战攻击获得优势，命中附带1d4追加冲击伤害","嘲讽（战士武技）: 消耗SP3。大声挑衅，强迫一名敌人接下来2轮优先攻击自己","不屈（战士被动·触发）: HP归零时体质豁免DC15，成功则保留1HP继续战斗（1次/战斗）"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"家传铁剑","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通制式护甲","effect":"普通制式防具·防御14（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_亨利_阿尔比恩","name":"亨利·阿尔比恩","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"阿尔比恩王储·第一继承人","faction":"阿尔比恩王国（王室派）","rank":"普通","lv":4,"hp":32,"mp":18,"sp":20,"def":11,"init":0,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":10,"敏捷":10,"体质":10,"智力":15,"感知":13,"魅力":13},"attacks":[{"name":"礼仪剑","type":"近战/力量","attr":"力量","hit":2,"dice":"1d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"仅装饰用途，不常动用","role":"attack"}],"abilities":["王储教育: 政治史与外交礼仪知识检定+2","优柔本能: 面对明确对立的两方时魅力检定劣化（试图讨好所有人）"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"礼仪剑","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通制式护甲","effect":"普通制式防具·防御11（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_爱德华七世","name":"爱德华·阿尔比恩","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"阿尔比恩国王（被架空的老年傀儡）","faction":"阿尔比恩王国","rank":"普通","lv":3,"hp":28,"mp":12,"sp":20,"def":12,"init":0,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":10,"敏捷":10,"体质":10,"智力":16,"感知":14,"魅力":14},"attacks":[{"name":"无实战能力","type":"物理","attr":"力量","hit":3,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"}],"abilities":["王权名义: 阿尔比恩王位持有者，名义上的国家最高权力","学识广博: 知识检定（历史/政治）+3修正"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"无实战能力","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通制式护甲","effect":"普通制式防具·防御12（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_庇护十二世","name":"庇护十二世","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"禅位隐修的老教皇","faction":"圣光神教会","rank":"普通","lv":3,"hp":16,"mp":10,"sp":20,"def":7,"init":0,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":11,"敏捷":11,"体质":11,"智力":11,"感知":11,"魅力":11},"attacks":[{"name":"重刃斩击","type":"物理","attr":"力量","hit":3,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"基础标准攻击","role":"attack"}],"abilities":[],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"重刃斩击","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通制式护甲","effect":"普通制式防具·防御7（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_老塞顿","name":"塞顿","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"告老还乡的老臣","faction":"阿尔比恩王国","rank":"普通","lv":3,"hp":20,"mp":10,"sp":20,"def":8,"init":0,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":11,"敏捷":11,"体质":11,"智力":11,"感知":11,"魅力":11},"attacks":[{"name":"重刃斩击","type":"物理","attr":"力量","hit":3,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"基础标准攻击","role":"attack"}],"abilities":[],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"重刃斩击","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通制式护甲","effect":"普通制式防具·防御8（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_伊丽莎白_阿尔比恩","name":"伊丽莎白·蒙福德（本姓阿尔比恩）","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"南境侯爵夫人（寡居·实掌家业）","faction":"阿尔比恩王国（南境贵族联合派）","rank":"普通","lv":3,"hp":22,"mp":20,"sp":20,"def":11,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":14,"体质":10,"智力":16,"感知":16,"魅力":18},"attacks":[{"name":"无实战攻击能力","type":"物理","attr":"力量","hit":3,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"}],"abilities":["贵族网络: 与南境各大贵族家族有联姻与债务往来，相关魅力/交涉检定+3","城邦资本渗透: 经丈夫家族与城邦商会有金融往来，可调动有限资金"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"无实战攻击能力","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通制式护甲","effect":"普通制式防具·防御11（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_爱丽丝_阿尔比恩","name":"爱丽丝·阿尔比恩","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"阿尔比恩王室最年幼的子女","faction":"阿尔比恩王国","rank":"普通","lv":2,"hp":12,"mp":16,"sp":20,"def":9,"init":0,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":10,"体质":9,"智力":18,"感知":15,"魅力":16},"attacks":[{"name":"无实战攻击能力","type":"物理","attr":"力量","hit":3,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"}],"abilities":["天生聪慧: 自幼展现远超同龄人的智力与感知，过目不忘，学习能力极强。","温室庇护: 在王室与父亲的保护下长大，未经风浪，性格纯粹。"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"无实战攻击能力","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通制式护甲","effect":"普通制式防具·防御9（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_奥古斯特四世","name":"奥古斯特四世","group":"阿尔比恩与教会","sideHint":"hero","race":"人类","title":"守成王（暮年）","faction":"阿尔比恩王国","rank":"普通","lv":2,"hp":18,"mp":10,"sp":20,"def":8,"init":0,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":11,"敏捷":11,"体质":11,"智力":11,"感知":11,"魅力":11},"attacks":[{"name":"重刃斩击","type":"物理","attr":"力量","hit":3,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"基础标准攻击","role":"attack"}],"abilities":[],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"重刃斩击","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通制式护甲","effect":"普通制式防具·防御8（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_柊悠真","name":"柊悠真","group":"阿尔比恩与教会","sideHint":"hero","race":"人类（异世界·日本）","title":"爱丽丝·阿尔比恩的贴身侍卫 / 异世界召唤者","faction":"阿尔比恩王国·爱丽丝派系","rank":"普通","lv":1,"hp":8,"mp":0,"sp":4,"def":10,"init":0,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":10,"体质":8,"智力":10,"感知":8,"魅力":8},"attacks":[{"name":"徒手","type":"近战/力量","attr":"力量","hit":-1,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"毫无章法的王八拳，极易被格挡","role":"attack"}],"abilities":["死亡回溯: 本源意志赋予的特殊加护。死亡时意识强制回溯至随机回档点，保留死亡前的全部记忆与痛觉体验。不可主动触发，回档点不可控。不可主动告诉他人自己拥有回溯，会被世界意识当场抹杀回档。","异世界常识: 掌握现代科技文明的基础逻辑。对正面战斗无用，但在政治博弈与信息战中能提供完全跳脱此世界常理的视角。"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"徒手","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通制式护甲","effect":"普通制式防具·防御10（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_奥古斯都_塞拉斯","name":"奥古斯都·塞拉斯","group":"城邦·时钟塔·公会","sideHint":"hero","race":"人类","title":"时钟塔首席执政","faction":"时钟塔","rank":"传说","lv":18,"hp":125,"mp":500,"sp":0,"def":16,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":12,"体质":14,"智力":30,"感知":20,"魅力":18},"attacks":[{"name":"奥术崩解（远程单体法术，+14，4d10力场，无视常","type":"物理","attr":"力量","hit":14,"dice":"4d10","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"空间折叠牢笼（范围控制法术，+14，无伤害，锁R30","type":"物理","attr":"力量","hit":14,"dice":"4d10+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"寂灭星陨（范围毁灭法术，+14，8d10火焰+8d1","type":"物理","attr":"力量","hit":14,"dice":"8d10+8d10","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"fire","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"概念剥离（单体斩杀法术，+14，10d12纯粹能量，","type":"物理","attr":"力量","hit":14,"dice":"10d12+1d4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"时空锚点转移（附赠法术，无判定，无伤害，瞬间与视线内","type":"物理","attr":"力量","hit":14,"dice":"2d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"","role":"attack"}],"abilities":["七派共鸣（被动）: 无消耗。掌握七大学派核心理论，所使任何法术的伤害判定与豁免DC皆享智力修正双倍加成","绝对魔力压制（被动）: 无消耗。针对他施放的法术，施法者智力低于他时最终伤害与效果强制减半","多重咏唱（被动）: 无消耗。每回合以一个标准动作同时释放两个不同学派法术，互不干扰","源力汲取（被动）: 无消耗。每轮开始自动抽取周围游离魔力，恢复20点MP"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"奥术崩解（远程单体法术，+1","effect":"传说制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"传说附魔法袍","effect":"传说制式防具·防御16（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_海雷丁_范_德_瓦尔","name":"海雷丁·范·德·瓦尔","group":"城邦·时钟塔·公会","sideHint":"hero","race":"人类","title":"城邦联合舰队总司令 / “海神之鞭”","faction":"卡兰蒂亚合众城邦","rank":"史诗","lv":16,"hp":185,"mp":150,"sp":90,"def":18,"init":4,"regen":5,"hasCanonicalStats":true,"attrs":{"力量":18,"敏捷":14,"体质":18,"智力":20,"感知":18,"魅力":16},"attacks":[{"name":"断浪斩","type":"近战/力量+水","attr":"智力","hit":13,"dice":"3d10+6+2d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"water","isHeal":false,"healDice":"","eff":"命中击退15尺，力量豁免DC17否则倒地","role":"attack"},{"name":"极寒水牢","type":"远程/魔法","attr":"敏捷","hit":14,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"ice","isHeal":false,"healDice":"","eff":"R60尺单体，力量豁免DC18失败则禁锢并窒息3轮","role":"attack"},{"name":"海神之怒","type":"范围/魔法","attr":"敏捷","hit":14,"dice":"6d8+3d8","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"water","isHeal":false,"healDice":"","eff":"R40尺区域，敏捷豁免DC18半伤，命中后地面变困难地形3轮","role":"attack"},{"name":"潮汐刃","type":"近战/力量+水","attr":"智力","hit":13,"dice":"2d10+6+1d8","cost":{"SP":2},"hits":1,"aoe":1,"auto":false,"elem":"water","isHeal":false,"healDice":"","eff":"SP2，命中后目标下轮移速减半","role":"attack"},{"name":"水幕突进","type":"位移/魔法","attr":"敏捷","hit":13,"dice":"2d8","cost":{"SP":3},"hits":1,"aoe":1,"auto":false,"elem":"water","isHeal":false,"healDice":"","eff":"SP3，化水流穿越至30尺内指定位置，路径敌人受击并致盲1轮（敏捷豁免DC16）","role":"attack"},{"name":"深渊喷涌","type":"范围/魔法","attr":"智力","hit":14,"dice":"4d10","cost":{"MP":8},"hits":1,"aoe":2,"auto":false,"elem":"earth","isHeal":false,"healDice":"","eff":"MP8，R15尺区域，体质豁免DC18失败则击飞10尺并倒地","role":"attack"},{"name":"✦奥义·奥义·海渊倾覆","type":"奥义大招","attr":"智力","hit":14,"dice":"4d10","cost":{"MP":35},"hits":1,"aoe":2,"auto":true,"elem":"thunder","isHeal":false,"isUltimate":true,"eff":"奥义·海渊倾覆: 耗SP40+MP70，水汽魔力尽数凝聚，R60尺化为深海战场5轮：敌方全体每轮受4d10水压伤害且移速减半，施法者需意志豁免DC20否则打断；","role":"attack"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"abilities":["涡流牵引（被动）: R30尺内水汽浓郁，非友方火系魔法伤害减半，地面变困难地形","舰队统帅（被动）: 稳立旗舰上时，视野内所有城邦海军士气检定优势","水之加护（被动）: 水中或雨天时全属性检定+2、防御+2、每轮恢复5HP；离水后增益3轮内衰减至零","潮汐共鸣（被动）: 水系魔法MP消耗减半（最低1）；水系伤害+2d6（已计入攻击）","水元素护体（主动）: MP4，获得吸收40点伤害的水盾3轮；水盾存在时免疫灼烧与冰冻；每日4次","舰长之威（被动）: 指挥友方海军时全队先攻+2、防御+2；海盗/水匪/海魔兽情报检定自动成功"],"ougis":["奥义·海渊倾覆: 耗SP40+MP70，水汽魔力尽数凝聚，R60尺化为深海战场5轮：敌方全体每轮受4d10水压伤害且移速减半，施法者需意志豁免DC20否则打断；海雷丁域内攻击检定自动优势。每场限1次，用后魔力枯竭，水系魔法消耗翻倍1日"],"powers":[],"mechanics":[],"tactic":"support","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"断浪斩","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_赫克托_巴尔德","name":"赫克托·巴尔德","group":"城邦·时钟塔·公会","sideHint":"hero","race":"人类","title":"冒险者公会第九任总长 / 前S级冒险者","faction":"冒险者公会","rank":"史诗","lv":16,"hp":195,"mp":0,"sp":95,"def":19,"init":6,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":24,"敏捷":16,"体质":22,"智力":16,"感知":20,"魅力":18},"attacks":[{"name":"审判日（巨剑）","type":"近战/力量","attr":"力量","hit":13,"dice":"2d12+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"对魔兽额外+2d6；命中后目标感知豁免DC18，失败则攻击劣化1轮","role":"attack"},{"name":"投掷短斧","type":"远程/力量","attr":"敏捷","hit":13,"dice":"1d8+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"射程30/60尺，可连续投掷两把（消耗附赠动作）","role":"attack"},{"name":"老兵·断筋斩","type":"武技","attr":"力量","hit":13,"dice":"3d10+8","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP4，命中后目标移速减半或攻击-2，持续2轮","role":"attack"},{"name":"老兵·借力打力","type":"武技","attr":"力量","hit":13,"dice":"4d8","cost":{"SP":5},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP5 [反应]，格挡或闪避后反击，无视目标一半防御","role":"attack"},{"name":"老兵·绝境之壁","type":"武技","attr":"力量","hit":11,"dice":"3d10+6","cost":{"SP":6},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"战争态势","type":"武技","attr":"力量","hit":13,"dice":"5d10+8","cost":{"SP":8},"hits":3,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP8，本回合3次独立攻击，每次额外+1d6真实伤害，使用后防御-4","role":"attack"},{"name":"✦奥义·奥义·审判日降临","type":"奥义大招","attr":"力量","hit":14,"dice":"5d10+8","cost":{"SP":25},"hits":1,"aoe":1,"auto":false,"elem":"wind","isHeal":false,"isUltimate":true,"eff":"奥义·审判日降临: 消耗SP60，巨剑审判日全剑出鞘的传说技：3轮内所有攻击视为审判（每击5d10+8真实伤害，对魔兽额外+3d8），期间免疫恐惧与士气效果；第","role":"attack"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"abilities":["退役S级的底蕴（被动）: 力量与体质不受年龄减值；HP/SP恢复速度×1.5","战场直觉（被动）: 先攻优势；免疫非传说级突袭；战斗开始前获一条战术提示","总长威势（被动·社交/指挥）: 对冒险者魅力自动成功；指挥三人以上队伍先攻+2士气自动成功；Lv12以下敌对冒险者意志豁免DC18否则士气崩溃","公会之眼（被动·情报）: 可调取任意公会分部记录；情报类智力检定+3","老练的决断（主动）: 每日1次，团灭危机时中断行动规划生路，全队防御+3攻击优势持续3轮"],"ougis":["奥义·审判日降临: 消耗SP60，巨剑审判日全剑出鞘的传说技：3轮内所有攻击视为审判（每击5d10+8真实伤害，对魔兽额外+3d8），期间免疫恐惧与士气效果；第三轮可发动终结斩「审判宣告」（9d10+15斩击，魔兽类目标直接濒死）。每场战斗限1次，结束后左膝旧伤崩溃，移速减半至战斗结束"],"powers":[],"mechanics":[],"tactic":"support","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"审判日（巨剑）","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御19（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_加尔_戈德布雷克","name":"加尔·戈德布雷克","group":"城邦·时钟塔·公会","sideHint":"hero","race":"兽人（狼族混血）","title":"\"金水\"雇佣兵团长","faction":"卡兰蒂亚合众城邦（受雇于商业议会）","rank":"史诗","lv":15,"hp":220,"mp":0,"sp":160,"def":20,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":22,"敏捷":16,"体质":20,"智力":10,"感知":16,"魅力":12},"attacks":[{"name":"饿狼碎颅击","type":"近战/力量","attr":"力量","hit":11,"dice":"3d10+6","cost":{"SP":3},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"SP3，跃起砸向目标头部，命中附加流血与1轮眩晕","role":"attack"},{"name":"血源旋风","type":"近战群攻","attr":"力量","hit":11,"dice":"4d8+6","cost":{"SP":5},"hits":2,"aoe":2,"auto":false,"elem":"wind","isHeal":false,"healDice":"","eff":"SP5，挥重兵器对周身R10尺内所有目标连续两次打击","role":"attack"},{"name":"✦奥义·奥义·血债清算","type":"奥义大招","attr":"力量","hit":14,"dice":"2d10","cost":{"SP":25},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"isUltimate":true,"eff":"奥义·血债清算: 耗SP80与当前HP的50%，进入清算状态：狂化界限强制触发且突破上限，3轮内攻击次数×3、每次命中恢复2d10HP、免疫一切控制与即死；第三","role":"attack"}],"abilities":["重金壁垒（被动）: 矮人定制寒铁板甲刻满时钟塔大师级符文，免疫精英级及以下的任何塑能系魔法直击","狂化界限（被动）: HP低于30%时狼族嗜血本能爆发，全属性检定+2，无视痛觉，每次近战命中恢复自身1d8 HP"],"ougis":["奥义·血债清算: 耗SP80与当前HP的50%，进入清算状态：狂化界限强制触发且突破上限，3轮内攻击次数×3、每次命中恢复2d10HP、免疫一切控制与即死；第三轮结束时对当前HP低于一半的所有敌人发动清算斩（8d10+力量修正力场伤害）。每场战斗限1次，结束后瘫软无力，全属性-4直至长休"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"饿狼碎颅击","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御20（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_布兰姆_斯通阿克斯","name":"布兰姆·斯通阿克斯","group":"城邦·时钟塔·公会","sideHint":"hero","race":"矮人","title":"卸任归山的老矮人","faction":"冒险者公会","rank":"史诗","lv":14,"hp":170,"mp":110,"sp":80,"def":21,"init":5,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":20,"敏捷":20,"体质":20,"智力":20,"感知":20,"魅力":20},"attacks":[{"name":"重刃斩击","type":"物理","attr":"力量","hit":11,"dice":"3d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"基础标准攻击","role":"attack"}],"abilities":[],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"重刃斩击","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御21（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_维奥莱特_奥里安尼","name":"维奥莱特·奥里安尼","group":"城邦·时钟塔·公会","sideHint":"hero","race":"人类","title":"奥里安联合商会\"影子账房\"主管 / 高级清道夫","faction":"奥里安联合商会","rank":"史诗","lv":14,"hp":105,"mp":120,"sp":80,"def":14,"init":6,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":10,"敏捷":20,"体质":12,"智力":18,"感知":18,"魅力":14},"attacks":[{"name":"瞬影割喉","type":"近战/敏捷","attr":"敏捷","hit":9,"dice":"2d6+5","cost":{"SP":2},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"SP2，借暗影步跳至目标死角，未察觉状态下必定暴击并附加流血","role":"attack"},{"name":"魔力绞杀","type":"远程/暗能","attr":"敏捷","hit":10,"dice":"1d8+2","cost":{"MP":6},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"MP6，投射暗能锁链，力量豁免DC17失败则定身2轮，期间施法受1d6真实暗能反噬","role":"attack"},{"name":"千影阵","type":"领域技","attr":"敏捷","hit":10,"dice":"3d6","cost":{"MP":12},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"MP12，展开R30尺暗影结界，分裂出两个具实体攻击力的暗影分身持续3轮","role":"attack"},{"name":"✦奥义·奥义·坏账核销","type":"奥义大招","attr":"敏捷","hit":14,"dice":"3d6","cost":{"MP":35},"hits":1,"aoe":1,"auto":true,"elem":"dark","isHeal":false,"isUltimate":true,"eff":"奥义·坏账核销: 消耗MP80，暗影本源全释放：R50尺内光线熄灭3轮，自身化身深渊影子（无法被任何手段侦测、攻击必中、伤害+3d6暗能）；期间可对至多3个目标","role":"attack"},{"name":"破绽袭扰·封锁牵制","role":"harass","type":"袭扰/减益","attr":"敏捷","hit":8,"dice":"2d6+4","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"wind","eff":"命中后破甲-3防、致盲-3命中持续2轮"}],"abilities":["存在抹消（被动）: 移动无声。脱离敌人视野超过1轮即自动潜行，下一次攻击检定优势","预判闪避（反应）: 受范围魔法攻击时可敏捷豁免，成功完全规避，失败受半伤","暗影账目（被动）: 通过暗影感知周围30尺内所有生物的紧张程度和心跳频率，在审讯和潜行中拥有直觉级判断力"],"ougis":["奥义·坏账核销: 消耗MP80，暗影本源全释放：R50尺内光线熄灭3轮，自身化身深渊影子（无法被任何手段侦测、攻击必中、伤害+3d6暗能）；期间可对至多3个目标各发动一次核销（6d8真实暗能伤害，无视护甲）。每场战斗限1次，结束后存在感薄弱，全属性检定劣化1日"],"powers":[],"mechanics":[],"tactic":"harasser","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"瞬影割喉","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗附魔法袍","effect":"史诗制式防具·防御14（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_贝妮塔_奥里安","name":"贝妮塔·奥里安","group":"城邦·时钟塔·公会","sideHint":"hero","race":"人类","title":"三次西航的传奇船长","faction":"卡兰蒂亚合众城邦（奥里安商会）","rank":"精英","lv":9,"hp":95,"mp":0,"sp":55,"def":15,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":14,"敏捷":18,"体质":14,"智力":17,"感知":16,"魅力":15},"attacks":[{"name":"船长弯刀","type":"近战/敏捷","attr":"敏捷","hit":8,"dice":"2d6+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"甲板近战专家：登舷作战时攻击检定再+2","role":"attack"},{"name":"接舷冲锋","type":"武技","attr":"敏捷","hit":8,"dice":"3d6+5","cost":{"SP":3},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP3，踏索跃击：瞬移至30尺内目标身旁攻击","role":"attack"}],"abilities":["领航直觉: 海洋/气象/星象导航类检定+4；风暴来临前数小时必能预感","首航者的海图: 脑中刻着旧大陆与新大陆之间的完整航线，每日一次可向GM询问一条航路的\"真实情况\"","船之魂: 在己方船上时全属性检定+2（那是她的领地）"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"船长弯刀","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式护甲","effect":"精英制式防具·防御15（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_维森特_卡兰德","name":"维森特·卡兰德","group":"城邦·时钟塔·公会","sideHint":"hero","race":"人类","title":"死于软禁的先知","faction":"时钟塔","rank":"精英","lv":7,"hp":50,"mp":55,"sp":55,"def":11,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":17,"敏捷":17,"体质":17,"智力":17,"感知":17,"魅力":17},"attacks":[{"name":"重刃斩击","type":"物理","attr":"力量","hit":8,"dice":"2d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"基础标准攻击","role":"attack"}],"abilities":[],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"重刃斩击","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式护甲","effect":"精英制式防具·防御11（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_盲眼艾德","name":"艾德","group":"城邦·时钟塔·公会","sideHint":"hero","race":"人类","title":"首个记录魔潮异动的哨长","faction":"冒险者公会（莫尔加纳边缘观测哨）","rank":"精英","lv":6,"hp":72,"mp":0,"sp":40,"def":14,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":12,"敏捷":16,"体质":14,"智力":13,"感知":22,"魅力":10},"attacks":[{"name":"哨兵弩","type":"远程/敏捷","attr":"敏捷","hit":7,"dice":"2d8+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"射程80/320尺，凭声音瞄准无视黑暗与遮蔽","role":"attack"},{"name":"烽火令","type":"信号","attr":"感知","hit":8,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":true,"elem":"fire","isHeal":false,"healDice":"","eff":"释放哨站三色烽烟，一小时内可召来一支边防巡逻队","role":"attack"}],"abilities":["天籁之耳: 全大陆最好的耳朵：听觉察觉自动成功；可凭脚步声报出人数、种族与装备","盲战直觉: 免疫一切依赖视觉的幻术与目盲效果；黑暗中战斗无劣势","地脉哨网: 莫尔加纳边缘的地脉震动全记在他脑中，每日一次可向GM询问边缘地带\"有什么在靠近\""],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"哨兵弩","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式护甲","effect":"精英制式防具·防御14（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_马可_奥里安尼","name":"马可·奥里安尼","group":"城邦·时钟塔·公会","sideHint":"hero","race":"人类","title":"卡兰蒂亚商业议会议长","faction":"卡兰蒂亚合众城邦","rank":"普通","lv":4,"hp":32,"mp":10,"sp":20,"def":11,"init":1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":12,"体质":10,"智力":20,"感知":16,"魅力":22},"attacks":[{"name":"附魔短刀","type":"近战/敏捷","attr":"敏捷","hit":3,"dice":"1d4+1","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"随身防身，从未使用过","role":"attack"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"abilities":["商业头脑: 所有涉及交易、估价、谈判的智力和魅力检定+4","人脉网络: 在卡兰蒂亚城邦内可在一日内联系到任何势力的代表","奥里安家族: 主大陆最大银行的所有者家族继承人，各国皇室和贵族均欠其家族债务"],"ougis":[],"powers":[],"mechanics":[],"tactic":"support","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"附魔短刀","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通制式护甲","effect":"普通制式防具·防御11（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_瑟菲","name":"瑟菲","group":"城邦·时钟塔·公会","sideHint":"hero","race":"翼民","title":"地下信使 / 斥候","faction":"无固定（游荡于卡兰蒂亚下城区）","rank":"普通","lv":4,"hp":26,"mp":10,"sp":20,"def":13,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":19,"体质":10,"智力":13,"感知":16,"魅力":14},"attacks":[{"name":"断刃防身匕首","type":"近战/物理","attr":"力量","hit":6,"dice":"1d4+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"极为廉价粗糙的近战武器","role":"attack"},{"name":"破绽袭扰·封锁牵制","role":"harass","type":"袭扰/减益","attr":"敏捷","hit":8,"dice":"2d6+4","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"wind","eff":"命中后破甲-3防、致盲-3命中持续2轮"}],"abilities":["贴地燕反（种族变异武技）: 耗SP2。牺牲高度换贴地冲刺，向目标瞬间滑移30尺且不触发借机攻击，紧连一次背刺挥砍，附加1d6敏捷加成伤害"],"ougis":[],"powers":[],"mechanics":[],"tactic":"harasser","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"断刃防身匕首","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通制式护甲","effect":"普通制式防具·防御13（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_黛芙妮","name":"黛芙妮","group":"城邦·时钟塔·公会","sideHint":"hero","race":"人类","title":"王国乡间药剂师 / 见习炼金师","faction":"无固定（初到卡兰蒂亚·梅萨利亚港）","rank":"普通","lv":3,"hp":34,"mp":24,"sp":20,"def":11,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":13,"体质":12,"智力":18,"感知":17,"魅力":12},"attacks":[{"name":"炼金投掷瓶","type":"远程/魔法","attr":"敏捷","hit":5,"dice":"1d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"混合药剂瓶，效果视配方而定","role":"attack"},{"name":"调药·治疗药水","type":"治疗/神术","attr":"感知","hit":0,"dice":"2d4+3","cost":{"MP":2},"hits":1,"aoe":1,"auto":true,"elem":"holy","isHeal":true,"healDice":"2d4+3","eff":"调药·治疗药水（炼金术）: 消耗MP2。调和一瓶治疗药水，单体恢复2d4+3 HP","role":"heal"}],"abilities":["调药·治疗药水（炼金术）: 消耗MP2。调和一瓶治疗药水，单体恢复2d4+3 HP","调药·解毒剂（炼金术）: 消耗MP2。调和解毒药剂，解除目标体内普通毒素","炼金投掷（炼金术）: 消耗MP2。投掷混合药剂瓶，命中造成1d6伤害，目标敏捷豁免DC13，失败被药雾减速10尺","草药直觉（被动）: 自动辨识野外可食用与药用植物，采集与辨识时感知检定优势"],"ougis":[],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"炼金投掷瓶","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通附魔法袍","effect":"普通制式防具·防御11（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_孔苏埃洛_奥里安","name":"孔苏埃洛·奥里安","group":"城邦·时钟塔·公会","sideHint":"hero","race":"人类","title":"退居幕后的老掌柜","faction":"卡兰蒂亚合众城邦","rank":"普通","lv":3,"hp":26,"mp":10,"sp":20,"def":10,"init":0,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":11,"敏捷":11,"体质":11,"智力":11,"感知":11,"魅力":11},"attacks":[{"name":"重刃斩击","type":"物理","attr":"力量","hit":3,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"基础标准攻击","role":"attack"}],"abilities":[],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"重刃斩击","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通制式护甲","effect":"普通制式防具·防御10（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_洛伦兹","name":"洛伦兹","group":"城邦·时钟塔·公会","sideHint":"hero","race":"人类","title":"前时钟塔外围学徒 / 出走的死灵法师","faction":"无（曾被时钟塔除名）","rank":"普通","lv":3,"hp":28,"mp":34,"sp":20,"def":11,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":7,"敏捷":14,"体质":10,"智力":17,"感知":13,"魅力":12},"attacks":[{"name":"亡骸缠绕","type":"远程/死灵","attr":"敏捷","hit":5,"dice":"1d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"召苍白骨手扼向目标","role":"attack"}],"abilities":["亡骸之触（死灵术式）: 耗MP2。骨手自地面伸出缠住目标，速度减半持续2轮（每轮可力量豁免解除）","骨刃（死灵术式）: 耗MP3。骨刃挥斩，1d8+2暗蚀；目标因此死亡则残留骨片可再投掷","魂火微光（死灵术式）: 耗MP2。点燃苍白魂火，1d6暗蚀并使目标下轮攻击检定-1","借尸还魂（死灵术式·半吊子）: 耗MP5。尝试复活小型尸体为临时仆从至下次长休——学艺不精，仆从常卡顿、僵硬甚至突然散架","半吊子理论（被动）: 自学加偷师的半吊子成果，施法消耗略高、稳定性欠佳，偶尔可在绝境爆发奇效"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"亡骸缠绕","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通附魔法袍","effect":"普通制式防具·防御11（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_阿图尔_戈尔卡","name":"阿图尔·戈尔卡","group":"亚人诸国强豪","sideHint":"hero","race":"兽人（狼族）","title":"乌尔加特汗国现任大汗","faction":"乌尔加特汗国","rank":"史诗","lv":16,"hp":188,"mp":110,"sp":86,"def":18,"init":5,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":24,"敏捷":18,"体质":22,"智力":14,"感知":16,"魅力":16},"attacks":[{"name":"大汗战斧“断牙”","type":"近战/力量","attr":"力量","hit":8,"dice":"2d12+7","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"ice","isHeal":false,"healDice":"","eff":"兽骨与寒铁复合锻造，命中后额外1d6撕裂","role":"attack"},{"name":"狼爪徒手","type":"近战/力量","attr":"力量","hit":8,"dice":"2d6+7","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"半兽化状态下的爪击","role":"attack"},{"name":"大汗剑术·裂骨","type":"武技","attr":"力量","hit":8,"dice":"4d12+7","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP4，全力劈砍，命中后目标防御值-3持续两轮","role":"attack"},{"name":"✦奥义·奥义·苍狼吞月","type":"奥义大招","attr":"敏捷","hit":14,"dice":"4d10+10","cost":{"MP":33},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"isUltimate":true,"eff":"奥义·苍狼吞月: 消耗SP60，半兽化的完全体：与草原狼灵完全同化，1轮变身巨狼形态（体型增大，力量+6、敏捷+4），期间每次攻击4d10+10撕咬、可连续3次","role":"attack"}],"abilities":["半兽化: 可自如进入半兽化状态，力量和敏捷额外+2，持续一场战斗","狼族嗅觉: 察觉检定（嗅觉）获得优势，追踪检定+4","大汗威压: 面对等阶低于自己的兽人时，魅力检定自动成功","战略眼光: 智力检定涉及军事部署和资源分配时获得优势","狂怒攻势: HP降至75%/50%/25%时各获得1次额外攻击次数并增加1D6伤害；至25%时防御值-3，获得“血怒”：允许重置一次检定结果，且一回合内受到伤害降低50%"],"ougis":["奥义·苍狼吞月: 消耗SP60，半兽化的完全体：与草原狼灵完全同化，1轮变身巨狼形态（体型增大，力量+6、敏捷+4），期间每次攻击4d10+10撕咬、可连续3次，免疫恐惧与控制。每场战斗限1次，结束后生命力透支，HP上限-30直至长休"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"大汗战斧“断牙”","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_巴尔丁_格朗姆","name":"巴尔丁·格朗姆","group":"亚人诸国强豪","sideHint":"hero","race":"矮人","title":"大锻炉首席铸造宗师 / 炉心父神神选 / \"锻神之手\"","faction":"多尔海姆（炉心卫荣衔，不任议席）","rank":"史诗","lv":16,"hp":295,"mp":40,"sp":110,"def":24,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":24,"敏捷":12,"体质":22,"智力":16,"感知":16,"魅力":10},"attacks":[{"name":"无柄巨锤·炉语","type":"近战/力量","attr":"智力","hit":12,"dice":"3d8+9","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"呼应多恩\"无柄之锤\"的自锻重锤；击中构装体/魔法武器时视为神锻级，可\"重锻\"其一个词条","role":"attack"},{"name":"熔火重压","type":"武技","attr":"力量","hit":12,"dice":"3d10+9","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"fire","isHeal":false,"healDice":"","eff":"SP4，命中后目标护甲过热：防御-2持续2轮","role":"attack"},{"name":"符文震地","type":"武技","attr":"力量","hit":10,"dice":"2d10+9","cost":{"SP":5},"hits":1,"aoe":2,"auto":false,"elem":"earth","isHeal":false,"healDice":"","eff":"SP5，所有站立目标体质豁免DC16否则倒地","role":"attack"},{"name":"回旋战锤","type":"远程/力量","attr":"敏捷","hit":11,"dice":"2d8+9","cost":{},"hits":1,"aoe":1,"auto":true,"elem":"phys","isHeal":false,"healDice":"","eff":"射程30尺，锤头自动飞回手中","role":"attack"},{"name":"现锻·刹那重铸","type":"特殊","attr":"力量","hit":3,"dice":"3d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"},{"name":"✦奥义·奥义·神锻·万钧一击","type":"奥义大招","attr":"智力","hit":14,"dice":"8d10+15","cost":{"MP":15},"hits":1,"aoe":1,"auto":true,"elem":"fire","isHeal":false,"isUltimate":true,"eff":"奥义·神锻·万钧一击: 耗SP30+MP20，将大锻炉的炉火之力尽数灌入无柄锤：8d10+15火焰钝击；命中构装体/门墙/武器等非活物直接\"重锻\"为矮人指定形态","role":"attack"}],"abilities":["炉心父神神选（被动）: 与金属/火焰相关的一切检定自动优势；本人锻造之物由自己使用时性能提升一档","玄砧铠·符文秘银（被动）: 受到的物理伤害减免3；火属性免疫；每场首次被暴击时符文吸收，该次伤害减半","锻造大师（被动·非战斗）: 触摸武器/铠甲可读取锻造者意图与全部隐藏词条；可修复唯一级以下任何装备","多恩的注视（被动）: 每场1次，HP归零时炉火不熄——稳定在1HP并恢复10SP","神术（炉心父神·多恩术列表，消耗MP）: - 炉火: 无燃料点燃可控火焰；锻造时炉温由神供给","锻造祝福: 锻造检定获得神的注视；战斗中可为盟友武器临时+1（1轮）"],"ougis":["奥义·神锻·万钧一击: 耗SP30+MP20，将大锻炉的炉火之力尽数灌入无柄锤：8d10+15火焰钝击；命中构装体/门墙/武器等非活物直接\"重锻\"为矮人指定形态，命中活物则体质豁免DC18失败者2轮无法持握武器。每场限1次，用后进入\"炉冷\"（全属性-2）2轮"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"无柄巨锤·炉语","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御24（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_涅瑞雅_穆尔纳","name":"涅瑞雅·穆尔纳","group":"亚人诸国强豪","sideHint":"hero","race":"海妖","title":"涅瑞廷深海女王","faction":"涅瑞廷","rank":"史诗","lv":16,"hp":189,"mp":196,"sp":80,"def":18,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":12,"敏捷":16,"体质":16,"智力":24,"感知":22,"魅力":20},"attacks":[{"name":"深压·王权","type":"神术/智力","attr":"感知","hit":11,"dice":"8d8+10","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"water","isHeal":false,"healDice":"","eff":"模拟万米深海水压，陆地可用","role":"attack"},{"name":"海渊锁链","type":"神术/智力","attr":"感知","hit":11,"dice":"4d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"water","isHeal":false,"healDice":"","eff":"水压凝成锁链，力量检定DC22挣脱","role":"attack"},{"name":"黑潮吞没","type":"神术/智力","attr":"感知","hit":11,"dice":"6d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"water","isHeal":false,"healDice":"","eff":"深海黑水吞没30尺区域，域内丧失视觉与方向感","role":"attack"},{"name":"✦奥义·奥义·渊压降临","type":"奥义大招","attr":"智力","hit":14,"dice":"5d8","cost":{"MP":35},"hits":1,"aoe":1,"auto":true,"elem":"water","isHeal":false,"isUltimate":true,"eff":"奥义·渊压降临: 耗MP100，将万米深渊水压具现战场：R70尺深渊领域4轮，域内敌方每轮受5d8力场碾压伤害且移速减半，施法者需体质豁免DC21否则中断；涅瑞","role":"attack"}],"abilities":["深渊血统: 涅瑞廷王族直系，深海水压对其无效，任何深度自如行动","涅柔斯宠眷: 与深渊之潮契合度为当代海妖最高，神术效率是普通海妖神官四倍","水压护盾: 常驻深海水压护盾，陆地也生效，+4防御值","深海权威: 对所有海妖与海洋生物绝对威压，魅力检定自动成功","陆地劣化: 离水超三日始衰弱，HP上限每半日减5"],"ougis":["奥义·渊压降临: 耗MP100，将万米深渊水压具现战场：R70尺深渊领域4轮，域内敌方每轮受5d8力场碾压伤害且移速减半，施法者需体质豁免DC21否则中断；涅瑞雅域内防御+6。每场限1次；因强行在陆地具现深海，用后陆地劣化加速（HP上限每日减10，直至回水域）"],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"深压·王权","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_塞兰迪尔_艾尔西尔","name":"塞兰迪尔·艾尔西尔","group":"亚人诸国强豪","sideHint":"hero","race":"精灵","title":"希尔凡蒂尔精灵女王","faction":"希尔凡蒂尔","rank":"史诗","lv":16,"hp":86,"mp":168,"sp":80,"def":16,"init":5,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":10,"敏捷":18,"体质":10,"智力":22,"感知":26,"魅力":18},"attacks":[{"name":"林息·绞杀","type":"神术/感知","attr":"感知","hit":12,"dice":"6d8+10","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"范围攻击，操控植物根系绞杀目标","role":"attack"},{"name":"星辉弓","type":"远程/敏捷","attr":"敏捷","hit":10,"dice":"2d8+4+1d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"精灵王庭神木弓，箭附星光","role":"attack"},{"name":"✦奥义·奥义·银叶长眠","type":"奥义大招","attr":"力量","hit":14,"dice":"4d8","cost":{"MP":35},"hits":1,"aoe":1,"auto":true,"elem":"earth","isHeal":false,"isUltimate":true,"eff":"奥义·银叶长眠: 耗MP80与自身20HP，将千年寿命余晖注入大地：R60尺银叶之幕4轮——域内敌方被疯狂生长的植物束缚（每轮力量豁免DC20否则无法移动且受4","role":"attack"}],"abilities":["生命感知·极: 常驻，感知希尔凡蒂尔全境植物根系网络，踏入密林者立刻被发现","艾尔洛维安宠眷: 与星辉之树契合度当代精灵最高，神术效率是普通精灵神官三倍","女王权威: 境内一切精灵服从其意志（非魔法效果，文化服从）","衰老: 已近寿命极限，体质与力量持续缓退，每十年属性-1"],"ougis":["奥义·银叶长眠: 耗MP80与自身20HP，将千年寿命余晖注入大地：R60尺银叶之幕4轮——域内敌方被疯狂生长的植物束缚（每轮力量豁免DC20否则无法移动且受4d8自然伤害），友方精灵每轮恢复2d8HP。每月限1次，用后急速衰老，24小时内全属性-2"],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"林息·绞杀","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗附魔法袍","effect":"史诗制式防具·防御16（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_迦兰_瑟拉维尔","name":"迦兰·瑟拉维尔","group":"亚人诸国强豪","sideHint":"hero","race":"翼民","title":"艾洛菲拉（风之利刃）总指挥官","faction":"艾瑟尔邦联","rank":"史诗","lv":15,"hp":112,"mp":0,"sp":55,"def":18,"init":6,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":10,"敏捷":22,"体质":12,"智力":14,"感知":18,"魅力":14},"attacks":[{"name":"苍穹长弓","type":"远程/敏捷","attr":"敏捷","hit":11,"dice":"2d8+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"wind","isHeal":false,"healDice":"","eff":"射程150/600尺，无视强风造成的射击偏移","role":"attack"},{"name":"风刃短矛","type":"近战/敏捷","attr":"敏捷","hit":11,"dice":"1d8+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"wind","isHeal":false,"healDice":"","eff":"投掷射程30/120尺","role":"attack"},{"name":"战术指令·饱和轰炸","type":"武技","attr":"敏捷","hit":11,"dice":"3d10+6","cost":{"SP":10},"hits":1,"aoe":2,"auto":true,"elem":"phys","isHeal":false,"healDice":"","eff":"SP10，呼叫中队高空炼金炸弹覆盖，60尺半径内8d6混合伤害，敏捷豁免DC18减半","role":"attack"},{"name":"死亡俯冲","type":"武技","attr":"敏捷","hit":11,"dice":"4d10+6","cost":{"SP":5},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"SP5，需至少30尺高度差，借重力加速刺杀，目标体质豁免DC16失败则瘫痪1轮","role":"attack"},{"name":"✦奥义·奥义·天穹坠落","type":"奥义大招","attr":"敏捷","hit":14,"dice":"12d8+10","cost":{"SP":19},"hits":1,"aoe":1,"auto":true,"elem":"earth","isHeal":false,"isUltimate":true,"eff":"奥义·天穹坠落: 消耗SP30，全中队列阵终极俯冲：迦兰亲率锁定战场最大威胁，坠击12d8+10穿刺（自动命中，敏捷豁免DC21减半），并撕裂其行动能力（飞行单","role":"attack"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"abilities":["绝对制空权: 飞行状态时对地面远程攻击检定优势；对空中的非翼民单位伤害+1d8","风暴之眼: 不受任何天气（暴风雨、浓雾）的视野受限影响，感知检定常驻优势","脆骨缺陷: 承受钝击或坠落伤害时，受伤增加50%"],"ougis":["奥义·天穹坠落: 消耗SP30，全中队列阵终极俯冲：迦兰亲率锁定战场最大威胁，坠击12d8+10穿刺（自动命中，敏捷豁免DC21减半），并撕裂其行动能力（飞行单位坠落，地面单位倒地2轮）。每场战斗限1次，使用后翼膜撕裂，移速减半、无法飞行直至长休"],"powers":[],"mechanics":[],"tactic":"support","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"苍穹长弓","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_瓦尔希安_艾恩塔尔","name":"瓦尔希安·艾恩塔尔","group":"亚人诸国强豪","sideHint":"hero","race":"精灵","title":"摄政院·艾恩里昂司（净之守望）司长 / 界碑之眼","faction":"希尔凡蒂尔（保守派核心）","rank":"史诗","lv":14,"hp":135,"mp":155,"sp":0,"def":19,"init":5,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":12,"敏捷":18,"体质":16,"智力":24,"感知":22,"魅力":10},"attacks":[{"name":"界碑之矛","type":"远程/符文魔法","attr":"敏捷","hit":12,"dice":"2d10+7","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"命中目标被标记3轮，期间无法隐身或传送","role":"attack"},{"name":"结界锁链","type":"控制/符文魔法","attr":"敏捷","hit":12,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"R40尺单体，敏捷豁免DC18，失败被力场锁链束缚2轮","role":"attack"},{"name":"界碑之壁","type":"防御/符文魔法","attr":"智力","hit":11,"dice":"1d8+2","cost":{},"hits":3,"aoe":1,"auto":true,"elem":"phys","isHeal":false,"healDice":"","eff":"R30尺升起力场墙（HP100，防御25）持续3轮；每日3次","role":"attack"},{"name":"✦奥义·奥义·静壁终章","type":"奥义大招","attr":"智力","hit":14,"dice":"3d8","cost":{"MP":35},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"isUltimate":true,"eff":"奥义·静壁终章: 消耗MP100，毕生结界技艺凝于一击：指定R100尺区域展开绝对静壁持续5轮——域内一切传送、召唤与空间位移永久禁止，敌方全体每轮受3d8力场","role":"attack"}],"abilities":["静壁界结·主权限（被动）: 希尔凡蒂尔结界覆盖范围内：自动感知任何穿越结界的尝试；远程操控十二座结界塔的能量输出；对结界内入侵者的所有攻击检定优势","绝对封锁（主动）: MP12，R50尺区域持续5轮：禁止一切空间位移类效果（传送、闪现、召唤通道），区域边界形成不可见力场壁（防御25，HP100）","猎影指令（主动）: MP4，远程标记一名目标，猎影队全体自动获得其精确位置（持续至目标死亡或离开结界范围）","结界再构（被动）: 静壁界结受损时，可消耗MP20在1轮内修复一处破损点；每日2次","塔群共鸣（主动）: MP10，激活十二座结界塔联合能量，指定区域（R100尺）形成持续5轮的压制场：敌方所有攻击检定-2、移速减半、防御-2；每场战斗限1次","艾恩里昂权威（被动）: 希尔凡蒂尔境内，所有猎影队与游击手自动服从其命令；可远程查看任意哨站实时状态"],"ougis":["奥义·静壁终章: 消耗MP100，毕生结界技艺凝于一击：指定R100尺区域展开绝对静壁持续5轮——域内一切传送、召唤与空间位移永久禁止，敌方全体每轮受3d8力场挤压伤害且防御-2（叠加至-6）；结界壁硬度等同十二塔共鸣（防御30，HP500）。每场战斗限1次，使用后结界反噬神经，智力-4且无法使用结界魔法1日"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"界碑之矛","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御19（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_巴尔坎_巴尔格","name":"巴尔坎·巴尔格","group":"亚人诸国强豪","sideHint":"hero","race":"兽人（牛族）","title":"牛族氏族长 / 铁角城城主","faction":"乌尔加特汗国（主战派）","rank":"史诗","lv":13,"hp":210,"mp":110,"sp":80,"def":20,"init":1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":26,"敏捷":12,"体质":24,"智力":10,"感知":14,"魅力":15},"attacks":[{"name":"碎骨战锤","type":"近战/力量","attr":"力量","hit":9,"dice":"3d8+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"命中后破坏目标护甲值1点","role":"attack"},{"name":"铁角冲撞","type":"武技","attr":"力量","hit":9,"dice":"4d10+8","cost":{"SP":5},"hits":1,"aoe":2,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP5，直线冲锋30尺，目标力量豁免DC18否则击倒眩晕一轮","role":"attack"},{"name":"✦奥义·奥义·裂地牛吼","type":"奥义大招","attr":"力量","hit":14,"dice":"5d10","cost":{"MP":33},"hits":1,"aoe":2,"auto":true,"elem":"earth","isHeal":false,"isUltimate":true,"eff":"奥义·裂地牛吼: 耗SP50，双角撞地引发R50尺锥形地脉震荡：所有敌方5d10钝击伤害（力量豁免DC19否则倒地+眩晕1轮），地面碎裂为困难地形。每场限1次，","role":"attack"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"abilities":["坚若磐石: 免疫击退击倒，HP低于一半时防御额外+2","阵列指挥: 统率重步兵时友军物理伤害减免+2"],"ougis":["奥义·裂地牛吼: 耗SP50，双角撞地引发R50尺锥形地脉震荡：所有敌方5d10钝击伤害（力量豁免DC19否则倒地+眩晕1轮），地面碎裂为困难地形。每场限1次，用后双角崩裂出血，力量检定劣化2轮"],"powers":[],"mechanics":[],"tactic":"support","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"碎骨战锤","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御20（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_塞拉维安_艾尔希尔","name":"塞拉维安·艾尔希尔","group":"亚人诸国强豪","sideHint":"hero","race":"精灵","title":"摄政院·艾尔希尔司（星之辉）司长 / 星辉代言者","faction":"希尔凡蒂尔（保守派·神权派）","rank":"精英","lv":13,"hp":85,"mp":140,"sp":0,"def":15,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":10,"敏捷":14,"体质":14,"智力":18,"感知":26,"魅力":14},"attacks":[{"name":"星辉之触","type":"近战/神术","attr":"感知","hit":11,"dice":"3d8+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"对不死/污染体伤害翻倍","role":"attack"},{"name":"星辉之矛","type":"远程/神术","attr":"敏捷","hit":11,"dice":"3d10+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"R60尺单体，命中标记目标3轮：所受光耀伤害+50%","role":"attack"},{"name":"净化冲击","type":"范围/神术","attr":"敏捷","hit":11,"dice":"4d8","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"R20尺锥形，敏捷豁免DC18半伤；对不死/污染体双倍","role":"attack"},{"name":"群体净愈","type":"治疗/神术","attr":"感知","hit":0,"dice":"4d8","cost":{"MP":12},"hits":1,"aoe":2,"auto":true,"elem":"holy","isHeal":true,"healDice":"4d8","eff":"群体净愈（主动）: MP12，R30尺友方恢复4d8+感知修正HP，清除一切毒素、疾病与低阶诅咒；每日3次","role":"heal"}],"abilities":["艾尔洛维安之声（被动）: 感知星辉之树根系网络的情绪波动与异常脉动；神殿区域内神术效果+50%","源质精炼（主动·仪式）: MP10，将一份粗提灵魂源质精炼为高纯度源质（黄金妖精制造关键工序），需4小时仪式","星辉祝福（主动）: MP8，R20尺友方3轮：豁免+2，每轮恢复感知修正HP","群体净愈（主动）: MP12，R30尺友方恢复4d8+感知修正HP，清除一切毒素、疾病与低阶诅咒；每日3次","艾尔洛维安之盾（主动）: MP6，指定友军获吸收40点伤害护盾3轮；护盾存在时免疫精神控制；每日4次","星辉牧者（被动）: 境内可感知所有精灵生命状态（重伤/死亡/异常）；对不死与污染体感知范围扩至一里"],"ougis":[],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"星辉之触","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英附魔法袍","effect":"精英制式防具·防御15（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_艾莉诺拉_法恩诺尔","name":"艾莉诺拉·法恩诺尔","group":"亚人诸国强豪","sideHint":"hero","race":"精灵","title":"摄政院·法诺尔司（光之编织）司长 / 记忆织者","faction":"希尔凡蒂尔（表面中立，暗中同情开放派）","rank":"精英","lv":12,"hp":62,"mp":120,"sp":0,"def":12,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":14,"体质":10,"智力":26,"感知":20,"魅力":16},"attacks":[{"name":"记忆之丝","type":"远程/精神魔法","attr":"敏捷","hit":10,"dice":"1d8+7","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"命中后目标感知豁免DC17，失败失去上一轮短期记忆","role":"attack"},{"name":"知识之刺","type":"远程/精神魔法","attr":"敏捷","hit":10,"dice":"3d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"R60尺单体，智力豁免DC17，失败则下轮施法消耗翻倍","role":"attack"},{"name":"思绪扰乱","type":"控制/精神魔法","attr":"智力","hit":10,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"R30尺单体，感知豁免DC18，失败陷入混乱1轮（随机攻击最近目标）","role":"attack"}],"abilities":["全知书库（被动）: 星辉书库内：所有知识检定自动成功；1轮内可调取任何已归档文献的精确内容","记忆编织（主动）: MP8，接触自愿目标：提取指定记忆片段形成可视化影像（持续10分钟），或将一段信息直接植入目标短期记忆","先民文字解读（被动）: 可直接阅读先民遗迹中的基础符文文字，翻译准确率约七成（复杂术式仍需研究）","知识领域（被动）: 所有历史、考古、魔法理论的智力检定自动成功；希尔凡蒂尔境内可感知方圆一里内所有古籍/文献的位置","记忆烙印（主动）: MP10，对单体植入“记忆烙印”：施法者设定的触发条件成立时，浮现一段预设信息或指令；持续至长休","法诺尔权威（被动）: 希尔凡蒂尔境内，所有文献、档案、先民拓本对其可见且可调阅；可远程锁定一份文献的位置"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"记忆之丝","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英附魔法袍","effect":"精英制式防具·防御12（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_纳吉尼_希索尔","name":"纳吉尼·希索尔","group":"亚人诸国强豪","sideHint":"hero","race":"兽人（蛇族）","title":"蛇族氏族长 / 暗卫首领","faction":"乌尔加特汗国（大汗直属/暗中操控派）","rank":"精英","lv":12,"hp":130,"mp":55,"sp":60,"def":15,"init":5,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":20,"体质":16,"智力":18,"感知":18,"魅力":10},"attacks":[{"name":"淬毒短刃","type":"近战/敏捷","attr":"敏捷","hit":7,"dice":"1d6+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"附加1d4毒素伤害","role":"attack"},{"name":"影袭","type":"武技","attr":"敏捷","hit":7,"dice":"2d6+5","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"SP4，潜行状态下发起攻击，命中则目标须体质豁免DC16，否则中毒（每轮1d4伤害，持续3轮）","role":"attack"},{"name":"破绽袭扰·封锁牵制","role":"harass","type":"袭扰/减益","attr":"敏捷","hit":8,"dice":"2d6+4","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"wind","eff":"命中后破甲-3防、致盲-3命中持续2轮"}],"abilities":["犁鼻感知: 通过化学气味感知周围隐形或躲藏的生物","柔骨: 关节可反向弯折，脱逃检定自动成功"],"ougis":[],"powers":[],"mechanics":[],"tactic":"harasser","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"淬毒短刃","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式护甲","effect":"精英制式防具·防御15（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_布约恩_库尔曼","name":"布约恩·库尔曼","group":"亚人诸国强豪","sideHint":"hero","race":"兽人（熊族）","title":"熊族氏族长 / 狂战士团长","faction":"乌尔加特汗国（中立防守派）","rank":"精英","lv":11,"hp":180,"mp":55,"sp":70,"def":16,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":22,"敏捷":14,"体质":20,"智力":12,"感知":16,"魅力":12},"attacks":[{"name":"熊掌撕裂","type":"近战/力量","attr":"力量","hit":7,"dice":"2d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"徒手攻击","role":"attack"},{"name":"狂暴连击","type":"武技","attr":"力量","hit":7,"dice":"3d8+6","cost":{"SP":4},"hits":2,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP4，一回合内两次攻击，但自身防御值降低2","role":"attack"}],"abilities":["氏族庇护: 友军在身边10尺内时，为其分担一半物理伤害","狂化: HP低于30%时自动狂化，力量+4，痛觉丧失，但无法区分敌我（需意志豁免DC15控制）"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"熊掌撕裂","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式护甲","effect":"精英制式防具·防御16（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_莎拉_弗拉克拉","name":"莎拉·弗拉克拉","group":"亚人诸国强豪","sideHint":"hero","race":"龙裔","title":"龙裔王女","faction":"尼弗海姆（龙裔）","rank":"精英","lv":11,"hp":84,"mp":76,"sp":55,"def":16,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":14,"敏捷":13,"体质":15,"智力":16,"感知":12,"魅力":15},"attacks":[{"name":"龙之吐息","type":"龙裔天赋/体质","attr":"智力","hit":7,"dice":"3d6","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"fire","isHeal":false,"healDice":"","eff":"锥形15尺，短休恢复1次（火/冰/雷三选一）","role":"attack"},{"name":"召唤·元素精灵","type":"召唤术/智力","attr":"智力","hit":8,"dice":"2d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"召唤低阶元素精灵协同作战","role":"attack"},{"name":"元素精灵群袭","type":"召唤术/智力","attr":"智力","hit":8,"dice":"1d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"fire","isHeal":false,"healDice":"","eff":"唤来微精灵群每轮集火","role":"attack"}],"abilities":["龙王血脉·龙语共鸣（被动·第一层）: 力量与体质各+2（已计入属性）。天生具备与龙族、龙裔沟通的语言天赋，龙语契约不受等级与等阶限制；龙息抗性极高，普通火焰/冰霜伤害减半。手腕龙鳞护腕为父王亲手锻造，可抵挡一次致命物理攻击（每长休1次）。","召唤·精灵王庭之约（主动·第二层）: 4次/日。龙语咏唱契约，召唤中阶元素精灵或精灵守卫协同作战；召唤物共享莎拉的智力修正进行攻击，且因龙王血脉加持抗性略高于同级召唤师（共享莎拉的龙息抗性）。","召唤·空间互换（主动·第二层）: 2次/战斗。与任意拥有锚点的己方召唤物瞬间交换位置，用于撤退或突袭；她常以此强行切入敌方后排。","龙裔真型·怒鳞（切牌·第三层）: 1次/日。激发龙王血脉深处的龙之真型：双瞳转熔金、体表浮现龙鳞，全属性+2、物理防御+4，持续3轮；期间龙之吐息无次数限制可连续喷吐。结束后陷入1级力竭。尼弗海姆王族代代相传的保命底牌。","技能树:","Lv1:"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"龙之吐息","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英附魔法袍","effect":"精英制式防具·防御16（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_托林_巴拉库兹","name":"托林·巴拉库兹","group":"亚人诸国强豪","sideHint":"hero","race":"矮人","title":"多尔海姆大议会现任议长 / 大师级锻造师","faction":"多尔海姆","rank":"精英","lv":11,"hp":132,"mp":55,"sp":62,"def":19,"init":1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":20,"敏捷":10,"体质":22,"智力":16,"感知":18,"魅力":12},"attacks":[{"name":"议长战锤“铁砧”","type":"近战/力量","attr":"力量","hit":9,"dice":"2d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"家传武器，大师级矮人锻造品","role":"attack"},{"name":"投掷手斧","type":"远程/力量","attr":"敏捷","hit":9,"dice":"1d6+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"射程20/60尺","role":"attack"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"abilities":["大师级锻造师: 锻造智力检定自动成功，可鉴定任何金属制品的品质与来源","矮人坚韧: 体质豁免优势，毒素免疫","退役军人: 年轻时参与多次地底魔兽清剿，战斗经验丰富","议长权威: 境内一切外交与贸易决策的最终裁定权"],"ougis":[],"powers":[],"mechanics":[],"tactic":"support","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"议长战锤“铁砧”","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式板甲","effect":"精英制式防具·防御19（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_瓦尔特_弗拉克拉","name":"瓦尔特·弗拉克拉","group":"亚人诸国强豪","sideHint":"hero","race":"龙裔","title":"尼弗海姆龙裔族长","faction":"尼弗海姆","rank":"精英","lv":11,"hp":148,"mp":55,"sp":64,"def":18,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":22,"敏捷":12,"体质":24,"智力":14,"感知":16,"魅力":14},"attacks":[{"name":"族长战矛“霜牙”","type":"近战/力量","attr":"力量","hit":10,"dice":"2d10+6+1d4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"ice","isHeal":false,"healDice":"","eff":"寒铁锻造的龙裔祖传武器","role":"attack"},{"name":"冰息","type":"特殊/体质","attr":"敏捷","hit":30,"dice":"4d8","cost":{},"hits":2,"aoe":1,"auto":true,"elem":"ice","isHeal":false,"healDice":"","eff":"敏捷豁免DC18减半，每日两次","role":"attack"}],"abilities":["龙血战士: 龙裔王族血脉，可短暂部分龙化（手臂覆鳞，力量+2），持续10分钟","极寒抗性: 寒冷伤害减半，裸身可在-40度活动","族长权威: 在尼弗海姆境内对所有龙裔拥有最终决策权","龙血焦虑: 每代龙裔幼崽的龙血浓度都在降低，这种焦虑驱动他所有决策"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"族长战矛“霜牙”","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式板甲","effect":"精英制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_伊莲希尔_法恩迪尔","name":"伊莲希尔·法恩迪尔","group":"亚人诸国强豪","sideHint":"hero","race":"精灵","title":"摄政院·席尔迪尔司（林之花）司长 / 花冠守护者","faction":"希尔凡蒂尔（保守派）","rank":"精英","lv":11,"hp":72,"mp":95,"sp":0,"def":14,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":16,"体质":12,"智力":22,"感知":20,"魅力":14},"attacks":[{"name":"孢子针","type":"远程/自然魔法","attr":"敏捷","hit":9,"dice":"1d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"命中后目标体质豁免DC16，失败中毒1轮（每轮1d4）","role":"attack"},{"name":"花毒之雨","type":"范围/自然魔法","attr":"敏捷","hit":9,"dice":"3d6","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"R20尺区域，敏捷豁免DC16半伤，失败者中毒2轮","role":"attack"},{"name":"藤蔓缠绕","type":"控制/自然魔法","attr":"智力","hit":9,"dice":"1d8+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"R30尺单体，力量豁免DC17，失败束缚2轮","role":"attack"},{"name":"花冠之赐","type":"治疗/神术","attr":"感知","hit":0,"dice":"3d8","cost":{"MP":5},"hits":1,"aoe":2,"auto":true,"elem":"holy","isHeal":true,"healDice":"3d8","eff":"花冠之赐（主动）: MP5，指定一名友军立即恢复3d8+感知修正HP，并解除其一个减益状态；每日3次","role":"heal"}],"abilities":["精炼大师（被动）: 所有炼药/灵药制作检定自动成功，成品品质提升一阶","净化领域（主动）: MP6，R20尺领域持续3轮：域内所有毒素、疾病、魔潮污染每轮削弱一层；敌方毒素抗性无效","催生术（主动）: MP4，令半径10尺内植物在6秒内完成一个月的生长周期；可快速培育灵药或造临时植物屏障","灵药精通（被动）: 自身免疫一切毒素与疾病；所有治疗类灵药效果对伊莲希尔提升50%","花冠之赐（主动）: MP5，指定一名友军立即恢复3d8+感知修正HP，并解除其一个减益状态；每日3次","席尔迪尔权威（被动）: 在希尔凡蒂尔境内，所有灵药相关资源点（种植园、药圃、野生灵药产地）对她可见且可远程调配"],"ougis":[],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"孢子针","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英附魔法袍","effect":"精英制式防具·防御14（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_巴尔杜尔","name":"巴尔杜尔","group":"亚人诸国强豪","sideHint":"hero","race":"矮人","title":"信仰的守灯人","faction":"多尔海姆（炉心父神信仰）","rank":"精英","lv":10,"hp":120,"mp":80,"sp":55,"def":16,"init":1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":9,"体质":18,"智力":14,"感知":20,"魅力":17},"attacks":[{"name":"圣火锻锤","type":"近战/力量","attr":"智力","hit":8,"dice":"2d8+5+1d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"fire","isHeal":false,"healDice":"","eff":"祭仪锻锤，对不死额外+1d6火焰","role":"attack"}],"abilities":["守灯人: 炉心父神信仰的核心祭司：火焰类伤害减半，可在黑暗与极寒中维持一片\"圣火领域\"","锻炉祝福: 为武器/护甲附加+1祝福加值（仪式需一炉火与一夜祷告，持续至下次长休）","亡者炉火礼: 每日一次，可向GM询问一位亡者\"临终前最想完成的事\""],"ougis":[],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"圣火锻锤","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英附魔法袍","effect":"精英制式防具·防御16（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_迦楼_赛尔维","name":"迦楼·赛尔维","group":"亚人诸国强豪","sideHint":"hero","race":"兽人（鹰族）","title":"鹰族氏族长 / 鹰巢哨网总指挥","faction":"乌尔加特汗国（情报交易派）","rank":"精英","lv":10,"hp":110,"mp":55,"sp":50,"def":14,"init":6,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":14,"敏捷":22,"体质":14,"智力":16,"感知":20,"魅力":14},"attacks":[{"name":"骨制长弓","type":"远程/敏捷","attr":"敏捷","hit":8,"dice":"1d8+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"射程150尺","role":"attack"},{"name":"坠空射击","type":"武技","attr":"敏捷","hit":8,"dice":"2d8+6","cost":{"SP":3},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"SP3，高处滑翔时射击，附带重力势能，命中后目标减速","role":"attack"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"abilities":["鹰眼: 察觉检定永久优势，无视非魔法遮蔽物","气流感知: 免疫高空坠落伤害，能精准判断天气变化"],"ougis":[],"powers":[],"mechanics":[],"tactic":"support","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"骨制长弓","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英附魔法袍","effect":"精英制式防具·防御14（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_第12批次_037号","name":"希露（私名） / 第12批次-037号（官方编号）","group":"亚人诸国强豪","sideHint":"hero","race":"黄金妖精","title":"渊蚀根冠深层清剿兵 / 艾尔洛维安神选（未被任何人知晓）","faction":"希尔凡蒂尔·希尔安司（名义隶属） / 艾尔洛维安（实际选","rank":"精英","lv":10,"hp":72,"mp":55,"sp":55,"def":15,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":14,"敏捷":18,"体质":16,"智力":12,"感知":20,"魅力":10},"attacks":[{"name":"根系共鸣刃","type":"近战/自然+物理","attr":"感知","hit":8,"dice":"1d8+4+1d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"命中蚀秽树魔时额外+2d6光耀","role":"attack"},{"name":"荆棘投射","type":"远程/自然魔法","attr":"敏捷","hit":9,"dice":"2d6+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"R60尺，命中后目标移速减半1轮","role":"attack"},{"name":"神明权柄·林息呼唤","type":"治疗/神术","attr":"感知","hit":0,"dice":"2d8","cost":{"MP":5},"hits":1,"aoe":1,"auto":true,"elem":"holy","isHeal":true,"healDice":"2d8","eff":"神明权柄·林息呼唤（主动·第二层）: 2次/日，MP不适用（消耗神格碎片储能）：①操控半径30尺内根系攻防（2d8自然伤害/防御","role":"heal"}],"abilities":["神格基底·根系之心（被动·第一层）: 感知修正永久+3（已计入属性）；感知半径100尺内所有植物的情绪与损伤；在渊蚀根冠内所有检定+2。","神明权柄·林息呼唤（主动·第二层）: 2次/日，MP不适用（消耗神格碎片储能）：①操控半径30尺内根系攻防（2d8自然伤害/防御+4，持续3轮）；②单体深层生命修复（恢复3d8+感知修正HP，可修复中度肢体损伤）。","神威显现·星辉之树的低语（切牌·第三层）: 1次/周：唤醒周围根系网络的集体意识，半径50尺内所有植物型存在（含蚀秽树魔）感知豁免DC20，失败者停止敌对行为3轮并陷入“聆听”，成功者攻击劣化2轮。使用后希露沉睡24小时。","渊蚀免疫（被动·黄金妖精种族）: 免疫神性共鸣反噬；免疫魔潮污染至中度。"],"ougis":[],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"根系共鸣刃","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式护甲","effect":"精英制式防具·防御15（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_泽菲洛斯_瑟拉艾洛","name":"泽菲洛斯·瑟拉艾洛","group":"亚人诸国强豪","sideHint":"hero","race":"翼民","title":"艾瑟尔邦联总执政","faction":"艾瑟尔邦联","rank":"精英","lv":10,"hp":68,"mp":56,"sp":44,"def":15,"init":6,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":10,"敏捷":20,"体质":12,"智力":16,"感知":18,"魅力":18},"attacks":[{"name":"风刃短弓","type":"远程/敏捷","attr":"敏捷","hit":9,"dice":"1d8+5+1d4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"wind","isHeal":false,"healDice":"","eff":"翼民特制轻弓，飞行射击无劣化","role":"attack"},{"name":"希尔菲德之风刃","type":"神术/感知","attr":"感知","hit":8,"dice":"3d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"wind","isHeal":false,"healDice":"","eff":"压缩空气切割，命中后目标移速-10尺一轮","role":"attack"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"abilities":["飞行: 可持续飞行120分钟，飞行中敏捷检定优势","风灵感知: 藉气流变化感知30尺内所有移动物体，不受视觉遮蔽影响","外交手腕: 魅力（谈判/斡旋）检定+3","信息网络: 翼民信使网络供跨国情报，智力检定涉各国动态时有优势"],"ougis":[],"powers":[],"mechanics":[],"tactic":"support","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"风刃短弓","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英附魔法袍","effect":"精英制式防具·防御15（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_法尔卡_多尔坎","name":"法尔卡·多尔坎","group":"亚人诸国强豪","sideHint":"hero","race":"兽人（猪族）","title":"猪族氏族长 / 粮仓管理者","faction":"乌尔加特汗国（务实反战派）","rank":"超凡","lv":8,"hp":152,"mp":30,"sp":35,"def":15,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":14,"敏捷":14,"体质":14,"智力":14,"感知":14,"魅力":14},"attacks":[{"name":"重刃斩击","type":"物理","attr":"力量","hit":5,"dice":"2d6+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"基础标准攻击","role":"attack"}],"abilities":[],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"重刃斩击","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式护甲","effect":"超凡制式防具·防御15（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_格罗姆血舌","name":"格罗姆血舌","group":"亚人诸国强豪","sideHint":"hero","race":"兽人（狼族）","title":"血染图腾的殉道者","faction":"乌尔加特汗国（主和派）","rank":"精英","lv":8,"hp":90,"mp":55,"sp":55,"def":13,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":17,"敏捷":17,"体质":17,"智力":17,"感知":17,"魅力":17},"attacks":[{"name":"重刃斩击","type":"物理","attr":"力量","hit":8,"dice":"2d8+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"基础标准攻击","role":"attack"}],"abilities":[],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"重刃斩击","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式护甲","effect":"精英制式防具·防御13（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_薇娅拉_西尔弗曼","name":"薇娅拉·西尔弗曼","group":"亚人诸国强豪","sideHint":"hero","race":"兽人（狼族×人类混血）","title":"资深冒险者 / 狂战士（狼族母系·人类父系）","faction":"无（游离冒险者，S级资历）","rank":"精英","lv":8,"hp":68,"mp":0,"sp":30,"def":18,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":18,"敏捷":15,"体质":18,"智力":8,"感知":14,"魅力":12},"attacks":[{"name":"狼牙巨刃","type":"近战/物理","attr":"力量","hit":8,"dice":"2d8+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"巨狼灵加尔姆祝福的双手巨刃，刃口如狼牙狰狞","role":"attack"}],"abilities":["狼嗥战吼（狂战士武技）: 耗SP2。狼族长嗥震慑周围敌人，友军下轮攻击检定+1；命中气势可额外迫一名意志薄弱者恐惧","狂暴·浴血（狂战士武技）: 耗SP3。入狂暴，每轮额外一次近战攻击；狼血沸腾时力量修正+2、防御-2——越战越狠也越险","血性复苏（狂战士被动·触发）: 战斗中HP低于一半时狼血促伤口速愈，每轮结束恢复等同体质修正的HP","狼族嗅觉（种族被动）: 凭气味追踪数里外目标，识破伪装埋伏，感知检定优势","人类血统·冷静本能（种族被动）: 人类理性令狂暴后更快冷静，狂怒结束不力竭，不被狂化完全吞没神智","撕裂爪击（武技）: 耗SP2。巨刃或利爪撕裂目标，2d8斩击并出血（每轮1d4真实伤害，2轮）"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"狼牙巨刃","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式板甲","effect":"精英制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_第15批次_012号","name":"阿珂拉（私名） / 第15批次-012号（官方编号）","group":"亚人诸国强豪","sideHint":"hero","race":"黄金妖精","title":"渊蚀根冠中层清剿兵 / 深层清剿第三小队补充员","faction":"希尔凡蒂尔·希尔安司（名义隶属）","rank":"超凡","lv":6,"hp":48,"mp":30,"sp":35,"def":14,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":12,"敏捷":18,"体质":14,"智力":10,"感知":14,"魅力":16},"attacks":[{"name":"根刃短剑","type":"近战/物理","attr":"敏捷","hit":7,"dice":"1d6+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"灵巧武器，可选敏捷修正","role":"attack"},{"name":"孢子弹投掷","type":"远程/自然+毒素","attr":"敏捷","hit":7,"dice":"1d4+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"R30尺，命中后目标体质豁免DC13否则视觉模糊1轮","role":"attack"}],"abilities":["渊蚀免疫（被动·黄金妖精种族）: 免疫神性共鸣反噬；免疫魔潮污染至中度。","先天觉醒体（被动·特殊）: 情绪抑制层自激活起即完全无效，情感表达与正常人类无异；凭三年练习可完美伪装“正常黄金妖精”的淡漠，伪装时魅力检定自动成功（对不知情的精灵管理者）。","战场直觉: 在中层（4-6层）渊蚀根冠环境中先攻+2，对蚀秽树魔的攻击模式有经验性预判（首轮闪避检定优势）。"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"根刃短剑","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式护甲","effect":"超凡制式防具·防御14（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_卡帕比尔德_巴拉库兹","name":"卡帕比尔德·巴拉库兹","group":"亚人诸国强豪","sideHint":"hero","race":"矮人","title":"新派工匠 / 战士","faction":"多尔海姆（游学历练中）","rank":"超凡","lv":5,"hp":48,"mp":30,"sp":35,"def":15,"init":0,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":17,"敏捷":10,"体质":18,"智力":12,"感知":13,"魅力":9},"attacks":[{"name":"百炼平头重锤","type":"近战/物理","attr":"力量","hit":6,"dice":"1d10+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"water","isHeal":false,"healDice":"","eff":"多尔海姆叠打工艺，极沉重，对护甲有额外形变破坏力","role":"attack"}],"abilities":["震岩重击（超凡武技）: 消耗SP3。将打铁发力技巧融于实战，抡重锤猛击前方地面或目标：造成2d8+3钝击伤害，体型大型以下的目标须体质豁免DC14，失败则眩晕一轮"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"百炼平头重锤","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式护甲","effect":"超凡制式防具·防御15（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_莉瑟尔_瑟拉维安_第二十三任艾希拉","name":"莉瑟尔·瑟拉维安","group":"亚人诸国强豪","sideHint":"hero","race":"翼民","title":"第二十三任艾希拉（承天之翼） / 浮岛魔力维持体","faction":"艾瑟尔邦联","rank":"超凡","lv":5,"hp":28,"mp":30,"sp":35,"def":10,"init":0,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":6,"敏捷":8,"体质":8,"智力":14,"感知":18,"魅力":16},"attacks":[{"name":"无战斗能力","type":"她不是战士","attr":"感知","hit":5,"dice":"2d6+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"","role":"attack"}],"abilities":["承天中继（被动·常驻）: 魔力回路被改写为信仰之池的永久虹吸阵列，风灵·希尔菲德的池力经其身体转化为维持浮岛悬浮的物理魔力；无法关闭，持续消耗她的生命力","风灵残响感知（被动）: 长年连接信仰之池，可感知浮岛内所有气流变化，甚至“听见”风中的只言片语","祈风（主动·一日一次）: 短暂强化虹吸效率，使浮岛悬浮力提升数小时（应对异常沉降/紧急情况）；使用后昏迷至少六小时"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"无战斗能力","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式护甲","effect":"超凡制式防具·防御10（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_塞西莉亚_法恩迪尔","name":"塞西莉亚·星织","group":"亚人诸国强豪","sideHint":"hero","race":"精灵","title":"月隐谷下级学者 / 元素法师","faction":"希尔凡蒂尔（潜在开放派）","rank":"超凡","lv":5,"hp":32,"mp":30,"sp":35,"def":12,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":8,"敏捷":16,"体质":12,"智力":18,"感知":14,"魅力":12},"attacks":[{"name":"星藤法杖","type":"近战/物理或魔法","attr":"智力","hit":3,"dice":"1d6+1","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"附微弱自然魔力，攻击后可立刻脱离","role":"attack"}],"abilities":["风刃低语（超凡魔法）: 耗MP3。极速诵读术式射出两道高压风刃，各自独立远程攻击，单发1d8+4挥砍"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"星藤法杖","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡附魔法袍","effect":"超凡制式防具·防御12（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_瓦伦_弗拉克拉","name":"瓦伦·弗拉克拉","group":"亚人诸国强豪","sideHint":"hero","race":"龙裔","title":"寒铁镇边境巡卫 / 骑士","faction":"尼弗海姆","rank":"超凡","lv":5,"hp":52,"mp":30,"sp":35,"def":16,"init":0,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":18,"敏捷":10,"体质":19,"智力":10,"感知":13,"魅力":12},"attacks":[{"name":"冰铸十字剑","type":"近战/物理","attr":"智力","hit":7,"dice":"1d8+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"ice","isHeal":false,"healDice":"","eff":"握柄处常年由龙裔体表低温凝着一层冰霜","role":"attack"}],"abilities":["极寒壁垒（超凡天赋/武技）: 耗SP3。激发体内稀薄龙血，周身温度骤降，在盾牌和铠甲表面凝成坚不可摧的冰甲。10轮（1分钟）内防御值+3，并对任何近战中成功击中他的物理攻击者造成1d4自动反伤寒冷伤害"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"冰铸十字剑","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式板甲","effect":"超凡制式防具·防御16（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_阿奎娅_穆尔纳","name":"阿奎娅·穆尔纳","group":"亚人诸国强豪","sideHint":"hero","race":"海妖","title":"浅海拾荒者 / 黑市斥候","faction":"无（正被涅瑞廷下达低级通缉）","rank":"超凡","lv":4,"hp":36,"mp":30,"sp":35,"def":15,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":10,"敏捷":18,"体质":14,"智力":14,"感知":12,"魅力":15},"attacks":[{"name":"淬毒骨匕","type":"近战/物理","attr":"力量","hit":6,"dice":"1d4+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"刃口涂微弱致麻毒素，豁免失败减速10尺","role":"attack"},{"name":"破绽袭扰·封锁牵制","role":"harass","type":"袭扰/减益","attr":"敏捷","hit":8,"dice":"2d6+4","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"wind","eff":"命中后破甲-3防、致盲-3命中持续2轮"}],"abilities":["潮汐隐匿（种族职业技）: 消耗SP2。在有水汽的环境强制抹消自身气息进入潜行，下一轮首次攻击检定优势，并附加1d6弱点刺击伤害"],"ougis":[],"powers":[],"mechanics":[],"tactic":"harasser","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"淬毒骨匕","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式护甲","effect":"超凡制式防具·防御15（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_嘟拉","name":"嘟拉","group":"亚人诸国强豪","sideHint":"hero","race":"鱼人","title":"逃兵 / 斥候","faction":"无（原涅瑞廷海妖奴隶）","rank":"超凡","lv":4,"hp":16,"mp":30,"sp":35,"def":4,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":14,"敏捷":14,"体质":14,"智力":14,"感知":14,"魅力":14},"attacks":[{"name":"重刃斩击","type":"物理","attr":"力量","hit":5,"dice":"2d6+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"基础标准攻击","role":"attack"},{"name":"破绽袭扰·封锁牵制","role":"harass","type":"袭扰/减益","attr":"敏捷","hit":8,"dice":"2d6+4","cost":{"SP":4},"hits":1,"aoe":1,"auto":false,"elem":"wind","eff":"命中后破甲-3防、致盲-3命中持续2轮"}],"abilities":[],"ougis":[],"powers":[],"mechanics":[],"tactic":"harasser","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"重刃斩击","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式护甲","effect":"超凡制式防具·防御4（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_希索拉尼","name":"希索拉尼","group":"乌尔坎新大陆","sideHint":"hero","race":"蜥蜴种","title":"蜥蜴种部落联盟大祭司（希索拉最高神官）","faction":"乌尔坎蜥蜴种部落联盟（希索拉之巢守护者联盟·宗教最高权威","rank":"史诗","lv":16,"hp":210,"mp":190,"sp":80,"def":18,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":14,"敏捷":14,"体质":20,"智力":18,"感知":24,"魅力":20},"attacks":[{"name":"毒雾·万蛇祈降","type":"神术/感知","attr":"感知","hit":12,"dice":"6d8","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"吸入者体质豁免DC20否则麻痹一轮，失败者每轮再受1d4毒伤（至多3轮）","role":"attack"},{"name":"蛇瞳·凝视","type":"神术/感知","attr":"感知","hit":12,"dice":"4d10","cost":{},"hits":1,"aoe":1,"auto":true,"elem":"holy","isHeal":false,"healDice":"","eff":"单体，目标感知豁免DC20否则僵化一轮；对说谎者视为自动命中","role":"attack"},{"name":"蜕鳞缚蛇","type":"神术/感知","attr":"敏捷","hit":11,"dice":"4d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"目标敏捷豁免DC18失败被蜕皮丝缕缠绕：移动速度减半且每轮1d6毒伤（可用动作挣脱）","role":"attack"},{"name":"祭司短矛·骨纹","type":"近战/力量","attr":"感知","hit":8,"dice":"1d8+2+1d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"涂神毒骨矛，矛尖蛇形玉雕在神术下发光","role":"attack"},{"name":"✦奥义·奥义·巢母显圣","type":"奥义大招","attr":"感知","hit":14,"dice":"3d8","cost":{"MP":35},"hits":1,"aoe":1,"auto":true,"elem":"holy","isHeal":false,"isUltimate":true,"eff":"奥义·巢母显圣: 耗MP40，以七十余蜕的契感引大蛇母一缕真意降临：R60尺玉白神域持续1轮——域内所有蜥蜴种每轮回复3d8HP且毒素免疫，非蜥蜴种敌人感知豁免","role":"attack"}],"abilities":["希索拉宠眷（被动）: 与大蛇母契合度当代蜥蜴种最高——神术豁免DC+2；大蛇母的低语使她对谎言的感知自动成功","神性鳞甲（被动）: 常驻希索拉所赐玉白鳞片覆体，天生护甲+4；首次受到致命伤害时鳞片碎裂吸收，伤害减半（每场1次）","蜕变再生（被动）: 每日一次完全再生一处重伤（等同断肢再生）；战斗中可消耗MP即时施展蜕变术稳定濒死者","部落联盟权威（被动·指挥）: 所有蜥蜴种部落承认其宗教最高地位，祭典期间有绝对指挥权；联盟战士30尺内意志+2","变温体质: 温度低于15度时所有属性修正-2"],"ougis":["奥义·巢母显圣: 耗MP40，以七十余蜕的契感引大蛇母一缕真意降临：R60尺玉白神域持续1轮——域内所有蜥蜴种每轮回复3d8HP且毒素免疫，非蜥蜴种敌人感知豁免DC20失败则被\"母体的注视\"压制（攻击检定劣势）；持续期间她无法移动。每场限1次，用后神术位枯竭（MP减半）直至次日晨祷"],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"毒雾·万蛇祈降","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗附魔法袍","effect":"史诗制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_希佐阿_科察尔","name":"希佐阿·科察尔","group":"乌尔坎新大陆","sideHint":"hero","race":"蜥蜴种","title":"大蛇母护教军统帅 / 希索拉之巢守护者 / \"巢母之盾\"","faction":"希索拉之巢守护者联盟（传统信仰派）","rank":"史诗","lv":15,"hp":271,"mp":110,"sp":80,"def":19,"init":5,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":20,"敏捷":20,"体质":20,"智力":20,"感知":20,"魅力":20},"attacks":[{"name":"重刃斩击","type":"物理","attr":"力量","hit":11,"dice":"3d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"eff":"基础标准攻击","role":"attack"}],"abilities":[],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"重刃斩击","effect":"史诗制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"史诗制式板甲","effect":"史诗制式防具·防御19（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_卡拉克_特兰佐克","name":"卡拉克·特兰佐克","group":"乌尔坎新大陆","sideHint":"hero","race":"蜥蜴种","title":"大蛇母护教军 / 见习神官","faction":"乌尔坎蜥蜴种部落联盟","rank":"超凡","lv":6,"hp":58,"mp":30,"sp":35,"def":16,"init":1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":12,"体质":16,"智力":10,"感知":18,"魅力":12},"attacks":[{"name":"沼生图腾锤","type":"近战/物理","attr":"力量","hit":6,"dice":"1d8+3","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"极具重量，对金属铠甲有破甲判定优势","role":"attack"},{"name":"蛇母之愈","type":"治疗/神术","attr":"感知","hit":0,"dice":"2d8+4","cost":{"MP":4},"hits":1,"aoe":1,"auto":true,"elem":"holy","isHeal":true,"healDice":"2d8+4","eff":"蛇母之愈（超凡级神术）: 耗MP4。粗犷喉音共鸣降下希索拉神力，单体恢复2d8+4HP，并强行催化细胞代谢，解除目标体内普通毒素","role":"heal"}],"abilities":["蛇母之愈（超凡级神术）: 耗MP4。粗犷喉音共鸣降下希索拉神力，单体恢复2d8+4HP，并强行催化细胞代谢，解除目标体内普通毒素","断尾再生（种族天赋被动）: 受致命伤害时可断尾抵消该次伤害的50%，随后虚弱一轮（尾部需半年再生）"],"ougis":[],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"沼生图腾锤","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式护甲","effect":"超凡制式防具·防御16（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_恩雅_因蒂鲁纳","name":"恩雅·因蒂鲁纳","group":"乌尔坎新大陆","sideHint":"hero","race":"人类（乌尔坎原始部落）","title":"部落猎手 / 狂战士","faction":"泥心城以东原始部落","rank":"超凡","lv":5,"hp":55,"mp":30,"sp":35,"def":13,"init":2,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":18,"敏捷":14,"体质":18,"智力":8,"感知":13,"魅力":10},"attacks":[{"name":"黑曜石巨斧","type":"近战/物理","attr":"力量","hit":7,"dice":"1d12+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","isHeal":false,"healDice":"","eff":"极其原始但势大力沉的猛击","role":"attack"}],"abilities":["赤日血怨（狂暴化）: 耗SP4。向赤日猎主祈吼，彻底放弃防御进入狂暴。长达1分钟（10轮）内：力量检定和近战伤害+3额外加值，但自身所受所有物理伤害强制+2点"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"黑曜石巨斧","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式护甲","effect":"超凡制式防具·防御13（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_加百列","name":"加百列","group":"游离与秘境角色","sideHint":"hero","race":"人类","title":"圣光神教 / 圣殿骑士（巡礼中的圣骑士）","faction":"圣光神教（巡礼队伍解散后独自前行）","rank":"精英","lv":6,"hp":58,"mp":22,"sp":18,"def":19,"init":1,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":16,"敏捷":10,"体质":16,"智力":10,"感知":15,"魅力":14},"attacks":[{"name":"圣光长剑","type":"近战/物理+圣光","attr":"感知","hit":7,"dice":"1d10+3+1d4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"holy","isHeal":false,"healDice":"","eff":"圣殿洗礼制式长剑","role":"attack"},{"name":"神恩庇护","type":"治疗/神术","attr":"感知","hit":0,"dice":"2d4+2","cost":{"MP":4},"hits":1,"aoe":1,"auto":true,"elem":"holy","isHeal":true,"healDice":"2d4+2","eff":"神恩庇护（圣骑士神术）: 耗MP4。祷文解除全队一人的负面状态并恢复2d4+2HP","role":"heal"}],"abilities":["圣光斩（圣骑士神术）: 耗MP2。剑缠圣光挥斩，1d10+3物理+1d6圣光；对亡灵与不死翻倍","虔诚守护（圣骑士神术）: 耗MP3。圣光环绕一名友军，3轮内+2护甲，对亡灵攻击免疫恐惧","神恩庇护（圣骑士神术）: 耗MP4。祷文解除全队一人的负面状态并恢复2d4+2HP","审判之光（圣骑士神术）: 耗MP6。圣光从天而降，区域敌人3d6圣光伤害，不死意志豁免失败则灼烧2轮","教典坚守（被动）: 遵教典行事，对邪祟与不义攻击检定+1；但严守教条使他在世俗阴谋与谎言前天真固执、毫无防备"],"ougis":[],"powers":[],"mechanics":[],"tactic":"healer","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"圣光长剑","effect":"精英制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"精英制式板甲","effect":"精英制式防具·防御19（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_艾莉亚_诺克提亚","name":"艾莉亚·诺克提亚","group":"游离与秘境角色","sideHint":"hero","race":"血族","title":"黑市佣兵 / 魔剑士","faction":"无（孤立的异端）","rank":"超凡","lv":5,"hp":40,"mp":30,"sp":35,"def":15,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":12,"敏捷":18,"体质":13,"智力":16,"感知":10,"魅力":14},"attacks":[{"name":"影血细剑","type":"近战/物理或魔法","attr":"智力","hit":7,"dice":"1d8+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","isHeal":false,"healDice":"","eff":"材质特殊，白天也不反光","role":"attack"}],"abilities":["鲜血渴求·暗刃（超凡魔剑技）: 消耗SP2+MP2。将暗属性魔力与渴血本能同时注入剑锋，下一次近战命中额外附加1d6暗属性腐蚀伤害，并将该次暗属性伤害的100%转化为自身HP恢复"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"影血细剑","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式护甲","effect":"超凡制式防具·防御15（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_米拉","name":"米拉","group":"游离与秘境角色","sideHint":"hero","race":"人类","title":"流浪的召唤师 / 元素精灵契约者","faction":"无（流浪街头）","rank":"超凡","lv":4,"hp":30,"mp":32,"sp":35,"def":10,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":6,"敏捷":13,"体质":10,"智力":17,"感知":15,"魅力":14},"attacks":[{"name":"元素精灵·火花","type":"远程/魔法","attr":"敏捷","hit":6,"dice":"1d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"fire","isHeal":false,"healDice":"","eff":"由契约精灵发射的炽热火花","role":"attack"},{"name":"拂晓号令·战术鼓舞","role":"support","type":"辅助/增益","attr":"魅力","hit":0,"dice":"1d6+10","cost":{"SP":5},"hits":1,"aoe":5,"auto":true,"elem":"holy","eff":"全队防御+3、命中+2、伤害+20%持续2轮"}],"abilities":["精灵契约·元素共鸣（召唤师天赋）: 与一只风之元素精灵缔结灵魂契约，精灵常伴左右。战斗中可消耗MP2指挥精灵进行一次元素攻击或元素感知检定","召唤·风灵疾袭（召唤术式）: 消耗MP3。指挥契约精灵化作疾风突袭目标，造成1d8+2风系伤害并击退10尺","召唤·元素护盾（召唤术式）: 消耗MP3。令精灵在友军周身形成旋转的微风气墙，为单体友军提供+2护甲持续3轮","贪财精打细算（被动·特色）: 对金钱与物资异常敏感，能在垃圾堆、旧货摊中翻出可售卖的杂物；与商人讨价还价时魅力检定获得优势","潜力觉醒（被动）: 三岁缔约的天生资质使魔力回路异常纯粹，每次长休后恢复MP额外+2"],"ougis":[],"powers":[],"mechanics":[],"tactic":"support","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"元素精灵·火花","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式护甲","effect":"超凡制式防具·防御10（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char_皮平","name":"皮平","group":"游离与秘境角色","sideHint":"hero","race":"半身人","title":"流浪厨子 / 药剂师","faction":"无固定（游动商贩）","rank":"普通","lv":4,"hp":35,"mp":10,"sp":20,"def":14,"init":3,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":10,"敏捷":16,"体质":15,"智力":14,"感知":13,"魅力":16},"attacks":[{"name":"黑铁平底锅","type":"近战/物理","attr":"力量","hit":4,"dice":"1d6+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"常年沾着洗不掉的油污与草药残渣，被拍倒者常伴恶心感","role":"attack"}],"abilities":["猛火乱炖（炼金投掷）: 消耗SP2。点燃劣质草药与烈酒的混合物掷出，对15尺内一处落点造成半径10尺爆裂，范围内目标敏捷豁免DC13，失败受2d6火焰与飞溅伤害，区域留下一轮刺鼻烟雾"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"黑铁平底锅","effect":"普通制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"普通制式护甲","effect":"普通制式防具·防御14（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char__同人角色_鲁迪乌斯","name":"鲁迪乌斯","group":"异界同人角色","sideHint":"hero","race":"人类（异世界·六面世界）","title":"龙神右腕 / 异界穿越者 / 无咏唱魔法使","faction":"无（暗中观察中）","rank":"传说","lv":19,"hp":168,"mp":450,"sp":30,"def":18,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":10,"敏捷":16,"体质":14,"智力":28,"感知":22,"魅力":18},"attacks":[{"name":"无咏唱·岩炮弹","type":"魔法/土系","attr":"智力","hit":15,"dice":"4d10","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","isHeal":false,"healDice":"","eff":"可半空改变弹道，命中附带击倒判定","role":"attack"},{"name":"无咏唱·火炎爆裂","type":"魔法/火系","attr":"智力","hit":15,"dice":"5d10","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"fire","isHeal":false,"healDice":"","eff":"可控制爆裂范围与方向","role":"attack"},{"name":"无咏唱·冰霜领域","type":"魔法/冰系","attr":"智力","hit":15,"dice":"3d8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"ice","isHeal":false,"healDice":"","eff":"R30尺区域变冻土，敌人移速减半，持续3轮","role":"attack"},{"name":"无咏唱·电击枪","type":"魔法/雷系","attr":"智力","hit":15,"dice":"6d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"thunder","isHeal":false,"healDice":"","eff":"单体高速命中，金属甲目标额外减防","role":"attack"},{"name":"无咏唱·风王结界","type":"魔法/风系","attr":"敏捷","hit":14,"dice":"1d8+2","cost":{"MP":20},"hits":1,"aoe":1,"auto":true,"elem":"wind","isHeal":false,"healDice":"","eff":"MP20，R20尺风之屏障，远程投射物偏移90%持续3轮","role":"attack"},{"name":"魔导铠·突击模式","type":"近战/物理+魔法","attr":"智力","hit":12,"dice":"3d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"着装魔导铠后可同时物理斩击与魔法释放","role":"attack"},{"name":"✦奥义·奥义·龙神右腕·星界崩坏","type":"奥义大招","attr":"敏捷","hit":17,"dice":"4d10","cost":{"MP":35},"hits":1,"aoe":2,"auto":false,"elem":"fire","isHeal":false,"isUltimate":true,"eff":"奥义·龙神右腕·星界崩坏: 耗MP120，七系魔力压至临界同释：R60尺化为七系元素乱流，敌方全体每轮受4d10混合元素伤害（火水风土雷冰暗随机）、无法施法、防","role":"attack"}],"abilities":["无咏唱术式（被动·核心）: 魔法以“想象”直接构建术式、无需咏唱，不受伊瑟利亚术式语言限制，被时钟塔判定为“先民级术式”或“未知的异界技法”。","全属性亲和（被动·核心）: 天生掌握火、水、风、土、雷、冰、暗七属性，七系魔法MP消耗减半（最低1）。","龙神之加护（被动·跨世界残留）: 奥尔斯蒂德的龙神力残余；对世界级威胁有直觉感知，对龙族/龙裔有天然威慑与亲和。","魔导铠·阿斯拉（被动/主动）: 随身六面世界精工魔导铠。着装时防御+4、全属性修正+1、可飞行（60尺）、可同时物理攻击与魔法释放；每日约2小时。","穿越者之洞察（被动）: 历“人神”“龙神”棋局，凭直觉识别位面级阴谋与被操控命运线；智力（预言/阴谋）检定有优势。","先民遗迹感知（被动·觉醒后）: 对先民遗迹空间术式有共鸣，进入遗迹时自动感知方向与危险等级。"],"ougis":["奥义·龙神右腕·星界崩坏: 耗MP120，七系魔力压至临界同释：R60尺化为七系元素乱流，敌方全体每轮受4d10混合元素伤害（火水风土雷冰暗随机）、无法施法、防御减半；卢迪乌斯释放期间免疫一切伤害与控制。每场限1次，结束后MP归零、魔力回路过载、全属性-2直至长休。"],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"无咏唱·岩炮弹","effect":"传说制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"传说制式板甲","effect":"传说制式防具·防御18（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"char__同人角色_菜月昴","name":"菜月昴","group":"异界同人角色","sideHint":"hero","race":"人类（异世界·露格尼卡）","title":"异世界穿越者 / 死亡回归者 / 艾米莉娅阵营首席骑士","faction":"无（已开始组建底层关系网）","rank":"超凡","lv":6,"hp":38,"mp":0,"sp":18,"def":12,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":9,"敏捷":14,"体质":12,"智力":12,"感知":16,"魅力":16},"attacks":[{"name":"投石索","type":"远程/物理","attr":"敏捷","hit":4,"dice":"1d4+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","isHeal":false,"healDice":"","eff":"石子或铁弹，装填需动作","role":"attack"},{"name":"匕首·折","type":"近战/物理","attr":"力量","hit":4,"dice":"1d4+2","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","isHeal":false,"healDice":"","eff":"防身短刃，主要用于自救","role":"attack"},{"name":"魔石投掷（有限）","type":"远程/魔法","attr":"敏捷","hit":6,"dice":"2d6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"water","isHeal":false,"healDice":"","eff":"水门篇后带来的三枚备用魔石，用后无法补充","role":"attack"}],"abilities":["死亡回归（权能·法则级·不可见）: 死亡时意识强制回溯至上次“存档点”（本源意志按“关键时刻”设定，不可控），保留全部记忆与痛觉；主动告知他人则被世界法则消除（抹杀记忆或死亡）。在伊瑟利亚被识别为“异界修正变量”，可能引发魔潮异常共振。","跨越世界的意志（被动）: 精神韧性超越凡俗；恐惧/魅惑/精神污染豁免有优势，绝境中意志检定自动成功。","人心之眼（被动·成长）: 精准识别真话与谎言、恐惧与欲望；魅力（洞察/交涉）检定有优势。","骑士之躯（被动·基础）: 水门篇后经训练，体术达普通冒险者水平，可长时间奔跑攀爬与高强度体力劳动。","异界常识（被动）: 具日本现代知识（基础科学/心理学/谈判术/策略学），对精英阶层智斗或成“认知碾压”。","不放弃的执念（被动·核心）: HP归零不立即濒死，可额外意志检定（DC15），成功保留1HP继续行动1轮；每日一次。"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[],"equips":[{"slot":"双手","name":"投石索","effect":"超凡制式武装（已计入原生面板）","bonus":{},"alreadyApplied":true},{"slot":"躯干","name":"超凡制式板甲","effect":"超凡制式防具·防御12（已计入原生面板）","bonus":{},"alreadyApplied":true}]},{"id":"beast_凤凰","name":"凤凰","group":"常规魔兽（五阶）","sideHint":"enemy","race":"魔兽","title":"五阶魔兽","faction":"野外/莫尔加纳","rank":"史诗","lv":14,"hp":220,"mp":0,"sp":80,"def":19,"init":4,"regen":0,"hasCanonicalStats":true,"attrs":{"力量":22,"敏捷":20,"体质":21,"智力":6,"感知":12,"魅力":6},"attacks":[{"name":"猛兽撕咬","type":"物理","attr":"力量","hit":11,"dice":"3d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"fire","isHeal":false,"eff":"原生种），火属性神兽，死后自焚复生","role":"attack"}],"abilities":["原生种），火属性神兽，死后自焚复生"],"ougis":[],"powers":[],"mechanics":[],"tactic":"attacker","laws":[],"specialRules":[]},{"id":"lab_u_l2","name":"千年祭司干尸（无光倒影井）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"无光倒影井 L2 层主","faction":"乌尔坎·无光倒影井","rank":"精英","lv":10,"hp":105,"mp":140,"sp":100,"def":15,"init":2,"regen":0,"hasCanonicalStats":true,"tactic":"harasser","attrs":{"力量":12,"敏捷":14,"体质":14,"智力":17,"感知":16,"魅力":12},"attacks":[{"name":"骨质祭刀","role":"attack","type":"近战/暗蚀","attr":"敏捷","hit":8,"dice":"2d8+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"引导怨灵斩击"},{"name":"怨灵引渡","role":"harass","type":"袭扰/诅咒","attr":"智力","hit":8,"dice":"2d6+4","cost":{"MP":8},"hits":1,"aoe":2,"auto":false,"elem":"dark","eff":"削弱敌方防御与命中"}],"abilities":["弱圣光/火系：受圣光与火焰伤害翻倍"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[]},{"id":"lab_u_l4","name":"重力聚合体（无光倒影井）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"无光倒影井 L4 层主","faction":"乌尔坎·无光倒影井","rank":"史诗","lv":13,"hp":185,"mp":140,"sp":100,"def":18,"init":3,"regen":0,"hasCanonicalStats":true,"tactic":"harasser","attrs":{"力量":16,"敏捷":12,"体质":18,"智力":18,"感知":15,"魅力":10},"attacks":[{"name":"重力坍缩脉冲","role":"control","type":"范围/控制","attr":"智力","hit":11,"dice":"3d8+6","cost":{"MP":12},"hits":1,"aoe":2,"auto":false,"elem":"earth","eff":"改变区域重力并压制眩晕"},{"name":"引力撕扯","role":"attack","type":"力场/钝击","attr":"智力","hit":11,"dice":"3d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","eff":"高重力碾压"}],"abilities":["三处引力锚点：破坏锚点可瓦解重力领域"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[]},{"id":"lab_u_l6","name":"无光倒影之噬（无光倒影井）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"无光倒影井 L6 终极层主","faction":"乌尔坎·无光倒影井","rank":"传说","lv":18,"hp":380,"mp":220,"sp":160,"def":22,"init":5,"regen":0,"hasCanonicalStats":true,"tactic":"attacker","attrs":{"力量":22,"敏捷":20,"体质":24,"智力":20,"感知":18,"魅力":16},"attacks":[{"name":"倒影噬咬","role":"attack","type":"暗系/重击","attr":"力量","hit":14,"dice":"4d10+12","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"体质DC21半伤"},{"name":"镜像吞噬","role":"dot","type":"精神/持续","attr":"智力","hit":14,"dice":"3d10","cost":{"MP":15},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"拉入倒影之水，每轮3d10精神伤害"},{"name":"血潮狂涌","role":"attack","type":"范围/暗蚀","attr":"智力","hit":14,"dice":"4d8+8","cost":{"MP":18},"hits":1,"aoe":2,"auto":true,"elem":"dark","eff":"反射DC19范围冲击"}],"abilities":["弱圣光/火系翻倍；HP<50%展开怨念护盾（两轮物理免疫）"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[{"tier":"mechanic","name":"倒影血潮领域","effectType":"true_dmg_aura","value":10,"value2":0,"desc":"倒影之水每轮造成10点精神真实伤害"}],"phases":[{"phaseNum":2,"name":"无光倒影之噬·怨念暴走（HP<50%）","rank":"传说","lv":18,"hp":200,"mp":200,"sp":140,"def":22,"init":6,"regen":0,"attrs":{"力量":24,"敏捷":20,"体质":24,"智力":22,"感知":18,"魅力":16},"attacks":[{"name":"血潮噬咬","role":"attack","type":"暗系/狂暴","attr":"力量","hit":15,"dice":"5d10+12","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"怨念加成重击"},{"name":"倒影镜像吞噬","role":"attack","type":"范围/精神","attr":"智力","hit":15,"dice":"4d10+8","cost":{"MP":15},"hits":1,"aoe":2,"auto":true,"elem":"dark","eff":"拉入倒影之水群体吞噬"}],"specialRules":[{"tier":"mechanic","name":"怨念护盾（物理高免）","effectType":"dmg_reduce","value":50,"value2":0,"desc":"HP<50%展开怨念护盾，减伤50%"},{"tier":"mechanic","name":"镜像反伤","effectType":"reflect","value":20,"value2":0,"desc":"镜面反弹20%所受伤害"},{"tier":"mechanic","name":"血潮精神灼烧","effectType":"true_dmg_aura","value":15,"value2":0,"desc":"每轮对敌方全员造成15点暗蚀精神真伤"}],"announce":"【机制触发】无光倒影之噬 HP 跌破50%！怨念护盾展开，倒影之水开始疯狂复制并反噬入侵者！"}]},{"id":"lab_k_l2","name":"溺亡港务长（沉钟回廊）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"沉钟回廊 L2 层主","faction":"卡兰蒂亚·沉钟回廊","rank":"精英","lv":8,"hp":95,"mp":140,"sp":100,"def":15,"init":2,"regen":0,"hasCanonicalStats":true,"tactic":"harasser","attrs":{"力量":15,"敏捷":12,"体质":16,"智力":12,"感知":12,"魅力":10},"attacks":[{"name":"潮汐钩击退","role":"harass","type":"近战/水系","attr":"力量","hit":7,"dice":"2d8+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"water","eff":"掀水浪击退并破甲"},{"name":"溺亡拖曳","role":"attack","type":"水系/钝击","attr":"力量","hit":7,"dice":"2d6+4","cost":{"SP":5},"hits":1,"aoe":1,"auto":false,"elem":"water","eff":"水中重击"}],"abilities":["弱圣光/雷系"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[]},{"id":"lab_k_l5","name":"合奏之主（沉钟回廊）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"沉钟回廊 L5 层主","faction":"卡兰蒂亚·沉钟回廊","rank":"精英","lv":13,"hp":155,"mp":140,"sp":100,"def":17,"init":4,"regen":0,"hasCanonicalStats":true,"tactic":"harasser","attrs":{"力量":12,"敏捷":16,"体质":15,"智力":20,"感知":16,"魅力":18},"attacks":[{"name":"全钟合奏声波","role":"control","type":"范围/音波","attr":"智力","hit":10,"dice":"3d8+5","cost":{"MP":10},"hits":1,"aoe":2,"auto":false,"elem":"wind","eff":"意志DC16声波冲击，控制打断合奏则弱化"},{"name":"错拍共鸣","role":"attack","type":"精神/音波","attr":"智力","hit":10,"dice":"3d6+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"wind","eff":"高频震荡"}],"abilities":["沉默/禁声控制可打断合奏"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[]},{"id":"lab_k_l7","name":"沉钟之灵（沉钟回廊）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"沉钟回廊 L7 终极层主","faction":"卡兰蒂亚·沉钟回廊","rank":"传说","lv":16,"hp":320,"mp":220,"sp":160,"def":19,"init":4,"regen":0,"hasCanonicalStats":true,"tactic":"attacker","attrs":{"力量":18,"敏捷":16,"体质":20,"智力":24,"感知":20,"魅力":18},"attacks":[{"name":"镇魂钟鸣","role":"attack","type":"范围/精神","attr":"智力","hit":14,"dice":"3d12+8","cost":{"MP":16},"hits":1,"aoe":2,"auto":true,"elem":"dark","eff":"半径40尺意志DC19半伤"},{"name":"钟影吞噬","role":"harass","type":"袭扰/精神","attr":"智力","hit":14,"dice":"3d10+6","cost":{"MP":12},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"陷入钟影幻象，命中与防御下降"}],"abilities":["HP<50%回响频率剧增；弱水/雷系翻倍，音波无效"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[{"tier":"mechanic","name":"沉钟余韵","effectType":"debuff_aura","value":1,"value2":1,"desc":"钟声压制敌方防御-1、命中-1"}],"phases":[{"phaseNum":2,"name":"沉钟之灵·高频镇魂回响","rank":"传说","lv":16,"hp":170,"mp":200,"sp":100,"def":20,"init":5,"regen":0,"attrs":{"力量":18,"敏捷":16,"体质":20,"智力":26,"感知":20,"魅力":18},"attacks":[{"name":"高频镇魂钟鸣","role":"attack","type":"范围/精神","attr":"智力","hit":15,"dice":"4d12+10","cost":{"MP":16},"hits":1,"aoe":3,"auto":true,"elem":"dark","eff":"全体高频精神冲击"}],"specialRules":[{"tier":"mechanic","name":"镇魂回响暴走","effectType":"true_dmg_aura","value":14,"value2":0,"desc":"每轮高频钟鸣对全员造成14点精神真伤"},{"tier":"mechanic","name":"钟声惑神","effectType":"debuff_aura","value":2,"value2":2,"desc":"敌方全员防御-2、命中-2"}],"announce":"【机制触发】沉钟之灵进入狂鸣状态！巨钟回响频率剧增，镇魂声浪席卷圣殿！"}]},{"id":"lab_e_l3","name":"劣化装配主管（钢核地脉）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"钢核地脉 L3 层主","faction":"奥尔德南·钢核地脉","rank":"精英","lv":8,"hp":98,"mp":140,"sp":100,"def":16,"init":2,"regen":0,"hasCanonicalStats":true,"tactic":"summoner","attrs":{"力量":16,"敏捷":12,"体质":16,"智力":15,"感知":12,"魅力":10},"attacks":[{"name":"标准件魔偶调度","role":"summon","type":"召唤/构装","attr":"智力","hit":0,"dice":"1d6","cost":{"MP":10},"hits":1,"aoe":1,"auto":true,"elem":"phys","eff":"每2轮召唤1具发条巡卫魔偶","summon":{"name":"发条巡卫魔偶","rank":"普通","hp":50,"def":14,"dice":"2d6+3","hit":5,"role":"tank","elem":"phys","triggerMode":"every_n","triggerRound":2,"count":1,"maxActive":2,"duration":4}},{"name":"铆钉重锤","role":"attack","type":"近战/钝击","attr":"力量","hit":7,"dice":"2d8+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","eff":"精准打击"}],"abilities":["弱点：胸口检修窗核心"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[]},{"id":"lab_e_l5","name":"禁卫队长机（钢核地脉）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"钢核地脉 L5 层主","faction":"奥尔德南·钢核地脉","rank":"精英","lv":13,"hp":170,"mp":140,"sp":100,"def":19,"init":2,"regen":0,"hasCanonicalStats":true,"tactic":"tank","attrs":{"力量":20,"敏捷":12,"体质":20,"智力":14,"感知":14,"魅力":10},"attacks":[{"name":"巨型符文盾击","role":"defend","type":"防御/反击","attr":"体质","hit":0,"dice":"2d8+12","cost":{"SP":6},"hits":1,"aoe":1,"auto":true,"elem":"phys","eff":"举起巨型符文盾并嘲讽守御"},{"name":"蓄能魔导冲击","role":"attack","type":"近战/力场","attr":"力量","hit":10,"dice":"3d10+6","cost":{"SP":8},"hits":1,"aoe":1,"auto":false,"elem":"thunder","eff":"盾蓄能爆发"}],"abilities":["弱点：背部魔力核心"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[]},{"id":"lab_e_l7","name":"军神核心（钢核地脉）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"钢核地脉 L7 终极层主","faction":"奥尔德南·钢核地脉","rank":"史诗","lv":15,"hp":300,"mp":140,"sp":100,"def":20,"init":4,"regen":0,"hasCanonicalStats":true,"tactic":"summoner","attrs":{"力量":20,"敏捷":14,"体质":22,"智力":22,"感知":18,"魅力":12},"attacks":[{"name":"军神脉冲","role":"attack","type":"范围/力场","attr":"智力","hit":13,"dice":"3d12+10","cost":{"MP":18},"hits":1,"aoe":2,"auto":true,"elem":"thunder","eff":"半径30尺敏捷DC18半伤"},{"name":"构装召还","role":"summon","type":"召唤/构装","attr":"智力","hit":0,"dice":"1d6","cost":{"MP":14},"hits":1,"aoe":1,"auto":true,"elem":"phys","eff":"每2轮召还1具禁卫构装体","summon":{"name":"地脉禁卫构装","rank":"超凡","hp":75,"def":16,"dice":"2d8+5","hit":7,"role":"attacker","elem":"phys","triggerMode":"every_n","triggerRound":2,"count":1,"maxActive":2,"duration":4}},{"name":"过载炮击","role":"attack","type":"远程/力场","attr":"智力","hit":13,"dice":"4d8+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"thunder","eff":"高能射线"}],"abilities":["HP<50%过载狂暴露出核心（近战翻倍）；弱圣光/雷系"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[{"tier":"mechanic","name":"钢核重装甲","effectType":"dmg_reduce","value":20,"value2":0,"desc":"常规状态重型装甲减伤20%"}],"phases":[{"phaseNum":2,"name":"军神核心·过载核心暴露","rank":"史诗","lv":15,"hp":160,"mp":180,"sp":100,"def":17,"init":6,"regen":0,"attrs":{"力量":22,"敏捷":16,"体质":20,"智力":26,"感知":18,"魅力":12},"attacks":[{"name":"过载军神脉冲","role":"attack","type":"范围/力场","attr":"智力","hit":15,"dice":"4d12+12","cost":{"MP":15},"hits":1,"aoe":3,"auto":true,"elem":"thunder","eff":"过载爆发，全体力场轰击"}],"specialRules":[{"tier":"mechanic","name":"地脉过载辐射","effectType":"true_dmg_aura","value":12,"value2":0,"desc":"核心过载每轮对敌方造成12点力场真伤"}],"announce":"【机制触发】军神核心装甲剥落！防御降至17，但过载魔能全功率倾泻！"}]},{"id":"lab_s_l3","name":"银疤树魔（渊蚀根冠）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"渊蚀根冠 L3 层主","faction":"希尔凡蒂尔·渊蚀根冠","rank":"精英","lv":8,"hp":75,"mp":140,"sp":100,"def":15,"init":1,"regen":5,"hasCanonicalStats":true,"tactic":"tank","attrs":{"力量":17,"敏捷":10,"体质":18,"智力":10,"感知":12,"魅力":8},"attacks":[{"name":"根鞭横扫","role":"control","type":"近战/钝击","attr":"力量","hit":7,"dice":"2d8+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","eff":"麻痹豁免DC14"}],"abilities":["根系再生：每轮回5HP，弱火焰翻倍"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[]},{"id":"lab_s_l6","name":"腐心守卫（渊蚀根冠）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"渊蚀根冠 L6 层主","faction":"希尔凡蒂尔·渊蚀根冠","rank":"精英","lv":12,"hp":130,"mp":140,"sp":100,"def":17,"init":1,"regen":8,"hasCanonicalStats":true,"tactic":"tank","attrs":{"力量":20,"敏捷":10,"体质":20,"智力":11,"感知":13,"魅力":8},"attacks":[{"name":"腐拳碾压","role":"attack","type":"近战/钝击","attr":"力量","hit":10,"dice":"3d10+6","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","eff":"巨型树魔重击"},{"name":"根系毒雾喷射","role":"dot","type":"范围/毒素","attr":"体质","hit":10,"dice":"2d8","cost":{"SP":6},"hits":1,"aoe":2,"auto":false,"elem":"dark","eff":"锥形30尺毒素，体质DC16半伤"}],"abilities":["HP<50%核心暴露停止再生；弱火焰/圣光"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[]},{"id":"lab_s_l9","name":"渊蚀母体（渊蚀根冠）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"渊蚀根冠 L9 层主","faction":"希尔凡蒂尔·渊蚀根冠","rank":"史诗","lv":15,"hp":280,"mp":140,"sp":100,"def":19,"init":3,"regen":12,"hasCanonicalStats":true,"tactic":"harasser","attrs":{"力量":22,"敏捷":12,"体质":24,"智力":18,"感知":18,"魅力":10},"attacks":[{"name":"全方位根刺","role":"attack","type":"范围/穿刺","attr":"力量","hit":13,"dice":"4d8+8","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"earth","eff":"半径30尺穿刺"},{"name":"吞噬卷须","role":"control","type":"近战/束缚","attr":"力量","hit":13,"dice":"3d8+6","cost":{"SP":8},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"力量对抗DC20拖入墙壁"}],"abilities":["分布式躯体；弱火焰阻再生"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[{"tier":"mechanic","name":"分布式躯体","effectType":"control_immune","value":1,"value2":0,"desc":"全层根系网络免疫常规单点控制"},{"tier":"mechanic","name":"渊蚀根须缠绕","effectType":"debuff_aura","value":2,"value2":1,"desc":"根系压制敌方防御-2、命中-1"}]},{"id":"lab_s_l12","name":"艾尔洛维安的暮影（渊蚀根冠）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"渊蚀根冠 L12 终极层主","faction":"希尔凡蒂尔·渊蚀根冠","rank":"传说","lv":18,"hp":360,"mp":220,"sp":160,"def":21,"init":6,"regen":15,"hasCanonicalStats":true,"tactic":"attacker","attrs":{"力量":20,"敏捷":22,"体质":22,"智力":26,"感知":22,"魅力":20},"attacks":[{"name":"暮影污秽狂潮","role":"attack","type":"范围/暗蚀","attr":"智力","hit":16,"dice":"5d10+10","cost":{"MP":18},"hits":1,"aoe":2,"auto":true,"elem":"dark","eff":"腐蚀吞噬一切生机"},{"name":"暗影根脉贯杀","role":"execute","type":"穿刺/斩杀","attr":"敏捷","hit":16,"dice":"4d10+8","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"无视护盾斩杀"},{"name":"✦奥义·星辉暗面蚀灭","role":"attack","type":"传说奥义","attr":"智力","hit":18,"dice":"7d10+12","cost":{"MP":40},"hits":1,"aoe":3,"auto":true,"elem":"dark","isUltimate":true,"eff":"污秽循环极爆"}],"abilities":["星辉之树七百年污秽分裂的暗面意志体"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[{"tier":"mechanic","name":"污秽生命汲取","effectType":"lifesteal","value":22,"value2":0,"desc":"每次攻击汲取22%伤害回血"},{"tier":"mechanic","name":"星辉暗面腐蚀","effectType":"true_dmg_aura","value":14,"value2":0,"desc":"每轮对敌方全员造成14点暗蚀真伤"},{"tier":"mechanic","name":"暗影护体","effectType":"dmg_reduce","value":20,"value2":0,"desc":"减免20%外来伤害"}]},{"id":"lab_y_l6","name":"殿中枢管理核心（银叶古殿）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"银叶古殿 L6 层主","faction":"希尔凡蒂尔·银叶古殿","rank":"史诗","lv":14,"hp":190,"mp":140,"sp":100,"def":20,"init":4,"regen":0,"hasCanonicalStats":true,"tactic":"harasser","attrs":{"力量":14,"敏捷":16,"体质":18,"智力":22,"感知":18,"魅力":10},"attacks":[{"name":"通道压缩","role":"attack","type":"范围/钝击","attr":"智力","hit":12,"dice":"3d10+8","cost":{"MP":10},"hits":1,"aoe":2,"auto":false,"elem":"phys","eff":"力量DC18墙体挤压"},{"name":"重力反转","role":"control","type":"范围/控制","attr":"智力","hit":12,"dice":"3d6","cost":{"MP":10},"hits":1,"aoe":2,"auto":false,"elem":"earth","eff":"敏捷DC17失败坠天"},{"name":"光束阵列","role":"attack","type":"范围/力场","attr":"智力","hit":12,"dice":"4d8","cost":{"MP":12},"hits":1,"aoe":2,"auto":true,"elem":"thunder","eff":"敏捷DC16半伤"}],"abilities":["雷系可短暂瘫痪1轮"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[{"tier":"mechanic","name":"区域AI免疫控制","effectType":"control_immune","value":1,"value2":0,"desc":"整个通道系统本身免疫常规眩晕控制"},{"tier":"mechanic","name":"重力反转压制","effectType":"debuff_aura","value":2,"value2":2,"desc":"空间折叠压制敌方防御-2、命中-2"}]},{"id":"lab_y_l9","name":"档案主管（银叶古殿）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"银叶古殿 L9 终极层主","faction":"希尔凡蒂尔·银叶古殿","rank":"传说","lv":17,"hp":280,"mp":220,"sp":160,"def":21,"init":5,"regen":20,"hasCanonicalStats":true,"tactic":"attacker","attrs":{"力量":18,"敏捷":20,"体质":20,"智力":24,"感知":22,"魅力":14},"attacks":[{"name":"先民光刃连斩","role":"attack","type":"近战/力场","attr":"敏捷","hit":15,"dice":"5d8+12","cost":{},"hits":2,"aoe":1,"auto":false,"elem":"thunder","eff":"每轮两次先民光刃斩击"},{"name":"权限拒绝脉冲","role":"control","type":"精神/眩晕","attr":"智力","hit":15,"dice":"4d10+10","cost":{"MP":16},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"意志DC19失败眩晕1轮"}],"abilities":["数据护盾：每轮回20HP；空间封锁·高级"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[{"tier":"mechanic","name":"先民数据护盾","effectType":"shield_regen","value":25,"value2":0,"desc":"每轮初刷新25点数据护盾"},{"tier":"mechanic","name":"空间封锁·高级","effectType":"control_immune","value":1,"value2":0,"desc":"免疫控制与空间突袭"},{"tier":"mechanic","name":"先民合金躯体","effectType":"dmg_reduce","value":15,"value2":0,"desc":"减伤15%"}]},{"id":"lab_w_l3","name":"风暴聚核（风骸迷窟）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"风骸迷窟 L3 层主","faction":"艾瑟尔·风骸迷窟","rank":"精英","lv":9,"hp":85,"mp":140,"sp":100,"def":16,"init":4,"regen":0,"hasCanonicalStats":true,"tactic":"attacker","attrs":{"力量":10,"敏捷":18,"体质":14,"智力":16,"感知":14,"魅力":8},"attacks":[{"name":"风刃散射","role":"attack","type":"锥形/风系","attr":"敏捷","hit":8,"dice":"2d8+3","cost":{},"hits":1,"aoe":2,"auto":false,"elem":"wind","eff":"20尺锥形风刃"},{"name":"吸引气旋","role":"harass","type":"控制/风系","attr":"敏捷","hit":8,"dice":"2d6+3","cost":{"MP":6},"hits":1,"aoe":1,"auto":false,"elem":"wind","eff":"力量对抗DC15"}],"abilities":["弱雷系翻倍"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[]},{"id":"lab_w_l5","name":"暮羽台守卫长残骸（风骸迷窟）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"风骸迷窟 L5 层主","faction":"艾瑟尔·风骸迷窟","rank":"精英","lv":12,"hp":120,"mp":140,"sp":100,"def":18,"init":5,"regen":0,"hasCanonicalStats":true,"tactic":"summoner","attrs":{"力量":16,"敏捷":20,"体质":16,"智力":14,"感知":16,"魅力":14},"attacks":[{"name":"风刃连刺","role":"attack","type":"近战/穿刺","attr":"敏捷","hit":10,"dice":"3d8+5","cost":{},"hits":2,"aoe":1,"auto":false,"elem":"wind","eff":"每轮两次风刃连刺"},{"name":"号令风残兵","role":"summon","type":"召唤/翼民残兵","attr":"感知","hit":0,"dice":"1d6","cost":{"SP":8},"hits":1,"aoe":1,"auto":true,"elem":"wind","eff":"每3轮召唤翼民风残兵助战","summon":{"name":"暮羽台风残兵","rank":"普通","hp":45,"def":14,"dice":"2d6+3","hit":6,"role":"attacker","elem":"wind","triggerMode":"every_n","triggerRound":3,"count":2,"maxActive":2,"duration":4}}],"abilities":["弱圣光/火焰翻倍"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[]},{"id":"lab_w_l7","name":"断裂的脉动（风骸迷窟）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"风骸迷窟 L7 终极层主","faction":"艾瑟尔·风骸迷窟","rank":"史诗","lv":14,"hp":200,"mp":140,"sp":100,"def":19,"init":5,"regen":0,"hasCanonicalStats":true,"tactic":"attacker","attrs":{"力量":12,"敏捷":18,"体质":18,"智力":22,"感知":18,"魅力":10},"attacks":[{"name":"地脉脉冲释放","role":"attack","type":"范围/力场","attr":"智力","hit":13,"dice":"3d10+8","cost":{"MP":14},"hits":1,"aoe":2,"auto":true,"elem":"wind","eff":"半径30尺敏捷DC17半伤"},{"name":"风元素风暴","role":"harass","type":"范围/钝击","attr":"智力","hit":13,"dice":"2d10+4","cost":{"MP":10},"hits":1,"aoe":2,"auto":false,"elem":"wind","eff":"HP<50%每轮抛飞全员"}],"abilities":["弱锚定符文精准打击"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[],"phases":[{"phaseNum":2,"name":"断裂的脉动·风元素暴风眼","rank":"史诗","lv":14,"hp":110,"mp":140,"sp":100,"def":19,"init":7,"regen":0,"attrs":{"力量":12,"敏捷":22,"体质":18,"智力":24,"感知":18,"魅力":10},"attacks":[{"name":"失控风脉暴冲","role":"attack","type":"范围/风系","attr":"智力","hit":14,"dice":"4d10+10","cost":{"MP":12},"hits":1,"aoe":2,"auto":true,"elem":"wind","eff":"狂暴风刃席卷全场"}],"specialRules":[{"tier":"mechanic","name":"暴风眼乱流","effectType":"true_dmg_aura","value":12,"value2":0,"desc":"每轮抛飞敌方造成12点风系真实伤害"}],"announce":"【机制触发】断裂的脉动能量失控！狂暴风元素风暴在球腔内成型！"}]},{"id":"lab_a_l2","name":"殉葬怨念聚合（圣辉陵窟）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"圣辉陵窟 L2 层主","faction":"阿尔比恩·圣辉陵窟","rank":"精英","lv":8,"hp":92,"mp":140,"sp":100,"def":15,"init":2,"regen":0,"hasCanonicalStats":true,"tactic":"harasser","attrs":{"力量":14,"敏捷":12,"体质":16,"智力":14,"感知":14,"魅力":12},"attacks":[{"name":"殉葬怨嚎","role":"harass","type":"精神/暗蚀","attr":"智力","hit":7,"dice":"2d8+4","cost":{"MP":6},"hits":1,"aoe":2,"auto":false,"elem":"dark","eff":"百怨齐啸削弱防线"}],"abilities":["怕圣光/火系，祈祷文可安抚"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[]},{"id":"lab_a_l5","name":"堕落圣徒（圣辉陵窟）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"圣辉陵窟 L5 层主","faction":"阿尔比恩·圣辉陵窟","rank":"精英","lv":13,"hp":155,"mp":140,"sp":100,"def":18,"init":4,"regen":0,"hasCanonicalStats":true,"tactic":"attacker","attrs":{"力量":16,"敏捷":16,"体质":17,"智力":19,"感知":18,"魅力":16},"attacks":[{"name":"圣暗双生审判","role":"attack","type":"混合/光暗","attr":"智力","hit":11,"dice":"3d10+6","cost":{"MP":10},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"同时持圣光与暗影双系强袭"},{"name":"堕落祈祷","role":"heal","type":"治疗/暗影","attr":"感知","hit":0,"dice":"3d8+4","cost":{"MP":10},"hits":1,"aoe":1,"auto":true,"elem":"dark","isHeal":true,"healDice":"3d8+4","eff":"暗影自愈"}],"abilities":["圣光系效果减半、暗影系翻倍"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[]},{"id":"lab_a_l7","name":"守陵圣徒残响（圣辉陵窟）","group":"迷宫BOSS","sideHint":"enemy","race":"迷宫层主","title":"圣辉陵窟 L7 终极层主","faction":"阿尔比恩·圣辉陵窟","rank":"传说","lv":17,"hp":340,"mp":220,"sp":160,"def":21,"init":5,"regen":0,"hasCanonicalStats":true,"tactic":"attacker","attrs":{"力量":20,"敏捷":18,"体质":22,"智力":22,"感知":22,"魅力":18},"attacks":[{"name":"圣辉裁决","role":"attack","type":"范围/光耀","attr":"感知","hit":15,"dice":"4d10+10","cost":{"MP":16},"hits":1,"aoe":2,"auto":true,"elem":"holy","eff":"体质DC20半伤"},{"name":"黑暗侵蚀","role":"dot","type":"暗蚀/持续","attr":"智力","hit":15,"dice":"3d10+8","cost":{"MP":14},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"意志DC19持续暗蚀"}],"abilities":["HP<50%光暗每轮反转；弱初代王室信物"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[{"tier":"mechanic","name":"圣辉护体","effectType":"dmg_reduce","value":15,"value2":0,"desc":"圣辉铠甲减伤15%"}],"phases":[{"phaseNum":2,"name":"守陵圣徒残响·光暗反转","rank":"传说","lv":17,"hp":180,"mp":200,"sp":120,"def":21,"init":6,"regen":0,"attrs":{"力量":20,"敏捷":18,"体质":22,"智力":24,"感知":24,"魅力":18},"attacks":[{"name":"光暗双重裁决","role":"attack","type":"范围/光暗","attr":"感知","hit":16,"dice":"5d10+10","cost":{"MP":16},"hits":1,"aoe":2,"auto":true,"elem":"dark","eff":"圣辉与黑暗同时倾泻"}],"specialRules":[{"tier":"mechanic","name":"光暗反转护盾","effectType":"dmg_reduce","value":25,"value2":0,"desc":"光暗交替庇护减伤25%"},{"tier":"mechanic","name":"暗蚀反噬汲取","effectType":"lifesteal","value":18,"value2":0,"desc":"黑暗侵蚀汲取18%伤害回血"},{"tier":"mechanic","name":"王陵威压","effectType":"debuff_aura","value":2,"value2":1,"desc":"压制敌方防御-2、命中-1"}],"announce":"【机制触发】守陵圣徒残响 HP 跌破一半！圣辉锁链崩断，光与暗的侵蚀开始反转！"}]},{"id":"lab_n_l12_hydra","name":"霜血九头蛇（渊冰深井）","group":"迷宫BOSS","sideHint":"enemy","race":"远古龙裔畸变体","title":"渊冰深井 L12 核心守卫 · 机制怪标杆","faction":"尼弗海姆·渊冰深井","rank":"史诗","lv":16,"hp":320,"mp":180,"sp":200,"def":21,"init":5,"regen":25,"hasCanonicalStats":true,"tactic":"attacker","attrs":{"力量":24,"敏捷":18,"体质":26,"智力":14,"感知":18,"魅力":12},"attacks":[{"name":"九首连噬","role":"attack","type":"近战/穿刺+冰","attr":"力量","hit":14,"dice":"2d8+6","cost":{},"hits":3,"aoe":1,"auto":false,"elem":"ice","eff":"多头连续撕咬3次"},{"name":"绝对零度极寒龙息","role":"control","type":"吐息/范围冰冻","attr":"体质","hit":14,"dice":"4d10+8","cost":{"MP":20},"hits":1,"aoe":2,"auto":true,"elem":"ice","eff":"喷吐绝对零度极寒龙息覆盖多目标并冻结"},{"name":"霜血狂澜","role":"attack","type":"范围/钝击","attr":"力量","hit":14,"dice":"4d8+6","cost":{"SP":12},"hits":1,"aoe":2,"auto":false,"elem":"ice","eff":"巨尾横扫寒冰碎裂"}],"abilities":["不灭共命：多条蛇首未被同一击同时斩杀时触发再生重生（史诗级越阶击败普通传说）","极寒鳞甲：物理防御极高，受物理伤害减免25%，每轮急速再生25HP"],"ougis":["九首共鸣·永冻挽歌"],"powers":[],"mechanics":["不灭共命：多条蛇首未被单次高爆发(≥80伤)或本轮高频齐斩(≥4次受击)同时斩杀时，触发机制重生恢复50%HP（至多3次）"],"laws":[],"specialRules":[{"tier":"mechanic","name":"不灭共命·九首重生","effectType":"cond_revive","value":80,"value2":4,"maxTriggers":3,"desc":"HP归零时若未达成单次致命伤害≥80或本轮累计受击≥4次，则触发九首机制重生恢复50%HP（最多3次）；达标则直接破除机制斩杀"},{"tier":"mechanic","name":"极寒龙鳞减伤","effectType":"dmg_reduce","value":25,"value2":0,"desc":"极寒龙鳞减免25%外来伤害"},{"tier":"mechanic","name":"深渊巨兽霸体","effectType":"control_immune","value":1,"value2":0,"desc":"多首协同免疫常规单点硬控"},{"tier":"mechanic","name":"绝对零度寒域","effectType":"true_dmg_aura","value":10,"value2":0,"desc":"每轮初令敌方全员受10点极寒真伤"}]},{"id":"lab_k_statue","name":"守钟石像（沉钟回廊）","group":"迷宫BOSS","sideHint":"enemy","race":"古代构装体","title":"沉钟回廊 守关精英石像","faction":"卡兰蒂亚·沉钟回廊","rank":"精英","lv":10,"hp":135,"mp":60,"sp":100,"def":18,"init":1,"regen":0,"hasCanonicalStats":true,"tactic":"tank","attrs":{"力量":19,"敏捷":10,"体质":20,"智力":10,"感知":12,"魅力":8},"attacks":[{"name":"巨钟石锤重击","role":"attack","type":"近战/钝击","attr":"力量","hit":8,"dice":"2d10+5","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"earth","eff":"沉重石锤碾压"},{"name":"石像守御壁垒","role":"defend","type":"防御/反击","attr":"体质","hit":0,"dice":"2d8+10","cost":{"SP":6},"hits":1,"aoe":1,"auto":true,"elem":"earth","eff":"石化硬化防御+4并嘲讽"}],"abilities":["石构坚躯：减免15%物理伤害，免疫流血与毒素"],"ougis":[],"powers":[],"mechanics":[],"laws":[],"specialRules":[{"tier":"mechanic","name":"石构坚躯","effectType":"dmg_reduce","value":15,"value2":0,"desc":"古代花岗岩躯壳减伤15%"}]}],"equipments":[{"id":"wp_iron","slot":"武器","name":"精钢长剑","tier":"普通","desc":"攻击命中+1，基础伤害+2","bonus":{"hit":1,"flatDmg":2}},{"id":"wp_flame","slot":"武器","name":"赤焰魔导剑","tier":"精良","desc":"力量+2、智力+2、命中+2、附加1d6火焰伤害","bonus":{"力量":2,"智力":2,"hit":2,"extraDice":"1d6","elem":"fire"}},{"id":"wp_windbow","slot":"武器","name":"远风紫杉长弓","tier":"稀有","desc":"敏捷+3、先攻+2、命中+3、暴击阈值降至19","bonus":{"敏捷":3,"init":2,"hit":3,"critMin":19,"elem":"wind"}},{"id":"wp_mithril_axe","slot":"武器","name":"多尔海姆秘银战斧","tier":"稀有","desc":"力量+4、体质+2、命中+2、附加1d8重击伤害","bonus":{"力量":4,"体质":2,"hit":2,"extraDice":"1d8","elem":"phys"}},{"id":"wp_clockstaff","slot":"武器","name":"时钟塔星辉法杖","tier":"史诗","desc":"智力+4、MP+40、命中+3、附加2d6奥术伤害","bonus":{"智力":4,"mp":40,"hit":3,"extraDice":"2d6","elem":"thunder"}},{"id":"wp_holyspear","slot":"武器","name":"圣光教廷·晨曦圣枪","tier":"史诗","desc":"感知+4、力量+2、命中+3、附加2d6光耀伤害","bonus":{"感知":4,"力量":2,"hit":3,"extraDice":"2d6","elem":"holy"}},{"id":"wp_relic_blade","slot":"武器","name":"先民遗迹·断界魔剑","tier":"传说","desc":"力量+4、敏捷+4、命中+4、暴击19-20、附加2d8力场","bonus":{"力量":4,"敏捷":4,"hit":4,"critMin":19,"extraDice":"2d8","elem":"dark"}},{"id":"ar_leather","slot":"护甲","name":"游侠疾风皮甲","tier":"普通","desc":"防御+2、敏捷+1、先攻+1","bonus":{"def":2,"敏捷":1,"init":1}},{"id":"ar_scale","slot":"护甲","name":"帝国赤钢链甲","tier":"精良","desc":"防御+3、HP+20","bonus":{"def":3,"hp":20}},{"id":"ar_dwarf_plate","slot":"护甲","name":"大锻炉精金板甲","tier":"稀有","desc":"防御+5、体质+2、HP+35","bonus":{"def":5,"体质":2,"hp":35}},{"id":"ar_mage_robe","slot":"护甲","name":"阿尔卡纳织魔长袍","tier":"稀有","desc":"防御+2、智力+2、MP+35","bonus":{"def":2,"智力":2,"mp":35}},{"id":"ar_dragon_mail","slot":"护甲","name":"霜龙鳞片重铠","tier":"史诗","desc":"防御+6、HP+55、每轮再生5HP","bonus":{"def":6,"hp":55,"regen":5}},{"id":"ac_ring_vigor","slot":"饰品","name":"生命翡翠指环","tier":"精良","desc":"HP+25、每轮再生4HP","bonus":{"hp":25,"regen":4}},{"id":"ac_amulet_haste","slot":"饰品","name":"翼民疾风护符","tier":"稀有","desc":"敏捷+2、先攻+4、防御+1","bonus":{"敏捷":2,"init":4,"def":1}},{"id":"ac_gear_core","slot":"饰品","name":"齿轮先知残响核心","tier":"史诗","desc":"智力+3、感知+3、MP+30、SP+30","bonus":{"智力":3,"感知":3,"mp":30,"sp":30}},{"id":"ac_saint_cross","slot":"饰品","name":"初代圣女祈愿圣徽","tier":"传说","desc":"感知+4、防御+2、HP+40、每轮再生8HP","bonus":{"感知":4,"def":2,"hp":40,"regen":8}}],"skills":[{"id":"sk_slash","name":"重刃斩击","type":"普攻/物理","attr":"力量","hit":3,"dice":"1d10+4","cost":{},"hits":1,"aoe":1,"auto":false,"elem":"phys","eff":"无消耗稳健斩击"},{"id":"sk_double_cut","name":"魔刃·双重切割","type":"武技","attr":"力量","hit":5,"dice":"2d8+5","cost":{"SP":6},"hits":2,"aoe":1,"auto":false,"elem":"phys","eff":"消耗6SP，连续两次斩击"},{"id":"sk_whirlwind","name":"狂战旋风斩","type":"武技/群体","attr":"力量","hit":4,"dice":"2d10+5","cost":{"SP":8},"hits":1,"aoe":2,"auto":false,"elem":"phys","eff":"消耗8SP，横扫多名敌人"},{"id":"sk_triple_arrow","name":"裂空三连矢","type":"武技/远程","attr":"敏捷","hit":6,"dice":"2d6+4","cost":{"SP":6},"hits":3,"aoe":1,"auto":false,"elem":"wind","eff":"消耗6SP，单轮射出三箭"},{"id":"sk_backstab","name":"暗影要害背刺","type":"武技/暴击","attr":"敏捷","hit":6,"dice":"3d8+6","cost":{"SP":7},"hits":1,"aoe":1,"auto":false,"critMin":18,"elem":"dark","eff":"消耗7SP，18-20即触发暴击"},{"id":"sk_fireball","name":"爆裂火球术","type":"火系魔法","attr":"智力","hit":5,"dice":"4d6+5","cost":{"MP":10},"hits":1,"aoe":2,"auto":true,"elem":"fire","eff":"消耗10MP，范围必中火焰爆破"},{"id":"sk_ice_lance","name":"极寒冰枪穿刺","type":"冰系魔法","attr":"智力","hit":6,"dice":"3d10+6","cost":{"MP":9},"hits":1,"aoe":1,"auto":false,"elem":"ice","eff":"消耗9MP，高单体冰霜穿刺"},{"id":"sk_chain_lightning","name":"苍穹连锁闪电","type":"雷系魔法","attr":"智力","hit":6,"dice":"3d8+5","cost":{"MP":12},"hits":1,"aoe":3,"auto":false,"elem":"thunder","eff":"消耗12MP，弹射最多3个目标"},{"id":"sk_earth_spike","name":"地脉岩刺囚笼","type":"土系魔法","attr":"智力","hit":5,"dice":"3d8+4","cost":{"MP":8},"hits":1,"aoe":2,"auto":false,"elem":"earth","eff":"消耗8MP，岩刺贯穿地面目标"},{"id":"sk_holy_smite","name":"圣光审判射线","type":"圣光神术","attr":"感知","hit":6,"dice":"3d8+6","cost":{"MP":8},"hits":1,"aoe":1,"auto":false,"elem":"holy","eff":"消耗8MP，神圣光耀精准惩戒"},{"id":"sk_holy_heal","name":"圣光群体愈合","type":"治疗神术","attr":"感知","hit":0,"dice":"3d8+6","cost":{"MP":10},"hits":1,"aoe":2,"auto":true,"elem":"holy","isHeal":true,"healDice":"3d8+6","eff":"消耗10MP，治疗友方残血目标"},{"id":"sk_necro_drain","name":"深渊死蚀射线","type":"暗能/死灵","attr":"智力","hit":5,"dice":"3d8+5","cost":{"MP":9},"hits":1,"aoe":1,"auto":false,"elem":"dark","eff":"消耗9MP，死蚀侵蚀目标生机"},{"id":"sk_dragon_breath","name":"龙裔寒霜吐息","type":"血脉吐息","attr":"体质","hit":6,"dice":"5d8+6","cost":{"SP":12},"hits":1,"aoe":2,"auto":true,"elem":"ice","eff":"消耗12SP，大范围必中霜息"},{"id":"sk_ult_flame","name":"✦奥义·炎风终焉斩","type":"史诗奥义","attr":"力量","hit":8,"dice":"6d10+10","cost":{"SP":18,"MP":18},"hits":1,"aoe":1,"auto":false,"critMin":19,"elem":"fire","isUltimate":true,"eff":"消耗18SP+18MP，魔剑士爆发绝杀"},{"id":"sk_ult_starfall","name":"✦奥义·星辉陨灭","type":"史诗奥义","attr":"智力","hit":8,"dice":"7d8+12","cost":{"MP":30},"hits":1,"aoe":3,"auto":true,"elem":"holy","isUltimate":true,"eff":"消耗30MP，星辰坠落覆盖全场"}]};
  root.__ISERIA_PVE_DB__ = DB;
  try { if (window.parent && window.parent !== window) window.parent.__ISERIA_PVE_DB__ = DB; } catch (_e) {}
})(typeof window !== 'undefined' ? window : globalThis);

;// @ts-nocheck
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