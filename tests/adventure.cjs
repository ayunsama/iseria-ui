const {chromium}=require('playwright-core'), fs=require('fs'), path=require('path');
const local=process.argv[2]?.endsWith('.html');
const dir=path.resolve(process.argv[2]||'adventure');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH||undefined});
let fails=0;
function check(label,pass,value){if(!pass)fails++;console.log(pass?'PASS':'FAIL',label,JSON.stringify(value??'' ).slice(0,145))}
try{
for(const width of [1280,390]){
console.log('Width',width)
const p=await browser.newPage({viewport:{width,height:850}});p.setDefaultTimeout(4000);
let errors=[];
p.on('pageerror',e=>errors.push(e.stack.slice(0,200)))
p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errors.push(m.text().slice(0,180))});
await p.route('**/*',r=>{
 const u=new URL(r.request().url());
 if(local && u.protocol==='file:') return r.continue();
 const f=path.resolve(dir,'.'+(u.pathname==='/'?'/index.html':decodeURIComponent(u.pathname)));
 if (u.host!=='test.local'||!f.startsWith(dir+path.sep)||!fs.existsSync(f))return r.abort();
 return r.fulfill({path:f});
});
await p.goto(local?require('url').pathToFileURL(dir).href:'https://test.local/');await p.waitForFunction(()=>window.ST?.store?.state.initialized);
const assets=await p.evaluate(()=>ST.store.state.assets);check('载入世界书和预设',assets.worldbookEntries===369&&assets.preset,assets);
const card=await p.evaluate(async()=>{
 const s=ST.store,out={},book=s.state.lorebooks[0];
 const legacy=await (await fetch('data/iseria-worldbook.json')).json();
 const old=ST.importLorebook(legacy),copy=ST.importLorebook(legacy);
 out.migrate=ST.sameBuiltinBook(old,copy);copy.entries[0].content+='个人设定';out.custom=!ST.sameBuiltinBook(old,copy);
 const v=ST.initialStatData();v.主角.基础信息.姓名='云';
 v.主角.基础状态.职业信息={战士:{等级:1},云术师:{等级:1}};
 const news={'城门失守':{方向:'加剧',影响度:'大',后果:{类型:'据点易手',目标:'王城',新值:'北军'}}};
 v.世界.世界见闻={动态新闻:news};
 ST.applyCardRules(v,1);ST.applyCardRules(v,1);
 out.tension=v.$flags.紧张度.当前值===49&&v.$flags.紧张度大事记.length===1;
 out.jobs=Object.values(v.主角.基础状态.职业信息).every(j=>j.职业特性?.length>=2);
 news.城门失守.是否过期='是';ST.applyCardRules(v,2);
 out.sticky=v.$flags.紧张度.当前值===35&&v.$flags.世界状态.势力控制.王城==='北军';
 out.roster=APP.D.HEROES.length===17;
 const pre=ST.initialStatData();pre.世界.前传开启=true;pre.世界.日期='圣光历880年1月1日';
 pre.英灵={名称:'梅贝尔',残响之力:91,状态:'苏醒'};ST.applyCardRules(pre,1);
 const scoped=ST.cardBookForTurn(book,pre);
 out.pre=!pre.$flags.世界状态&&scoped.entries.some(e=>e.comment.startsWith('角色/前传'))&&!ST.cardBookForTurn(book,v).entries.some(e=>e.comment.startsWith('角色/前传'));
 const ctx=()=>ST.assemblePrompt({preset:{settings:{}},userInput:'拔剑攻击',history:[],lorebooks:[scoped],extraVariables:pre,agentMode:true}).systemPrompt;
 const prompt=ctx();
 out.era=prompt.includes('前传历史剧本')&&prompt.includes('混沌箱庭');
 out.intent=prompt.includes('战斗协议')&&prompt.includes('NPC角色/敌人输出规则');
 pre.英灵.残响之力=90;out.echo=prompt.includes('残响满溢显化')&&!ctx().includes('残响满溢显化');
 out.templates=book.entries.filter(e=>!e.disable).every(e=>!ST.EJS.apply(e.content,v,'render').error);
 const bs=v.主角.基础状态;bs.HP={当前:40,最大:40};bs.MP={当前:8,最大:8};
 const pool=ST.roundDice();pool.d20[0]=1;
 const miss=ST.resolveRound(v,'<thinking>@cost(主角,MP=5)</thinking><maintext>@roll(灰狼,力量,10) @dmg(灰狼,主角,5)</maintext>',pool,[]);
 out.miss=miss.text.includes('大失败')&&miss.next.主角.基础状态.HP.当前===40&&miss.next.主角.基础状态.MP.当前===8;
 const api=ST.clone(s.state.settings.api),agent=s.state.settings.agent,send=ST.sendStream;
 await s.createChat('卡片适配');await s.setChatVariables(v);
 Object.assign(s.state.settings.api,{apiKey:'mock',model:'mock'});s.state.settings.agent={enabled:false,compaction:'off',memory:'off',ledgerEnabled:false};
 ST.sendStream=async(r,a)=>{
  out.pool=a.messages.some(m=>m.content.includes('回合骰值表·后台'));
  a.onChunk('<content>前文<enemy_data>[名称|灰狼]</enemy_data>中段<战斗结算>@cost(主角, MP=2) @dmg(灰狼,主角,5)</战斗结算>后文</content>');
  a.onChunk('<检定结算>敏捷</检定结算><maintext>最后一段</maintext><UpdateVariable><JSONPatch>[{"op":"delta","path":"/主角/基础状态/MP/当前","value":-2}]</JSONPatch></UpdateVariable>');return {};
 };
 await s.sendGameMessage('战斗');TAVERN.paint();
 const stats=s.activeChat().variables.主角.基础状态;
 out.cost=stats.HP.当前===35&&stats.MP.当前===6;
 const node=document.querySelector('#tv-maintext');
 out.inline=/前文.*灰狼.*中段.*战斗结算.*后文.*最后一段/s.test(node.textContent)&&node.querySelectorAll('.gp').length===3&&!node.textContent.includes('@cost');
 await s.regenerateLast();out.retry=s.activeChat().variables.主角.基础状态.HP.当前===35;
 ST.sendStream=send;s.state.settings.api=api;s.state.settings.agent=agent;await s.createChat('重置卡片测试');
 return out;
});
for(const [key,label] of Object.entries({migrate:'匹配旧版内置书',custom:'保留个人世界书',tension:'新闻只结算一次',jobs:'职业特性初始化',sticky:'新闻过期保留据点归属',roster:'十七位英灵',pre:'前传隔离',era:'前传时钟与混沌英灵',intent:'首轮战斗补齐协议',echo:'残响觉醒阈值',templates:'启用的模板均可渲染',miss:'未命中不扣血且忽略思考区',pool:'共享骰池',cost:'脚本与补丁只扣一次',inline:'跨段战报原位显示',retry:'战斗重生成不重复扣血'}))check(label,card[key]===true);
const growth=await p.evaluate(async()=>{
 const s=ST.store,get=()=>s.activeChat(),v=ST.initialStatData(),a=v.主角;
 a.基础信息.姓名='回归旅人';a.基础状态.总等级=2;
 a.基础状态.职业信息={战士:{等级:1,技能点:99}};a.基础状态.待分配职业等级=1;
 a.基础属性.未分配点数=1;a.基础属性.力量=10;
 v.世界.恢复={类型:'短休'};v.代号='001';v.标记=false;v.空值=null;
 await s.setChatVariables(v);
 const click=q=>{const e=document.querySelector(q);if(!e) throw Error(q);e.click()};
 const settle=()=>new Promise(resolve=>setTimeout(resolve,120));
 TAVERN.openVariables();click('#var-save');await settle();
 const typed=get().variables.代号==='001'&&get().variables.标记===false&&get().variables.空值===null;
 APP.switchView('skills');APP.renderSkills();
 const tiers=APP.D.PROFESSIONS.战士.tiers, node=tiers[0].nodes[0];
 click('#skill-tree .skill-node');click('#skill-learn');await settle();
 const saved=(await ST.getChats()).find(c=>c.id===get().id).variables.主角;
 const skill=!!saved.资产与能力.角色技能[node.name]&&saved.基础状态.职业信息.战士.技能点===99-Number(node.cost);
 const oldPoints=get().variables.主角.基础状态.职业信息.战士.技能点;
 [...document.querySelectorAll('#skill-tree .skill-node')].at(-1).click();
 document.querySelector('#skill-learn')?.click();await settle();APP.closeModal();
 const gate=get().variables.主角.基础状态.职业信息.战士.技能点===oldPoints;
 APP.switchView('character');APP.renderCharacter();
 click('#btn-job-levelup');await settle();
 const bs=get().variables.主角.基础状态;
 const level=bs.待分配职业等级===0&&bs.职业信息.战士.等级===2;
 const rest=get().variables.世界.恢复.类型==='短休';
 const before=JSON.stringify(get()),save=ST.saveChat;
 ST.saveChat=async()=>{throw Error('模拟存储失败')};
 click('#btn-char-allocate');click('[data-attr="力量"]');await settle();
 ST.saveChat=save;APP.closeModal();
 const rollback=JSON.stringify(get())===before&&APP.D.HERO_PC.freePoints===1;
 const expected=get(),edit=ST.clone(expected.variables);edit.代号='新';
 await s.setChatVariables(edit);await s.setChatVariables(expected.variables,expected);
 const stale=get().variables.代号==='新';
 s.state.isSending=true;await s.setChatVariables(v);s.state.isSending=false;
 const busy=get().variables.代号==='新';
 await s.createChat('隔离后续用例');APP.switchView('tavern');
 return {typed,skill,gate,rest,level,rollback,stale,busy};
});
for(const [key,label] of Object.entries({typed:'变量保留类型和前导零',skill:'技能与扣点同时落库',gate:'职业等级门槛',rest:'手动升级不提前休息',level:'职业升一级仅扣一点',rollback:'存储失败不消耗属性点',stale:'过期面板不覆盖新数据',busy:'生成期间不写入角色修改'}))check(label,growth[key]);

const combat = await p.evaluate(async()=>{
  const s=ST.store, result={}, active=()=>s.activeChat();
  const savedAPI=ST.clone(s.state.settings.api), savedAgent=s.state.settings.agent;
  const send=ST.sendStream;
  const parse=hp=>ST.enemyFromData('[名称|灰狼]\n[HP|'+hp+']');
  result.missing=parse('未知|50').hp===null;
  result.slash=parse('12/50').hp===12&&parse('12/50').hpMax===50;
  result.bounds=parse('-5|50').hp===0&&parse('80|50').hp===50;
  let vars=ST.initialStatData(), pc=vars.主角;
  pc.基础信息.姓名='云';pc.基础状态.HP={当前:30,最大:30};
  pc.资产与能力.角色技能={'试炼术':{等级:1}};
  await s.setChatVariables(vars);
  Object.assign(s.state.settings.api,{apiKey:'mock',model:'mock'});
  s.state.settings.agent={enabled:false,compaction:'off',memory:'off',ledgerEnabled:false};
  let reply='';
  ST.sendStream=async(router,a)=>{a.onChunk(reply);return {}};
  const turn=async(text,retry=false)=>{
    reply='<maintext>剧情</maintext>'+text;
    if(retry)await s.regenerateLast();else await s.sendGameMessage('继续');
    TAVERN.paint();
  };
  const battle=(hp,damage)=>'<战斗结算>遭遇战：灰狼\n先攻：灰狼=14 | 云=12</战斗结算><enemy_data>[名称|灰狼]\n[HP|'+hp+'|50]</enemy_data><enemy_data>[名称|白狼]\n[HP|7|10]</enemy_data><UpdateVariable><JSONPatch>[{"op":"delta","path":"/主角/基础状态/HP/当前","value":'+damage+'}]</JSONPatch></UpdateVariable>';
  const lines=()=>document.querySelectorAll('#battle-log .settle').length;
  const hp=()=>active().variables.主角.基础状态.HP.当前;
  const label=()=>document.querySelector('.enemy-hp-lbl')?.textContent||'';
  const round=()=>document.querySelector('#combat-order .order-round')?.textContent||'';
  await turn(battle(45,-6));
  result.damage=hp()===24&&APP.D.HERO_PC.vitals.hp[0]===24;
  result.multi=document.querySelector('#combat-order').textContent.includes('白狼');
  const first=active().messages.at(-1).id;
  await turn(battle(33,-3));await turn(battle(25,-2),true);
  result.reroll=lines()===2&&round().includes('2')&&hp()===22&&label().includes('25 / 50');
  await s.rollbackTo(first);TAVERN.paint();
  result.rewind=lines()===1&&round().includes('1')&&label().includes('45 / 50')&&hp()===24;
  const input=document.querySelector('#tv-input');
  input.value='先观察';document.querySelector('#act-0').click();
  result.action=input.value.includes('试炼术')&&input.value.includes('先观察')&&hp()===24&&document.querySelectorAll('#battle-log .dmg').length===0;
  input.value='';APP.switchView('combat');document.querySelector('#btn-combat-end').click();
  document.querySelector('#confirm-ok')?.click();
  result.end=input.value.includes('结束战斗')&&hp()===24;input.value='';
  await turn(battle(0,-40));result.zero=hp()===0&&!!active().variables.主角.基础状态.自身状态.昏迷&&label().includes('0 / 50');
  await turn('<UpdateVariable><JSONPatch>[{"op":"delta","path":"/主角/基础状态/HP/当前","value":5}]</JSONPatch></UpdateVariable>');
  result.recover=hp()===5&&!active().variables.主角.基础状态.自身状态.昏迷;
  result.clear=!lines()&&!label();
  await turn('<enemy_data>[名称|奥姆尼斯]\n[HP|87|150]</enemy_data><战斗结算>魔王 阶段二</战斗结算>');
  result.boss=label().includes('87 / 150');
  const id=active().id;
  await s.createChat('空白');TAVERN.paint();s.selectChat(id);TAVERN.paint();
  result.resume=label().includes('87 / 150')&&lines()===1&&round().includes('1');
  const actor=ST.initialStatData().主角;
  actor.基础状态.HP={当前:'7',最大:-1};ST.RULES.clampVitals(actor,[]);
  result.invalid=actor.基础状态.HP.最大===0&&actor.基础状态.HP.当前===0;
  s.state.settings.api=savedAPI;s.state.settings.agent=savedAgent;ST.sendStream=send;
  await s.createChat('后续检查');APP.switchView('tavern');
  return result;
});
for(const [key,name] of Object.entries({missing:'未知血量不判零',slash:'斜线血量',bounds:'敌方血量边界',damage:'真实回合扣血',multi:'多名敌方登场',reroll:'重生成替换战报',rewind:'战斗回档',action:'技能保留草稿不虚报伤害',end:'结束请求不虚发奖励',zero:'零血与昏迷',recover:'治疗恢复',clear:'普通剧情清除战场',boss:'魔王实际血量',resume:'切换旅途恢复战场',invalid:'负上限归零'}))check(name,combat[key]);

const extra=await p.evaluate(async()=>{
 const s=ST.store,click=q=>document.querySelector(q).click();
 APP.switchView('combat');click('#btn-demon-preview');
 click('.phase-pip[data-phase="2"]');
 const preview=document.querySelector('#act-0').disabled;
 click('#btn-combat-end');
 const exit=!!document.querySelector('#btn-demon-preview')&&!document.querySelector('#confirm-ok');
 Object.assign(s.state.settings.api,{apiKey:'mock',model:'mock'});
 s.state.settings.agent={enabled:false,compaction:'off',memory:'off',ledgerEnabled:false};
 let reply='<战斗结算>魔王 阶段一</战斗结算><战斗结算>风暴将至</战斗结算>';
 ST.sendStream=async(router,a)=>{a.onChunk(reply);return {}};
 const sent=await s.sendGameMessage('观察');TAVERN.paint();
 const log=document.querySelector('#battle-log').textContent;
 const missing=!!document.querySelector('.enemy-hp-lbl')?.textContent.includes('未提供');
 const blocked=!!document.querySelector('.phase-pip')?.disabled;
 reply='<maintext>继续</maintext><战斗结算>敌人：虚影</战斗结算><enemy_data>[名称｜虚影]\n[HP｜5／25]</enemy_data>';
 await s.sendGameMessage('再观察');TAVERN.paint();
 const changed=document.querySelector('.enemy-hp-lbl')?.textContent.includes('5 / 25');
 APP.saveNow();
 return {preview,exit,combined:sent&&log.includes('魔王')&&log.includes('风暴将至'),missing,blocked,changed};
});
for(const [k,label] of Object.entries({preview:'预览禁用实战行动',exit:'退出预览不结算',combined:'纯战报多段合并',missing:'魔王未知血量不显示预设满血',blocked:'实战阶段不能被预览改写',changed:'全角敌情与转场'}))check(label,extra[k]);
await p.reload();await p.waitForFunction(()=>ST.store.state.initialized);
check('刷新不追加战报并恢复轮次',await p.evaluate(()=>document.querySelectorAll('#battle-log .settle').length===2&&document.querySelector('#combat-order .order-round')?.textContent.includes('2')&&document.querySelector('.enemy-hp-lbl')?.textContent.includes('5 / 25')));
await p.evaluate(async()=>{await ST.store.createChat('后续检查');APP.switchView('tavern')});

const divine=await p.evaluate(async()=>{
 const s=ST.store, pc=()=>s.activeChat().variables.主角, out={};
 const v=ST.initialStatData(), a=v.主角, b=a.基础状态;
 a.基础信息.姓名='旅人';a.基础信息.信仰='索利昂';
 b.职业信息={神官:{等级:1,技能点:3}};b.总等级=2;b.待分配职业等级=1;
 b.信仰之池={当前:15,最大:20};b.MP={当前:12,最大:20};a.基础属性.感知=20;
 v.英灵={名称:'雷恩',契约度:73,残响之力:8,状态:'缔结'};
 a.资产与能力.神术栏={疗愈:{等级:1,消耗:7},祝福:{消耗信仰:'3~4'},祈愿:{消耗MP:6}};
 a.资产与能力.奥义={星辉:{描述:'星光照耀',消耗MP:14},月光:'照亮道路'};
 const set=async value=>{await s.setChatVariables(value);TAVERN.paint()};
 await set(v);
 const click=q=>document.querySelector(q)?.click(),wait=()=>new Promise(r=>setTimeout(r,150));
 out.bond=APP.D.HERO_PC.spiritBond===73;
 out.card=document.querySelector('#hero-rain .hero-bond-chip').textContent.includes('73');
 const catalog=JSON.stringify(APP.D.HEROES);
 click('#hero-rain');click('#hero-resonate');await wait();
 const spirit=s.activeChat().variables.英灵;
 out.saved=spirit.契约度===77&&spirit.残响之力===14;
 out.immutable=JSON.stringify(APP.D.HEROES)===catalog;
 click('#hero-iris');out.unbound=!document.querySelector('#hero-resonate')||document.querySelector('#hero-resonate').disabled;APP.closeModal();
 const spells=APP.D.HERO_PC.divines;
 out.cost=spells.疗愈.消耗===7&&spells.祝福.消耗===4&&spells.祈愿.消耗===6;
 click('[data-spell="疗愈"]');await wait();
 out.cast=pc().基础状态.信仰之池.当前===8&&pc().基础状态.MP.当前===12;
 const grown=ST.spendJobPoint(v,'神官').主角.基础状态;
 out.growth=grown.信仰之池.最大===grown.MP.最大&&grown.信仰之池.当前===15;
 const custom=ST.clone(v);custom.主角.基础状态.信仰之池.最大=33;
 out.custom=ST.spendJobPoint(custom,'神官').主角.基础状态.信仰之池.最大===33;
 out.bad=!ST.faithSpend(ST.clone(v),-2)&&!ST.faithSpend(ST.clone(v),'未知');
 const arts=document.querySelector('#skill-arts-list').textContent;
 out.arts=arts.includes('星光照耀')&&arts.includes('照亮道路')&&arts.includes('传说一击')&&!arts.includes('[object Object]');
 APP.showCombatTag('战斗：试炼','[名称|试炼]\n[HP|5|5]');
 const input=document.querySelector('#tv-input');input.value='';
 const choose=()=>document.querySelector('#action-bar button:last-child').click();
 choose();out.low=!!document.querySelector('[data-ult-choice="0"]:disabled')&&!input.value;
 click('[data-ult-choice="1"]');out.choose=input.value.includes('月光')&&pc().基础状态.MP.当前===12;
 input.value='';APP.closeModal();
 const none=ST.clone(v);none.英灵={名称:'无'};none.主角.资产与能力.奥义={};await set(none);
 out.clear=!APP.pickUlt()&&!APP.D.HERO_PC.spiritBond&&!APP.D.HERO_PC.resonance;
 await s.createChat('重置');APP.switchView('tavern');return out
});
for(const [k,n] of Object.entries({bond:'契约度回读',card:'图鉴跟随存档',saved:'共鸣写入当前角色',immutable:'图鉴模板不被修改',unbound:'未契约不共鸣',cost:'神术消耗兼容',cast:'施术仅扣信仰',growth:'神官升级同步池上限',custom:'自定义池上限保留',bad:'拒绝无效消耗',arts:'自身与英灵奥义共存',low:'不足时阻止奥义',choose:'选择第二奥义不预扣',clear:'解契清除残响'}))check(n,divine[k]);

const hall=await p.evaluate(async()=>{
 const s=ST.store;
 APP.switchView('settings');
 document.querySelector('#dlc-ifend').click();
 document.querySelector('#dlc-prequel').click();
 document.querySelector('#dlc-underground').click();
 Object.assign(APP.S.hall,{name:'晓光',cls:'cleric',clsCustom:'',faith:'索利昂',hero:'rain',starterPicks:['旧职业遗留'],totalLevel:1,jobLevel:1,race:''});
 APP.openHall();
 const pick=document.querySelector('[data-kind="pick-skill"][data-id="治愈之光"]');
 if(!pick)return {};
 pick.click();document.querySelector('#btn-hall-start').click();
 await new Promise(r=>setTimeout(r,350));
 const v=s.activeChat().variables,ac=v.主角.资产与能力;
 return {spell:!!ac.神术栏.治愈之光&&!ac.角色技能.治愈之光,stale:!ac.角色技能.旧职业遗留,points:v.主角.基础状态.职业信息.神官?.技能点===3,hero:v.英灵.契约度===62};
});
for(const [key,label] of Object.entries({spell:'创建神术正确归栏',stale:'转职丢弃旧候选',points:'创建扣点一致',hero:'初始契约度入库'}))check(label,hall[key]);
await p.reload();await p.waitForFunction(()=>ST.store.state.initialized);
check('前传创建与刷新后纪元互斥',await p.evaluate(()=>{const v=ST.store.activeChat().variables;return v.世界.前传开启&&!v.终焉纪元IF线&&v.世界.日期==='圣光历880年1月1日'}));
check('地下国度随旅途保留',await p.evaluate(()=>{const s=ST.store;return ST.cardBookForTurn(s.state.lorebooks[0],s.activeChat().variables).entries.some(e=>e.comment==='[DLC]地下国度/总纲'&&!e.disable)}));
check('刷新后保留契约与神术',await p.evaluate(()=>APP.D.HERO_PC.spiritBond===62&&!!APP.D.HERO_PC.divines.治愈之光));
await p.evaluate(async()=>{await ST.store.createChat('后续检查');APP.switchView('tavern')});

const econ=await p.evaluate(async()=>{
 const date=m=>'圣光历1497年'+m+'月', out={}, s=ST.store;
 function seed(){
  const v=ST.initialStatData();
  v.主角.基础信息.姓名='云';v.主角.资产与能力.货币=100;
  v.世界.日期=date(1);v.世界.追踪记录={F1:{类型:'原流水',金额:1}};
  v.家族={公账:0,成员:{}};
  v.产业={农庄:{上次结算:date(1),每期收益:11,结算周期:'每季度'}};
  return v;
 }
 function advance(v,m){
  const next=ST.clone(v);next.世界.日期=date(m);
  return ST.runTurnRules(v,next).vars;
 }
 const purse=v=>v.主角.资产与能力.货币, sum=v=>purse(v)+v.家族.公账;
 let v=advance(seed(),5);
 out.history=v.世界.追踪记录.F1?.类型==='原流水';
 out.anchor=v.产业.农庄.上次结算===date(4);
 v=advance(v,7);out.quarter=sum(v)===122;
 out.same=sum(advance(v,7))===sum(v);
 out.invalid=sum(advance(seed(),13))===100;
 v=seed();v.产业.农庄.结算周期='每月';v.产业.农庄.每期收益=2;
 const fast=advance(v,6), slow=[2,3,4,5,6].reduce(advance,v);
 out.split=fast.家族.公账===slow.家族.公账&&purse(fast)===purse(slow);
 const plan=x=>x.家族.成员.小云.培养计划;
 v=seed();v.产业={};v.家族.公账=5;
 v.家族.成员.小云={世代:'子辈',培养计划:{每期投入:10,成长进度:0,上次结算:date(1)}};
 const trained=advance(v,2);
 out.fund=trained.家族.公账===0&&purse(trained)===95;
 out.training=Object.values(trained.世界.追踪记录).some(f=>f.类型==='家族培养'&&f.金额===-10);
 const mixed=seed();mixed.主角.资产与能力.货币=0;mixed.家族.成员=ST.clone(v.家族.成员);
 const jump=advance(mixed,5),step=[2,3,4,5].reduce(advance,mixed);
 out.order=sum(jump)===0&&purse(jump)===purse(step)&&sum(jump)===sum(step)&&plan(jump).成长进度===plan(step).成长进度;
 plan(v).每期投入=-10;
 v.世界.日期=date(2);out.negative=ST.settleFamily(v,[]).paid===0;
 const forged=ST.clone(trained);plan(forged).成长进度=97;plan(forged).上次结算=date(12);
 out.managed=plan(ST.runTurnRules(trained,forged).vars).成长进度===plan(trained).成长进度;
 const ui=seed();ui.家族.公账=4;await s.setChatVariables(ui);TAVERN.paint();APP.renderCharacter();
 const open=document.querySelector('[data-fund-add]');out.visible=!!open;
 if(open){
  open.click();document.querySelector('#fund-amt').value='35';document.querySelector('#fund-ok').click();
  await new Promise(r=>setTimeout(r,150));
  const current=s.activeChat().variables;
  out.transfer=sum(current)===104&&purse(current)===65&&current.家族.公账===39;
  out.flow=Object.values(current.世界.追踪记录).at(-1).金额===-35;
 }
 await s.createChat('跨季度重试');
 const priorSend=ST.sendStream, priorApi=ST.clone(s.state.settings.api), priorAgent=s.state.settings.agent;
 Object.assign(s.state.settings.api,{apiKey:'mock',model:'mock'});s.state.settings.agent={enabled:false,compaction:'off',memory:'off',ledgerEnabled:false};
 await s.setChatVariables(seed());
 ST.sendStream=async(router,a)=>{a.onChunk('<maintext>春去夏来。</maintext><UpdateVariable><JSONPatch>[{"op":"replace","path":"/世界/日期","value":"圣光历1497年4月1日"}]</JSONPatch></UpdateVariable>');return {}};
 await s.sendGameMessage('时光推进');const balance=()=>sum(s.activeChat().variables);const first=balance();await s.regenerateLast();
 out.retry=first===111&&balance()===111;
 const user=s.activeChat().messages.find(m=>m.role==='user');if(user)await s.rollbackTo(user.id);
 out.back=user&&balance()===100&&s.activeChat().variables.产业.农庄.上次结算===date(1);
 ST.sendStream=priorSend;s.state.settings.api=priorApi;s.state.settings.agent=priorAgent;
 await s.createChat('经济检查结束');APP.switchView('tavern');return out;
});
for(const [key,label] of Object.entries({order:'跳月时按月先入账再培养',retry:'跨季度重生成只入账一次',back:'回退恢复余额和周期',history:'旧流水不被覆盖',anchor:'季度保留余月',quarter:'跨季补算',same:'同月不重复',invalid:'忽略非法月份',split:'逐月与跨月分账一致',fund:'培养优先公账',training:'培养支出有流水',negative:'负投入不产生负支付',managed:'保护培养进度',visible:'无成员也能查看公账',transfer:'转账守恒',flow:'转账流水方向正确'}))check(label,econ[key]);

const chapters=await p.evaluate(async()=>{
 const s=ST.store, c=ST.chapters, all=c.catalog(c.activeBook()), out={};
 const vars=()=>s.activeChat().variables,tasks=()=>vars().主角.任务;
 const [zero,one,two]=all.map(e=>e.key);
 out.count=all.length===23&&all.every((x,i)=>x.index===i&&x.title!==x.key);
 const v=ST.initialStatData();v.主角.基础信息.姓名='秋';v.主角.任务.采药={状态:'进行中'};
 c.ensure(v,all);out.free=!v.主角.任务[zero]&&!c.prompt(v,all);
 for(const mode of ['前传开启','终焉纪元IF线']){
   const alt=ST.clone(v);alt.世界[mode]=true;alt.世界.历史任务开启=true;c.ensure(alt,all);
   out[mode]=!alt.主角.任务[zero]&&!c.prompt(alt,all);
 }
 let journey=ST.clone(v);journey.世界.历史任务开启=true;c.ensure(journey,all);
 out.sequence=true;
 for(const chapter of all){
   const draft=ST.clone(journey);
   if(!draft.主角.任务[chapter.key]||c.state(journey,all).current?.key!==chapter.key){out.sequence=false;break;}
   draft.主角.任务[chapter.key].状态='已完成';
   draft.主角.任务['当前主线·第二十三章']={状态:'进行中'};
   c.settle(journey,draft,all);journey=draft;
 }
 out.sequence=out.sequence&&c.state(journey,all).done.length===23&&!journey.主角.任务['当前主线·第二十三章'];
 const legacy=ST.clone(v);legacy.主角.任务[one]={状态:'已完成'};c.ensure(legacy,all);
 out.legacy=legacy.主角.任务[two]?.内容===all[2].title&&!legacy.主角.任务[zero];
 await s.createChat('章节检查');await s.setChatVariables(v);TAVERN.paint();
 APP.switchView('settings');document.getElementById('set-mainline').click();
 await new Promise(r=>setTimeout(r,150));
 out.start=tasks()[zero]?.状态==='进行中'&&!!tasks().采药;
 const prev=ST.sendStream,api=ST.clone(s.state.settings.api),agent=s.state.settings.agent;
 Object.assign(s.state.settings.api,{apiKey:'mock',model:'mock'});s.state.settings.agent={enabled:false,compaction:'off',memory:'off',ledgerEnabled:false};
 let prompt='';
 ST.sendStream=async(r,a)=>{
   prompt=a.messages.map(m=>m.content).join('\n');
   const ops=[{op:'replace',path:'/主角/任务/'+zero+'/状态',value:'已完成'},{op:'insert',path:'/主角/任务/'+two,value:{状态:'已完成'}}];
   a.onChunk('<maintext>试炼完成。</maintext><UpdateVariable><JSONPatch>'+JSON.stringify(ops)+'</JSONPatch></UpdateVariable>');return {};
 };
 await s.sendGameMessage('完成试炼');
 out.prompt=prompt.includes(all[0].title)&&!prompt.includes(all[1].title);
 out.step=tasks()[zero]?.状态==='已完成'&&tasks()[one]?.内容===all[1].title&&!tasks()[two]&&!!tasks().采药;
 APP.switchView('mainline');out.view=document.querySelector('#chapter-track').textContent.includes(all[1].title);
 await s.regenerateLast();out.retry=tasks()[one]?.状态==='进行中'&&!tasks()[two];
 const paused=ST.clone(vars());paused.世界.历史任务开启=false;
 const changed=ST.clone(paused);changed.主角.任务={};c.settle(paused,changed,all);
 out.pause=!c.prompt(changed,all)&&changed.主角.任务[one]?.状态==='进行中';
 const last=ST.clone(v);last.主角.任务[all.at(-1).key]={状态:'已完成'};c.ensure(last,all);
 out.end=c.state(last,all).finished&&!c.state(last,all).current&&!last.主角.任务[zero];
 await s.rollbackTo(s.activeChat().messages.find(m=>m.role==='user').id);
 out.back=tasks()[zero]?.状态==='进行中'&&!tasks()[one];
 ST.sendStream=prev;s.state.settings.api=api;s.state.settings.agent=agent;
 await s.createChat('章节检查结束');APP.switchView('tavern');return out;
});
for(const [key,label] of Object.entries({sequence:'全程逐章推进且禁止虚构续章',legacy:'旧档断章自动续接',count:'23章目录',free:'自由模式无章节',前传开启:'前传隔离正传任务',终焉纪元IF线:'终焉隔离正传任务',start:'设置开启序章',prompt:'只注入当前章节',step:'单回合防跳章并保留支线',view:'主线页同步下一章',retry:'重生成不越章',pause:'暂停保留记录',end:'终章不循环',back:'回档恢复当前章'}))check(label,chapters[key]===true);
const nav=await p.evaluate(()=>{
 let results=[]; for(const b of document.querySelectorAll('.rail-btn[data-view]')){b.click();results.push([b.dataset.view,document.querySelector('.view.is-active')?.dataset.view]);}
 APP.switchView('tavern');return results.filter(([a,b])=>a!==b)
});
check('导航',!nav.length,nav);
await p.fill('#tv-input','看看周围');await p.press('#tv-input','Enter');
check('未配置接口保留输入',await p.inputValue('#tv-input')==='看看周围');
let wire=await p.evaluate(async()=>{
 const results=[];
 for(const body of ['data: {"choices":[{"delta":{"content":"甲"}}]}\r\n\r\ndata: [DONE]\r\n\r\n','data:{"choices":[{"delta":{"content":"甲"}}]}\n\n','data: {"choices":[{"delta":{"content":"甲"}}]}',JSON.stringify({choices:[{message:{content:'甲'}}]})]){
  let out='';
  await ST.sendStream({call:async()=>({response:new Response(body,{headers:{'content-type':body[0]==='{'?'application/json':'text/event-stream'}})})},{onChunk:t=>out+=t});
  results.push(out);
 }
 return results
});
check('流式换行、紧凑格式、尾帧、普通 JSON',wire.every(x=>x==='甲'),wire);
const r=await p.evaluate(async()=>{
 const s=ST.store;const get=()=>s.activeChat();const out={};
 await s.startWithOpening('op1');
 const v=ST.clone(get().variables);v.主角.基础信息.姓名='洛恩';v.主角.资产与能力.物品栏={'苹果':{数量:1,品阶:'普通',物品大类:'一般物品'}};v.主角.资产与能力.货币=100;
 await s.setChatVariables(v);out.name=APP.D.HERO_PC.name;
 const empty=ST.clone(v);empty.主角.资产与能力.物品栏={};await s.setChatVariables(empty);out.inv=Object.keys(APP.D.HERO_PC.inventory);
 s.state.settings.agent={enabled:false,compaction:'off',memory:'off',ledgerEnabled:false};
 Object.assign(s.state.settings.api,{apiKey:'mock',model:'mock',baseUrl:'https://test.invalid'});
 let mode='ok',calls=0;
 ST.sendStream=async(router,a)=>{
   calls++;if(mode==='fail')throw Error('测试失败');
   if(mode==='cancel'){a.onChunk('<maintext>未完成');s.abortStream();return {}}
   if(mode==='empty')return {};
   a.onChunk('<maintext>完成一次交易。</maintext><UpdateVariable><JSONPatch>[{"op":"delta","path":"/主角/资产与能力/货币","value":10}]</JSONPatch></UpdateVariable>');return {}
 };
 const curr=()=>get().variables.主角.资产与能力.货币;
 await s.sendGameMessage('交易');out.cash=curr();out.first=get().messages.length;out.toast=s.state.toast?.message;
 await s.regenerateLast();out.after=curr();out.reroll=get().messages.length;
 let snap=JSON.stringify(get());
 mode='fail';await s.regenerateLast();out.safe=JSON.stringify(get())===snap;
 snap=JSON.stringify(get());mode='cancel';await s.sendGameMessage('停止');out.stop=JSON.stringify(get())===snap&&!s.state.isSending;
 snap=JSON.stringify(get());mode='empty';await s.sendGameMessage('空');out.empty=JSON.stringify(get())===snap&&!s.state.isSending;
 calls=0;mode='ok';await Promise.all([s.sendGameMessage('同一条'),s.sendGameMessage('同一条')]);out.calls=calls;
 const user=get().messages.find(m=>m.role==='user');await s.rollbackTo(user.id);out.rollback=curr();
 const previous=get().id;await s.createChat('第二局');out.reset=[APP.S.started,APP.D.HERO_PC.name,Object.keys(APP.D.HERO_PC.inventory).length];out.id=get().id;
 s.selectChat(previous);await Promise.resolve();out.back=APP.D.HERO_PC.name;out.previous=previous;
 s.selectChat(out.id);await Promise.resolve();return out
});
check('变量姓名同步',r.name==='洛恩',r.name);check('移除最后一件物品',!r.inv.length,r.inv);
check('正常生成',r.cash===110&&r.first===3,[r.cash,r.first,r.toast]);check('重生成不重复结算',r.after===110&&r.reroll===3,r.after);
check('重生成失败不丢档',r.safe);check('停止不提交半截回复',r.stop);check('拒绝空回复',r.empty);check('防重复发送',r.calls===1,r.calls);
check('用户楼层回退',r.rollback===100,r.rollback);check('新会话空白',!r.reset[0]&&!r.reset[1]&&!r.reset[2],r.reset);
check('切回原角色',r.back==='洛恩',r.back);
await p.reload();await p.waitForFunction(()=>ST.store.state.initialized);
check('刷新保留所选会话',await p.evaluate(()=>ST.store.activeChat().id)===r.id);
check('历史可回到其他会话',await p.evaluate(()=>{TAVERN.openHistory();return !!document.querySelector('[data-chat-select]')}));
if(await p.locator('[data-chat-select]').count()){
 await p.selectOption('[data-chat-select]',r.previous);
 check('通过历史切回角色',await p.evaluate(()=>APP.D.HERO_PC.name)==='洛恩');
 const branches=await p.evaluate(async()=>{
  const s=ST.store; const chat=s.activeChat(), before=JSON.stringify(chat);
  await s.regenerateLast();
  const safe=JSON.stringify(s.activeChat())===before;
  await s.branchFromMessage(chat.messages.at(-1).id);
  const b=s.activeChat();
  const val=b.variables.主角.资产与能力.货币;
  b.variables.主角.资产与能力.货币+=1;
  s.selectChat(chat.id);
  return [safe,b.id!==chat.id,val,JSON.stringify(s.activeChat())===before]
 });
 check('无接口重生成保留记录',branches[0]);check('分支回到指定楼层且独立',branches[1]&&branches[2]===100&&branches[3],branches);
 await p.evaluate(async()=>{
  let v=ST.clone(ST.store.activeChat().variables);
  v.主角.资产与能力.物品栏={'测试帽':{物品大类:'防具',装备位:'头部',数量:1,品阶:'普通'}};
  v.主角.资产与能力.装备栏={};
  await ST.store.setChatVariables(v);APP.switchView("inventory")
 });
 const clickDom=async selector=>p.locator(selector).first().evaluate(b=>b.click());
 check('新物品不自动穿戴',await p.evaluate(()=>!APP.D.HERO_PC.equipped.头部));
 await clickDom('#item-grid .item-card');await clickDom('#item-use');
 await p.waitForFunction(()=>ST.store.activeChat().variables.主角.资产与能力.装备栏.头部?.物品名==='测试帽');
 await p.reload();await p.waitForFunction(()=>ST.store.state.initialized);
 check('穿戴刷新后保留',await p.evaluate(()=>APP.D.HERO_PC.equipped.头部)==='测试帽');
 await p.evaluate(()=>APP.switchView('inventory'));
 await clickDom('#item-grid .item-card');await clickDom('#item-unequip');
 await p.waitForFunction(()=>!ST.store.activeChat().variables.主角.资产与能力.装备栏.头部);
 await p.reload();await p.waitForFunction(()=>ST.store.state.initialized);
 check('卸下刷新后不复穿',await p.evaluate(()=>!APP.D.HERO_PC.equipped.头部));
 const stream=await p.evaluate(async()=>{
  const ctrl=new AbortController();let cancelled=false,aborted=false;
  const router=ST.createApiRouter({timeout:1500},{fetch:async()=>new Response(new ReadableStream({cancel(){cancelled=true}}))});
  const start=performance.now();
  const result=ST.sendStream(router,{signal:ctrl.signal,onChunk:()=>{}}).catch(()=>aborted=true);
  setTimeout(()=>ctrl.abort(),30);await result;
  let dur=performance.now()-start;
  let data='',encoder=new TextEncoder();
  const payload=encoder.encode('data: {"choices":[{"delta":{"content":"红"}}]}\r\n\r\ndata: {"choices":[{"delta":{"content":"茶"}}]}\n\ndata: [DONE]\n\n');
  await ST.sendStream({call:async()=>({response:new Response(new ReadableStream({start(c){for(let b of payload)c.enqueue(Uint8Array.of(b));c.close()}}))})},{onChunk:t=>data+=t});
  return [aborted,cancelled,dur,data]
 });
 check('停止能打断无响应的读取',stream[0]&&stream[1]&&stream[2]<1200,stream);
 check('跨字节中文流',stream[3]==='红茶');
 await p.evaluate(()=>{APP.switchView('tavern');Object.assign(ST.store.state.settings.api,{apiKey:'mock'});ST.store.state.settings.agent={enabled:false,compaction:'off',memory:'off',ledgerEnabled:false}; ST.sendStream=async()=>{throw Error('模拟断线')}});
 await p.fill('#tv-input','探索');await p.press('#tv-input','Enter');await p.waitForFunction(()=>!ST.store.state.isSending);
 check('接口失败恢复草稿',await p.inputValue('#tv-input')==='探索');
 const oldChat=await p.evaluate(()=>ST.store.activeChat().id);
 await p.evaluate(()=>{ST.store.state.settings.api.apiKey='';APP.openHall()});
 await p.fill('#hall-name','澄月');await clickDom('#btn-hall-start');
 await p.waitForFunction(()=>document.querySelector('#tv-retry-opening'));
 check('创建新角色不覆盖原旅途',await p.evaluate(id=>ST.store.activeChat().id!==id && ST.store.state.chats.some(c=>c.id===id&&c.messages.length>0)&&ST.store.activeChat().variables.主角.基础信息.姓名==='澄月',oldChat));
 await p.reload();await p.waitForFunction(()=>ST.store.state.initialized);
 await p.evaluate(()=>{
  ST.store.state.settings.api.apiKey='mock';
  ST.store.state.settings.agent={enabled:false,compaction:'off',memory:'off',ledgerEnabled:false};
  ST.sendStream=async(router,a)=>{a.onChunk('<maintext>澄月启程。</maintext>');return {}}
 });
 await clickDom('#tv-retry-opening');
 await p.waitForFunction(()=>ST.store.activeChat().openingSent);
 check('未配置接口的自建角色可补开场',await p.evaluate(()=>ST.store.activeChat().messages.length===2&&APP.D.HERO_PC.name==='澄月'));
 const cancelled=await p.evaluate(async()=>{
  const s=ST.store, oldAgent=ST.createAgent;
  const before=JSON.stringify(s.activeChat());
  s.state.settings.agent={enabled:true,review:true,reviewEveryTurns:1,compaction:'off',memory:'off',ledgerEnabled:false};
  let stage='';
  ST.createAgent=()=>({prepareWorldInfo:async()=>({entries:[],headText:'',tailText:''}),reviewOutput:async()=>{stage='review';setTimeout(s.abortStream,10);await new Promise(r=>setTimeout(r,750));return {ok:true}}});
  const start=performance.now();await s.sendGameMessage('去集市');
  ST.createAgent=oldAgent; s.state.settings.agent.enabled=false;
  return [stage,performance.now()-start,before===JSON.stringify(s.activeChat()),!s.state.isSending]
 });
 check('审查中停止不入库并及时解锁',cancelled[0]==='review'&&cancelled[1]<650&&cancelled[2]&&cancelled[3],cancelled);
 const exported=await p.evaluate(async()=>{
  window.testBackup=await ST.exportAllData(); ST.importJsonFile=async()=>window.testBackup;
  const v=ST.clone(ST.store.activeChat().variables);v.主角.基础信息.姓名="临时";await ST.store.setChatVariables(v);
  TAVERN.openSettings();document.getElementById("set-import").click();await Promise.resolve();
  return [!!document.getElementById("tv-confirm-ok"),APP.D.HERO_PC.name]
 });
 check('导入前确认且尚未覆盖',exported[0]&&exported[1]==='临时',exported);
 await clickDom('#tv-confirm-ok');await p.waitForFunction(()=>APP.D.HERO_PC.name==='澄月');
 check('导出再导入恢复角色',await p.evaluate(()=>ST.store.activeChat().variables.主角.基础信息.姓名)==='澄月');
 await p.evaluate(()=>{ST.store.state.settings.api.apiKey='mock';ST.store.state.settings.agent={enabled:false,compaction:'off',memory:'off',ledgerEnabled:false}});
 const backupChecks=await p.evaluate(async()=>{
  const id=ST.store.activeChat().id;
  await ST.saveMemories([{id:"example",chatId:id,text:"约定"}]);
  const original=await ST.exportAllData();
  const bad=ST.clone(original);
  bad.chats=[];bad.presets=[];bad.memories=[{id:'broken',value:()=>true}];
  let rejected=false;
  try { await ST.importAllData(bad) } catch {rejected=true}
  const intact=rejected&&(await ST.getChats()).some(c=>c.id===id)&&(await ST.getPresets()).length===original.presets.length;
  await ST.importAllData(original);
  const invalid=ST.clone(original);invalid.chats.push(invalid.chats[0]);
  let duplicate=false;
  try {await ST.importAllData(invalid)} catch {duplicate=true}
  const payload=await ST.cloudBuildPayload();
  const filled=payload.data.chats?.some(c=>c.id===id);
  const memory=payload.data.memories?.[0]?.text==='约定';
  const legacy=ST.clone(original);delete legacy.memories;
  await ST.importAllData(legacy);
  const clean=!(await ST.getMemory("example"));
  const query={select(){return this},eq(){return this},order(){return this},limit(){return this},async maybeSingle(){return {data:{payload}}}};
  const init=ST.initCloud,session=ST.cloudGetSession;
  ST.initCloud=()=>({database:{from:()=>query}});ST.cloudGetSession=async()=>({});
  await ST.saveSettings({api:{model:'本机模型'},theme:'dark'});
  await ST.cloudDownloadSave('模拟存档');
  const restored=(await ST.getSettings()).api?.model==='本机模型'&&!!await ST.getMemory("example");
  payload.data={};let empty=false;
  try{await ST.cloudDownloadSave('模拟空档')}catch{empty=true}
  ST.initCloud=init;ST.cloudGetSession=session;
  return {intact,duplicate,filled,memory,clean,restored,empty};
 });
 for(const [k,label] of Object.entries({intact:'事务中途失败保留原库',duplicate:'拒绝重复主键',filled:'模拟云快照包含会话',memory:'导出含长期记忆',clean:'旧备份不串入其他记忆',restored:'模拟恢复保留本机模型并还原记忆',empty:'空云快照禁止恢复'}))check(label,backupChecks[k]);
 const mp=await p.evaluate(async()=>{
  MP.__demo();const s=MP.state;s.members=s.members.filter(m=>m.role!=='ai');
  let cleared=0,uploaded=0,fail=false;
  ST.initCloud=()=>({database:{rpc:async()=>({data:{room:s.room,members:s.members}}),from:table=>({update:row=>({eq:async()=>{
   if(fail)throw Error('模拟房间状态更新失败');
   if(table==='mp_members'&&row.action===null)cleared++;return {}
  }})})}});
  ST.cloudUploadSave=async()=>{uploaded++};
  ST.sendStream=async()=>{throw Error('模拟失败')};
  await MP.advance().catch(()=>{});
  const safe=!s.busy&&s.room.phase==='acting'&&s.room.turn_no===4&&!cleared&&!uploaded;
  fail=true; await MP.advance().catch(()=>{});const release=!s.busy;
  fail=false;ST.sendStream=async(router,a)=>{a.onChunk('<maintext>出发。</maintext>');return {}};
  await Promise.allSettled([MP.advance(),MP.advance()]);
  return [safe,release,s.room.turn_no,cleared,uploaded]
 });
 check('模拟联机失败保留行动',mp[0],mp);check('模拟房间写入失败解除忙碌',mp[1]);
 check('联机推进防连点且成功后仅清一次',mp[2]===5&&mp[3]===1&&mp[4]===1,mp);
}
check('浏览器无异常',!errors.length,errors);
await p.close();
}
}finally{await browser.close()}
console.log('FAILED',fails);process.exitCode=fails?1:0;
})().catch(e=>{console.error(e);process.exitCode=1})
