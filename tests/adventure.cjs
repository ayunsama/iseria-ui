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
const assets=await p.evaluate(()=>ST.store.state.assets);check('载入世界书和预设',assets.worldbookEntries===340&&assets.preset,assets);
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
