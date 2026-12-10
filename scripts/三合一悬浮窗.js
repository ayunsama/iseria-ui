// 伊瑟利亚 · 三合一悬浮窗（CDN 云端版 v3.4.2，2026-09-15）
// 本文件由卡内内嵌版的引导头拉取并 eval 执行，因此【只包含启动函数 + 末尾自调用】，
// 严禁把带「拉取云端」引导头的完整内嵌版上传到本路径，否则会 eval 自身造成无限循环、悬浮窗永远无法渲染。
window.__HUB_VER='3.4.2';
window.__iseriaAvatarOf=function(name,isComp){
  var n=String(name||'');
  var H='https://cdn.jsdelivr.net/gh/ayunsama/iseria-avatars@main/heroes/';
  var C='https://cdn.jsdelivr.net/gh/ayunsama/iseria-avatars@main/avatars/';
  var A=H+'awaken/';
  var spirits=[[/Gemini|吉米妮/i,H+'ai_gemini.png'],[/Claude|克洛德/i,H+'ai_claude.png'],[/ChatGPT|恰特/i,H+'ai_chatgpt.png'],[/艾莉卡/,A+'艾莉卡.png'],[/伊利亚/,A+'伊利亚.png'],[/科里维坦/,A+'科里维坦.png'],[/莉莉丝/,A+'莉莉丝.png'],[/雷恩/,H+'雷恩.png'],[/莎提拉/,H+'莎提拉.png'],[/索菲亚/,H+'索菲亚.png'],[/伊莉丝/,H+'伊莉丝.png'],[/莉耶芙/,H+'莉耶芙.png'],[/莉莉娅/,H+'莉莉娅.png'],[/索利昂/,H+'索利昂.png'],[/阿丝茉德/,H+'阿丝茉德.png'],[/梅贝尔/,H+'梅贝尔.png'],[/爱丽丝·里德尔|混沌蠕行的少女/,H+'爱丽丝·里德尔.png']];
  var HAS_THUMB={aquia:1,daffny:1,dulla:1,lorenz:1,mira:1,pipin:1,sephi:1,viara:1,alice:1,alia_noktia:1,lilith:1,erin:1,cecilia:1,kalak:1,enya:1,copper:1,valen:1,allen:1,aira:1,sera:1,eria:1,kel:1,sylvia:1,kara:1,finn:1,ophilia:1};
  var comps=[[/艾莉卡/,'erika'],[/莉莉丝/,'lilith'],[/科里维坦/,'levitan'],[/艾琳/,'erin'],[/塞西莉亚/,'cecilia'],[/五十岚铃|铃/,'suzu'],[/千早/,'chihaya'],[/遥/,'haruka'],[/结衣/,'yui'],[/莉娜/,'lina'],[/伊拉/,'ira'],[/阿奎娅|阿奎亚/,'aquia'],[/黛芙妮/,'daffny'],[/嘟拉/,'dulla'],[/洛伦兹/,'lorenz'],[/米拉/,'mira'],[/皮平/,'pipin'],[/瑟菲/,'sephi'],[/薇娅拉/,'viara'],[/悠真/,'yuzuma'],[/爱丽丝/,'alice'],[/艾莉亚/,'alia_noktia'],[/卡拉克/,'kalak'],[/恩雅/,'enya'],[/卡帕比尔德/,'copper'],[/瓦伦/,'valen'],[/艾伦/,'allen'],[/伊尔莎/,'aira'],[/加百列/,'sera'],[/艾蕾亚/,'eria'],[/凯尔/,'kel'],[/希尔薇娅/,'sylvia'],[/卡拉/,'kara'],[/菲恩/,'finn'],[/白烬|奥菲莉亚/,'ophilia']];
  if(isComp){
    if(/伊利亚/.test(n))return {thumb:H+'thumb/awaken/伊利亚.jpg?v=20261208',full:A+'伊利亚.png?v=20261208'};
    for(var i=0;i<comps.length;i++){
      if(comps[i][0].test(n)){
        var id=comps[i][1];
        var fullUrl=id==='ophilia'?C+'thumb/ophilia.jpg?v=20261208':C+id+'.png?v=20261208';
        return {thumb:HAS_THUMB[id]?C+'thumb/'+id+'.jpg?v=20261208':fullUrl,full:fullUrl};
      }
    }
    return null;
  }
  for(var j=0;j<spirits.length;j++){
    if(spirits[j][0].test(n)){
      var full=spirits[j][1];
      return {thumb:full.replace('/heroes/','/heroes/thumb/').replace(/\.png$/,'.jpg')+'?v=20261208',full:full+'?v=20261208'};
    }
  }
  return null;
};
window.__iseriaInjectAvatarCss=function(){
  var css='.hero-card-icon{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;max-width:44px!important;max-height:44px!important;border-radius:10px!important;overflow:hidden!important;padding:0!important;position:relative!important;flex-shrink:0!important;display:flex!important;align-items:center!important;justify-content:center!important;border:1.5px solid rgba(139,90,43,0.42)!important;box-shadow:0 1px 4px rgba(60,36,21,0.16)!important;box-sizing:border-box!important;}'
    +'.hero-card-icon .iseria-av-wrap,.iseria-av-wrap{overflow:hidden!important;box-sizing:border-box!important;flex-shrink:0!important;}'
    +'.iseria-hero-av-img,.iseria-hero-av-img--sm{width:100%!important;height:100%!important;min-width:100%!important;min-height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:cover!important;object-position:center 18%!important;display:block!important;margin:0!important;padding:0!important;}'
    +'.message-assistant{align-items:flex-start!important;gap:8px!important;}'
    +'.rt-turn-head{display:flex!important;align-items:center!important;gap:6px!important;width:100%!important;margin-bottom:2px!important;}'
    +'.rt-chip,.pick-chip{display:inline-flex!important;align-items:center!important;gap:5px!important;}';
  var docs=[];
  try{if(window.parent&&window.parent.document)docs.push(window.parent.document);}catch(e){}
  try{if(typeof document!=='undefined'&&docs.indexOf(document)===-1)docs.push(document);}catch(e){}
  for(var i=0;i<docs.length;i++){
    try{
      var d=docs[i];
      if(!d||!d.head)continue;
      var old=d.getElementById('iseria-hero-av-style');
      if(old){if(old.textContent!==css)old.textContent=css;continue;}
      var st=d.createElement('style');
      st.id='iseria-hero-av-style';
      st.textContent=css;
      d.head.appendChild(st);
    }catch(e){}
  }
};
window.__iseriaAvatarVNode=function(l,name,isComp,fallbackLog,spanProps,sizeOpt){
  var info=window.__iseriaAvatarOf(name,!!isComp);
  if(!info&&!isComp)info=window.__iseriaAvatarOf(name,true);
  if(!info&&isComp)info=window.__iseriaAvatarOf(name,false);
  if(!info){return l.createElementVNode('span',spanProps||null,l.toDisplayString(fallbackLog||''),1);}
  window.__iseriaInjectAvatarCss();
  var px=typeof sizeOpt==='number'?sizeOpt:(sizeOpt?28:44);
  var radius=px>=40?'10px':(px>=30?'8px':'50%');
  var isList=(sizeOpt===false||sizeOpt===0||sizeOpt===44);
  var wrapStyle='display:inline-flex;align-items:center;justify-content:center;width:'+px+'px;height:'+px+'px;min-width:'+px+'px;min-height:'+px+'px;max-width:'+px+'px;max-height:'+px+'px;overflow:hidden;border-radius:'+radius+';flex-shrink:0;box-sizing:border-box;vertical-align:middle;'+(isList?'':'border:1.5px solid rgba(139,90,43,0.42);background:linear-gradient(135deg,rgba(245,232,205,0.85),rgba(215,188,145,0.5));box-shadow:0 1px 3px rgba(60,36,21,0.16);');
  var imgStyle='width:100%;height:100%;min-width:100%;min-height:100%;max-width:100%;max-height:100%;object-fit:cover;object-position:center 18%;display:block;border-radius:'+radius+';';
  return l.createElementVNode('span',{class:'iseria-av-wrap',style:wrapStyle},[
    l.createElementVNode('img',{src:info.thumb,alt:String(name||''),loading:'lazy',class:px<=28?'iseria-hero-av-img--sm':'iseria-hero-av-img',style:imgStyle,onError:function(ev){
      var img=ev&&ev.target;
      if(!img)return;
      if(!img.dataset.fbTried&&info.full&&img.src!==info.full){img.dataset.fbTried='1';img.src=info.full;return;}
      img.style.display='none';
      if(img.nextElementSibling)img.nextElementSibling.style.display='';
    }},null,40,['src','alt','onError']),
    l.createElementVNode('span',Object.assign({},spanProps||{},{style:'display:none'}),l.toDisplayString(fallbackLog||''),1)
  ]);
};


window.__iseriaCleanForSummary=function(raw){
  var s=String(raw||'');
  if(!s)return '';
  s=s.replace(/<思维链>[\s\S]*?<\/思维链>/g,'');
  s=s.replace(/<UpdateVariable>[\s\S]*?<\/UpdateVariable>/gi,'');
  s=s.replace(/<status_current_variables>[\s\S]*?<\/status_current_variables>/gi,'');
  s=s.replace(/<\!--[\s\S]*?-->/g,'').replace(/<--[\s\S]*?-->/g,'');
  s=s.replace(/<\/?content>/gi,'');
  s=s.replace(/\n{3,}/g,'\n\n').trim();
  return s||String(raw||'').trim();
};
window.__iseriaEstTok=function(str){
  if(!str)return 0;
  var z=0,o=0;
  for(var i=0;i<str.length;i++){var ch=str.charCodeAt(i);if(ch>=0x4e00&&ch<=0x9fff)z++;else o++;}
  return Math.round(z/1.55+o/3.4);
};
window.__iseriaInjectSummarySafe=function(chatArr,header,text){
  if(!Array.isArray(chatArr)||!text)return;
  var msg={role:'system',content:header+'\n'+text};
  // 跳过开头的静态 system / 预设引导消息，精准插在真实对话记录（chatHistory）起始处，避免打穿 5w 静态前缀缓存
  var insertAt=-1;
  var seenSystemPrefix=false;
  for(var i=0;i<chatArr.length;i++){
    var m=chatArr[i];
    if(!m)continue;
    var role=String(m.role||'');
    var txt=String(m.content||'');
    if(role==='system'){seenSystemPrefix=true;continue;}
    // 跳过预设自带的开头两段固定引导（叙事引擎接入/就绪/世界身份/角色信息强调）
    if(i<18&&(txt.indexOf('剧目接入')!==-1||txt.indexOf('档案已经摊开')!==-1||txt.indexOf('WORLD ENGINE OF ISERIA')!==-1||txt.indexOf('角色信息强调')!==-1||txt.indexOf('历史记录/规则')!==-1)){
      continue;
    }
    if(seenSystemPrefix&&(role==='user'||role==='assistant')){insertAt=i;break;}
  }
  if(insertAt>0){chatArr.splice(insertAt,0,msg);}
  else if(chatArr.length>1){chatArr.splice(chatArr.length-1,0,msg);}
  else{chatArr.push(msg);}
};
window.__iseriaCopySummary=function(store){
  try{
    var res=store&&typeof store.buildInjectionText==='function'?store.buildInjectionText():null;
    if(!res||!res.text){if(typeof toastr!=='undefined')toastr.info('暂无可复制的总结内容','总结助手');return;}
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(res.text).then(function(){
        if(typeof toastr!=='undefined')toastr.success('已复制完整剧情回顾（约 '+window.__iseriaEstTok(res.text)+' tok）','总结助手');
      });
    }else{
      var ta=document.createElement('textarea');ta.value=res.text;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();
      if(typeof toastr!=='undefined')toastr.success('已复制完整剧情回顾','总结助手');
    }
  }catch(err){if(typeof toastr!=='undefined')toastr.error('复制失败: '+(err&&err.message||err),'总结助手');}
};


window.__iseriaEstPlotTok=function(store){
  try{
    if(!store||!store.settings)return 0;
    var parts=[];
    if(store.settings.injectPlanIntoContext&&Array.isArray(store.plans)&&store.plans.length){
      var lp=store.plans[store.plans.length-1];
      if(lp&&!lp.stale&&lp.content)parts.push(lp.content.trim());
    }
    if(store.storyState&&store.storyState.currentGoal){
      parts.push(String(store.storyState.currentGoal)+' '+String(store.storyState.nextMove||''));
    }
    if(store.settings.injectPushIntoContext&&Array.isArray(store.advances)&&store.advances.length){
      var la=[...store.advances].reverse().find(function(x){return !x.resolved&&x.content;});
      if(la)parts.push(la.content);
    }
    if(store.settings.injectNpcIntoContext&&Array.isArray(store.npcPlans)&&store.npcPlans.length){
      var ln=store.npcPlans[store.npcPlans.length-1];
      if(ln&&Array.isArray(ln.npcs))parts.push(ln.npcs.slice(0,8).map(function(x){return [x.name,x.thought,x.behavior,x.personality,x.likelyAction].join(' ');}).join('\n'));
    }
    return window.__iseriaEstTok?window.__iseriaEstTok(parts.join('\n')):0;
  }catch(e){return 0;}
};


window.__iseriaToolsKeepN = 8;
window.__iseriaRenderToolsInto = function (host) {
  if (!host) return;
  var stores = window.__iseriaHubStores || {};
  var plot = stores.plot;
  var summary = stores.summary;

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getCurFloor() {
    try {
      if (typeof getLastMessageId === 'function') return Math.max(0, Number(getLastMessageId()) || 0);
      var ctx = window.SillyTavern && window.SillyTavern.getContext && window.SillyTavern.getContext();
      if (ctx && Array.isArray(ctx.chat)) return Math.max(0, ctx.chat.length - 1);
    } catch (e) {}
    return 0;
  }

  function collectContextStats() {
    var totalFloors = getCurFloor();
    var visibleMsgs = [];
    var hiddenCount = 0;
    try {
      if (typeof getChatMessages === 'function' && totalFloors >= 0) {
        visibleMsgs = getChatMessages('0-' + totalFloors, { role: 'all', hide_state: 'unhidden' }) || [];
        var allMsgs = getChatMessages('0-' + totalFloors, { role: 'all', hide_state: 'all' }) || [];
        hiddenCount = Math.max(0, allMsgs.length - visibleMsgs.length);
      }
    } catch (e) {}
    var chatTok = 0;
    for (var i = 0; i < visibleMsgs.length; i++) {
      var msgTxt = String(visibleMsgs[i] && visibleMsgs[i].message || '');
      chatTok += window.__iseriaEstTok ? window.__iseriaEstTok(msgTxt) : Math.round(msgTxt.length / 2);
    }
    var sumInj = (summary && typeof summary.buildInjectionText === 'function') ? summary.buildInjectionText() : null;
    var sumTok = sumInj && sumInj.text && window.__iseriaEstTok ? window.__iseriaEstTok(sumInj.text) : 0;
    var plotTok = (plot && window.__iseriaEstPlotTok) ? window.__iseriaEstPlotTok(plot) : 0;
    var baseStaticTok = 50100; // 世界书 3.9 常驻(~36.2k) + 预设 4.9(~13.9k)
    var totalEst = baseStaticTok + chatTok + sumTok + plotTok;
    var covered = (summary && summary.pointers && summary.pointers.summary) ? Number(summary.pointers.summary) : 0;
    var unsummarized = Math.max(0, totalFloors - covered);
    return {
      totalFloors: totalFloors,
      visibleCount: visibleMsgs.length,
      hiddenCount: hiddenCount,
      chatTok: chatTok,
      sumTok: sumTok,
      plotTok: plotTok,
      baseStaticTok: baseStaticTok,
      totalEst: totalEst,
      covered: covered,
      unsummarized: unsummarized
    };
  }

  function syncForeshadowsFromSummary() {
    if (!plot || !plot.settings) return [];
    if (!Array.isArray(plot.settings.unresolvedDB)) plot.settings.unresolvedDB = [];
    var db = plot.settings.unresolvedDB;
    var cf = getCurFloor();
    var rawLines = [];
    try {
      if (summary) {
        var bigs = Array.isArray(summary.bigSummaries) ? summary.bigSummaries : [];
        if (bigs.length && bigs[bigs.length - 1] && bigs[bigs.length - 1].unresolved) {
          rawLines.push(String(bigs[bigs.length - 1].unresolved));
        }
        var blks = Array.isArray(summary.blocks) ? summary.blocks : [];
        for (var i = 0; i < blks.length; i++) {
          if (blks[i] && blks[i].unresolved) rawLines.push(String(blks[i].unresolved));
        }
      }
    } catch (e) {}
    var added = 0;
    var merged = rawLines.join('\n').split(/\r?\n/);
    for (var j = 0; j < merged.length; j++) {
      var txt = merged[j].replace(/^[-•*\s]+/, '').replace(/^【重要】/, '').trim();
      if (!txt || txt.length < 2) continue;
      var exists = db.some(function (it) { return it && it.text && (it.text === txt || it.text.indexOf(txt) !== -1 || txt.indexOf(it.text) !== -1); });
      if (!exists) {
        db.push({ text: txt, firstFloor: cf, lastFloor: cf, important: false });
        added++;
      }
    }
    // 同步一份引用到 summary.settings.unresolvedDB，保证两边读写同一份伏笔库
    if (summary && summary.settings) summary.settings.unresolvedDB = db;
    if (added > 0) saveAll();
    return db;
  }

  function saveAll() {
    try { if (plot && typeof plot.saveToVariables === 'function') plot.saveToVariables(); } catch (e) {}
    try { if (summary && typeof summary.saveToVariables === 'function') summary.saveToVariables(); } catch (e) {}
  }

  var st = collectContextStats();
  var db = syncForeshadowsFromSummary();
  var cf = st.totalFloors;
  var sortedDb = db.slice().sort(function (a, b) {
    if (!!a.important !== !!b.important) return a.important ? -1 : 1;
    return (b.lastFloor || 0) - (a.lastFloor || 0);
  });

  var pct = Math.min(100, Math.round((st.totalEst / 80000) * 100));
  var barColor = st.totalEst <= 60000 ? '#4a7c44' : (st.totalEst <= 75000 ? '#c88a28' : '#b84032');
  var healthTxt = st.totalEst <= 60000 ? '黄金区间（≤6w · 缓存友好）' : (st.totalEst <= 75000 ? '偏高（建议清理旧楼）' : '过载（强烈建议一键维护）');

  var listHtml = sortedDb.length === 0
    ? '<div style="text-align:center;padding:16px 8px;font-size:12px;color:#8a7655;">暂无活跃伏笔或承诺，可点击下方手动记录或待总结自动收录</div>'
    : sortedDb.map(function (it) {
        var age = Math.max(0, cf - (it.lastFloor || cf));
        var origIdx = db.indexOf(it);
        return '<div class="it-fb-row" style="display:flex;align-items:flex-start;gap:6px;padding:7px 8px;border-radius:8px;background:' + (it.important ? 'rgba(255,243,205,0.85)' : 'rgba(255,252,243,0.72)') + ';border:1px solid ' + (it.important ? 'rgba(184,134,11,0.55)' : 'rgba(122,90,44,0.22)') + ';margin-bottom:6px;">'
          + '<button type="button" data-act="star" data-idx="' + origIdx + '" title="' + (it.important ? '取消重要置顶' : '设为重要（永不衰减）') + '" style="border:none;background:transparent;cursor:pointer;font-size:14px;line-height:1;padding:2px;">' + (it.important ? '⭐' : '☆') + '</button>'
          + '<div style="flex:1;min-width:0;">'
          + '  <div style="font-size:12px;color:#3a2c15;line-height:1.45;word-break:break-word;">' + (it.important ? '<strong style="color:#9a5b08;">[重要] </strong>' : '') + esc(it.text) + '</div>'
          + '  <div style="font-size:10px;color:#8b7355;margin-top:2px;">记录于第 ' + (it.lastFloor || 0) + ' 楼 · 距今 ' + age + ' 楼' + (it.important ? ' · 永不衰减' : ' · 80楼衰减') + '</div>'
          + '</div>'
          + '<button type="button" data-act="done" data-idx="' + origIdx + '" title="标记为已回收" style="border:1px solid rgba(74,124,68,0.4);background:rgba(74,124,68,0.12);color:#3a6635;border-radius:6px;padding:2px 7px;font-size:11px;cursor:pointer;flex-shrink:0;">✓ 回收</button>'
          + '</div>';
      }).join('');

  host.innerHTML = ''
    + '<div style="display:flex;flex-direction:column;gap:12px;color:#3a2c15;font-family:inherit;">'
    + '  <section style="background:rgba(255,252,243,0.78);border:1px solid rgba(122,90,44,0.28);border-radius:12px;padding:12px;">'
    + '    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">'
    + '      <div style="font-size:13px;font-weight:800;color:#5d4322;">📊 上下文实时体检</div>'
    + '      <button type="button" id="it-btn-refresh" style="border:1px solid rgba(122,90,44,0.35);background:rgba(255,248,230,0.9);color:#5d4322;border-radius:6px;padding:2px 8px;font-size:11px;cursor:pointer;">🔄 刷新</button>'
    + '    </div>'
    + '    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:8px;">'
    + '      <div style="background:rgba(255,248,232,0.85);border:1px solid rgba(122,90,44,0.2);border-radius:8px;padding:6px 8px;">'
    + '        <div style="font-size:10px;color:#8b7355;">总楼层 / 可见</div>'
    + '        <div style="font-size:13px;font-weight:800;color:#3a2c15;">' + st.totalFloors + ' / ' + st.visibleCount + '</div>'
    + '        <div style="font-size:10px;color:#7a6646;">已隐藏 ' + st.hiddenCount + ' 楼</div>'
    + '      </div>'
    + '      <div style="background:rgba(255,248,232,0.85);border:1px solid rgba(122,90,44,0.2);border-radius:8px;padding:6px 8px;">'
    + '        <div style="font-size:10px;color:#8b7355;">动态注入</div>'
    + '        <div style="font-size:13px;font-weight:800;color:#3a2c15;">' + (st.sumTok + st.plotTok) + ' tok</div>'
    + '        <div style="font-size:10px;color:#7a6646;">总结 ' + st.sumTok + ' · 规划 ' + st.plotTok + '</div>'
    + '      </div>'
    + '      <div style="background:rgba(255,248,232,0.85);border:1px solid rgba(122,90,44,0.2);border-radius:8px;padding:6px 8px;">'
    + '        <div style="font-size:10px;color:#8b7355;">可见原文</div>'
    + '        <div style="font-size:13px;font-weight:800;color:#3a2c15;">~' + st.chatTok + ' tok</div>'
    + '        <div style="font-size:10px;color:#7a6646;">未总结 ' + st.unsummarized + ' 楼</div>'
    + '      </div>'
    + '    </div>'
    + '    <div style="font-size:11px;display:flex;justify-content:space-between;margin-bottom:4px;">'
    + '      <span>估算整局上下文（含底座 ~50.1k）</span>'
    + '      <strong style="color:' + barColor + ';">~' + (st.totalEst / 1000).toFixed(1) + 'k tok · ' + healthTxt + '</strong>'
    + '    </div>'
    + '    <div style="height:7px;border-radius:999px;background:rgba(122,90,44,0.16);overflow:hidden;margin-bottom:10px;">'
    + '      <div style="height:100%;width:' + pct + '%;background:' + barColor + ';transition:width .25s;"></div>'
    + '    </div>'
    + '    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">'
    + '      <label style="font-size:11px;color:#6d5836;">保留最近 <input id="it-keep-n" type="number" min="2" max="40" value="' + window.__iseriaToolsKeepN + '" style="width:44px;padding:2px 4px;border:1px solid rgba(122,90,44,0.35);border-radius:5px;background:#fff;text-align:center;font-size:11px;"> 楼原文</label>'
    + '      <button type="button" id="it-btn-maint" style="flex:1;min-width:140px;padding:6px 10px;border:none;border-radius:8px;background:linear-gradient(135deg,#6b4e23,#8a6630);color:#fff6e0;font-size:12px;font-weight:700;cursor:pointer;">🧹 一键长局维护（总结+隐藏旧楼）</button>'
    + '      <button type="button" id="it-btn-unhide" style="padding:6px 8px;border:1px solid rgba(122,90,44,0.35);border-radius:8px;background:rgba(255,248,230,0.9);color:#5d4322;font-size:11px;cursor:pointer;">👁️ 全部显示</button>'
    + '    </div>'
    + '  </section>'
    + '  <section style="background:rgba(255,252,243,0.78);border:1px solid rgba(122,90,44,0.28);border-radius:12px;padding:12px;">'
    + '    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">'
    + '      <div style="font-size:13px;font-weight:800;color:#5d4322;">🕯️ 伏笔与承诺账本（' + sortedDb.length + ' 条活跃）</div>'
    + '      <button type="button" id="it-btn-sync-fb" style="border:1px solid rgba(122,90,44,0.35);background:rgba(255,248,230,0.9);color:#5d4322;border-radius:6px;padding:2px 8px;font-size:11px;cursor:pointer;">🔄 同步总结</button>'
    + '    </div>'
    + '    <div style="display:flex;gap:6px;margin-bottom:8px;">'
    + '      <input id="it-fb-input" type="text" placeholder="手动记一条伏笔、秘密或对NPC的承诺（默认⭐置顶）..." style="flex:1;padding:6px 8px;border:1px solid rgba(122,90,44,0.32);border-radius:7px;background:#fff;font-size:12px;color:#3a2c15;">'
    + '      <button type="button" id="it-btn-add-fb" style="padding:6px 12px;border:none;border-radius:7px;background:#7a5a2c;color:#fff6e0;font-size:12px;font-weight:700;cursor:pointer;">➕ 记一条</button>'
    + '    </div>'
    + '    <div style="max-height:260px;overflow-y:auto;">' + listHtml + '</div>'
    + '  </section>'
    + '</div>';

  // 事件绑定
  var btnRef = host.querySelector('#it-btn-refresh');
  if (btnRef) btnRef.onclick = function () { window.__iseriaRenderToolsInto(host); };

  var keepInput = host.querySelector('#it-keep-n');
  if (keepInput) keepInput.onchange = function () {
    window.__iseriaToolsKeepN = Math.max(2, Math.min(40, Number(keepInput.value) || 8));
  };

  var btnMaint = host.querySelector('#it-btn-maint');
  if (btnMaint) btnMaint.onclick = async function () {
    var keepN = Math.max(2, Math.min(40, Number(keepInput && keepInput.value) || 8));
    window.__iseriaToolsKeepN = keepN;
    btnMaint.disabled = true;
    btnMaint.textContent = '⏳ 正在维护中...';
    try {
      if (summary && typeof summary.generateSummary === 'function') {
        var cov = typeof summary.getCoverageInfo === 'function' ? summary.getCoverageInfo() : { unsummarized: 0 };
        if (cov.unsummarized > 0) {
          await summary.generateSummary(false);
        }
      }
      var curLast = getCurFloor();
      var hideEnd = curLast - keepN;
      if (hideEnd >= 1 && typeof triggerSlash === 'function') {
        await triggerSlash('/hide 1-' + hideEnd);
        if (typeof toastr !== 'undefined') toastr.success('已完成总结并隐藏第 1-' + hideEnd + ' 楼（保留最近 ' + keepN + ' 楼原文）', '长局维护');
      } else {
        if (typeof toastr !== 'undefined') toastr.info('当前楼层较少（共 ' + curLast + ' 楼），暂无需隐藏旧楼', '长局维护');
      }
    } catch (err) {
      if (typeof toastr !== 'undefined') toastr.error('维护异常: ' + (err && err.message || err), '长局维护');
    } finally {
      window.__iseriaRenderToolsInto(host);
    }
  };

  var btnUnhide = host.querySelector('#it-btn-unhide');
  if (btnUnhide) btnUnhide.onclick = async function () {
    try {
      if (typeof triggerSlash === 'function') await triggerSlash('/unhide');
      if (typeof toastr !== 'undefined') toastr.success('已恢复显示全部楼层', '上下文体检');
    } catch (e) {}
    setTimeout(function () { window.__iseriaRenderToolsInto(host); }, 300);
  };

  var btnSync = host.querySelector('#it-btn-sync-fb');
  if (btnSync) btnSync.onclick = function () {
    syncForeshadowsFromSummary();
    if (typeof toastr !== 'undefined') toastr.success('已从总结档案同步最新伏笔', '伏笔账本');
    window.__iseriaRenderToolsInto(host);
  };

  var addFb = function () {
    var inp = host.querySelector('#it-fb-input');
    var val = String(inp && inp.value || '').trim();
    if (!val) return;
    if (plot && plot.settings) {
      if (!Array.isArray(plot.settings.unresolvedDB)) plot.settings.unresolvedDB = [];
      var curF = getCurFloor();
      plot.settings.unresolvedDB.unshift({ text: val, firstFloor: curF, lastFloor: curF, important: true });
      if (summary && summary.settings) summary.settings.unresolvedDB = plot.settings.unresolvedDB;
      saveAll();
      if (typeof toastr !== 'undefined') toastr.success('已记录并⭐置顶伏笔', '伏笔账本');
      window.__iseriaRenderToolsInto(host);
    }
  };
  var btnAdd = host.querySelector('#it-btn-add-fb');
  if (btnAdd) btnAdd.onclick = addFb;
  var inpFb = host.querySelector('#it-fb-input');
  if (inpFb) inpFb.onkeydown = function (ev) { if (ev.key === 'Enter') addFb(); };

  host.querySelectorAll('button[data-act]').forEach(function (btn) {
    btn.onclick = function () {
      var act = btn.getAttribute('data-act');
      var idx = Number(btn.getAttribute('data-idx'));
      if (!plot || !plot.settings || !Array.isArray(plot.settings.unresolvedDB)) return;
      var arr = plot.settings.unresolvedDB;
      if (idx < 0 || idx >= arr.length) return;
      if (act === 'star') {
        arr[idx].important = !arr[idx].important;
      } else if (act === 'done') {
        var removedText = arr[idx].text;
        arr.splice(idx, 1);
        // 同步从 summary.blocks 与 bigSummaries 的 unresolved 文本中剔除已回收项，防止再次出现
        try {
          if (summary && Array.isArray(summary.blocks)) {
            summary.blocks.forEach(function (b) {
              if (b && b.unresolved) {
                b.unresolved = String(b.unresolved).split(/\r?\n/).filter(function (ln) { return ln.indexOf(removedText) === -1; }).join('\n');
              }
            });
          }
        } catch (e) {}
        if (typeof toastr !== 'undefined') toastr.success('已标记回收并归档', '伏笔账本');
      }
      if (summary && summary.settings) summary.settings.unresolvedDB = arr;
      saveAll();
      window.__iseriaRenderToolsInto(host);
    };
  });
};

async function __iseriaHubBootFull(){
let e,n,t,a,r;
{
  const _yzDeps = ['https://cdn.jsdelivr.net', 'https://fastly.jsdelivr.net', 'https://testingcf.jsdelivr.net'];
  let _yzDepErr;
  for (const _yzBase of _yzDeps) {
    try {
      const _m1 = await import(_yzBase + '/npm/pinia/+esm');
      e = _m1.createPinia; n = _m1.defineStore; t = _m1.setActivePinia;
      const _m2 = await import(_yzBase + '/npm/klona/+esm');
      a = _m2.klona;
      const _m3 = await import(_yzBase + '/npm/zod/v4/+esm');
      r = _m3.z;
      break;
    } catch (_de) { _yzDepErr = _de; console.warn('[伊瑟利亚外链脚本] 依赖镜像失败:', _yzBase, _de); }
  }
  if (!e || !a || !r) throw new Error('[伊瑟利亚外链脚本] 依赖模块(pinia/klona/zod)全部镜像失败: ' + (_yzDepErr && _yzDepErr.message));
}var o={940(e,n,t){t.r(n);var a=t(341),r=t.n(a),o=t(275),s=t.n(o)()(r());s.push([e.id,'.plot-workbench[data-v-0fce0290]{display:flex;flex-direction:column;gap:10px;color:#3a2c15}.stat-row[data-v-0fce0290]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.stat-card[data-v-0fce0290]{display:flex;align-items:center;gap:6px;padding:7px 8px;border-radius:10px;background:rgba(255,252,243,0.75);border:1px solid rgba(122,90,44,0.28);box-shadow:0 1px 3px rgba(90,62,20,0.08);min-width:0}.stat-card--live[data-v-0fce0290]{border-color:rgba(184,134,11,0.6);background:linear-gradient(160deg,rgba(255,240,200,0.9),rgba(255,228,160,0.65))}.stat-card--warn[data-v-0fce0290]{border-color:rgba(200,60,40,0.55)}.stat-card__icon[data-v-0fce0290]{font-size:15px}.stat-card__body[data-v-0fce0290]{min-width:0}.stat-card__value[data-v-0fce0290]{font-weight:800;font-size:13px;line-height:1.1;white-space:nowrap}.stat-card__label[data-v-0fce0290]{font-size:10px;color:rgba(109,88,54,0.8);white-space:nowrap}.beat-hero[data-v-0fce0290]{padding:10px 12px;border-radius:12px;background:linear-gradient(150deg,#5d4322,#7a5a2c 70%,#8a6a36);color:#ffedc4;border:1px solid rgba(184,134,11,0.65);box-shadow:0 4px 12px rgba(90,62,20,0.3),inset 0 1px 0 rgba(255,235,180,0.25);display:flex;flex-direction:column;gap:6px}.beat-hero--empty[data-v-0fce0290]{background:rgba(255,252,243,0.6);color:rgba(109,88,54,0.85);border:1px dashed rgba(122,90,44,0.4);box-shadow:none;font-size:12px;align-items:center}.beat-hero__head[data-v-0fce0290]{display:flex;align-items:baseline;gap:8px}.beat-hero__stage[data-v-0fce0290]{font-size:22px;font-weight:900;line-height:1;color:#ffd97a;text-shadow:0 1px 2px rgba(0,0,0,0.35)}.beat-hero__seq[data-v-0fce0290]{font-size:12px;font-weight:700;color:#ffe9b8}.beat-hero__time[data-v-0fce0290]{margin-left:auto;font-size:10px;color:rgba(255,237,196,0.65)}.beat-hero__goal[data-v-0fce0290]{font-size:14px;font-weight:700;line-height:1.45}.beat-hero__next[data-v-0fce0290]{font-size:12px;line-height:1.5}.beat-hero__next b[data-v-0fce0290]{display:inline-block;padding:0 5px;margin-right:6px;border-radius:5px;background:rgba(255,217,122,0.25);font-size:10px}.beat-hero__conflicts[data-v-0fce0290]{display:flex;flex-wrap:wrap;gap:4px}.chip[data-v-0fce0290]{display:inline-block;padding:2px 8px;border-radius:999px;font-size:11px;line-height:1.4}.chip--conflict[data-v-0fce0290]{background:rgba(220,90,60,0.3);color:#ffd9c9;border:1px solid rgba(255,160,130,0.4)}.rhythm-row[data-v-0fce0290]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.rhythm-btn[data-v-0fce0290]{padding:7px 4px;border-radius:9px;border:1px solid rgba(122,90,44,0.35);background:rgba(255,252,243,0.7);color:#5d4322;font-weight:700;font-size:13px;cursor:pointer;transition:all 0.15s ease}.rhythm-btn[data-v-0fce0290]:hover{background:rgba(255,240,200,0.9)}.rhythm-btn--on[data-v-0fce0290]{background:linear-gradient(160deg,#5d4322,#7a5a2c);color:#ffe9b8;border-color:rgba(184,134,11,0.6);box-shadow:0 2px 6px rgba(90,62,20,0.3),inset 0 1px 0 rgba(255,235,180,0.25)}.rhythm-desc[data-v-0fce0290]{margin-top:-4px;padding:0 2px;font-size:11px;line-height:1.5;color:rgba(109,88,54,0.85)}.btn--full[data-v-0fce0290]{grid-column:1/-1;background:linear-gradient(135deg,#b8860b,#d9a83c);color:#2c1e08}.action-grid[data-v-0fce0290]{display:grid;grid-template-columns:1fr 1fr;gap:6px}.btn[data-v-0fce0290]{border:1px solid transparent;border-radius:10px;padding:8px 10px;font-weight:700;font-size:13px;cursor:pointer;color:#fff8e8;transition:filter 0.15s ease,transform 0.1s ease}.btn[data-v-0fce0290]:active:not(:disabled){transform:scale(0.98)}.btn[data-v-0fce0290]:disabled{opacity:0.55;cursor:wait}.btn--primary[data-v-0fce0290]{background:linear-gradient(135deg,#8a6a36,#a5823f);border-color:rgba(122,90,44,0.6)}.btn--danger[data-v-0fce0290]{background:linear-gradient(135deg,#b4552d,#cf7440)}.btn--accent[data-v-0fce0290]{background:linear-gradient(135deg,#5b4a8a,#7a63b0)}.btn--slate[data-v-0fce0290]{background:linear-gradient(135deg,#5a5245,#746a58)}.btn--ghost[data-v-0fce0290]{background:rgba(255,252,243,0.7);color:#5d4322;border-color:rgba(122,90,44,0.4);font-weight:600}.btn--ghost[data-v-0fce0290]:hover:not(:disabled){background:rgba(255,240,200,0.9)}.btn--sm[data-v-0fce0290]{padding:4px 8px;font-size:12px;border-radius:8px;width:auto !important}.btn--xs[data-v-0fce0290]{padding:1px 6px;font-size:10px;border-radius:6px;width:auto !important}.adv-box[data-v-0fce0290]{border:1px solid rgba(122,90,44,0.3);border-radius:10px;background:rgba(255,252,243,0.55);overflow:hidden}.adv-box__summary[data-v-0fce0290]{padding:7px 10px;font-size:12px;font-weight:700;color:#6d5836;cursor:pointer;-webkit-user-select:none;user-select:none;list-style:none}.adv-box__summary[data-v-0fce0290]::before{content:\'▸ \'}.adv-box[open] .adv-box__summary[data-v-0fce0290]::before{content:\'▾ \'}.adv-box__summary[data-v-0fce0290]:hover{background:rgba(184,134,11,0.08)}.adv-box__body[data-v-0fce0290]{padding:2px 10px 10px;display:flex;flex-direction:column;gap:10px}.adv-sec__title[data-v-0fce0290]{font-size:11px;font-weight:800;color:#8a6a36;margin-bottom:5px;letter-spacing:0.5px}.adv-sec[data-v-0fce0290]{display:flex;flex-direction:column}.switch-row[data-v-0fce0290]{display:flex;align-items:center;gap:7px;font-size:12px;padding:2px 0;color:#4a3418}.switch-row input[type="checkbox"][data-v-0fce0290]{accent-color:#8a6a36}.inp--tail[data-v-0fce0290]{margin-left:auto;width:58px}.pair-row[data-v-0fce0290]{display:grid;grid-template-columns:1fr 1fr;gap:6px}.pair-row__item[data-v-0fce0290]{display:flex;flex-direction:column;gap:3px;font-size:11px;color:#6d5836}.model-row[data-v-0fce0290]{display:flex;gap:6px;margin-top:6px}.model-row .inp[data-v-0fce0290]{flex:1}.range-row[data-v-0fce0290]{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.range-sep[data-v-0fce0290]{color:rgba(109,88,54,0.6)}.inp[data-v-0fce0290]{width:100%;padding:6px 8px;border-radius:8px;border:1px solid rgba(122,90,44,0.35);background:rgba(255,253,246,0.9);color:#3a2c15;font-size:12px;box-sizing:border-box;font-family:inherit}.inp--num[data-v-0fce0290]{width:64px}.inp--area[data-v-0fce0290]{min-height:130px;resize:vertical;line-height:1.5}.inp[data-v-0fce0290]:focus{outline:2px solid rgba(184,134,11,0.35)}.prompt-fold[data-v-0fce0290]{border-top:1px dashed rgba(122,90,44,0.25);padding-top:6px;margin-top:6px}.prompt-fold[data-v-0fce0290]:first-of-type{border-top:0;margin-top:0;padding-top:0}.prompt-fold__summary[data-v-0fce0290]{display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:600;color:#5d4322;cursor:pointer;-webkit-user-select:none;user-select:none;list-style:none}.prompt-fold__summary[data-v-0fce0290]::before{content:\'▸ \';color:#8a6a36}.prompt-fold[open] .prompt-fold__summary[data-v-0fce0290]::before{content:\'▾ \'}.error-bar[data-v-0fce0290]{padding:7px 10px;border-radius:9px;background:rgba(200,60,40,0.12);border:1px solid rgba(200,60,40,0.4);color:#8c2f1d;font-size:12px;line-height:1.5}.sec[data-v-0fce0290]{display:flex;flex-direction:column;gap:6px}.sec__head[data-v-0fce0290]{display:flex;align-items:center;gap:6px}.sec__title[data-v-0fce0290]{font-size:13px;font-weight:800;color:#5d4322;letter-spacing:0.5px}.sec__count[data-v-0fce0290]{min-width:20px;padding:0 6px;text-align:center;border-radius:999px;background:rgba(122,90,44,0.16);color:#5d4322;font-size:11px;font-weight:700;line-height:18px}.empty-tip[data-v-0fce0290]{padding:9px 11px;border:1px dashed rgba(122,90,44,0.35);border-radius:9px;background:rgba(255,252,243,0.5);color:rgba(109,88,54,0.85);font-size:12px;line-height:1.55}.plan-item[data-v-0fce0290]{border:1px solid rgba(122,90,44,0.3);border-radius:10px;background:rgba(255,252,243,0.72);overflow:hidden}.plan-item--stale[data-v-0fce0290]{opacity:0.72;border-style:dashed}.plan-item__head[data-v-0fce0290]{display:flex;align-items:center;gap:7px;padding:6px 9px;cursor:pointer;-webkit-user-select:none;user-select:none;font-size:11px}.plan-item__head[data-v-0fce0290]:hover{background:rgba(184,134,11,0.08)}.plan-item__time[data-v-0fce0290]{color:rgba(109,88,54,0.75)}.plan-item__toggle[data-v-0fce0290]{margin-left:auto;color:#8a6a36;font-weight:700}.plan-item__body[data-v-0fce0290]{margin:0;padding:9px 11px;border-top:1px solid rgba(122,90,44,0.2);background:rgba(255,253,246,0.85);font-size:12px;line-height:1.6;white-space:pre-wrap;font-family:inherit;max-height:320px;overflow-y:auto}.badge[data-v-0fce0290]{display:inline-block;padding:1px 7px;border-radius:999px;font-size:10px;font-weight:700;white-space:nowrap}.badge--ok[data-v-0fce0290]{background:rgba(90,130,60,0.16);color:#4a6a2a}.badge--stale[data-v-0fce0290]{background:rgba(200,60,40,0.14);color:#a03322}.badge--live[data-v-0fce0290]{background:rgba(184,134,11,0.18);color:#8a6a10}.badge--muted[data-v-0fce0290]{background:rgba(122,90,44,0.14);color:rgba(93,67,34,0.8)}.badge--rhythm[data-v-0fce0290]{background:rgba(91,74,138,0.14);color:#5b4a8a}.badge--fortune[data-v-0fce0290]{background:rgba(184,134,11,0.2);color:#8a6a10}.badge--downfall[data-v-0fce0290]{background:rgba(200,60,40,0.14);color:#a03322}.badge--proto[data-v-0fce0290]{background:rgba(70,130,120,0.14);color:#2f6a5e}.plan-meta[data-v-0fce0290]{display:inline-flex;gap:4px;flex-wrap:wrap;min-width:0}.adv-item[data-v-0fce0290]{display:flex;align-items:baseline;gap:7px;padding:6px 9px;border:1px solid rgba(122,90,44,0.26);border-radius:9px;background:rgba(255,252,243,0.72);font-size:12px}.adv-item--resolved[data-v-0fce0290]{opacity:0.65}.adv-item__text[data-v-0fce0290]{flex:1;min-width:0;line-height:1.5}.adv-item__time[data-v-0fce0290]{font-size:10px;color:rgba(109,88,54,0.7);white-space:nowrap}.npc-grid[data-v-0fce0290]{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:7px}.npc-card[data-v-0fce0290]{padding:8px 10px;border-radius:10px;background:linear-gradient(165deg,rgba(255,252,243,0.92),rgba(248,240,220,0.85));border:1px solid rgba(122,90,44,0.32);box-shadow:0 1px 4px rgba(90,62,20,0.1)}.npc-card__name[data-v-0fce0290]{font-weight:800;font-size:13px;color:#5d4322;padding-bottom:5px;margin-bottom:5px;border-bottom:1px solid rgba(184,134,11,0.3)}.npc-field[data-v-0fce0290]{display:flex;gap:5px;font-size:11px;line-height:1.55;padding:2px 0;color:#4a3418}.npc-field>span[data-v-0fce0290]{flex:0 0 auto;margin-top:1px;padding:0 5px;height:16px;line-height:16px;border-radius:5px;font-size:9.5px;font-weight:700;background:rgba(122,90,44,0.14);color:#6d5836}.npc-field--good>span[data-v-0fce0290]{background:rgba(90,130,60,0.16);color:#4a6a2a}.npc-field--dark>span[data-v-0fce0290]{background:rgba(140,60,90,0.14);color:#8c3a5a}.npc-field--act>span[data-v-0fce0290]{background:rgba(184,134,11,0.2);color:#8a6a10}\n','',{version:3,sources:['webpack://./App.vue'],names:[],mappings:'AAsTA,iCACE,YAAa,CACb,qBAAsB,CACtB,QAAS,CACT,aACF,CAGA,2BACE,YAAa,CACb,6CAAgD,CAChD,OACF,CACA,4BACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,eAAgB,CAChB,kBAAmB,CACnB,iCAAqC,CACrC,qCAAyC,CACzC,wCAA4C,CAC5C,WACF,CACA,kCAAmB,iCAAqC,CAAE,+EAA0F,CACpJ,kCAAmB,iCAAuC,CAC1D,kCAAmB,cAAiB,CACpC,kCAAmB,WAAc,CACjC,mCAAoB,eAAgB,CAAE,cAAe,CAAE,eAAgB,CAAE,kBAAqB,CAC9F,mCAAoB,cAAe,CAAE,yBAA6B,CAAE,kBAAqB,CAGzF,4BACE,iBAAkB,CAClB,kBAAmB,CACnB,8DAAkE,CAClE,aAAc,CACd,sCAA0C,CAC1C,6EAAqF,CACrF,YAAa,CACb,qBAAsB,CACtB,OACF,CACA,mCACE,gCAAoC,CACpC,0BAA8B,CAC9B,qCAAyC,CACzC,eAAgB,CAChB,cAAe,CACf,kBACF,CACA,kCAAmB,YAAa,CAAE,oBAAqB,CAAE,OAAU,CACnE,mCACE,cAAe,CACf,eAAgB,CAChB,aAAc,CACd,aAAc,CACd,sCACF,CACA,iCAAkB,cAAe,CAAE,eAAgB,CAAE,aAAgB,CACrE,kCAAmB,gBAAiB,CAAE,cAAe,CAAE,4BAAkC,CACzF,kCAAmB,cAAe,CAAE,eAAgB,CAAE,gBAAmB,CACzE,kCAAmB,cAAe,CAAE,eAAkB,CACtD,oCACE,oBAAqB,CACrB,aAAc,CACd,gBAAiB,CACjB,iBAAkB,CAClB,iCAAqC,CACrC,cACF,CACA,uCAAwB,YAAa,CAAE,cAAe,CAAE,OAAU,CAElE,uBACE,oBAAqB,CACrB,eAAgB,CAChB,mBAAoB,CACpB,cAAe,CACf,eACF,CACA,iCAAkB,8BAAkC,CAAE,aAAc,CAAE,sCAA4C,CAGlH,6BACE,YAAa,CACb,6CAAgD,CAChD,OACF,CACA,6BACE,eAAgB,CAChB,iBAAkB,CAClB,qCAAyC,CACzC,gCAAoC,CACpC,aAAc,CACd,eAAgB,CAChB,cAAe,CACf,cAAe,CACf,yBACF,CACA,mCAAoB,gCAAsC,CAC1D,iCACE,kDAAqD,CACrD,aAAc,CACd,iCAAqC,CACrC,4EACF,CACA,8BACE,eAAgB,CAChB,aAAc,CACd,cAAe,CACf,eAAgB,CAChB,0BACF,CACA,4BAAa,gBAAmB,CAAE,kDAAqD,CAAE,aAAgB,CAEzG,8BACE,YAAa,CACb,6BAA8B,CAC9B,OACF,CACA,sBACE,4BAA6B,CAC7B,kBAAmB,CACnB,gBAAiB,CACjB,eAAgB,CAChB,cAAe,CACf,cAAe,CACf,aAAc,CACd,gDACF,CACA,4CAA6B,qBAAwB,CACrD,+BAAgB,YAAa,CAAE,WAAc,CAC7C,+BAAgB,kDAAqD,CAAE,gCAAsC,CAC7G,8BAAe,kDAAuD,CACtE,8BAAe,kDAAuD,CACtE,6BAAc,kDAAuD,CACrE,6BACE,gCAAoC,CACpC,aAAc,CACd,gCAAoC,CACpC,eACF,CACA,kDAAmC,gCAAsC,CACzE,0BAAW,eAAgB,CAAE,cAAe,CAAE,iBAAkB,CAAE,qBAAwB,CAC1F,0BAAW,eAAgB,CAAE,cAAe,CAAE,iBAAkB,CAAE,qBAAwB,CAG1F,0BACE,oCAAwC,CACxC,kBAAmB,CACnB,iCAAqC,CACrC,eACF,CACA,mCACE,gBAAiB,CACjB,cAAe,CACf,eAAgB,CAChB,aAAc,CACd,cAAe,CACf,wBAAiB,CAAjB,gBAAiB,CACjB,eACF,CACA,2CAA4B,YAAe,CAC3C,0DAA2C,YAAe,CAC1D,yCAA0B,gCAAsC,CAChE,gCAAiB,qBAAsB,CAAE,YAAa,CAAE,qBAAsB,CAAE,QAAW,CAC3F,iCAAkB,cAAe,CAAE,eAAgB,CAAE,aAAc,CAAE,iBAAkB,CAAE,oBAAuB,CAChH,0BAAW,YAAa,CAAE,qBAAwB,CAElD,6BACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,cAAe,CACf,aAAc,CACd,aACF,CACA,oDAAqC,oBAAuB,CAC5D,4BAAa,gBAAiB,CAAE,UAAa,CAE7C,2BAAY,YAAa,CAAE,6BAA8B,CAAE,OAAU,CACrE,iCAAkB,YAAa,CAAE,qBAAsB,CAAE,OAAQ,CAAE,cAAe,CAAE,aAAgB,CACpG,4BAAa,YAAa,CAAE,OAAQ,CAAE,cAAiB,CACvD,iCAAkB,MAAS,CAC3B,4BAAa,YAAa,CAAE,kBAAmB,CAAE,OAAQ,CAAE,cAAiB,CAC5E,4BAAa,yBAA+B,CAE5C,sBACE,UAAW,CACX,eAAgB,CAChB,iBAAkB,CAClB,qCAAyC,CACzC,gCAAoC,CACpC,aAAc,CACd,cAAe,CACf,qBAAsB,CACtB,mBACF,CACA,2BAAY,UAAa,CACzB,4BAAa,gBAAiB,CAAE,eAAgB,CAAE,eAAkB,CACpE,4BAAa,uCAA6C,CAE1D,8BAAe,0CAA8C,CAAE,eAAgB,CAAE,cAAiB,CAClG,4CAA6B,YAAa,CAAE,YAAa,CAAE,aAAgB,CAC3E,uCACE,YAAa,CACb,kBAAmB,CACnB,6BAA8B,CAC9B,cAAe,CACf,eAAgB,CAChB,aAAc,CACd,cAAe,CACf,wBAAiB,CAAjB,gBAAiB,CACjB,eACF,CACA,+CAAgC,YAAa,CAAE,aAAgB,CAC/D,kEAAmD,YAAe,CAGlE,4BACE,gBAAiB,CACjB,iBAAkB,CAClB,+BAAmC,CACnC,oCAAwC,CACxC,aAAc,CACd,cAAe,CACf,eACF,CAGA,sBAAO,YAAa,CAAE,qBAAsB,CAAE,OAAU,CACxD,4BAAa,YAAa,CAAE,kBAAmB,CAAE,OAAU,CAC3D,6BAAc,cAAe,CAAE,eAAgB,CAAE,aAAc,CAAE,oBAAuB,CACxF,6BACE,cAAe,CACf,aAAc,CACd,iBAAkB,CAClB,mBAAoB,CACpB,+BAAmC,CACnC,aAAc,CACd,cAAe,CACf,eAAgB,CAChB,gBACF,CACA,4BACE,gBAAiB,CACjB,sCAA0C,CAC1C,iBAAkB,CAClB,gCAAoC,CACpC,0BAA8B,CAC9B,cAAe,CACf,gBACF,CAGA,4BACE,oCAAwC,CACxC,kBAAmB,CACnB,iCAAqC,CACrC,eACF,CACA,mCAAoB,YAAa,CAAE,mBAAsB,CACzD,kCACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,eAAgB,CAChB,cAAe,CACf,wBAAiB,CAAjB,gBAAiB,CACjB,cACF,CACA,wCAAyB,gCAAsC,CAC/D,kCAAmB,0BAAgC,CACnD,oCAAqB,gBAAiB,CAAE,aAAc,CAAE,eAAkB,CAC1E,kCACE,QAAS,CACT,gBAAiB,CACjB,wCAA4C,CAC5C,iCAAqC,CACrC,cAAe,CACf,eAAgB,CAChB,oBAAqB,CACrB,mBAAoB,CACpB,gBAAiB,CACjB,eACF,CACA,wBACE,oBAAqB,CACrB,eAAgB,CAChB,mBAAoB,CACpB,cAAe,CACf,eAAgB,CAChB,kBACF,CACA,4BAAa,+BAAmC,CAAE,aAAgB,CAClE,+BAAgB,+BAAmC,CAAE,aAAgB,CACrE,8BAAe,gCAAoC,CAAE,aAAgB,CACrE,+BAAgB,+BAAmC,CAAE,wBAA8B,CACnF,gCAAiB,+BAAmC,CAAE,aAAgB,CACtE,iCAAkB,+BAAmC,CAAE,aAAgB,CACvE,kCAAmB,+BAAmC,CAAE,aAAgB,CACxE,+BAAgB,gCAAoC,CAAE,aAAgB,CACtE,4BAAa,mBAAoB,CAAE,OAAQ,CAAE,cAAe,CAAE,WAAc,CAG5E,2BACE,YAAa,CACb,oBAAqB,CACrB,OAAQ,CACR,eAAgB,CAChB,qCAAyC,CACzC,iBAAkB,CAClB,iCAAqC,CACrC,cACF,CACA,qCAAsB,YAAe,CACrC,iCAAkB,MAAO,CAAE,WAAY,CAAE,eAAkB,CAC3D,iCAAkB,cAAe,CAAE,yBAA6B,CAAE,kBAAqB,CAGvF,2BACE,YAAa,CACb,yDAA4D,CAC5D,OACF,CACA,2BACE,gBAAiB,CACjB,kBAAmB,CACnB,gFAAyF,CACzF,qCAAyC,CACzC,uCACF,CACA,iCACE,eAAgB,CAChB,cAAe,CACf,aAAc,CACd,kBAAmB,CACnB,iBAAkB,CAClB,4CACF,CACA,4BACE,YAAa,CACb,OAAQ,CACR,cAAe,CACf,gBAAiB,CACjB,aAAc,CACd,aACF,CACA,iCACE,aAAc,CACd,cAAe,CACf,aAAc,CACd,WAAY,CACZ,gBAAiB,CACjB,iBAAkB,CAClB,eAAgB,CAChB,eAAgB,CAChB,+BAAmC,CACnC,aACF,CACA,uCAA0B,+BAAmC,CAAE,aAAgB,CAC/E,uCAA0B,+BAAmC,CAAE,aAAgB,CAC/E,sCAAyB,+BAAmC,CAAE,aAAgB',sourcesContent:['<template>\n  <div class="plot-workbench">\n    \x3c!-- 统计卡行 --\x3e\n    <div class="stat-row">\n      <div class="stat-card" :class="{ \'stat-card--warn\': latestPlanStale }">\n        <div class="stat-card__icon">📖</div>\n        <div class="stat-card__body">\n          <div class="stat-card__value">{{ store.plans.length }}</div>\n          <div class="stat-card__label">大纲{{ latestPlanStale ? \'·失效\' : \'\' }}</div>\n        </div>\n      </div>\n      <div class="stat-card" :class="{ \'stat-card--live\': activeAdvance }">\n        <div class="stat-card__icon">🚀</div>\n        <div class="stat-card__body">\n          <div class="stat-card__value">{{ activeAdvance ? \'生效\' : \'—\' }}</div>\n          <div class="stat-card__label">推进{{ store.advances.length ? \'·\' + store.advances.length : \'\' }}</div>\n        </div>\n      </div>\n      <div class="stat-card" :class="{ \'stat-card--live\': latestNpcCount > 0 }">\n        <div class="stat-card__icon">🎭</div>\n        <div class="stat-card__body">\n          <div class="stat-card__value">{{ latestNpcCount || \'—\' }}</div>\n          <div class="stat-card__label">NPC动向</div>\n        </div>\n      </div>\n    </div>\n\n    \x3c!-- 节奏三档选择器 --\x3e\n    <div class="rhythm-row">\n      <button\n        v-for="(r, key) in rhythms"\n        :key="key"\n        type="button"\n        class="rhythm-btn"\n        :class="{ \'rhythm-btn--on\': store.settings.rhythm === key }"\n        @click="onRhythm(key as RhythmKey)"\n      >{{ r.label }}</button>\n    </div>\n    <div class="rhythm-desc">{{ rhythms[store.settings.rhythm]?.desc }}</div>\n\n    \x3c!-- 当前节拍 hero --\x3e\n    <section v-if="store.storyState" class="beat-hero">\n      <div class="beat-hero__head">\n        <span class="beat-hero__stage">{{ store.storyState.stage }}</span>\n        <span class="beat-hero__seq">序列 {{ store.storyState.sequence }}</span>\n        <span class="beat-hero__time">{{ formatTime(store.storyState.updatedAt) }}</span>\n      </div>\n      <div class="beat-hero__goal">{{ store.storyState.currentGoal || \'（未设定目标）\' }}</div>\n      <div v-if="store.storyState.nextMove" class="beat-hero__next"><b>下一步</b>{{ store.storyState.nextMove }}</div>\n      <div v-if="store.storyState.activeConflicts?.length" class="beat-hero__conflicts">\n        <span v-for="c in store.storyState.activeConflicts" :key="c" class="chip chip--conflict">{{ c }}</span>\n      </div>\n      <button class="btn btn--ghost btn--sm" type="button" :disabled="store.detecting" @click="onDetectStage">\n        {{ store.detecting ? \'检测中…\' : \'🧭 重新检测阶段\' }}\n      </button>\n    </section>\n    <section v-else class="beat-hero beat-hero--empty">\n      <span>还没有进度指针——先「📖 分析剧情」再「🧭 检测阶段」</span>\n    </section>\n\n    \x3c!-- 主操作：一键规划 + 生成推进 --\x3e\n    <div class="action-grid">\n      <button class="btn btn--primary btn--full" type="button" :disabled="planBusy" @click="onRunFullPlan">\n        {{ planBusy ? `✦ ${store.planStep || \'规划中\'}…` : \'✦ 一键规划（底稿→节拍→NPC）\' }}\n      </button>\n      <button class="btn btn--danger" type="button" :disabled="store.loading || store.generationBusy" @click="onGenerateAdvance">\n        {{ store.loading ? \'生成中…\' : \'🚀 生成推进\' }}\n      </button>\n    </div>\n\n    \x3c!-- 高级：区间补跑 / 自动化 / 整理 / 设置 --\x3e\n    <details class="adv-box">\n      <summary class="adv-box__summary">⚙ 高级（区间补跑 / 自动化 / 整理 / 设置）</summary>\n      <div class="adv-box__body">\n        <div class="adv-sec">\n          <div class="adv-sec__title">🔁 区间补跑</div>\n          <div class="range-row">\n            <input v-model.number="rangeFrom" type="number" min="0" class="inp inp--num" placeholder="起" />\n            <span class="range-sep">—</span>\n            <input v-model.number="rangeTo" type="number" min="0" class="inp inp--num" placeholder="止" />\n            <button class="btn btn--ghost btn--sm" type="button" :disabled="store.loading || rangeFrom == null || rangeTo == null || rangeTo < rangeFrom" @click="onRangePlan">补跑该区间</button>\n          </div>\n        </div>\n        <div class="adv-sec">\n          <div class="adv-sec__title">🧹 规划整理</div>\n          <button class="btn btn--ghost btn--sm" type="button" :disabled="store.loading || store.generationBusy" @click="onConsolidate">\n            {{ store.loading ? \'处理中…\' : \'整理当前底稿（合并重复/修正冲突）\' }}\n          </button>\n        </div>\n        <div class="adv-sec">\n          <div class="adv-sec__title">⚡ 自动化</div>\n          <label class="switch-row"><input type="checkbox" :checked="store.settings.plotEnabled!==!1" @change="function(e){store.settings.plotEnabled=e.target.checked;store.updateSettings({})}"> <b>启用剧情规划</b></label>\n          <label class="switch-row"><input type="checkbox" :checked="store.settings.autoGenerate" @change="onAutoGenerateToggle" /><span>每 {{ store.settings.autoInterval }} 楼自动规划</span><input v-model.number="store.settings.autoInterval" @change="onSettingsChange" type="number" min="5" max="100" class="inp inp--num inp--tail" /></label>\n          <label class="switch-row"><input type="checkbox" :checked="store.settings.autoAdvance" @change="onAutoAdvanceToggle" /><span>每 {{ store.settings.advanceInterval }} 楼自动推进</span><input v-model.number="store.settings.advanceInterval" @change="onSettingsChange" type="number" min="1" max="20" class="inp inp--num inp--tail" /></label>\n          <label class="switch-row"><input type="checkbox" :checked="store.settings.autoBeat !== false" @change="onSettingToggle2(\'autoBeat\', $event)" /><span>每 {{ store.settings.beatInterval }} 楼自动校准节拍（起承转合切换）</span><input v-model.number="store.settings.beatInterval" @change="onSettingsChange" type="number" min="1" max="50" class="inp inp--num inp--tail" /></label>\n        </div>\n        <div class="adv-sec">\n          <div class="adv-sec__title">📥 注入与联动</div>\n          <label class="switch-row"><input type="checkbox" :checked="injectAll" @change="onInjectAllToggle" /><span>注入上下文（节拍/底稿/推进/NPC动向）</span></label>\n          <label class="switch-row"><input type="checkbox" :checked="store.settings.beatSyncEnabled" @change="onSettingToggle(\'beatSyncEnabled\', $event)" /><span>节拍写入 $flags（纪元触发器联动）</span></label>\n          <label class="switch-row"><input type="checkbox" :checked="store.settings.useSummaryContext" @change="onSettingToggle(\'useSummaryContext\', $event)" /><span>联动总结助手（总纲+伏笔回收）</span></label>\n          <label class="switch-row"><input type="checkbox" :checked="store.settings.npcEnabled" @change="onNpcEnabledToggle" /><span>一键规划时推演 NPC 动向</span></label>\n          <label class="switch-row"><input type="checkbox" :checked="store.settings.npcAutoWithAdvance" @change="onNpcAutoToggle" /><span>生成推进时联动 NPC 动向</span></label>\n          \n        </div>\n        <div class="adv-sec">\n          <div class="adv-sec__title">🎚 深度与名单</div>\n          <div class="pair-row">\n            <label class="pair-row__item"><span>分析深度</span>\n              <select v-model.number="store.settings.analysisDepth" @change="onSettingsChange" class="inp">\n                <option v-for="d in depthOptions" :key="d" :value="d">最近 {{ d }} 楼</option>\n              </select>\n            </label>\n            <label class="pair-row__item"><span>推进深度</span>\n              <select v-model.number="store.settings.advanceDepth" @change="onSettingsChange" class="inp">\n                <option v-for="d in advanceDepthOptions" :key="d" :value="d">最近 {{ d }} 楼</option>\n              </select>\n            </label>\n          </div>\n          <input v-model="store.settings.npcList" @change="onSettingsChange" placeholder="手动补充 NPC 名单（逗号分隔，可选）" class="inp" />\n        </div>\n        <div class="adv-sec">\n          <div class="adv-sec__title">🔌 外部 API（可选）</div>\n          <div class="pair-row">\n            <input v-model="store.settings.apiUrl" @change="onSettingsChange" placeholder="API 地址，留空用酒馆默认" class="inp" />\n            <input v-model="store.settings.apiKey" @change="onSettingsChange" type="password" placeholder="密钥" class="inp" />\n          </div>\n          <div class="model-row">\n            <select v-model="store.settings.model" @change="onSettingsChange" class="inp">\n              <option value="">模型：留空使用酒馆默认</option>\n              <option v-for="m in store.modelList" :key="m" :value="m">{{ m }}</option>\n            </select>\n            <button class="btn btn--ghost btn--sm" type="button" :disabled="store.fetchingModels || !store.settings.apiUrl" @click="onFetchModels">\n              {{ store.fetchingModels ? \'获取中\' : \'⟳\' }}\n            </button>\n          </div>\n        </div>\n        <div class="adv-sec">\n          <div class="adv-sec__title">📝 提示词（点击展开编辑）</div>\n          <details v-for="p in promptTabs" :key="p.key" class="prompt-fold">\n            <summary class="prompt-fold__summary">{{ p.label }}<button class="btn btn--ghost btn--xs" type="button" @click.stop="p.reset()">恢复默认</button></summary>\n            <textarea v-model="store.settings[p.key]" @change="onSettingsChange" rows="6" class="inp inp--area" />\n          </details>\n        </div>\n      </div>\n    </details>\n\n    <div v-if="store.error" class="error-bar">⚠ {{ store.error }}</div>\n\n    \x3c!-- 规划历史 --\x3e\n    <section class="sec">\n      <div class="sec__head">\n        <span class="sec__title">📖 规划历史</span>\n        <span class="sec__count">{{ store.plans.length }}</span>\n      </div>\n      <div v-if="store.plans.length === 0" class="empty-tip">还没有大纲。点击「📖 分析剧情」从最近楼层提炼起承转合。</div>\n      <div v-for="(p, i) in planHistory" :key="p.generatedAt" class="plan-item" :class="{ \'plan-item--stale\': p.stale }">\n        <div class="plan-item__head" @click="togglePlan(i)">\n          <span class="plan-item__badge" :class="p.stale ? \'badge--stale\' : \'badge--ok\'">{{ p.stale ? \'已失效\' : coverageText(p) }}</span>\n          <span v-if="p.meta" class="plan-meta">\n            <span v-if="p.meta.rhythm" class="badge badge--rhythm">{{ rhythms[p.meta.rhythm as RhythmKey]?.label ?? p.meta.rhythm }}</span>\n            <span v-if="p.meta.fate" class="badge" :class="p.meta.fate.range === \'fortune\' ? \'badge--fortune\' : p.meta.fate.range === \'downfall\' ? \'badge--downfall\' : \'badge--muted\'">🎲{{ p.meta.fate.roll }} {{ p.meta.fate.label }}</span>\n            <span v-if="p.meta.prototypes?.length" class="badge badge--proto">{{ p.meta.prototypes.map(x => x.split(\'：\')[0]).join(\'+\') }}</span>\n          </span>\n          <span class="plan-item__time">{{ formatTime(p.generatedAt) }}</span>\n          <span class="plan-item__toggle">{{ expandedPlan === i ? \'收起 ▴\' : \'展开 ▾\' }}</span>\n        </div>\n        <pre v-show="expandedPlan === i" class="plan-item__body">{{ p.content }}</pre>\n      </div>\n    </section>\n\n    \x3c!-- 推进历史 --\x3e\n    <section class="sec">\n      <div class="sec__head">\n        <span class="sec__title">🚀 推进历史</span>\n        <span class="sec__count">{{ store.advances.length }}</span>\n      </div>\n      <div v-if="store.advances.length === 0" class="empty-tip">还没有推进指令。生成后会在每次请求时注入「当前转折方向」。</div>\n      <div v-for="a in advanceHistory" :key="a.generatedAt" class="adv-item" :class="{ \'adv-item--resolved\': a.resolved }">\n        <span class="adv-item__badge" :class="a.resolved ? \'badge--muted\' : \'badge--live\'">{{ a.resolved ? \'已覆盖\' : \'生效中\' }}</span>\n        <span class="adv-item__text">{{ a.content }}</span>\n        <span class="adv-item__time">#{{ a.floor }} · {{ formatTime(a.generatedAt) }}</span>\n      </div>\n    </section>\n\n    \x3c!-- NPC 动向 --\x3e\n    <section class="sec">\n      <div class="sec__head">\n        <span class="sec__title">🎭 NPC 动向</span>\n        <span class="sec__count">{{ latestNpcCount }}</span>\n      </div>\n      <div v-if="!latestNpc" class="empty-tip">还没有 NPC 动向。生成推进时会自动联动，也可单独生成。</div>\n      <div class="npc-grid">\n        <div v-for="n in latestNpc?.npcs || []" :key="n.name" class="npc-card">\n          <div class="npc-card__name">{{ n.name }}</div>\n          <div v-if="n.thought" class="npc-field"><span>想法</span>{{ n.thought }}</div>\n          <div v-if="n.behavior" class="npc-field"><span>行为</span>{{ n.behavior }}</div>\n          <div v-if="n.personality" class="npc-field npc-field--good"><span>性格</span>{{ n.personality }}</div>\n          <div v-if="n.likelyAction" class="npc-field npc-field--act"><span>行动</span>{{ n.likelyAction }}</div>\n        </div>\n      </div>\n    </section>\n  </div>\n</template>\n\n<script setup lang="ts">\nimport { computed, ref } from \'vue\';\nimport { RHYTHMS, type RhythmKey, usePlotPlannerStore } from \'./store\';\n\nconst store = usePlotPlannerStore();\nconst rhythms = RHYTHMS;\nconst depthOptions = [5, 10, 20, 50];\nconst advanceDepthOptions = [3, 5, 10, 20, 50];\nconst rangeFrom = ref<number | null>(null);\nconst rangeTo = ref<number | null>(null);\nconst expandedPlan = ref<number | null>(0);\n\nconst latestPlan = computed(() => store.plans[store.plans.length - 1] || null);\nconst latestPlanStale = computed(() => latestPlan.value?.stale === true);\nconst activeAdvance = computed(() => [...store.advances].reverse().find(a => !a.resolved) || null);\nconst planHistory = computed(() => [...store.plans].reverse());\nconst advanceHistory = computed(() => [...store.advances].reverse());\nconst latestNpc = computed(() => store.npcPlans.length ? store.npcPlans[store.npcPlans.length - 1] : null);\nconst latestNpcCount = computed(() => latestNpc.value?.npcs.length || 0);\n\n/** 一键规划进行中（分析/检测/推演任一步） */\nconst planBusy = computed(() => !!store.planStep || store.loading || store.detecting || store.npcLoading);\n/** 注入总开关：三路全开视为开 */\nconst injectAll = computed(() =>\n  store.settings.injectPlanIntoContext && store.settings.injectPushIntoContext && store.settings.injectNpcIntoContext);\n\nconst promptTabs = [\n  { key: \'systemPrompt\' as const, label: \'📖 底稿提示词\', reset: () => store.resetSystemPrompt() },\n  { key: \'pushPrompt\' as const, label: \'🚀 推进提示词\', reset: () => store.resetPushPrompt() },\n  { key: \'npcPrompt\' as const, label: \'🎭 NPC动向提示词\', reset: () => store.resetNpcPrompt() },\n];\n\nfunction coverageText(p: { coverage: { start: number; end: number } | null }) {\n  return p.coverage ? `第${p.coverage.start}-${p.coverage.end}楼` : \'全区间\';\n}\nfunction togglePlan(i: number) {\n  expandedPlan.value = expandedPlan.value === i ? null : i;\n}\n\nfunction onRhythm(key: RhythmKey) {\n  store.updateSettings({ rhythm: key });\n}\n\nasync function onRunFullPlan() {\n  const r = await store.runFullPlan();\n  if (r.plan) {\n    const bits: string[] = [\'底稿已生成\'];\n    if (r.stage) {\n      bits.push(`阶段 ${r.stage.stage}·序列${r.stage.sequence}`);\n      if (r.npc) bits.push(`${r.npc.npcs.length} 个NPC动向`);\n      toastr.success(bits.join(\'，\'), \'一键规划\');\n    } else {\n      // 底稿成功但节拍检测失败：明确告知原因与补救路径，不静默\n      toastr.warning(`底稿已生成，但节拍检测失败：${store.error || \'未知原因\'}。可稍后点「🧭 重新检测阶段」重试。`, \'一键规划\');\n    }\n  } else if (store.error) {\n    toastr.error(store.error, \'一键规划失败\');\n  }\n}\nasync function onRangePlan() {\n  if (rangeFrom.value == null || rangeTo.value == null || rangeTo.value < rangeFrom.value) {\n    toastr.warning(\'请填写有效楼层区间（起 ≤ 止）\', \'剧情规划大师\');\n    return;\n  }\n  const r = await store.generatePlan(false, { from: rangeFrom.value, to: rangeTo.value });\n  if (r) toastr.success(`区间 ${rangeFrom.value}-${rangeTo.value} 补跑完成`, \'剧情规划大师\');\n}\nasync function onConsolidate() {\n  const r = await store.consolidatePlan();\n  if (r) toastr.success(\'底稿已整理\', \'剧情规划大师\');\n}\nasync function onGenerateAdvance() {\n  const r = await store.generateAdvance();\n  if (r) toastr.success(\'推进指令已生成\', \'剧情规划大师\');\n}\nasync function onFetchModels() { await store.fetchModels(); }\n\nfunction onSettingsChange() { store.updateSettings(); }\nfunction onSettingToggle(key: \'beatSyncEnabled\' | \'useSummaryContext\' | \'autoBeat\', e: Event) {\n  store.updateSettings({ [key]: (e.target as HTMLInputElement).checked });\n}\nfunction onInjectAllToggle(e: Event) {\n  const on = (e.target as HTMLInputElement).checked;\n  store.updateSettings({ injectPlanIntoContext: on, injectPushIntoContext: on, injectNpcIntoContext: on });\n}\nfunction onAutoGenerateToggle(e: Event) { store.updateSettings({ autoGenerate: (e.target as HTMLInputElement).checked }); }\nfunction onAutoAdvanceToggle(e: Event) { store.updateSettings({ autoAdvance: (e.target as HTMLInputElement).checked }); }\nfunction onNpcEnabledToggle(e: Event) { store.updateSettings({ npcEnabled: (e.target as HTMLInputElement).checked }); }\nfunction onNpcAutoToggle(e: Event) { store.updateSettings({ npcAutoWithAdvance: (e.target as HTMLInputElement).checked }); }\nfunction onResetPrompt() { store.resetSystemPrompt(); toastr.info(\'已恢复为默认提示词模板\', \'剧情规划大师\'); }\nfunction onResetPushPrompt() { store.resetPushPrompt(); toastr.info(\'已恢复为默认推进提示词\', \'剧情规划大师\'); }\nfunction onResetNpcPrompt() { store.resetNpcPrompt(); toastr.info(\'已恢复为默认NPC动向提示词\', \'剧情规划大师\'); }\n\nasync function onDetectStage() {\n  const r = await store.detectStage();\n  if (r) toastr.success(`当前阶段：${r.stage} · 序列${r.sequence}`, \'剧情规划大师\');\n}\n\nfunction formatTime(ts: number) {\n  const d = new Date(ts);\n  const pad = (n: number) => String(n).padStart(2, \'0\');\n  return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;\n}\n<\/script>\n\n\n<style scoped>\n.plot-workbench {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  color: #3a2c15;\n}\n\n/* ── 统计卡 ── */\n.stat-row {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 6px;\n}\n.stat-card {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 7px 8px;\n  border-radius: 10px;\n  background: rgba(255, 252, 243, 0.75);\n  border: 1px solid rgba(122, 90, 44, 0.28);\n  box-shadow: 0 1px 3px rgba(90, 62, 20, 0.08);\n  min-width: 0;\n}\n.stat-card--live { border-color: rgba(184, 134, 11, 0.6); background: linear-gradient(160deg, rgba(255, 240, 200, 0.9), rgba(255, 228, 160, 0.65)); }\n.stat-card--warn { border-color: rgba(200, 60, 40, 0.55); }\n.stat-card__icon { font-size: 15px; }\n.stat-card__body { min-width: 0; }\n.stat-card__value { font-weight: 800; font-size: 13px; line-height: 1.1; white-space: nowrap; }\n.stat-card__label { font-size: 10px; color: rgba(109, 88, 54, 0.8); white-space: nowrap; }\n\n/* ── 节拍 hero ── */\n.beat-hero {\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: linear-gradient(150deg, #5d4322, #7a5a2c 70%, #8a6a36);\n  color: #ffedc4;\n  border: 1px solid rgba(184, 134, 11, 0.65);\n  box-shadow: 0 4px 12px rgba(90, 62, 20, 0.3), inset 0 1px 0 rgba(255, 235, 180, 0.25);\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.beat-hero--empty {\n  background: rgba(255, 252, 243, 0.6);\n  color: rgba(109, 88, 54, 0.85);\n  border: 1px dashed rgba(122, 90, 44, 0.4);\n  box-shadow: none;\n  font-size: 12px;\n  align-items: center;\n}\n.beat-hero__head { display: flex; align-items: baseline; gap: 8px; }\n.beat-hero__stage {\n  font-size: 22px;\n  font-weight: 900;\n  line-height: 1;\n  color: #ffd97a;\n  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);\n}\n.beat-hero__seq { font-size: 12px; font-weight: 700; color: #ffe9b8; }\n.beat-hero__time { margin-left: auto; font-size: 10px; color: rgba(255, 237, 196, 0.65); }\n.beat-hero__goal { font-size: 14px; font-weight: 700; line-height: 1.45; }\n.beat-hero__next { font-size: 12px; line-height: 1.5; }\n.beat-hero__next b {\n  display: inline-block;\n  padding: 0 5px;\n  margin-right: 6px;\n  border-radius: 5px;\n  background: rgba(255, 217, 122, 0.25);\n  font-size: 10px;\n}\n.beat-hero__conflicts { display: flex; flex-wrap: wrap; gap: 4px; }\n\n.chip {\n  display: inline-block;\n  padding: 2px 8px;\n  border-radius: 999px;\n  font-size: 11px;\n  line-height: 1.4;\n}\n.chip--conflict { background: rgba(220, 90, 60, 0.3); color: #ffd9c9; border: 1px solid rgba(255, 160, 130, 0.4); }\n\n/* ── 节奏三档 ── */\n.rhythm-row {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 6px;\n}\n.rhythm-btn {\n  padding: 7px 4px;\n  border-radius: 9px;\n  border: 1px solid rgba(122, 90, 44, 0.35);\n  background: rgba(255, 252, 243, 0.7);\n  color: #5d4322;\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n.rhythm-btn:hover { background: rgba(255, 240, 200, 0.9); }\n.rhythm-btn--on {\n  background: linear-gradient(160deg, #5d4322, #7a5a2c);\n  color: #ffe9b8;\n  border-color: rgba(184, 134, 11, 0.6);\n  box-shadow: 0 2px 6px rgba(90, 62, 20, 0.3), inset 0 1px 0 rgba(255, 235, 180, 0.25);\n}\n.rhythm-desc {\n  margin-top: -4px;\n  padding: 0 2px;\n  font-size: 11px;\n  line-height: 1.5;\n  color: rgba(109, 88, 54, 0.85);\n}\n.btn--full { grid-column: 1 / -1; background: linear-gradient(135deg, #b8860b, #d9a83c); color: #2c1e08; }\n/* ── 按钮 ── */\n.action-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 6px;\n}\n.btn {\n  border: 1px solid transparent;\n  border-radius: 10px;\n  padding: 8px 10px;\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  color: #fff8e8;\n  transition: filter 0.15s ease, transform 0.1s ease;\n}\n.btn:active:not(:disabled) { transform: scale(0.98); }\n.btn:disabled { opacity: 0.55; cursor: wait; }\n.btn--primary { background: linear-gradient(135deg, #8a6a36, #a5823f); border-color: rgba(122, 90, 44, 0.6); }\n.btn--danger { background: linear-gradient(135deg, #b4552d, #cf7440); }\n.btn--accent { background: linear-gradient(135deg, #5b4a8a, #7a63b0); }\n.btn--slate { background: linear-gradient(135deg, #5a5245, #746a58); }\n.btn--ghost {\n  background: rgba(255, 252, 243, 0.7);\n  color: #5d4322;\n  border-color: rgba(122, 90, 44, 0.4);\n  font-weight: 600;\n}\n.btn--ghost:hover:not(:disabled) { background: rgba(255, 240, 200, 0.9); }\n.btn--sm { padding: 4px 8px; font-size: 12px; border-radius: 8px; width: auto !important; }\n.btn--xs { padding: 1px 6px; font-size: 10px; border-radius: 6px; width: auto !important; }\n\n/* ── 高级折叠 ── */\n.adv-box {\n  border: 1px solid rgba(122, 90, 44, 0.3);\n  border-radius: 10px;\n  background: rgba(255, 252, 243, 0.55);\n  overflow: hidden;\n}\n.adv-box__summary {\n  padding: 7px 10px;\n  font-size: 12px;\n  font-weight: 700;\n  color: #6d5836;\n  cursor: pointer;\n  user-select: none;\n  list-style: none;\n}\n.adv-box__summary::before { content: \'▸ \'; }\n.adv-box[open] .adv-box__summary::before { content: \'▾ \'; }\n.adv-box__summary:hover { background: rgba(184, 134, 11, 0.08); }\n.adv-box__body { padding: 2px 10px 10px; display: flex; flex-direction: column; gap: 10px; }\n.adv-sec__title { font-size: 11px; font-weight: 800; color: #8a6a36; margin-bottom: 5px; letter-spacing: 0.5px; }\n.adv-sec { display: flex; flex-direction: column; }\n\n.switch-row {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 12px;\n  padding: 2px 0;\n  color: #4a3418;\n}\n.switch-row input[type="checkbox"] { accent-color: #8a6a36; }\n.inp--tail { margin-left: auto; width: 58px; }\n\n.pair-row { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }\n.pair-row__item { display: flex; flex-direction: column; gap: 3px; font-size: 11px; color: #6d5836; }\n.model-row { display: flex; gap: 6px; margin-top: 6px; }\n.model-row .inp { flex: 1; }\n.range-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }\n.range-sep { color: rgba(109, 88, 54, 0.6); }\n\n.inp {\n  width: 100%;\n  padding: 6px 8px;\n  border-radius: 8px;\n  border: 1px solid rgba(122, 90, 44, 0.35);\n  background: rgba(255, 253, 246, 0.9);\n  color: #3a2c15;\n  font-size: 12px;\n  box-sizing: border-box;\n  font-family: inherit;\n}\n.inp--num { width: 64px; }\n.inp--area { min-height: 130px; resize: vertical; line-height: 1.5; }\n.inp:focus { outline: 2px solid rgba(184, 134, 11, 0.35); }\n\n.prompt-fold { border-top: 1px dashed rgba(122, 90, 44, 0.25); padding-top: 6px; margin-top: 6px; }\n.prompt-fold:first-of-type { border-top: 0; margin-top: 0; padding-top: 0; }\n.prompt-fold__summary {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  font-size: 12px;\n  font-weight: 600;\n  color: #5d4322;\n  cursor: pointer;\n  user-select: none;\n  list-style: none;\n}\n.prompt-fold__summary::before { content: \'▸ \'; color: #8a6a36; }\n.prompt-fold[open] .prompt-fold__summary::before { content: \'▾ \'; }\n\n/* ── 错误条 ── */\n.error-bar {\n  padding: 7px 10px;\n  border-radius: 9px;\n  background: rgba(200, 60, 40, 0.12);\n  border: 1px solid rgba(200, 60, 40, 0.4);\n  color: #8c2f1d;\n  font-size: 12px;\n  line-height: 1.5;\n}\n\n/* ── 分区 ── */\n.sec { display: flex; flex-direction: column; gap: 6px; }\n.sec__head { display: flex; align-items: center; gap: 6px; }\n.sec__title { font-size: 13px; font-weight: 800; color: #5d4322; letter-spacing: 0.5px; }\n.sec__count {\n  min-width: 20px;\n  padding: 0 6px;\n  text-align: center;\n  border-radius: 999px;\n  background: rgba(122, 90, 44, 0.16);\n  color: #5d4322;\n  font-size: 11px;\n  font-weight: 700;\n  line-height: 18px;\n}\n.empty-tip {\n  padding: 9px 11px;\n  border: 1px dashed rgba(122, 90, 44, 0.35);\n  border-radius: 9px;\n  background: rgba(255, 252, 243, 0.5);\n  color: rgba(109, 88, 54, 0.85);\n  font-size: 12px;\n  line-height: 1.55;\n}\n\n/* ── 规划历史 ── */\n.plan-item {\n  border: 1px solid rgba(122, 90, 44, 0.3);\n  border-radius: 10px;\n  background: rgba(255, 252, 243, 0.72);\n  overflow: hidden;\n}\n.plan-item--stale { opacity: 0.72; border-style: dashed; }\n.plan-item__head {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 6px 9px;\n  cursor: pointer;\n  user-select: none;\n  font-size: 11px;\n}\n.plan-item__head:hover { background: rgba(184, 134, 11, 0.08); }\n.plan-item__time { color: rgba(109, 88, 54, 0.75); }\n.plan-item__toggle { margin-left: auto; color: #8a6a36; font-weight: 700; }\n.plan-item__body {\n  margin: 0;\n  padding: 9px 11px;\n  border-top: 1px solid rgba(122, 90, 44, 0.2);\n  background: rgba(255, 253, 246, 0.85);\n  font-size: 12px;\n  line-height: 1.6;\n  white-space: pre-wrap;\n  font-family: inherit;\n  max-height: 320px;\n  overflow-y: auto;\n}\n.badge {\n  display: inline-block;\n  padding: 1px 7px;\n  border-radius: 999px;\n  font-size: 10px;\n  font-weight: 700;\n  white-space: nowrap;\n}\n.badge--ok { background: rgba(90, 130, 60, 0.16); color: #4a6a2a; }\n.badge--stale { background: rgba(200, 60, 40, 0.14); color: #a03322; }\n.badge--live { background: rgba(184, 134, 11, 0.18); color: #8a6a10; }\n.badge--muted { background: rgba(122, 90, 44, 0.14); color: rgba(93, 67, 34, 0.8); }\n.badge--rhythm { background: rgba(91, 74, 138, 0.14); color: #5b4a8a; }\n.badge--fortune { background: rgba(184, 134, 11, 0.2); color: #8a6a10; }\n.badge--downfall { background: rgba(200, 60, 40, 0.14); color: #a03322; }\n.badge--proto { background: rgba(70, 130, 120, 0.14); color: #2f6a5e; }\n.plan-meta { display: inline-flex; gap: 4px; flex-wrap: wrap; min-width: 0; }\n\n/* ── 推进历史 ── */\n.adv-item {\n  display: flex;\n  align-items: baseline;\n  gap: 7px;\n  padding: 6px 9px;\n  border: 1px solid rgba(122, 90, 44, 0.26);\n  border-radius: 9px;\n  background: rgba(255, 252, 243, 0.72);\n  font-size: 12px;\n}\n.adv-item--resolved { opacity: 0.65; }\n.adv-item__text { flex: 1; min-width: 0; line-height: 1.5; }\n.adv-item__time { font-size: 10px; color: rgba(109, 88, 54, 0.7); white-space: nowrap; }\n\n/* ── NPC 卡片 ── */\n.npc-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));\n  gap: 7px;\n}\n.npc-card {\n  padding: 8px 10px;\n  border-radius: 10px;\n  background: linear-gradient(165deg, rgba(255, 252, 243, 0.92), rgba(248, 240, 220, 0.85));\n  border: 1px solid rgba(122, 90, 44, 0.32);\n  box-shadow: 0 1px 4px rgba(90, 62, 20, 0.1);\n}\n.npc-card__name {\n  font-weight: 800;\n  font-size: 13px;\n  color: #5d4322;\n  padding-bottom: 5px;\n  margin-bottom: 5px;\n  border-bottom: 1px solid rgba(184, 134, 11, 0.3);\n}\n.npc-field {\n  display: flex;\n  gap: 5px;\n  font-size: 11px;\n  line-height: 1.55;\n  padding: 2px 0;\n  color: #4a3418;\n}\n.npc-field > span {\n  flex: 0 0 auto;\n  margin-top: 1px;\n  padding: 0 5px;\n  height: 16px;\n  line-height: 16px;\n  border-radius: 5px;\n  font-size: 9.5px;\n  font-weight: 700;\n  background: rgba(122, 90, 44, 0.14);\n  color: #6d5836;\n}\n.npc-field--good > span { background: rgba(90, 130, 60, 0.16); color: #4a6a2a; }\n.npc-field--dark > span { background: rgba(140, 60, 90, 0.14); color: #8c3a5a; }\n.npc-field--act > span { background: rgba(184, 134, 11, 0.2); color: #8a6a10; }\n</style>\n'],sourceRoot:''}]);const i=s;t.d(n,['default',0,i])},200(e,n,t){t.r(n);var a=t(341),r=t.n(a),o=t(275),s=t.n(o)()(r());s.push([e.id,'.hub-ball[data-v-2a5cc544]{width:56px;height:56px;position:relative;border-radius:50%;background:linear-gradient(135deg,#7c3aed,#a855f7);border:2px solid rgba(255,217,122,0.6);box-shadow:0 8px 28px rgba(124,58,237,0.55),0 0 0 4px rgba(168,85,247,0.18),inset 0 1px 0 rgba(255,255,255,0.28);display:grid;place-items:center;cursor:grab;touch-action:none;transition:transform 180ms cubic-bezier(0.34,1.56,0.64,1),box-shadow 180ms ease;user-select:none;-webkit-user-select:none}.hub-ball[data-v-2a5cc544]:active{cursor:grabbing;transform:scale(0.92)}.hub-ball__glow[data-v-2a5cc544]{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,0.25) 0%,transparent 60%);pointer-events:none}.hub-ball__core[data-v-2a5cc544]{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.3);pointer-events:none}.hub-ball__icon[data-v-2a5cc544]{display:block;color:#ffd97a;filter:drop-shadow(0 0 4px rgba(255,217,122,0.85)) drop-shadow(0 1px 3px rgba(0,0,0,0.4))}.hub-shell[data-v-2a5cc544]{position:relative;display:flex;flex-direction:column;width:100%;height:100%;border-radius:14px;overflow:hidden;background:radial-gradient(1200px 400px at 20% -10%,rgba(255,236,190,0.55),transparent 60%),linear-gradient(160deg,#f8f3e6 0%,#f3ecda 55%,#efe6cf 100%);border:1px solid rgba(122,90,44,0.45);box-shadow:0 24px 56px rgba(30,20,5,0.4),inset 0 1px 0 rgba(255,255,255,0.65);color:#3a2c15;font-family:\'Source Han Serif SC\',\'Noto Serif SC\',\'STSong\',serif}.hub-header[data-v-2a5cc544]{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:9px 12px;cursor:grab;-webkit-user-select:none;user-select:none;background:linear-gradient(180deg,#4a3418,#3a2910);color:#f3e2b3;border-bottom:2px solid #b8860b}.hub-header[data-v-2a5cc544]:active{cursor:grabbing}.hub-header__orn[data-v-2a5cc544]{color:#d9a83c;font-size:12px}.hub-header__title[data-v-2a5cc544]{flex:1;text-align:center;font-weight:700;letter-spacing:2px;font-size:14px;text-shadow:0 1px 0 rgba(0,0,0,0.4)}.hub-header__actions[data-v-2a5cc544]{display:flex;gap:6px}.hub-icon-btn[data-v-2a5cc544]{width:24px;height:24px;border:1px solid rgba(217,168,60,0.5);background:rgba(255,226,150,0.1);color:#f3e2b3;border-radius:6px;cursor:pointer;font-size:13px;line-height:1}.hub-icon-btn[data-v-2a5cc544]:hover{background:rgba(217,168,60,0.3)}.hub-body[data-v-2a5cc544]{flex:1;min-height:0;display:flex}.hub-rail[data-v-2a5cc544]{flex:0 0 76px;display:flex;flex-direction:column;gap:6px;padding:10px 8px;background:linear-gradient(180deg,rgba(122,90,44,0.14),rgba(122,90,44,0.05));border-right:1px solid rgba(122,90,44,0.28)}.hub-rail__item[data-v-2a5cc544]{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 2px 7px;border:1px solid transparent;border-radius:10px;background:transparent;color:#6d5836;cursor:pointer;transition:all 0.16s ease}.hub-rail__item[data-v-2a5cc544]:hover{background:rgba(184,134,11,0.12);color:#4a3418}.hub-rail__item--active[data-v-2a5cc544]{background:linear-gradient(160deg,#5d4322,#7a5a2c);color:#ffe9b8;border-color:rgba(184,134,11,0.55);box-shadow:0 3px 8px rgba(90,62,20,0.35),inset 0 1px 0 rgba(255,235,180,0.25)}.hub-rail__icon[data-v-2a5cc544]{font-size:17px;line-height:1}.hub-rail__label[data-v-2a5cc544]{font-size:11px;font-weight:600;letter-spacing:0.5px}.hub-rail__spacer[data-v-2a5cc544]{flex:1}.hub-rail__foot[data-v-2a5cc544]{text-align:center;font-size:10px;line-height:1.5;letter-spacing:2px;color:rgba(109,88,54,0.55);writing-mode:horizontal-tb}.hub-content[data-v-2a5cc544]{flex:1;min-width:0;overflow-y:auto;overflow-x:hidden;padding:10px}.hub-content--flush[data-v-2a5cc544]{padding:0}.hub-content[data-v-2a5cc544]::-webkit-scrollbar{width:8px}.hub-content[data-v-2a5cc544]::-webkit-scrollbar-thumb{background:rgba(122,90,44,0.35);border-radius:4px;border:2px solid transparent;background-clip:content-box}.hub-content[data-v-2a5cc544]::-webkit-scrollbar-track{background:transparent}.hub-resize[data-v-2a5cc544]{position:absolute;right:0;bottom:0;width:18px;height:18px;cursor:nwse-resize;touch-action:none;z-index:10}.hub-resize[data-v-2a5cc544]::after{content:\'\';position:absolute;right:3px;bottom:3px;width:9px;height:9px;border-right:2px solid rgba(122,90,44,0.65);border-bottom:2px solid rgba(122,90,44,0.65);border-radius:0 0 3px 0}.hub-resize[data-v-2a5cc544]:hover::after{border-color:#b8860b}\n','',{version:3,sources:['webpack://./src/功能整合悬浮窗/App.vue'],names:[],mappings:'AAkJA,2BACE,UAAW,CACX,WAAY,CACZ,iBAAkB,CAClB,iBAAkB,CAClB,kDAAqD,CACrD,sCAA0C,CAC1C,gHAGyC,CACzC,YAAa,CACb,kBAAmB,CACnB,WAAY,CACZ,iBAAkB,CAClB,+EAAoF,CACpF,gBAAiB,CACjB,wBACF,CACA,kCACE,eAAgB,CAChB,qBACF,CACA,iCACE,iBAAkB,CAClB,OAAQ,CACR,iBAAkB,CAClB,uFAA6F,CAC7F,mBACF,CACA,iCACE,UAAW,CACX,WAAY,CACZ,iBAAkB,CAClB,YAAa,CACb,kBAAmB,CACnB,iCAAqC,CACrC,sCAA0C,CAC1C,mBACF,CACA,iCACE,aAAc,CACd,aAAc,CACd,yFACF,CAKA,4BACE,iBAAkB,CAClB,YAAa,CACb,qBAAsB,CACtB,UAAW,CACX,WAAY,CACZ,kBAAmB,CACnB,eAAgB,CAChB,uJAEgE,CAChE,qCAAyC,CACzC,6EAEyC,CACzC,aAAc,CACd,gEACF,CAGA,6BACE,aAAc,CACd,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,gBAAiB,CACjB,WAAY,CACZ,wBAAiB,CAAjB,gBAAiB,CACjB,kDAAqD,CACrD,aAAc,CACd,+BACF,CACA,oCAAqB,eAAkB,CACvC,kCAAmB,aAAc,CAAE,cAAiB,CACpD,oCACE,MAAO,CACP,iBAAkB,CAClB,eAAgB,CAChB,kBAAmB,CACnB,cAAe,CACf,mCACF,CACA,sCAAuB,YAAa,CAAE,OAAU,CAChD,+BACE,UAAW,CACX,WAAY,CACZ,qCAAyC,CACzC,gCAAoC,CACpC,aAAc,CACd,iBAAkB,CAClB,cAAe,CACf,cAAe,CACf,aACF,CACA,qCAAsB,+BAAqC,CAG3D,2BACE,MAAO,CACP,YAAa,CACb,YACF,CACA,2BACE,aAAc,CACd,YAAa,CACb,qBAAsB,CACtB,OAAQ,CACR,gBAAiB,CACjB,4EAAqF,CACrF,2CACF,CACA,iCACE,YAAa,CACb,qBAAsB,CACtB,kBAAmB,CACnB,OAAQ,CACR,mBAAoB,CACpB,4BAA6B,CAC7B,kBAAmB,CACnB,sBAAuB,CACvB,aAAc,CACd,cAAe,CACf,yBACF,CACA,uCAAwB,gCAAoC,CAAE,aAAgB,CAC9E,yCACE,kDAAqD,CACrD,aAAc,CACd,kCAAsC,CACtC,6EACF,CACA,iCAAkB,cAAe,CAAE,aAAgB,CACnD,kCAAmB,cAAe,CAAE,eAAgB,CAAE,oBAAuB,CAC7E,mCAAoB,MAAS,CAC7B,iCACE,iBAAkB,CAClB,cAAe,CACf,eAAgB,CAChB,kBAAmB,CACnB,0BAA8B,CAC9B,0BACF,CAGA,8BACE,MAAO,CACP,WAAY,CACZ,eAAgB,CAChB,iBAAkB,CAClB,YACF,CACA,qCAAsB,SAAY,CAClC,iDAAkC,SAAY,CAC9C,uDACE,+BAAmC,CACnC,iBAAkB,CAClB,4BAA6B,CAC7B,2BACF,CACA,uDAAwC,sBAAyB,CAGjE,6BACE,iBAAkB,CAClB,OAAQ,CACR,QAAS,CACT,UAAW,CACX,WAAY,CACZ,kBAAmB,CACnB,iBAAkB,CAClB,UACF,CACA,oCACE,UAAW,CACX,iBAAkB,CAClB,SAAU,CACV,UAAW,CACX,SAAU,CACV,UAAW,CACX,2CAA+C,CAC/C,4CAAgD,CAChD,uBACF,CACA,0CACE,oBACF',sourcesContent:['<template>\r\n  \x3c!-- 折叠态：统一悬浮球 --\x3e\r\n  <div v-if="!panelState.expanded" class="hub-ball" data-fab-ball="1">\r\n    <div class="hub-ball__glow"></div>\r\n    <div class="hub-ball__core">\r\n      <svg class="hub-ball__icon" viewBox="0 0 28 28" width="26" height="26" fill="none" aria-hidden="true">\r\n        <g stroke="currentColor" stroke-width="1.1" opacity="0.7" stroke-linecap="round">\r\n          <line x1="14" y1="1.6" x2="14" y2="4.4"/>\r\n          <line x1="14" y1="23.6" x2="14" y2="26.4"/>\r\n          <line x1="1.6" y1="14" x2="4.4" y2="14"/>\r\n          <line x1="23.6" y1="14" x2="26.4" y2="14"/>\r\n          <line x1="5.3" y1="5.3" x2="7.5" y2="7.5"/>\r\n          <line x1="20.5" y1="20.5" x2="22.7" y2="22.7"/>\r\n          <line x1="22.7" y1="5.3" x2="20.5" y2="7.5"/>\r\n          <line x1="7.5" y1="20.5" x2="5.3" y2="22.7"/>\r\n        </g>\r\n        <circle cx="14" cy="14" r="9.6" stroke="currentColor" stroke-width="1" opacity="0.45"/>\r\n        <path d="M14 3.8 L15.4 11 L15.4 12.6 L12.6 12.6 L12.6 11 Z" fill="currentColor"/>\r\n        <path d="M10 13.4 L18 13.4 L18 14.4 L16.4 15.2 L11.6 15.2 L10 14.4 Z" fill="currentColor"/>\r\n        <path d="M12.8 15.2 L15.2 15.2 L15.2 17.6 L12.8 17.6 Z" fill="currentColor"/>\r\n        <path d="M14 17.4 L15.4 19.4 L14 21.4 L12.6 19.4 Z" fill="currentColor"/>\r\n      </svg>\r\n    </div>\r\n  </div>\r\n\r\n  \x3c!-- 展开态：羊皮纸工作台（侧栏模块 + 内容区 + 缩放手柄） --\x3e\r\n  <div v-else class="hub-shell">\r\n    <header class="hub-header" data-drag-handle="1">\r\n      <span class="hub-header__orn">✦</span>\r\n      <span class="hub-header__title">{{ currentTab.label }}</span>\r\n      <span class="hub-header__orn">✦</span>\r\n      <div class="hub-header__actions">\r\n        <button class="hub-icon-btn" type="button" :title="maximized ? \'还原窗口\' : \'铺满窗口\'" @click.stop="requestToggleMaximize()">{{ maximized ? \'❐\' : \'⛶\' }}</button>\r\n        <button class="hub-icon-btn" type="button" title="收起" @click.stop="requestCollapse">─</button>\r\n      </div>\r\n    </header>\r\n\r\n    <div class="hub-body">\r\n      \x3c!-- 左侧模块栏 --\x3e\r\n      <nav class="hub-rail">\r\n        <button\r\n          v-for="t in tabs"\r\n          :key="t.id"\r\n          type="button"\r\n          class="hub-rail__item"\r\n          :class="{ \'hub-rail__item--active\': t.id === activeTab }"\r\n          @click="activeTab = t.id"\r\n        >\r\n          <span class="hub-rail__icon">{{ t.icon }}</span>\r\n          <span class="hub-rail__label">{{ t.label }}</span>\r\n        </button>\r\n        <div class="hub-rail__spacer"></div>\r\n        <div class="hub-rail__foot">伊瑟利亚<br/>工作台</div>\r\n      </nav>\r\n\r\n      \x3c!-- 内容区 --\x3e\r\n      <main class="hub-content" :class="{ \'hub-content--flush\': activeTab === \'hero\' }">\r\n        <PlotPanel v-if="activeTab === \'plot\'" />\r\n        <HeroPanel v-else-if="activeTab === \'hero\'" :panel-state="heroPanelState" />\r\n        <SummaryPanel v-else />\r\n      </main>\r\n    </div>\r\n\r\n    \x3c!-- 右下角缩放手柄 --\x3e\r\n    <div\r\n      v-if="!maximized"\r\n      class="hub-resize"\r\n      title="拖拽调整窗口大小"\r\n      @pointerdown.stop.prevent="onResizeStart"\r\n    ></div>\r\n  </div>\r\n</template>\r\n\r\n<script setup lang="ts">\r\nimport { computed, ref } from \'vue\';\r\nimport PlotPanel from \'../剧情规划大师/App.vue\';\r\nimport SummaryPanel from \'../总结助手/App.vue\';\r\nimport HeroPanel from \'../英灵功能/App.vue\';\r\n\r\nconst props = defineProps<{\r\n  panelState: { expanded: boolean; collapsed: boolean };\r\n  requestCollapse: () => void;\r\n  requestResize: (w: number, h: number) => void;\r\n  requestToggleMaximize: () => void;\r\n  winLayout?: { maximized: boolean };\r\n}>();\r\n\r\nconst maximized = computed(() => props.winLayout?.maximized === true);\r\n\r\n// 英灵殿面板内嵌时始终保持展开态（只显示羊皮卷面板，不显示它自己的悬浮球）\r\nconst heroPanelState = { expanded: true, collapsed: false };\r\n\r\nconst tabs = [\r\n  { id: \'plot\', icon: \'📖\', label: \'剧情规划\' },\r\n  { id: \'hero\', icon: \'✦\', label: \'英灵殿\' },\r\n  { id: \'summary\', icon: \'📜\', label: \'总结档案\' },\r\n] as const;\r\n\r\ntype TabId = (typeof tabs)[number][\'id\'];\r\n\r\nconst activeTab = ref<TabId>(\'plot\');\r\n\r\nconst currentTab = computed(() => tabs.find(t => t.id === activeTab.value) || tabs[0]);\r\n\r\n// 右下角手柄拖拽缩放：实时改壳尺寸，松手时上报持久化。\r\n// 用 buttons 位与 pointerId 双重校验，防止拖拽中断后监听泄漏导致窗口跟鼠标漂移。\r\nfunction onResizeStart(e: PointerEvent) {\r\n  const target = e.currentTarget as HTMLElement;\r\n  const host = target.closest(\'.hub-shell\') as HTMLElement | null;\r\n  if (!host) return;\r\n  const startW = host.offsetWidth;\r\n  const startH = host.offsetHeight;\r\n  const startX = e.clientX;\r\n  const startY = e.clientY;\r\n  const pid = e.pointerId;\r\n  let lastW = startW;\r\n  let lastH = startH;\r\n  let done = false;\r\n  try { target.setPointerCapture(pid); } catch { /* 已释放则自然结束 */ }\r\n  const onMove = (ev: PointerEvent) => {\r\n    if (done || ev.pointerId !== pid || !(ev.buttons & 1)) { finish(); return; }\r\n    lastW = Math.max(380, startW + (ev.clientX - startX));\r\n    lastH = Math.max(460, startH + (ev.clientY - startY));\r\n    host.style.width = `${lastW}px`;\r\n    host.style.height = `${lastH}px`;\r\n  };\r\n  const finish = () => {\r\n    if (done) return;\r\n    done = true;\r\n    target.removeEventListener(\'pointermove\', onMove);\r\n    target.removeEventListener(\'pointerup\', finish);\r\n    target.removeEventListener(\'pointercancel\', finish);\r\n    target.removeEventListener(\'lostpointercapture\', finish);\r\n    if (lastW !== startW || lastH !== startH) props.requestResize(lastW, lastH);\r\n  };\r\n  target.addEventListener(\'pointermove\', onMove);\r\n  target.addEventListener(\'pointerup\', finish);\r\n  target.addEventListener(\'pointercancel\', finish);\r\n  target.addEventListener(\'lostpointercapture\', finish);\r\n}\r\n<\/script>\r\n\r\n<style scoped>\r\n/* ============================================================\r\n   折叠悬浮球（保留品牌紫金）\r\n   ============================================================ */\r\n.hub-ball {\r\n  width: 56px;\r\n  height: 56px;\r\n  position: relative;\r\n  border-radius: 50%;\r\n  background: linear-gradient(135deg, #7c3aed, #a855f7);\r\n  border: 2px solid rgba(255, 217, 122, 0.6);\r\n  box-shadow:\r\n    0 8px 28px rgba(124, 58, 237, 0.55),\r\n    0 0 0 4px rgba(168, 85, 247, 0.18),\r\n    inset 0 1px 0 rgba(255, 255, 255, 0.28);\r\n  display: grid;\r\n  place-items: center;\r\n  cursor: grab;\r\n  touch-action: none;\r\n  transition: transform 180ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 180ms ease;\r\n  user-select: none;\r\n  -webkit-user-select: none;\r\n}\r\n.hub-ball:active {\r\n  cursor: grabbing;\r\n  transform: scale(0.92);\r\n}\r\n.hub-ball__glow {\r\n  position: absolute;\r\n  inset: 0;\r\n  border-radius: 50%;\r\n  background: radial-gradient(circle at 30% 25%, rgba(255, 255, 255, 0.25) 0%, transparent 60%);\r\n  pointer-events: none;\r\n}\r\n.hub-ball__core {\r\n  width: 42px;\r\n  height: 42px;\r\n  border-radius: 50%;\r\n  display: grid;\r\n  place-items: center;\r\n  background: rgba(255, 255, 255, 0.14);\r\n  border: 1px solid rgba(255, 255, 255, 0.3);\r\n  pointer-events: none;\r\n}\r\n.hub-ball__icon {\r\n  display: block;\r\n  color: #ffd97a;\r\n  filter: drop-shadow(0 0 4px rgba(255, 217, 122, 0.85)) drop-shadow(0 1px 3px rgba(0, 0, 0, 0.4));\r\n}\r\n\r\n/* ============================================================\r\n   羊皮纸工作台（展开态）\r\n   ============================================================ */\r\n.hub-shell {\r\n  position: relative;\r\n  display: flex;\r\n  flex-direction: column;\r\n  width: 100%;\r\n  height: 100%;\r\n  border-radius: 14px;\r\n  overflow: hidden;\r\n  background:\r\n    radial-gradient(1200px 400px at 20% -10%, rgba(255, 236, 190, 0.55), transparent 60%),\r\n    linear-gradient(160deg, #f8f3e6 0%, #f3ecda 55%, #efe6cf 100%);\r\n  border: 1px solid rgba(122, 90, 44, 0.45);\r\n  box-shadow:\r\n    0 24px 56px rgba(30, 20, 5, 0.4),\r\n    inset 0 1px 0 rgba(255, 255, 255, 0.65);\r\n  color: #3a2c15;\r\n  font-family: \'Source Han Serif SC\', \'Noto Serif SC\', \'STSong\', serif;\r\n}\r\n\r\n/* ── 头部 ── */\r\n.hub-header {\r\n  flex: 0 0 auto;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 9px 12px;\r\n  cursor: grab;\r\n  user-select: none;\r\n  background: linear-gradient(180deg, #4a3418, #3a2910);\r\n  color: #f3e2b3;\r\n  border-bottom: 2px solid #b8860b;\r\n}\r\n.hub-header:active { cursor: grabbing; }\r\n.hub-header__orn { color: #d9a83c; font-size: 12px; }\r\n.hub-header__title {\r\n  flex: 1;\r\n  text-align: center;\r\n  font-weight: 700;\r\n  letter-spacing: 2px;\r\n  font-size: 14px;\r\n  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.4);\r\n}\r\n.hub-header__actions { display: flex; gap: 6px; }\r\n.hub-icon-btn {\r\n  width: 24px;\r\n  height: 24px;\r\n  border: 1px solid rgba(217, 168, 60, 0.5);\r\n  background: rgba(255, 226, 150, 0.1);\r\n  color: #f3e2b3;\r\n  border-radius: 6px;\r\n  cursor: pointer;\r\n  font-size: 13px;\r\n  line-height: 1;\r\n}\r\n.hub-icon-btn:hover { background: rgba(217, 168, 60, 0.3); }\r\n\r\n/* ── 主体：左模块栏 + 内容 ── */\r\n.hub-body {\r\n  flex: 1;\r\n  min-height: 0;\r\n  display: flex;\r\n}\r\n.hub-rail {\r\n  flex: 0 0 76px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n  padding: 10px 8px;\r\n  background: linear-gradient(180deg, rgba(122, 90, 44, 0.14), rgba(122, 90, 44, 0.05));\r\n  border-right: 1px solid rgba(122, 90, 44, 0.28);\r\n}\r\n.hub-rail__item {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  gap: 3px;\r\n  padding: 8px 2px 7px;\r\n  border: 1px solid transparent;\r\n  border-radius: 10px;\r\n  background: transparent;\r\n  color: #6d5836;\r\n  cursor: pointer;\r\n  transition: all 0.16s ease;\r\n}\r\n.hub-rail__item:hover { background: rgba(184, 134, 11, 0.12); color: #4a3418; }\r\n.hub-rail__item--active {\r\n  background: linear-gradient(160deg, #5d4322, #7a5a2c);\r\n  color: #ffe9b8;\r\n  border-color: rgba(184, 134, 11, 0.55);\r\n  box-shadow: 0 3px 8px rgba(90, 62, 20, 0.35), inset 0 1px 0 rgba(255, 235, 180, 0.25);\r\n}\r\n.hub-rail__icon { font-size: 17px; line-height: 1; }\r\n.hub-rail__label { font-size: 11px; font-weight: 600; letter-spacing: 0.5px; }\r\n.hub-rail__spacer { flex: 1; }\r\n.hub-rail__foot {\r\n  text-align: center;\r\n  font-size: 10px;\r\n  line-height: 1.5;\r\n  letter-spacing: 2px;\r\n  color: rgba(109, 88, 54, 0.55);\r\n  writing-mode: horizontal-tb;\r\n}\r\n\r\n/* ── 内容区 ── */\r\n.hub-content {\r\n  flex: 1;\r\n  min-width: 0;\r\n  overflow-y: auto;\r\n  overflow-x: hidden;\r\n  padding: 10px;\r\n}\r\n.hub-content--flush { padding: 0; }\r\n.hub-content::-webkit-scrollbar { width: 8px; }\r\n.hub-content::-webkit-scrollbar-thumb {\r\n  background: rgba(122, 90, 44, 0.35);\r\n  border-radius: 4px;\r\n  border: 2px solid transparent;\r\n  background-clip: content-box;\r\n}\r\n.hub-content::-webkit-scrollbar-track { background: transparent; }\r\n\r\n/* ── 缩放手柄 ── */\r\n.hub-resize {\r\n  position: absolute;\r\n  right: 0;\r\n  bottom: 0;\r\n  width: 18px;\r\n  height: 18px;\r\n  cursor: nwse-resize;\r\n  touch-action: none;\r\n  z-index: 10;\r\n}\r\n.hub-resize::after {\r\n  content: \'\';\r\n  position: absolute;\r\n  right: 3px;\r\n  bottom: 3px;\r\n  width: 9px;\r\n  height: 9px;\r\n  border-right: 2px solid rgba(122, 90, 44, 0.65);\r\n  border-bottom: 2px solid rgba(122, 90, 44, 0.65);\r\n  border-radius: 0 0 3px 0;\r\n}\r\n.hub-resize:hover::after {\r\n  border-color: #b8860b;\r\n}\r\n</style>\r\n\r\n\x3c!-- 非 scoped：适配子面板（剧情规划/总结/英灵）在新壳内的宽度表现 --\x3e\r\n<style>\r\n  .hub-content > div,\r\n  .hub-content .panel-card,\r\n  .hub-content .field-input,\r\n  .hub-content .menu_button {\r\n    width: 100% !important;\r\n    box-sizing: border-box !important;\r\n    min-width: 0 !important;\r\n  }\r\n  .hub-content .toggle-row,\r\n  .hub-content .auto-row,\r\n  .hub-content .field-head,\r\n  .hub-content .model-select-row {\r\n    flex-wrap: wrap !important;\r\n  }\r\n  .hub-content [class*="archive"],\r\n  .hub-content [class*="entry"] button {\r\n    width: 100% !important;\r\n    box-sizing: border-box !important;\r\n    min-width: 0 !important;\r\n    white-space: normal !important;\r\n  }\r\n</style>\r\n'],sourceRoot:''}]);const i=s;t.d(n,['default',0,i])},730(e,n,t){t.r(n);var a=t(341),r=t.n(a),o=t(275),s=t.n(o)()(r());s.push([e.id,'.hub-content>div,.hub-content .panel-card,.hub-content .field-input,.hub-content .menu_button{width:100% !important;box-sizing:border-box !important;min-width:0 !important}.hub-content .toggle-row,.hub-content .auto-row,.hub-content .field-head,.hub-content .model-select-row{flex-wrap:wrap !important}.hub-content [class*="archive"],.hub-content [class*="entry"] button{width:100% !important;box-sizing:border-box !important;min-width:0 !important;white-space:normal !important}\n','',{version:3,sources:['webpack://./src/功能整合悬浮窗/App.vue'],names:[],mappings:'AAyVE,8FAIE,qBAAsB,CACtB,gCAAiC,CACjC,sBACF,CACA,wGAIE,yBACF,CACA,qEAEE,qBAAsB,CACtB,gCAAiC,CACjC,sBAAuB,CACvB,6BACF',sourcesContent:['<template>\r\n  \x3c!-- 折叠态：统一悬浮球 --\x3e\r\n  <div v-if="!panelState.expanded" class="hub-ball" data-fab-ball="1">\r\n    <div class="hub-ball__glow"></div>\r\n    <div class="hub-ball__core">\r\n      <svg class="hub-ball__icon" viewBox="0 0 28 28" width="26" height="26" fill="none" aria-hidden="true">\r\n        <g stroke="currentColor" stroke-width="1.1" opacity="0.7" stroke-linecap="round">\r\n          <line x1="14" y1="1.6" x2="14" y2="4.4"/>\r\n          <line x1="14" y1="23.6" x2="14" y2="26.4"/>\r\n          <line x1="1.6" y1="14" x2="4.4" y2="14"/>\r\n          <line x1="23.6" y1="14" x2="26.4" y2="14"/>\r\n          <line x1="5.3" y1="5.3" x2="7.5" y2="7.5"/>\r\n          <line x1="20.5" y1="20.5" x2="22.7" y2="22.7"/>\r\n          <line x1="22.7" y1="5.3" x2="20.5" y2="7.5"/>\r\n          <line x1="7.5" y1="20.5" x2="5.3" y2="22.7"/>\r\n        </g>\r\n        <circle cx="14" cy="14" r="9.6" stroke="currentColor" stroke-width="1" opacity="0.45"/>\r\n        <path d="M14 3.8 L15.4 11 L15.4 12.6 L12.6 12.6 L12.6 11 Z" fill="currentColor"/>\r\n        <path d="M10 13.4 L18 13.4 L18 14.4 L16.4 15.2 L11.6 15.2 L10 14.4 Z" fill="currentColor"/>\r\n        <path d="M12.8 15.2 L15.2 15.2 L15.2 17.6 L12.8 17.6 Z" fill="currentColor"/>\r\n        <path d="M14 17.4 L15.4 19.4 L14 21.4 L12.6 19.4 Z" fill="currentColor"/>\r\n      </svg>\r\n    </div>\r\n  </div>\r\n\r\n  \x3c!-- 展开态：羊皮纸工作台（侧栏模块 + 内容区 + 缩放手柄） --\x3e\r\n  <div v-else class="hub-shell">\r\n    <header class="hub-header" data-drag-handle="1">\r\n      <span class="hub-header__orn">✦</span>\r\n      <span class="hub-header__title">{{ currentTab.label }}</span>\r\n      <span class="hub-header__orn">✦</span>\r\n      <div class="hub-header__actions">\r\n        <button class="hub-icon-btn" type="button" :title="maximized ? \'还原窗口\' : \'铺满窗口\'" @click.stop="requestToggleMaximize()">{{ maximized ? \'❐\' : \'⛶\' }}</button>\r\n        <button class="hub-icon-btn" type="button" title="收起" @click.stop="requestCollapse">─</button>\r\n      </div>\r\n    </header>\r\n\r\n    <div class="hub-body">\r\n      \x3c!-- 左侧模块栏 --\x3e\r\n      <nav class="hub-rail">\r\n        <button\r\n          v-for="t in tabs"\r\n          :key="t.id"\r\n          type="button"\r\n          class="hub-rail__item"\r\n          :class="{ \'hub-rail__item--active\': t.id === activeTab }"\r\n          @click="activeTab = t.id"\r\n        >\r\n          <span class="hub-rail__icon">{{ t.icon }}</span>\r\n          <span class="hub-rail__label">{{ t.label }}</span>\r\n        </button>\r\n        <div class="hub-rail__spacer"></div>\r\n        <div class="hub-rail__foot">伊瑟利亚<br/>工作台</div>\r\n      </nav>\r\n\r\n      \x3c!-- 内容区 --\x3e\r\n      <main class="hub-content" :class="{ \'hub-content--flush\': activeTab === \'hero\' }">\r\n        <PlotPanel v-if="activeTab === \'plot\'" />\r\n        <HeroPanel v-else-if="activeTab === \'hero\'" :panel-state="heroPanelState" />\r\n        <SummaryPanel v-else />\r\n      </main>\r\n    </div>\r\n\r\n    \x3c!-- 右下角缩放手柄 --\x3e\r\n    <div\r\n      v-if="!maximized"\r\n      class="hub-resize"\r\n      title="拖拽调整窗口大小"\r\n      @pointerdown.stop.prevent="onResizeStart"\r\n    ></div>\r\n  </div>\r\n</template>\r\n\r\n<script setup lang="ts">\r\nimport { computed, ref } from \'vue\';\r\nimport PlotPanel from \'../剧情规划大师/App.vue\';\r\nimport SummaryPanel from \'../总结助手/App.vue\';\r\nimport HeroPanel from \'../英灵功能/App.vue\';\r\n\r\nconst props = defineProps<{\r\n  panelState: { expanded: boolean; collapsed: boolean };\r\n  requestCollapse: () => void;\r\n  requestResize: (w: number, h: number) => void;\r\n  requestToggleMaximize: () => void;\r\n  winLayout?: { maximized: boolean };\r\n}>();\r\n\r\nconst maximized = computed(() => props.winLayout?.maximized === true);\r\n\r\n// 英灵殿面板内嵌时始终保持展开态（只显示羊皮卷面板，不显示它自己的悬浮球）\r\nconst heroPanelState = { expanded: true, collapsed: false };\r\n\r\nconst tabs = [\r\n  { id: \'plot\', icon: \'📖\', label: \'剧情规划\' },\r\n  { id: \'hero\', icon: \'✦\', label: \'英灵殿\' },\r\n  { id: \'summary\', icon: \'📜\', label: \'总结档案\' },\r\n] as const;\r\n\r\ntype TabId = (typeof tabs)[number][\'id\'];\r\n\r\nconst activeTab = ref<TabId>(\'plot\');\r\n\r\nconst currentTab = computed(() => tabs.find(t => t.id === activeTab.value) || tabs[0]);\r\n\r\n// 右下角手柄拖拽缩放：实时改壳尺寸，松手时上报持久化。\r\n// 用 buttons 位与 pointerId 双重校验，防止拖拽中断后监听泄漏导致窗口跟鼠标漂移。\r\nfunction onResizeStart(e: PointerEvent) {\r\n  const target = e.currentTarget as HTMLElement;\r\n  const host = target.closest(\'.hub-shell\') as HTMLElement | null;\r\n  if (!host) return;\r\n  const startW = host.offsetWidth;\r\n  const startH = host.offsetHeight;\r\n  const startX = e.clientX;\r\n  const startY = e.clientY;\r\n  const pid = e.pointerId;\r\n  let lastW = startW;\r\n  let lastH = startH;\r\n  let done = false;\r\n  try { target.setPointerCapture(pid); } catch { /* 已释放则自然结束 */ }\r\n  const onMove = (ev: PointerEvent) => {\r\n    if (done || ev.pointerId !== pid || !(ev.buttons & 1)) { finish(); return; }\r\n    lastW = Math.max(380, startW + (ev.clientX - startX));\r\n    lastH = Math.max(460, startH + (ev.clientY - startY));\r\n    host.style.width = `${lastW}px`;\r\n    host.style.height = `${lastH}px`;\r\n  };\r\n  const finish = () => {\r\n    if (done) return;\r\n    done = true;\r\n    target.removeEventListener(\'pointermove\', onMove);\r\n    target.removeEventListener(\'pointerup\', finish);\r\n    target.removeEventListener(\'pointercancel\', finish);\r\n    target.removeEventListener(\'lostpointercapture\', finish);\r\n    if (lastW !== startW || lastH !== startH) props.requestResize(lastW, lastH);\r\n  };\r\n  target.addEventListener(\'pointermove\', onMove);\r\n  target.addEventListener(\'pointerup\', finish);\r\n  target.addEventListener(\'pointercancel\', finish);\r\n  target.addEventListener(\'lostpointercapture\', finish);\r\n}\r\n<\/script>\r\n\r\n<style scoped>\r\n/* ============================================================\r\n   折叠悬浮球（保留品牌紫金）\r\n   ============================================================ */\r\n.hub-ball {\r\n  width: 56px;\r\n  height: 56px;\r\n  position: relative;\r\n  border-radius: 50%;\r\n  background: linear-gradient(135deg, #7c3aed, #a855f7);\r\n  border: 2px solid rgba(255, 217, 122, 0.6);\r\n  box-shadow:\r\n    0 8px 28px rgba(124, 58, 237, 0.55),\r\n    0 0 0 4px rgba(168, 85, 247, 0.18),\r\n    inset 0 1px 0 rgba(255, 255, 255, 0.28);\r\n  display: grid;\r\n  place-items: center;\r\n  cursor: grab;\r\n  touch-action: none;\r\n  transition: transform 180ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 180ms ease;\r\n  user-select: none;\r\n  -webkit-user-select: none;\r\n}\r\n.hub-ball:active {\r\n  cursor: grabbing;\r\n  transform: scale(0.92);\r\n}\r\n.hub-ball__glow {\r\n  position: absolute;\r\n  inset: 0;\r\n  border-radius: 50%;\r\n  background: radial-gradient(circle at 30% 25%, rgba(255, 255, 255, 0.25) 0%, transparent 60%);\r\n  pointer-events: none;\r\n}\r\n.hub-ball__core {\r\n  width: 42px;\r\n  height: 42px;\r\n  border-radius: 50%;\r\n  display: grid;\r\n  place-items: center;\r\n  background: rgba(255, 255, 255, 0.14);\r\n  border: 1px solid rgba(255, 255, 255, 0.3);\r\n  pointer-events: none;\r\n}\r\n.hub-ball__icon {\r\n  display: block;\r\n  color: #ffd97a;\r\n  filter: drop-shadow(0 0 4px rgba(255, 217, 122, 0.85)) drop-shadow(0 1px 3px rgba(0, 0, 0, 0.4));\r\n}\r\n\r\n/* ============================================================\r\n   羊皮纸工作台（展开态）\r\n   ============================================================ */\r\n.hub-shell {\r\n  position: relative;\r\n  display: flex;\r\n  flex-direction: column;\r\n  width: 100%;\r\n  height: 100%;\r\n  border-radius: 14px;\r\n  overflow: hidden;\r\n  background:\r\n    radial-gradient(1200px 400px at 20% -10%, rgba(255, 236, 190, 0.55), transparent 60%),\r\n    linear-gradient(160deg, #f8f3e6 0%, #f3ecda 55%, #efe6cf 100%);\r\n  border: 1px solid rgba(122, 90, 44, 0.45);\r\n  box-shadow:\r\n    0 24px 56px rgba(30, 20, 5, 0.4),\r\n    inset 0 1px 0 rgba(255, 255, 255, 0.65);\r\n  color: #3a2c15;\r\n  font-family: \'Source Han Serif SC\', \'Noto Serif SC\', \'STSong\', serif;\r\n}\r\n\r\n/* ── 头部 ── */\r\n.hub-header {\r\n  flex: 0 0 auto;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 9px 12px;\r\n  cursor: grab;\r\n  user-select: none;\r\n  background: linear-gradient(180deg, #4a3418, #3a2910);\r\n  color: #f3e2b3;\r\n  border-bottom: 2px solid #b8860b;\r\n}\r\n.hub-header:active { cursor: grabbing; }\r\n.hub-header__orn { color: #d9a83c; font-size: 12px; }\r\n.hub-header__title {\r\n  flex: 1;\r\n  text-align: center;\r\n  font-weight: 700;\r\n  letter-spacing: 2px;\r\n  font-size: 14px;\r\n  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.4);\r\n}\r\n.hub-header__actions { display: flex; gap: 6px; }\r\n.hub-icon-btn {\r\n  width: 24px;\r\n  height: 24px;\r\n  border: 1px solid rgba(217, 168, 60, 0.5);\r\n  background: rgba(255, 226, 150, 0.1);\r\n  color: #f3e2b3;\r\n  border-radius: 6px;\r\n  cursor: pointer;\r\n  font-size: 13px;\r\n  line-height: 1;\r\n}\r\n.hub-icon-btn:hover { background: rgba(217, 168, 60, 0.3); }\r\n\r\n/* ── 主体：左模块栏 + 内容 ── */\r\n.hub-body {\r\n  flex: 1;\r\n  min-height: 0;\r\n  display: flex;\r\n}\r\n.hub-rail {\r\n  flex: 0 0 76px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n  padding: 10px 8px;\r\n  background: linear-gradient(180deg, rgba(122, 90, 44, 0.14), rgba(122, 90, 44, 0.05));\r\n  border-right: 1px solid rgba(122, 90, 44, 0.28);\r\n}\r\n.hub-rail__item {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  gap: 3px;\r\n  padding: 8px 2px 7px;\r\n  border: 1px solid transparent;\r\n  border-radius: 10px;\r\n  background: transparent;\r\n  color: #6d5836;\r\n  cursor: pointer;\r\n  transition: all 0.16s ease;\r\n}\r\n.hub-rail__item:hover { background: rgba(184, 134, 11, 0.12); color: #4a3418; }\r\n.hub-rail__item--active {\r\n  background: linear-gradient(160deg, #5d4322, #7a5a2c);\r\n  color: #ffe9b8;\r\n  border-color: rgba(184, 134, 11, 0.55);\r\n  box-shadow: 0 3px 8px rgba(90, 62, 20, 0.35), inset 0 1px 0 rgba(255, 235, 180, 0.25);\r\n}\r\n.hub-rail__icon { font-size: 17px; line-height: 1; }\r\n.hub-rail__label { font-size: 11px; font-weight: 600; letter-spacing: 0.5px; }\r\n.hub-rail__spacer { flex: 1; }\r\n.hub-rail__foot {\r\n  text-align: center;\r\n  font-size: 10px;\r\n  line-height: 1.5;\r\n  letter-spacing: 2px;\r\n  color: rgba(109, 88, 54, 0.55);\r\n  writing-mode: horizontal-tb;\r\n}\r\n\r\n/* ── 内容区 ── */\r\n.hub-content {\r\n  flex: 1;\r\n  min-width: 0;\r\n  overflow-y: auto;\r\n  overflow-x: hidden;\r\n  padding: 10px;\r\n}\r\n.hub-content--flush { padding: 0; }\r\n.hub-content::-webkit-scrollbar { width: 8px; }\r\n.hub-content::-webkit-scrollbar-thumb {\r\n  background: rgba(122, 90, 44, 0.35);\r\n  border-radius: 4px;\r\n  border: 2px solid transparent;\r\n  background-clip: content-box;\r\n}\r\n.hub-content::-webkit-scrollbar-track { background: transparent; }\r\n\r\n/* ── 缩放手柄 ── */\r\n.hub-resize {\r\n  position: absolute;\r\n  right: 0;\r\n  bottom: 0;\r\n  width: 18px;\r\n  height: 18px;\r\n  cursor: nwse-resize;\r\n  touch-action: none;\r\n  z-index: 10;\r\n}\r\n.hub-resize::after {\r\n  content: \'\';\r\n  position: absolute;\r\n  right: 3px;\r\n  bottom: 3px;\r\n  width: 9px;\r\n  height: 9px;\r\n  border-right: 2px solid rgba(122, 90, 44, 0.65);\r\n  border-bottom: 2px solid rgba(122, 90, 44, 0.65);\r\n  border-radius: 0 0 3px 0;\r\n}\r\n.hub-resize:hover::after {\r\n  border-color: #b8860b;\r\n}\r\n</style>\r\n\r\n\x3c!-- 非 scoped：适配子面板（剧情规划/总结/英灵）在新壳内的宽度表现 --\x3e\r\n<style>\r\n  .hub-content > div,\r\n  .hub-content .panel-card,\r\n  .hub-content .field-input,\r\n  .hub-content .menu_button {\r\n    width: 100% !important;\r\n    box-sizing: border-box !important;\r\n    min-width: 0 !important;\r\n  }\r\n  .hub-content .toggle-row,\r\n  .hub-content .auto-row,\r\n  .hub-content .field-head,\r\n  .hub-content .model-select-row {\r\n    flex-wrap: wrap !important;\r\n  }\r\n  .hub-content [class*="archive"],\r\n  .hub-content [class*="entry"] button {\r\n    width: 100% !important;\r\n    box-sizing: border-box !important;\r\n    min-width: 0 !important;\r\n    white-space: normal !important;\r\n  }\r\n</style>\r\n'],sourceRoot:''}]);const i=s;t.d(n,['default',0,i])},492(e,n,t){t.r(n);var a=t(341),r=t.n(a),o=t(275),s=t.n(o)()(r());s.push([e.id,'.archive-dossier[data-v-50e25c8f]{width:100%;color:#3a2c15;display:flex;flex-direction:column;gap:10px;container-type:inline-size}.dossier-hero[data-v-50e25c8f]{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-radius:14px;background:linear-gradient(135deg,#5d4322,#7a5a2c 75%,#8a6a36);border:1px solid rgba(184,134,11,0.65);box-shadow:0 4px 12px rgba(90,62,20,0.3),inset 0 1px 0 rgba(255,235,180,0.25);color:#ffedc4}.hero-badge-wrap[data-v-50e25c8f]{display:flex;align-items:center;gap:12px;min-width:0}.hero-badge[data-v-50e25c8f]{width:46px;height:46px;border-radius:14px;display:inline-flex;align-items:center;justify-content:center;font-size:21px;background:rgba(255,217,122,0.18);border:1px solid rgba(255,217,122,0.4);flex:0 0 auto}.hero-copy h2[data-v-50e25c8f]{margin:0;font-size:17px;color:#ffd97a;letter-spacing:1px}.hero-copy p[data-v-50e25c8f]{margin:3px 0 0;font-size:11px;color:rgba(255,237,196,0.75)}.hero-status[data-v-50e25c8f]{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.hero-pill[data-v-50e25c8f]{padding:4px 9px;border-radius:999px;font-size:11px;background:rgba(255,237,196,0.12);color:rgba(255,237,196,0.85);border:1px solid rgba(255,237,196,0.22)}.hero-pill--on[data-v-50e25c8f]{color:#ffe9b8;background:rgba(255,217,122,0.22);border-color:rgba(255,217,122,0.45)}.hero-pill--accent[data-v-50e25c8f]{color:#ffd97a;background:rgba(255,200,70,0.16);border-color:rgba(255,217,122,0.4)}.hero-action[data-v-50e25c8f],.ghost-btn[data-v-50e25c8f],.primary-action[data-v-50e25c8f],.secondary-action[data-v-50e25c8f]{border:0;cursor:pointer;font-size:11px;border-radius:999px}.hero-action[data-v-50e25c8f]{padding:6px 11px;color:#3a2c15;background:#ffd97a;font-weight:700}.hero-action[data-v-50e25c8f]:hover{filter:brightness(1.06)}.dossier-body[data-v-50e25c8f]{display:grid;grid-template-columns:minmax(200px,232px) minmax(0,1fr);gap:10px;align-items:start}.dossier-sidebar[data-v-50e25c8f],.dossier-main[data-v-50e25c8f]{display:flex;flex-direction:column;gap:10px}.dossier-card[data-v-50e25c8f]{padding:11px 12px 12px;border-radius:12px;background:rgba(255,252,243,0.75);border:1px solid rgba(122,90,44,0.28);box-shadow:0 1px 4px rgba(90,62,20,0.08)}.dossier-card--strong[data-v-50e25c8f]{background:linear-gradient(160deg,rgba(255,240,200,0.95),rgba(250,226,168,0.8));border-color:rgba(184,134,11,0.45)}.dossier-card--wide[data-v-50e25c8f]{display:flex;flex-direction:column;gap:8px}.section-title[data-v-50e25c8f]{font-size:12px;font-weight:800;letter-spacing:1px;color:#8a6a36}.action-stack[data-v-50e25c8f]{display:flex;flex-direction:column;gap:6px;margin-top:6px}.primary-action[data-v-50e25c8f],.secondary-action[data-v-50e25c8f]{width:100%;padding:8px 10px;color:#fff8e8;font-weight:700;border-radius:9px;transition:filter 0.15s ease}.primary-action[data-v-50e25c8f]:hover,.secondary-action[data-v-50e25c8f]:hover{filter:brightness(1.07)}.primary-action[data-v-50e25c8f]{background:linear-gradient(135deg,#8a6a36,#a5823f)}.secondary-action[data-v-50e25c8f]{background:linear-gradient(135deg,#5b4a8a,#7a63b0)}.meta-list[data-v-50e25c8f]{display:flex;flex-direction:column;gap:5px;margin-top:8px}.meta-row[data-v-50e25c8f]{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11px;color:rgba(109,88,54,0.9)}.meta-row strong[data-v-50e25c8f]{color:#5d4322}.field-block[data-v-50e25c8f]{display:flex;flex-direction:column;gap:5px}.field-block--full[data-v-50e25c8f]{grid-column:1/-1}.field-label[data-v-50e25c8f]{font-size:10px;color:rgba(109,88,54,0.9);text-transform:uppercase;letter-spacing:0.4px;font-weight:700}.field-input[data-v-50e25c8f],.prompt-textarea[data-v-50e25c8f]{width:100%;box-sizing:border-box;padding:6px 8px;border-radius:8px;border:1px solid rgba(122,90,44,0.35);background:rgba(255,253,246,0.92);color:#3a2c15;font-size:12px;font-family:inherit}.field-input[data-v-50e25c8f]:focus,.prompt-textarea[data-v-50e25c8f]:focus{outline:2px solid rgba(184,134,11,0.35)}.field-input--short[data-v-50e25c8f]{width:70px}.prompt-textarea[data-v-50e25c8f]{min-height:120px;resize:vertical;line-height:1.5}.toggle-row[data-v-50e25c8f]{display:flex;align-items:center;gap:7px;font-size:12px;color:#4a3418;padding:2px 0}.toggle-row input[type="checkbox"][data-v-50e25c8f]{accent-color:#8a6a36}.inline-form[data-v-50e25c8f]{display:flex;align-items:center;gap:8px;margin-left:18px}.inline-actions[data-v-50e25c8f]{display:flex;align-items:center;justify-content:space-between;gap:8px}.ghost-btn[data-v-50e25c8f]{padding:4px 9px;color:#5d4322;background:rgba(255,252,243,0.8);border:1px solid rgba(122,90,44,0.35);font-weight:600;border-radius:8px;width:auto !important}.ghost-btn[data-v-50e25c8f]:hover:not(:disabled){background:rgba(255,240,200,0.95)}.ghost-btn[data-v-50e25c8f]:disabled{opacity:0.5;cursor:wait}.api-grid[data-v-50e25c8f]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.model-select-row[data-v-50e25c8f]{display:flex;align-items:center;gap:6px}.model-select-row .field-input[data-v-50e25c8f]{flex:1}.model-count[data-v-50e25c8f]{padding:2px 7px;border-radius:999px;font-size:10px;background:rgba(184,134,11,0.16);color:#8a6a10;font-weight:700}.range-row[data-v-50e25c8f]{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.range-row .ghost-btn[data-v-50e25c8f]{padding:5px 8px}.range-sep[data-v-50e25c8f]{color:rgba(109,88,54,0.6)}.status-line[data-v-50e25c8f]{font-size:11px;color:#6d5836}.status-line--muted[data-v-50e25c8f]{color:rgba(109,88,54,0.7)}.small-summary-list[data-v-50e25c8f]{display:flex;flex-direction:column;gap:6px}.small-summary-item[data-v-50e25c8f]{display:flex;align-items:center;gap:8px;font-size:11px;padding:6px 9px;border-radius:9px;background:rgba(255,253,246,0.8);border:1px solid rgba(122,90,44,0.2)}.ss-floor[data-v-50e25c8f]{color:#8a6a10;font-weight:700;flex-shrink:0}.ss-text[data-v-50e25c8f]{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#4a3418}.archive-shell[data-v-50e25c8f]{display:grid;grid-template-columns:108px minmax(0,1fr);gap:10px;align-items:start}.archive-timeline[data-v-50e25c8f]{border-left:1.5px solid rgba(184,134,11,0.4);padding-left:8px}.timeline-item[data-v-50e25c8f]{padding:6px 0}.timeline-item[data-v-50e25c8f]::before{content:\'\';display:inline-block;width:8px;height:8px;border-radius:999px;margin-right:6px;background:linear-gradient(135deg,#d9a83c,#8a5a2c);box-shadow:0 0 0 2px rgba(217,168,60,0.2)}.timeline-floor[data-v-50e25c8f]{font-size:10px;color:#8a6a10;font-weight:700}.timeline-type[data-v-50e25c8f]{font-size:10px;color:rgba(109,88,54,0.75);letter-spacing:0.5px}.archive-content[data-v-50e25c8f]{display:flex;flex-direction:column;gap:8px}.archive-card[data-v-50e25c8f]{padding:9px 11px;border-radius:10px;background:rgba(255,253,246,0.88);border:1px solid rgba(122,90,44,0.26);box-shadow:0 1px 3px rgba(90,62,20,0.07)}.archive-card-head[data-v-50e25c8f]{display:flex;align-items:center;gap:6px;margin-bottom:5px;padding-bottom:4px;border-bottom:1px dashed rgba(184,134,11,0.35)}.archive-badge[data-v-50e25c8f]{font-size:10px;padding:1px 7px;border-radius:999px;font-weight:700;background:rgba(184,134,11,0.16);color:#8a6a10}.archive-title[data-v-50e25c8f]{font-size:12px;font-weight:700;color:#5d4322}.archive-text[data-v-50e25c8f],.preview-body[data-v-50e25c8f]{font-size:12px;color:#4a3418;line-height:1.62;white-space:pre-wrap}.archive-unresolved[data-v-50e25c8f]{margin-top:6px;padding:5px 8px;border-radius:8px;font-size:11px;line-height:1.55;color:#8c4a1d;background:rgba(220,120,60,0.1);border:1px dashed rgba(200,110,50,0.4)}.preview-body[data-v-50e25c8f]{max-height:240px;overflow-y:auto;padding:8px 10px;border-radius:9px;background:rgba(255,253,246,0.85);border:1px solid rgba(122,90,44,0.22)}.panel-error[data-v-50e25c8f]{font-size:11px;color:#a03322;padding:6px 9px;border-radius:8px;background:rgba(200,60,40,0.1);border:1px solid rgba(200,60,40,0.35)}@container (max-width:620px){.dossier-body[data-v-50e25c8f]{grid-template-columns:1fr}.dossier-hero[data-v-50e25c8f]{flex-direction:column;align-items:flex-start}.api-grid[data-v-50e25c8f]{grid-template-columns:1fr}.archive-shell[data-v-50e25c8f]{grid-template-columns:1fr}.archive-timeline[data-v-50e25c8f]{display:none}}\n','',{version:3,sources:['webpack://./App.vue'],names:[],mappings:'AA6MA,kCACE,UAAW,CACX,aAAc,CACd,YAAa,CACb,qBAAsB,CACtB,QAAS,CACT,0BACF,CACA,+BACE,YAAa,CACb,kBAAmB,CACnB,6BAA8B,CAC9B,QAAS,CACT,iBAAkB,CAClB,kBAAmB,CACnB,8DAAkE,CAClE,sCAA0C,CAC1C,6EAAqF,CACrF,aACF,CACA,kCACE,YAAa,CACb,kBAAmB,CACnB,QAAS,CACT,WACF,CACA,6BACE,UAAW,CACX,WAAY,CACZ,kBAAmB,CACnB,mBAAoB,CACpB,kBAAmB,CACnB,sBAAuB,CACvB,cAAe,CACf,iCAAqC,CACrC,sCAA0C,CAC1C,aACF,CACA,+BACE,QAAS,CACT,cAAe,CACf,aAAc,CACd,kBACF,CACA,8BACE,cAAe,CACf,cAAe,CACf,4BACF,CACA,8BACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,cACF,CACA,4BACE,eAAgB,CAChB,mBAAoB,CACpB,cAAe,CACf,iCAAqC,CACrC,4BAAgC,CAChC,uCACF,CACA,gCACE,aAAc,CACd,iCAAqC,CACrC,mCACF,CACA,oCACE,aAAc,CACd,gCAAoC,CACpC,kCACF,CACA,8HAIE,QAAS,CACT,cAAe,CACf,cAAe,CACf,mBACF,CACA,8BACE,gBAAiB,CACjB,aAAc,CACd,kBAAmB,CACnB,eACF,CACA,oCAAqB,uBAA0B,CAC/C,+BACE,YAAa,CACb,uDAA0D,CAC1D,QAAS,CACT,iBACF,CACA,iEAEE,YAAa,CACb,qBAAsB,CACtB,QACF,CACA,+BACE,sBAAuB,CACvB,kBAAmB,CACnB,iCAAqC,CACrC,qCAAyC,CACzC,wCACF,CACA,uCACE,+EAAwF,CACxF,kCACF,CACA,qCACE,YAAa,CACb,qBAAsB,CACtB,OACF,CACA,gCACE,cAAe,CACf,eAAgB,CAChB,kBAAmB,CACnB,aACF,CACA,+BACE,YAAa,CACb,qBAAsB,CACtB,OAAQ,CACR,cACF,CACA,oEAEE,UAAW,CACX,gBAAiB,CACjB,aAAc,CACd,eAAgB,CAChB,iBAAkB,CAClB,4BACF,CACA,gFAC0B,uBAA0B,CACpD,iCAAkB,kDAAuD,CACzE,mCAAoB,kDAAuD,CAC3E,4BACE,YAAa,CACb,qBAAsB,CACtB,OAAQ,CACR,cACF,CACA,2BACE,YAAa,CACb,6BAA8B,CAC9B,kBAAmB,CACnB,OAAQ,CACR,cAAe,CACf,yBACF,CACA,kCAAmB,aAAgB,CACnC,8BACE,YAAa,CACb,qBAAsB,CACtB,OACF,CACA,oCACE,gBACF,CACA,8BACE,cAAe,CACf,yBAA6B,CAC7B,wBAAyB,CACzB,oBAAqB,CACrB,eACF,CACA,gEAEE,UAAW,CACX,qBAAsB,CACtB,eAAgB,CAChB,iBAAkB,CAClB,qCAAyC,CACzC,iCAAqC,CACrC,aAAc,CACd,cAAe,CACf,mBACF,CACA,4EACyB,uCAA6C,CACtE,qCACE,UACF,CACA,kCACE,gBAAiB,CACjB,eAAgB,CAChB,eACF,CACA,6BACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,cAAe,CACf,aAAc,CACd,aACF,CACA,oDAAqC,oBAAuB,CAC5D,8BACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,gBACF,CACA,iCACE,YAAa,CACb,kBAAmB,CACnB,6BAA8B,CAC9B,OACF,CACA,4BACE,eAAgB,CAChB,aAAc,CACd,gCAAoC,CACpC,qCAAyC,CACzC,eAAgB,CAChB,iBAAkB,CAClB,qBACF,CACA,iDAAkC,iCAAuC,CACzE,qCAAsB,WAAY,CAAE,WAAc,CAClD,2BACE,YAAa,CACb,6CAAgD,CAChD,OACF,CACA,mCACE,YAAa,CACb,kBAAmB,CACnB,OACF,CACA,gDAAiC,MAAS,CAC1C,8BACE,eAAgB,CAChB,mBAAoB,CACpB,cAAe,CACf,gCAAoC,CACpC,aAAc,CACd,eACF,CACA,4BACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,cACF,CACA,uCAAwB,eAAkB,CAC1C,4BACE,yBACF,CACA,8BACE,cAAe,CACf,aACF,CACA,qCACE,yBACF,CACA,qCACE,YAAa,CACb,qBAAsB,CACtB,OACF,CACA,qCACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,cAAe,CACf,eAAgB,CAChB,iBAAkB,CAClB,gCAAoC,CACpC,oCACF,CACA,2BACE,aAAc,CACd,eAAgB,CAChB,aACF,CACA,0BACE,MAAO,CACP,WAAY,CACZ,eAAgB,CAChB,sBAAuB,CACvB,kBAAmB,CACnB,aACF,CACA,gCACE,YAAa,CACb,yCAA2C,CAC3C,QAAS,CACT,iBACF,CACA,mCACE,4CAAgD,CAChD,gBACF,CACA,gCACE,aACF,CACA,wCACE,UAAW,CACX,oBAAqB,CACrB,SAAU,CACV,UAAW,CACX,mBAAoB,CACpB,gBAAiB,CACjB,kDAAqD,CACrD,yCACF,CACA,iCACE,cAAe,CACf,aAAc,CACd,eACF,CACA,gCACE,cAAe,CACf,0BAA8B,CAC9B,oBACF,CACA,kCACE,YAAa,CACb,qBAAsB,CACtB,OACF,CACA,+BACE,gBAAiB,CACjB,kBAAmB,CACnB,iCAAqC,CACrC,qCAAyC,CACzC,wCACF,CACA,oCACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,iBAAkB,CAClB,kBAAmB,CACnB,8CACF,CACA,gCACE,cAAe,CACf,eAAgB,CAChB,mBAAoB,CACpB,eAAgB,CAChB,gCAAoC,CACpC,aACF,CACA,gCACE,cAAe,CACf,eAAgB,CAChB,aACF,CACA,8DAEE,cAAe,CACf,aAAc,CACd,gBAAiB,CACjB,oBACF,CACA,qCACE,cAAe,CACf,eAAgB,CAChB,iBAAkB,CAClB,cAAe,CACf,gBAAiB,CACjB,aAAc,CACd,+BAAmC,CACnC,sCACF,CACA,+BACE,gBAAiB,CACjB,eAAgB,CAChB,gBAAiB,CACjB,iBAAkB,CAClB,iCAAqC,CACrC,qCACF,CACA,8BACE,cAAe,CACf,aAAc,CACd,eAAgB,CAChB,iBAAkB,CAClB,8BAAkC,CAClC,qCACF,CAEA,6BACE,+BACE,yBACF,CACA,+BACE,qBAAsB,CACtB,sBACF,CACA,2BACE,yBACF,CACA,gCACE,yBACF,CACA,mCACE,YACF,CACF',sourcesContent:['<template>\n  <div class="archive-dossier">\n    <section class="dossier-hero">\n      <div class="hero-badge-wrap">\n        <div class="hero-badge">📜</div>\n        <div class="hero-copy">\n          <h2>伊瑟利亚档案卷</h2>\n          <p>把人物线、支线与未解决问题收纳为一份可追溯的剧情档案。</p>\n        </div>\n      </div>\n      <div class="hero-status">\n        <span class="hero-pill" :class="store.settings.autoGenerate ? \'hero-pill--on\' : \'\'">\n          {{ store.settings.autoGenerate ? \'自动摘要已开\' : \'手动摘要\' }}\n        </span>\n        <span class="hero-pill hero-pill--accent">{{ statusLabel }}</span>\n        <button class="hero-action" type="button" @click.stop="collapsed = !collapsed">\n          {{ collapsed ? \'展开档案\' : \'收起档案\' }}\n        </button>\n      </div>\n    </section>\n\n    <div v-show="!collapsed" class="dossier-body">\n      <aside class="dossier-sidebar">\n        <section class="dossier-card dossier-card--strong">\n          <div class="section-title">档案入口</div>\n          <div class="action-stack">\n            <label class="switch-row" style="width:100%"><input type="checkbox" :checked="store.settings.summaryEnabled!==!1" @change="function(e){store.settings.summaryEnabled=e.target.checked;store.updateSettings({})}"> <b>启用总结助手</b></label>\n            <button class="primary-action" type="button" :disabled="store.loading" @click="onGenerateSummary">\n              {{ store.loading ? \'整理中...\' : \'📜 生成剧情总结\' }}\n            </button>\n            <button class="secondary-action" type="button" :disabled="store.bigLoading || store.blocks.length === 0" @click="onGenerateBigSummary">\n              {{ store.bigLoading ? \'归档中...\' : \'📚 生成历史总纲\' }}\n            </button>\n          </div>\n          <div class="meta-list">\n            <div class="meta-row">\n              <span>当前指针</span>\n              <strong>第 {{ store.pointers.summary }} 楼</strong>\n            </div>\n            <div class="meta-row">\n              <span>总纲指针</span>\n              <strong>第 {{ store.pointers.big }} 楼</strong>\n            </div>\n            <div class="meta-row">\n              <span>已收录分块</span>\n              <strong>{{ store.blocks.length }} 份</strong>\n            </div>\n          </div>\n        </section>\n\n        <section class="dossier-card">\n          <div class="section-title">摘要配置</div>\n          <div class="field-block">\n            <label class="field-label">总结范围</label>\n            <select v-model.number="store.settings.analysisDepth" @change="onSettingsChange" class="field-input">\n              <option v-for="d in depthOptions" :key="d" :value="d">每批 {{ d }} 楼</option>\n            </select>\n          </div>\n          <label class="toggle-row">\n            <input type="checkbox" :checked="store.settings.autoGenerate" @change="onAutoToggle" />\n            <span>自动小总结 · 每 {{ store.settings.autoInterval }} 楼</span>\n          </label>\n          <div v-if="store.settings.autoGenerate" class="inline-form">\n            <input v-model.number="store.settings.autoInterval" @change="onSettingsChange" type="number" min="5" max="200" class="field-input field-input--short" />\n            <label class="toggle-row toggle-inline">\n              <input type="checkbox" :checked="store.settings.autoRunMode === \'confirm\'" @change="onRunModeToggle" />\n              <span>需确认</span>\n            </label>\n          </div>\n          <label class="toggle-row">\n            <input type="checkbox" :checked="store.settings.bigGenerate" @change="onBigToggle" />\n            <span>自动大总结 · 每 {{ store.settings.bigInterval }} 楼</span>\n          </label>\n          <div v-if="store.settings.bigGenerate" class="inline-form">\n            <input v-model.number="store.settings.bigInterval" @change="onSettingsChange" type="number" min="20" max="500" class="field-input field-input--short" />\n          </div>\n          <label class="toggle-row">\n            <input type="checkbox" :checked="store.settings.hideFloors" @change="onHideFloorsToggle" />\n            <span>总结后隐藏楼层</span>\n          </label>\n          <div v-if="store.settings.hideFloors" class="inline-form">\n            <label class="field-label">隐藏延迟</label>\n            <input v-model.number="store.settings.hideDelay" @change="onSettingsChange" type="number" min="0" max="50" class="field-input field-input--short" />\n            <span style="font-size:11px;color:rgba(109,88,54,.9)">楼（最近 N 楼原文保留可见）</span>\n          </div>\n          <label class="toggle-row">\n            <input type="checkbox" :checked="store.settings.plannerLink" @change="onPlannerLinkToggle" />\n            <span>联动剧情规划</span>\n          </label>\n          <label class="toggle-row">\n            <input type="checkbox" :checked="store.settings.incrementalMode" @change="onIncrementalToggle" />\n            <span>逐层增量总结</span>\n          </label>\n        </section>\n\n        <section class="dossier-card">\n          <div class="section-title">归档状态</div>\n          <div class="status-box">\n            <div class="status-line">注入模式 · 不构建世界书</div>\n            <div class="status-line">主线 {{ mainBlocks.length }} · 支线 {{ branchBlocks.length }}</div>\n            <div class="status-line" v-if="store.bigSummaries.length > 0">历史总纲 {{ store.bigSummaries.length }} 份</div>\n          </div>\n        </section>\n      </aside>\n\n      <main class="dossier-main">\n        <section class="dossier-card dossier-card--wide">\n          <div class="section-title">提示词与模型</div>\n          <div class="field-block">\n            <label class="field-label">总结提示词</label>\n            <div class="inline-actions">\n              <button class="ghost-btn" type="button" @click="onResetPrompt">恢复默认</button>\n            </div>\n            <textarea v-model="store.settings.systemPrompt" @change="onSettingsChange" rows="6" class="prompt-textarea" />\n          </div>\n          <div class="api-grid">\n            <div class="field-block">\n              <label class="field-label">API 地址（可选）</label>\n              <input v-model="store.settings.apiUrl" @change="onSettingsChange" placeholder="留空使用酒馆默认" class="field-input" />\n            </div>\n            <div class="field-block">\n              <label class="field-label">API 密钥</label>\n              <input v-model="store.settings.apiKey" @change="onSettingsChange" type="password" placeholder="外部 API 密钥" class="field-input" />\n            </div>\n            <div class="field-block field-block--full">\n              <div class="inline-actions">\n                <label class="field-label">模型</label>\n                <button class="ghost-btn" type="button" :disabled="store.fetchingModels || !store.settings.apiUrl" @click="onFetchModels">\n                  {{ store.fetchingModels ? \'获取中...\' : \'⟳ 刷新\' }}\n                </button>\n              </div>\n              <div class="model-select-row">\n                <select v-model="store.settings.model" @change="onSettingsChange" class="field-input">\n                  <option value="">留空使用酒馆默认</option>\n                  <option v-for="m in store.modelList" :key="m" :value="m">{{ m }}</option>\n                </select>\n                <span class="model-count" v-if="store.modelList.length > 0">{{ store.modelList.length }}</span>\n              </div>\n            </div>\n          </div>\n        </section>\n\n        <section class="dossier-card dossier-card--wide">\n          <div class="section-title">归档范围</div>\n          <div class="range-row">\n            <input v-model.number="rangeFrom" type="number" min="1" class="field-input field-input--short" placeholder="从" />\n            <span class="range-sep">~</span>\n            <input v-model.number="rangeTo" type="number" min="1" class="field-input field-input--short" placeholder="到" />\n            <button class="ghost-btn" type="button" :disabled="store.loading" @click="onSummarizeRange">📌 总结该范围</button>\n            <button class="ghost-btn" type="button" :disabled="store.loading || coverage.unsummarized <= 0" @click="onSummarizeAll">🔄 总结全部未总结</button>\n          </div>\n          <label class="toggle-row">\n            <input type="checkbox" v-model="rangeOverwrite" />\n            <span>覆盖重写已总结楼层</span>\n          </label>\n          <div class="status-line status-line--muted">已总结至第 {{ coverage.covered }} 楼 · 最新第 {{ coverage.lastId < 0 ? \'—\' : coverage.lastId }} 楼 · 未总结 {{ coverage.unsummarized }} 楼</div>\n        </section>\n\n        <section v-if="store.smallLog.length > 0" class="dossier-card dossier-card--wide">\n          <div class="section-title">最近小总结</div>\n          <div class="small-summary-list">\n            <div v-for="s in store.smallLog.slice(-5).reverse()" :key="s.floorStart + \'-\' + s.floorEnd" class="small-summary-item">\n              <span class="ss-floor">第{{ s.floorStart }}-{{ s.floorEnd }}楼</span>\n              <span class="ss-text">{{ s.preview ? truncate(s.preview, 50) : (\'支线 \' + s.branchCount + \' 条\') }}</span>\n              <button class="ghost-btn ghost-btn--mini" type="button" :disabled="store.loading" @click="onRegenerate(s.floorStart)">↻ 重总结</button>\n            </div>\n          </div>\n        </section>\n\n        <section v-if="store.blocks.length > 0" class="dossier-card dossier-card--wide">\n          <div class="section-title">剧情档案</div>\n          <div class="archive-shell">\n            <div class="archive-timeline">\n              <div v-for="b in store.blocks" :key="b.id" class="timeline-item">\n                <div class="timeline-meta">\n                  <div class="timeline-floor">第{{ b.floorStart }}-{{ b.floorEnd }}楼</div>\n                  <div class="timeline-type">{{ b.kind === \'main\' ? \'主线\' : \'支线\' }}</div>\n                </div>\n              </div>\n            </div>\n            <div class="archive-content">\n              <div v-for="b in store.blocks" :key="b.id" class="archive-card">\n                <div class="archive-card-head">\n                  <span class="archive-badge">{{ b.kind === \'main\' ? \'主线\' : \'支线\' }}</span>\n                  <span class="archive-title">{{ b.kind === \'main\' ? \'【主线总结】\' : \'【支线总结：\' + b.character + \'】\' }}</span>\n                </div>\n                <div class="archive-text">{{ b.content }}</div>\n                <div v-if="b.unresolved" class="archive-unresolved">⚠ {{ b.unresolved }}</div>\n              </div>\n            </div>\n          </div>\n        </section>\n\n        <section v-if="store.bigSummaries.length > 0" class="dossier-card dossier-card--wide">\n          <div class="section-title">最新历史总纲</div>\n          <div class="preview-body">{{ bigSummaryText }}</div>\n        </section>\n\n        <div v-if="store.error" class="panel-error">{{ store.error }}</div>\n      </main>\n    </div>\n  </div>\n</template>\n\n<style scoped>\n/* 总结助手 · 羊皮纸主题（与工作台壳统一） */\n.archive-dossier {\n  width: 100%;\n  color: #3a2c15;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  container-type: inline-size;\n}\n.dossier-hero {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 14px 16px;\n  border-radius: 14px;\n  background: linear-gradient(135deg, #5d4322, #7a5a2c 75%, #8a6a36);\n  border: 1px solid rgba(184, 134, 11, 0.65);\n  box-shadow: 0 4px 12px rgba(90, 62, 20, 0.3), inset 0 1px 0 rgba(255, 235, 180, 0.25);\n  color: #ffedc4;\n}\n.hero-badge-wrap {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.hero-badge {\n  width: 46px;\n  height: 46px;\n  border-radius: 14px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 21px;\n  background: rgba(255, 217, 122, 0.18);\n  border: 1px solid rgba(255, 217, 122, 0.4);\n  flex: 0 0 auto;\n}\n.hero-copy h2 {\n  margin: 0;\n  font-size: 17px;\n  color: #ffd97a;\n  letter-spacing: 1px;\n}\n.hero-copy p {\n  margin: 3px 0 0;\n  font-size: 11px;\n  color: rgba(255, 237, 196, 0.75);\n}\n.hero-status {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.hero-pill {\n  padding: 4px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  background: rgba(255, 237, 196, 0.12);\n  color: rgba(255, 237, 196, 0.85);\n  border: 1px solid rgba(255, 237, 196, 0.22);\n}\n.hero-pill--on {\n  color: #ffe9b8;\n  background: rgba(255, 217, 122, 0.22);\n  border-color: rgba(255, 217, 122, 0.45);\n}\n.hero-pill--accent {\n  color: #ffd97a;\n  background: rgba(255, 200, 70, 0.16);\n  border-color: rgba(255, 217, 122, 0.4);\n}\n.hero-action,\n.ghost-btn,\n.primary-action,\n.secondary-action {\n  border: 0;\n  cursor: pointer;\n  font-size: 11px;\n  border-radius: 999px;\n}\n.hero-action {\n  padding: 6px 11px;\n  color: #3a2c15;\n  background: #ffd97a;\n  font-weight: 700;\n}\n.hero-action:hover { filter: brightness(1.06); }\n.dossier-body {\n  display: grid;\n  grid-template-columns: minmax(200px, 232px) minmax(0, 1fr);\n  gap: 10px;\n  align-items: start;\n}\n.dossier-sidebar,\n.dossier-main {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.dossier-card {\n  padding: 11px 12px 12px;\n  border-radius: 12px;\n  background: rgba(255, 252, 243, 0.75);\n  border: 1px solid rgba(122, 90, 44, 0.28);\n  box-shadow: 0 1px 4px rgba(90, 62, 20, 0.08);\n}\n/* ---- 总结档案·手机端修正（窄屏/旧WebView兜底）---- */\n@media (max-width:620px){.dossier-body[data-v-50e25c8f]{grid-template-columns:1fr !important}.dossier-hero[data-v-50e25c8f]{flex-direction:column !important;align-items:flex-start !important}.archive-shell[data-v-50e25c8f]{grid-template-columns:1fr !important}.archive-timeline[data-v-50e25c8f]{display:none !important}.api-grid[data-v-50e25c8f]{grid-template-columns:1fr !important}.dossier-card .primary-action,.dossier-card .secondary-action{color:#fff !important;text-align:center !important;padding:9px 12px !important;font-size:13px !important;line-height:1.5 !important;text-shadow:0 1px 2px rgba(0,0,0,.35)}.dossier-card .secondary-action{color:#ffe9b8 !important}.dossier-card .switch-row{flex-wrap:wrap !important;max-width:100% !important}.dossier-card .switch-row span{white-space:normal !important}.action-stack,.meta-list,.dossier-card{max-width:100% !important;overflow-x:hidden !important}.dossier-card input{max-width:100% !important}}\n.dossier-card--strong {\n  background: linear-gradient(160deg, rgba(255, 240, 200, 0.95), rgba(250, 226, 168, 0.8));\n  border-color: rgba(184, 134, 11, 0.45);\n}\n.dossier-card--wide {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.section-title {\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 1px;\n  color: #8a6a36;\n}\n.action-stack {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-top: 6px;\n}\n.primary-action,\n.secondary-action {\n  width: 100%;\n  padding: 8px 10px;\n  color: #fff8e8;\n  font-weight: 700;\n  border-radius: 9px;\n  transition: filter 0.15s ease;\n}\n.primary-action:hover,\n.secondary-action:hover { filter: brightness(1.07); }\n.primary-action { background: linear-gradient(135deg, #8a6a36, #a5823f); }\n.secondary-action { background: linear-gradient(135deg, #5b4a8a, #7a63b0); }\n.meta-list {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  margin-top: 8px;\n}\n.meta-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  font-size: 11px;\n  color: rgba(109, 88, 54, 0.9);\n}\n.meta-row strong { color: #5d4322; }\n.field-block {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.field-block--full {\n  grid-column: 1 / -1;\n}\n.field-label {\n  font-size: 10px;\n  color: rgba(109, 88, 54, 0.9);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  font-weight: 700;\n}\n.field-input,\n.prompt-textarea {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 6px 8px;\n  border-radius: 8px;\n  border: 1px solid rgba(122, 90, 44, 0.35);\n  background: rgba(255, 253, 246, 0.92);\n  color: #3a2c15;\n  font-size: 12px;\n  font-family: inherit;\n}\n.field-input:focus,\n.prompt-textarea:focus { outline: 2px solid rgba(184, 134, 11, 0.35); }\n.field-input--short {\n  width: 70px;\n}\n.prompt-textarea {\n  min-height: 120px;\n  resize: vertical;\n  line-height: 1.5;\n}\n.toggle-row {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 12px;\n  color: #4a3418;\n  padding: 2px 0;\n}\n.toggle-row input[type="checkbox"] { accent-color: #8a6a36; }\n.inline-form {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-left: 18px;\n}\n.inline-actions {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.ghost-btn {\n  padding: 4px 9px;\n  color: #5d4322;\n  background: rgba(255, 252, 243, 0.8);\n  border: 1px solid rgba(122, 90, 44, 0.35);\n  font-weight: 600;\n  border-radius: 8px;\n  width: auto !important;\n}\n.ghost-btn:hover:not(:disabled) { background: rgba(255, 240, 200, 0.95); }\n.ghost-btn:disabled { opacity: 0.5; cursor: wait; }\n.api-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.model-select-row {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.model-select-row .field-input { flex: 1; }\n.model-count {\n  padding: 2px 7px;\n  border-radius: 999px;\n  font-size: 10px;\n  background: rgba(184, 134, 11, 0.16);\n  color: #8a6a10;\n  font-weight: 700;\n}\n.range-row {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.range-row .ghost-btn { padding: 5px 8px; }\n.range-sep {\n  color: rgba(109, 88, 54, 0.6);\n}\n.status-line {\n  font-size: 11px;\n  color: #6d5836;\n}\n.status-line--muted {\n  color: rgba(109, 88, 54, 0.7);\n}\n.small-summary-list {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.small-summary-item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 11px;\n  padding: 6px 9px;\n  border-radius: 9px;\n  background: rgba(255, 253, 246, 0.8);\n  border: 1px solid rgba(122, 90, 44, 0.2);\n}\n.ss-floor {\n  color: #8a6a10;\n  font-weight: 700;\n  flex-shrink: 0;\n}\n.ss-text {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: #4a3418;\n}\n.archive-shell {\n  display: grid;\n  grid-template-columns: 108px minmax(0, 1fr);\n  gap: 10px;\n  align-items: start;\n}\n.archive-timeline {\n  border-left: 1.5px solid rgba(184, 134, 11, 0.4);\n  padding-left: 8px;\n}\n.timeline-item {\n  padding: 6px 0;\n}\n.timeline-item::before {\n  content: \'\';\n  display: inline-block;\n  width: 8px;\n  height: 8px;\n  border-radius: 999px;\n  margin-right: 6px;\n  background: linear-gradient(135deg, #d9a83c, #8a5a2c);\n  box-shadow: 0 0 0 2px rgba(217, 168, 60, 0.2);\n}\n.timeline-floor {\n  font-size: 10px;\n  color: #8a6a10;\n  font-weight: 700;\n}\n.timeline-type {\n  font-size: 10px;\n  color: rgba(109, 88, 54, 0.75);\n  letter-spacing: 0.5px;\n}\n.archive-content {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.archive-card {\n  padding: 9px 11px;\n  border-radius: 10px;\n  background: rgba(255, 253, 246, 0.88);\n  border: 1px solid rgba(122, 90, 44, 0.26);\n  box-shadow: 0 1px 3px rgba(90, 62, 20, 0.07);\n}\n.archive-card-head {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-bottom: 5px;\n  padding-bottom: 4px;\n  border-bottom: 1px dashed rgba(184, 134, 11, 0.35);\n}\n.archive-badge {\n  font-size: 10px;\n  padding: 1px 7px;\n  border-radius: 999px;\n  font-weight: 700;\n  background: rgba(184, 134, 11, 0.16);\n  color: #8a6a10;\n}\n.archive-title {\n  font-size: 12px;\n  font-weight: 700;\n  color: #5d4322;\n}\n.archive-text,\n.preview-body {\n  font-size: 12px;\n  color: #4a3418;\n  line-height: 1.62;\n  white-space: pre-wrap;\n}\n.archive-unresolved {\n  margin-top: 6px;\n  padding: 5px 8px;\n  border-radius: 8px;\n  font-size: 11px;\n  line-height: 1.55;\n  color: #8c4a1d;\n  background: rgba(220, 120, 60, 0.1);\n  border: 1px dashed rgba(200, 110, 50, 0.4);\n}\n.preview-body {\n  max-height: 240px;\n  overflow-y: auto;\n  padding: 8px 10px;\n  border-radius: 9px;\n  background: rgba(255, 253, 246, 0.85);\n  border: 1px solid rgba(122, 90, 44, 0.22);\n}\n.panel-error {\n  font-size: 11px;\n  color: #a03322;\n  padding: 6px 9px;\n  border-radius: 8px;\n  background: rgba(200, 60, 40, 0.1);\n  border: 1px solid rgba(200, 60, 40, 0.35);\n}\n/* 容器自适应：窗口变窄时侧栏/时间线折叠（容器查询，随面板宽度而非视口） */\n@container (max-width: 620px) {\n  .dossier-body {\n    grid-template-columns: 1fr;\n  }\n  .dossier-hero {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .api-grid {\n    grid-template-columns: 1fr;\n  }\n  .archive-shell {\n    grid-template-columns: 1fr;\n  }\n  .archive-timeline {\n    display: none;\n  }\n}\n</style>\n\n<script setup lang="ts">\nimport { computed, ref } from \'vue\';\nimport { useSummaryStore } from \'./store\';\n\nconst store = useSummaryStore();\nconst depthOptions = [10, 20, 30, 50, 100];\nconst collapsed = ref(false);\n\nconst statusLabel = computed(() => {\n  const p = store.pointers;\n  return `截至第${p.summary}楼`;\n});\n\nconst coverage = computed(() => store.getCoverageInfo());\nconst rangeFrom = ref<number | null>(null);\nconst rangeTo = ref<number | null>(null);\nconst rangeOverwrite = ref(false);\n\nconst mainBlocks = computed(() => store.blocks.filter(b => b.kind === \'main\'));\nconst branchBlocks = computed(() => store.blocks.filter(b => b.kind === \'branch\'));\nconst blockStart = computed(() => store.blocks.length ? Math.min(...store.blocks.map(b => b.floorStart)) : 0);\nconst blockEnd = computed(() => store.blocks.length ? Math.max(...store.blocks.map(b => b.floorEnd)) : 0);\nconst bigSummaryText = computed(() => {\n  const big = store.bigSummaries[store.bigSummaries.length - 1];\n  if (!big) return \'\';\n  const parts: string[] = [];\n  if (big.main) parts.push(`【主线总结】\\n${big.main}`);\n  for (const br of big.branches) parts.push(`【支线总结：${br.character}】\\n${br.content}`);\n  if (big.unresolved) parts.push(`【未解决问题】\\n${big.unresolved}`);\n  return parts.join(\'\\n\\n\');\n});\n\nasync function onGenerateSummary() {if(store.settings&&store.settings.summaryEnabled===!1){toastr.info(\'总结助手已关闭\',\'总结助手\');return}\n  const result = await store.generateSummary(false);\n  if (result) toastr.success(\'总结完成！\', \'伊瑟利亚总结助手\');\n}\n\nasync function onSummarizeRange() {\n  const from = rangeFrom.value || coverage.value.covered + 1;\n  const to = rangeTo.value || coverage.value.lastId;\n  if (from < 1 || to < from) { toastr.warning(\'请填写有效的楼层范围\', \'总结助手\'); return; }\n  const result = await store.generateSummary(false, { from, to }, rangeOverwrite.value);\n  if (result) toastr.success(rangeOverwrite.value ? `已覆盖重写第 ${from}-${to} 楼` : `已总结第 ${from}-${to} 楼`, \'总结助手\');\n}\n\nasync function onSummarizeAll() {if(store.settings&&store.settings.summaryEnabled===!1){toastr.info(\'总结助手已关闭\',\'总结助手\');return}\n  const c = coverage.value;\n  if (c.unsummarized <= 0) { toastr.info(\'没有未总结的楼层\', \'总结助手\'); return; }\n  const depth = store.settings.analysisDepth;\n  let from = c.covered + 1;\n  let total = 0;\n  while (from <= c.lastId) {\n    const to = Math.min(from + depth - 1, c.lastId);\n    const result = await store.generateSummary(true, { from, to }, false);\n    if (!result) { toastr.error(`第 ${from}-${to} 楼总结失败，已停止`, \'总结助手\'); break; }\n    total += to - from + 1;\n    from = to + 1;\n  }\n  if (total > 0) toastr.success(`已分批总结 ${total} 楼（每批 ${depth} 楼）`, \'总结助手\');\n}\n\nasync function onRegenerate(floor: number) {\n  const result = await store.regenerateFrom(floor);\n  if (result) toastr.success(`已从第 ${floor} 楼起重新总结`, \'总结助手\');\n}\n\nasync function onGenerateBigSummary() {\n  const result = await store.generateBigSummary(false);\n  if (result) toastr.success(\'历史总纲生成完成！\', \'伊瑟利亚总结助手\');\n}\n\nfunction onSettingsChange() {\n  store.saveToVariables();\n}\n\nfunction onAutoToggle(e: Event) {\n  store.updateSettings({ autoGenerate: (e.target as HTMLInputElement).checked });\n}\n\nfunction onBigToggle(e: Event) {\n  store.updateSettings({ bigGenerate: (e.target as HTMLInputElement).checked });\n}\n\nfunction onRunModeToggle(e: Event) {\n  store.updateSettings({ autoRunMode: (e.target as HTMLInputElement).checked ? \'confirm\' : \'silent\' });\n}\n\nfunction onHideFloorsToggle(e: Event) {\n  store.updateSettings({ hideFloors: (e.target as HTMLInputElement).checked });\n}\n\nfunction onPlannerLinkToggle(e: Event) {\n  store.updateSettings({ plannerLink: (e.target as HTMLInputElement).checked });\n}\n\nfunction onIncrementalToggle(e: Event) {\n  store.updateSettings({ incrementalMode: (e.target as HTMLInputElement).checked });\n}\n\nasync function onFetchModels() {\n  await store.fetchModels();\n}\n\nfunction onResetPrompt() {\n  store.resetSystemPrompt();\n  toastr.info(\'已恢复为默认总结提示词\', \'伊瑟利亚总结助手\');\n}\n\nfunction truncate(text: string, maxLen: number): string {\n  return text.length > maxLen ? text.slice(0, maxLen) + \'…\' : text;\n}\n\nfunction extractPreview(content: string): string {\n  // 尝试提取 Memory 标签内内容\n  const match = content.match(/<Memory>([\\s\\S]*?)<\\/Memory>/);\n  const text = match ? match[1].trim() : content;\n  return text.length > 300 ? text.slice(0, 300) + \'…\' : text;\n}\n\nfunction formatTime(ts: number) {\n  const d = new Date(ts);\n  const pad = (n: number) => String(n).padStart(2, \'0\');\n  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;\n}\n<\/script>\n'],sourceRoot:''}]);const i=s;t.d(n,['default',0,i])},59(e,n,t){t.r(n);var a=t(341),r=t.n(a),o=t(275),s=t.n(o)()(r());s.push([e.id,'.gallery-overlay[data-v-a95ac85a]{position:absolute;inset:0;background:rgba(30,20,10,0.45);display:flex;align-items:center;justify-content:center;z-index:50;border-radius:14px}.gallery-panel[data-v-a95ac85a]{width:88%;max-width:420px;max-height:86%;background:radial-gradient(ellipse at 50% 20%,rgba(255,235,200,0.2),transparent 60%),linear-gradient(180deg,#f5e8c8,#e8dbb0);border:2px solid rgba(139,90,43,0.4);border-radius:12px;box-shadow:0 10px 40px rgba(0,0,0,0.35);display:flex;flex-direction:column;overflow:hidden;font-family:\'Georgia\',\'Times New Roman\',serif;color:#3c2415}.gallery-header[data-v-a95ac85a]{display:flex;align-items:center;gap:8px;padding:10px 12px 6px;flex-shrink:0}.gallery-back[data-v-a95ac85a]{border:1px solid rgba(139,90,43,0.3);background:rgba(245,222,179,0.5);color:#5c3a1e;border-radius:6px;padding:2px 8px;cursor:pointer;font-size:13px;line-height:1.4}.gallery-title[data-v-a95ac85a]{flex:1;display:flex;align-items:center;gap:6px;font-size:14px;font-weight:700;letter-spacing:1px}.gallery-log[data-v-a95ac85a]{font-size:15px}.gallery-count[data-v-a95ac85a]{font-size:10px;padding:0 7px;border-radius:999px;background:rgba(139,90,43,0.15);color:#8b7355;margin-left:auto}.gallery-body[data-v-a95ac85a]{flex:1;overflow-y:auto;padding:6px 12px 10px;display:flex;flex-direction:column;gap:7px;min-height:0}.gallery-body[data-v-a95ac85a]::-webkit-scrollbar{width:3px}.gallery-body[data-v-a95ac85a]::-webkit-scrollbar-thumb{background:rgba(139,90,43,0.3);border-radius:2px}.frag-card[data-v-a95ac85a]{background:linear-gradient(135deg,rgba(255,248,235,0.75),rgba(240,220,190,0.5));border:1px solid rgba(139,90,43,0.25);border-radius:8px;padding:8px 10px;cursor:pointer;transition:all 0.2s}.frag-card[data-v-a95ac85a]:hover{border-color:rgba(139,90,43,0.5);box-shadow:0 2px 8px rgba(0,0,0,0.08)}.frag-head[data-v-a95ac85a]{display:flex;align-items:center;gap:8px}.frag-title[data-v-a95ac85a]{font-size:13px;font-weight:700;color:#5c3a1e}.frag-angle[data-v-a95ac85a]{font-size:9px;color:#8b7355;background:rgba(201,169,110,0.15);border-radius:4px;padding:0 6px}.frag-veil[data-v-a95ac85a]{font-size:10px;color:#b8a58a;font-style:italic;margin-top:4px}.frag-text[data-v-a95ac85a]{font-size:12px;line-height:1.65;color:#4a2e14;white-space:pre-wrap;margin-top:6px;border-top:1px dashed rgba(139,90,43,0.25);padding-top:6px}.frag-card--locked[data-v-a95ac85a]{background:repeating-linear-gradient(45deg,rgba(200,175,140,0.12) 0 8px,rgba(200,175,140,0.04) 8px 16px);border-style:dashed;cursor:default;display:flex;align-items:center;gap:8px;min-height:36px}.frag-card--locked[data-v-a95ac85a]:hover{border-color:rgba(139,90,43,0.3);box-shadow:none}.frag-lock[data-v-a95ac85a]{font-size:13px;color:#a0845c;opacity:0.5}.frag-lock-text[data-v-a95ac85a]{font-size:10px;color:#a78d6a;font-style:italic}.gallery-empty[data-v-a95ac85a]{text-align:center;padding:18px 8px;color:#8b7355}.empty-seal[data-v-a95ac85a]{font-size:26px;color:#a0845c;opacity:0.4;margin-bottom:6px}.empty-hint[data-v-a95ac85a]{font-size:10px;font-style:italic;margin-top:4px}.gallery-footer[data-v-a95ac85a]{padding:8px 12px 12px;border-top:1px solid rgba(139,90,43,0.2);flex-shrink:0}.listen-btn[data-v-a95ac85a]{width:100%;font-family:\'Georgia\',serif;font-size:13px;font-weight:700;letter-spacing:2px;color:#3c2415;background:linear-gradient(180deg,#f5deb3,#d8b070);border:1px solid #8a5f34;border-radius:8px;padding:8px 10px;cursor:pointer;transition:transform 0.15s,box-shadow 0.2s}.listen-btn[data-v-a95ac85a]:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 4px 12px rgba(240,212,138,0.45)}.listen-btn[data-v-a95ac85a]:disabled{filter:grayscale(0.6) brightness(0.9);cursor:not-allowed}.bond-tip[data-v-a95ac85a]{font-size:10px;color:#8b7355;text-align:center;margin-top:6px;font-style:italic}\n','',{version:3,sources:['webpack://./AnecdoteGallery.vue'],names:[],mappings:'AAkFA,kCACE,iBAAkB,CAClB,OAAQ,CACR,8BAAkC,CAClC,YAAa,CACb,kBAAmB,CACnB,sBAAuB,CACvB,UAAW,CACX,kBACF,CACA,gCACE,SAAU,CACV,eAAgB,CAChB,cAAe,CACf,4HAE2C,CAC3C,oCAAwC,CACxC,kBAAmB,CACnB,uCAA2C,CAC3C,YAAa,CACb,qBAAsB,CACtB,eAAgB,CAChB,6CAAgD,CAChD,aACF,CACA,iCACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,qBAAsB,CACtB,aACF,CACA,+BACE,oCAAwC,CACxC,gCAAoC,CACpC,aAAc,CACd,iBAAkB,CAClB,eAAgB,CAChB,cAAe,CACf,cAAe,CACf,eACF,CACA,gCACE,MAAO,CACP,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,cAAe,CACf,eAAgB,CAChB,kBACF,CACA,8BAAe,cAAiB,CAChC,gCACE,cAAe,CACf,aAAc,CACd,mBAAoB,CACpB,+BAAmC,CACnC,aAAc,CACd,gBACF,CACA,+BACE,MAAO,CACP,eAAgB,CAChB,qBAAsB,CACtB,YAAa,CACb,qBAAsB,CACtB,OAAQ,CACR,YACF,CACA,kDAAmC,SAAY,CAC/C,wDAAyC,8BAAkC,CAAE,iBAAoB,CAEjG,4BACE,+EAAwF,CACxF,qCAAyC,CACzC,iBAAkB,CAClB,gBAAiB,CACjB,cAAe,CACf,mBACF,CACA,kCAAmB,gCAAoC,CAAE,qCAA2C,CACpG,4BAAa,YAAa,CAAE,kBAAmB,CAAE,OAAU,CAC3D,6BAAc,cAAe,CAAE,eAAgB,CAAE,aAAgB,CACjE,6BAAc,aAAc,CAAE,aAAc,CAAE,iCAAqC,CAAE,iBAAkB,CAAE,aAAgB,CACzH,4BAAa,cAAe,CAAE,aAAc,CAAE,iBAAkB,CAAE,cAAiB,CACnF,4BACE,cAAe,CACf,gBAAiB,CACjB,aAAc,CACd,oBAAqB,CACrB,cAAe,CACf,0CAA8C,CAC9C,eACF,CACA,oCACE,wGAAiH,CACjH,mBAAoB,CACpB,cAAe,CACf,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,eACF,CACA,0CAA2B,gCAAoC,CAAE,eAAkB,CACnF,4BAAa,cAAe,CAAE,aAAc,CAAE,WAAc,CAC5D,iCAAkB,cAAe,CAAE,aAAc,CAAE,iBAAoB,CAEvE,gCAAiB,iBAAkB,CAAE,gBAAiB,CAAE,aAAgB,CACxE,6BAAc,cAAe,CAAE,aAAc,CAAE,WAAY,CAAE,iBAAoB,CACjF,6BAAc,cAAe,CAAE,iBAAkB,CAAE,cAAiB,CAEpE,iCACE,qBAAsB,CACtB,wCAA4C,CAC5C,aACF,CACA,6BACE,UAAW,CACX,2BAA6B,CAC7B,cAAe,CACf,eAAgB,CAChB,kBAAmB,CACnB,aAAc,CACd,kDAAqD,CACrD,wBAAyB,CACzB,iBAAkB,CAClB,gBAAiB,CACjB,cAAe,CACf,0CACF,CACA,kDAAmC,0BAA2B,CAAE,4CAAkD,CAClH,sCAAuB,qCAAsC,CAAE,kBAAqB,CACpF,2BAAY,cAAe,CAAE,aAAc,CAAE,iBAAkB,CAAE,cAAe,CAAE,iBAAoB',sourcesContent:['<template>\n  <div class="gallery-overlay" @click.self="store.closeAnecdotes()">\n    <div class="gallery-panel">\n      <div class="gallery-header">\n        <button class="gallery-back" @click="store.closeAnecdotes()" title="关闭">✕</button>\n        <div class="gallery-title">\n          <span class="gallery-log">{{ hero.log }}</span>\n          <span>回忆碎片 · {{ hero.displayName }}</span>\n          <span class="gallery-count">{{ list.length }}/{{ MAX_ANECDOTES }}</span>\n        </div>\n      </div>\n\n      <div class="gallery-body">\n        \x3c!-- 已解锁 --\x3e\n        <div\n          v-for="(a, i) in list"\n          :key="i"\n          class="frag-card"\n          :class="{ \'frag-card--open\': openIdx === i }"\n          @click="openIdx = openIdx === i ? -1 : i"\n        >\n          <div class="frag-head">\n            <span class="frag-title">《{{ a.title }}》</span>\n            <span class="frag-angle">{{ a.angle }}</span>\n          </div>\n          <div v-if="openIdx === i" class="frag-text">{{ a.text }}</div>\n          <div v-else class="frag-veil">点开细读…</div>\n        </div>\n\n        \x3c!-- 未解锁（剪影槽位） --\x3e\n        <div v-for="n in (MAX_ANECDOTES - list.length)" :key="\'lock\' + n" class="frag-card frag-card--locked">\n          <div class="frag-lock">✦</div>\n          <div class="frag-lock-text">羁绊更深时，她会讲起这段过往…</div>\n        </div>\n\n        <div v-if="list.length === 0" class="gallery-empty">\n          <div class="empty-seal">✧</div>\n          <p>她还没向你提起过任何往事。</p>\n          <p class="empty-hint">点击下方按钮，听她讲一段生前记忆</p>\n        </div>\n      </div>\n\n      <div class="gallery-footer">\n        <button\n          class="listen-btn"\n          :disabled="store.anecdoteLoading || list.length >= MAX_ANECDOTES || store.isHeroSleeping(hero)"\n          @click="onListen"\n        >\n          {{ store.anecdoteLoading ? \'… 她正在回忆\' : list.length >= MAX_ANECDOTES ? \'碎片已集齐\' : \'✦ 听一段往事\' }}\n        </button>\n        <div v-if="bondTip" class="bond-tip">{{ bondTip }}</div>\n      </div>\n    </div>\n  </div>\n</template>\n\n<script setup lang="ts">\nimport { computed, ref } from \'vue\';\nimport { useHeroSpiritStore, type HeroEntry } from \'./store\';\n\nconst props = defineProps<{ hero: HeroEntry }>();\nconst store = useHeroSpiritStore();\nconst hero = computed(() => props.hero);\nconst MAX_ANECDOTES = 8;\n\nconst openIdx = ref(-1);\nconst list = computed(() => store.anecdoteListOf(hero.value));\n\nconst bondTip = computed(() => {\n  const tier = store.bondTierOf(hero.value);\n  if (tier === 0) return \'羁绊尚浅 · 只能听到日常趣事\';\n  if (tier === 1) return \'羁绊渐深 · 她开始谈起故人与遗憾\';\n  return \'羁绊深厚 · 她愿意说出心底的秘密\';\n});\n\nasync function onListen() {\n  const r = await store.generateAnecdote(hero.value);\n  if (!r.ok && r.msg) store.closeAnecdotes(); // 失败/异常时收起画廊，错误经 toastr 提示\n}\n<\/script>\n\n<style scoped>\n.gallery-overlay {\n  position: absolute;\n  inset: 0;\n  background: rgba(30, 20, 10, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 50;\n  border-radius: 14px;\n}\n.gallery-panel {\n  width: 88%;\n  max-width: 420px;\n  max-height: 86%;\n  background:\n    radial-gradient(ellipse at 50% 20%, rgba(255, 235, 200, 0.2), transparent 60%),\n    linear-gradient(180deg, #f5e8c8, #e8dbb0);\n  border: 2px solid rgba(139, 90, 43, 0.4);\n  border-radius: 12px;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.35);\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  font-family: \'Georgia\', \'Times New Roman\', serif;\n  color: #3c2415;\n}\n.gallery-header {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 12px 6px;\n  flex-shrink: 0;\n}\n.gallery-back {\n  border: 1px solid rgba(139, 90, 43, 0.3);\n  background: rgba(245, 222, 179, 0.5);\n  color: #5c3a1e;\n  border-radius: 6px;\n  padding: 2px 8px;\n  cursor: pointer;\n  font-size: 13px;\n  line-height: 1.4;\n}\n.gallery-title {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 14px;\n  font-weight: 700;\n  letter-spacing: 1px;\n}\n.gallery-log { font-size: 15px; }\n.gallery-count {\n  font-size: 10px;\n  padding: 0 7px;\n  border-radius: 999px;\n  background: rgba(139, 90, 43, 0.15);\n  color: #8b7355;\n  margin-left: auto;\n}\n.gallery-body {\n  flex: 1;\n  overflow-y: auto;\n  padding: 6px 12px 10px;\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  min-height: 0;\n}\n.gallery-body::-webkit-scrollbar { width: 3px; }\n.gallery-body::-webkit-scrollbar-thumb { background: rgba(139, 90, 43, 0.3); border-radius: 2px; }\n\n.frag-card {\n  background: linear-gradient(135deg, rgba(255, 248, 235, 0.75), rgba(240, 220, 190, 0.5));\n  border: 1px solid rgba(139, 90, 43, 0.25);\n  border-radius: 8px;\n  padding: 8px 10px;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.frag-card:hover { border-color: rgba(139, 90, 43, 0.5); box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08); }\n.frag-head { display: flex; align-items: center; gap: 8px; }\n.frag-title { font-size: 13px; font-weight: 700; color: #5c3a1e; }\n.frag-angle { font-size: 9px; color: #8b7355; background: rgba(201, 169, 110, 0.15); border-radius: 4px; padding: 0 6px; }\n.frag-veil { font-size: 10px; color: #b8a58a; font-style: italic; margin-top: 4px; }\n.frag-text {\n  font-size: 12px;\n  line-height: 1.65;\n  color: #4a2e14;\n  white-space: pre-wrap;\n  margin-top: 6px;\n  border-top: 1px dashed rgba(139, 90, 43, 0.25);\n  padding-top: 6px;\n}\n.frag-card--locked {\n  background: repeating-linear-gradient(45deg, rgba(200, 175, 140, 0.12) 0 8px, rgba(200, 175, 140, 0.04) 8px 16px);\n  border-style: dashed;\n  cursor: default;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 36px;\n}\n.frag-card--locked:hover { border-color: rgba(139, 90, 43, 0.3); box-shadow: none; }\n.frag-lock { font-size: 13px; color: #a0845c; opacity: 0.5; }\n.frag-lock-text { font-size: 10px; color: #a78d6a; font-style: italic; }\n\n.gallery-empty { text-align: center; padding: 18px 8px; color: #8b7355; }\n.empty-seal { font-size: 26px; color: #a0845c; opacity: 0.4; margin-bottom: 6px; }\n.empty-hint { font-size: 10px; font-style: italic; margin-top: 4px; }\n\n.gallery-footer {\n  padding: 8px 12px 12px;\n  border-top: 1px solid rgba(139, 90, 43, 0.2);\n  flex-shrink: 0;\n}\n.listen-btn {\n  width: 100%;\n  font-family: \'Georgia\', serif;\n  font-size: 13px;\n  font-weight: 700;\n  letter-spacing: 2px;\n  color: #3c2415;\n  background: linear-gradient(180deg, #f5deb3, #d8b070);\n  border: 1px solid #8a5f34;\n  border-radius: 8px;\n  padding: 8px 10px;\n  cursor: pointer;\n  transition: transform 0.15s, box-shadow 0.2s;\n}\n.listen-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(240, 212, 138, 0.45); }\n.listen-btn:disabled { filter: grayscale(0.6) brightness(0.9); cursor: not-allowed; }\n.bond-tip { font-size: 10px; color: #8b7355; text-align: center; margin-top: 6px; font-style: italic; }\n</style>\n'],sourceRoot:''}]);const i=s;t.d(n,['default',0,i])},220(e,n,t){t.r(n);var a=t(341),r=t.n(a),o=t(275),s=t.n(o)()(r());s.push([e.id,'.floating-ball[data-v-5a04ccc5]{width:56px;height:56px;position:relative;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(245,222,179,0.9),rgba(201,169,110,0.6) 40%,rgba(139,90,43,0.4) 80%,rgba(100,60,20,0.3));box-shadow:0 6px 24px rgba(139,90,43,0.45),0 0 0 3px rgba(201,169,110,0.15),inset 0 2px 4px rgba(255,248,230,0.3);cursor:grab;user-select:none;-webkit-user-select:none;display:grid;place-items:center;transition:box-shadow 0.2s ease}.floating-ball[data-v-5a04ccc5]:active{cursor:grabbing;box-shadow:0 3px 12px rgba(139,90,43,0.5),0 0 0 3px rgba(201,169,110,0.2),inset 0 2px 4px rgba(255,248,230,0.2)}.floating-ball[data-v-5a04ccc5]{touch-action:none}.ball-outer-ring[data-v-5a04ccc5]{position:absolute;inset:-4px;border-radius:50%;border:1.5px solid rgba(201,169,110,0.2);pointer-events:none;animation:ballRingPulse-5a04ccc5 3s ease-in-out infinite}@keyframes ballRingPulse-5a04ccc5{0%,100%{opacity:0.4;transform:scale(1)}50%{opacity:0.8;transform:scale(1.04)}}.ball-glow[data-v-5a04ccc5]{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 30% 25%,rgba(255,248,230,0.35) 0%,transparent 60%);pointer-events:none}.ball-core[data-v-5a04ccc5]{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,rgba(245,222,179,0.6),rgba(200,160,100,0.3));border:1px solid rgba(255,248,230,0.3);box-shadow:inset 0 1px 3px rgba(255,255,255,0.2);z-index:1;pointer-events:none}.ball-rune[data-v-5a04ccc5]{font-size:20px;line-height:1;color:#c9a96e;text-shadow:0 0 8px rgba(201,169,110,0.5),0 1px 2px rgba(0,0,0,0.2);animation:ballRuneGlow-5a04ccc5 2s ease-in-out infinite;pointer-events:none}@keyframes ballRuneGlow-5a04ccc5{0%,100%{text-shadow:0 0 8px rgba(201,169,110,0.5),0 1px 2px rgba(0,0,0,0.2)}50%{text-shadow:0 0 16px rgba(201,169,110,0.8),0 0 24px rgba(201,169,110,0.3),0 1px 2px rgba(0,0,0,0.2)}}.ball-sparkle[data-v-5a04ccc5]{position:absolute;width:4px;height:4px;border-radius:50%;background:rgba(255,248,230,0.6);pointer-events:none;animation:sparkleFloat-5a04ccc5 3s ease-in-out infinite}.ball-sparkle--1[data-v-5a04ccc5]{top:8px;left:10px;animation-delay:0s}.ball-sparkle--2[data-v-5a04ccc5]{top:14px;right:8px;animation-delay:1s;width:3px;height:3px}.ball-sparkle--3[data-v-5a04ccc5]{bottom:10px;left:14px;animation-delay:2s}@keyframes sparkleFloat-5a04ccc5{0%,100%{opacity:0;transform:translateY(0)}30%{opacity:1}60%{opacity:0.6}100%{opacity:0;transform:translateY(-4px)}}.parchment-panel[data-v-5a04ccc5]{width:100%;height:100%;background:radial-gradient(ellipse at 50% 30%,rgba(255,235,200,0.25) 0%,transparent 60%),radial-gradient(ellipse at 30% 20%,rgba(255,248,230,0.5) 0%,transparent 50%),radial-gradient(ellipse at 70% 80%,rgba(230,200,160,0.3) 0%,transparent 50%),linear-gradient(180deg,#f5e8c8 0%,#ede0b8 25%,#e8dbb0 50%,#ede0b8 75%,#f0e0b8 100%);border:2px solid rgba(139,90,43,0.3);border-radius:14px;box-shadow:0 8px 32px rgba(0,0,0,0.2),0 0 0 4px rgba(139,90,43,0.08),inset 0 0 50px rgba(139,90,43,0.1);position:relative;color:#3c2415;font-family:\'Georgia\',\'Times New Roman\',\'Noto Serif SC\',serif;overflow:hidden;display:flex;flex-direction:column}.parchment-border-top[data-v-5a04ccc5],.parchment-border-bottom[data-v-5a04ccc5]{height:8px;flex-shrink:0;background:repeating-linear-gradient(90deg,transparent 0px,transparent 4px,rgba(139,90,43,0.12) 4px,rgba(139,90,43,0.12) 6px),linear-gradient(90deg,rgba(139,90,43,0.15) 0%,rgba(139,90,43,0.04) 20%,rgba(139,90,43,0.04) 80%,rgba(139,90,43,0.15) 100%)}.parchment-border-top[data-v-5a04ccc5]{border-radius:12px 12px 0 0}.parchment-border-bottom[data-v-5a04ccc5]{border-radius:0 0 12px 12px}.panel-header[data-v-5a04ccc5]{display:flex;align-items:center;justify-content:center;gap:12px;padding:10px 12px 4px;cursor:grab;user-select:none;-webkit-user-select:none}.panel-header[data-v-5a04ccc5]:active{cursor:grabbing}.panel-header[data-v-5a04ccc5]{touch-action:none}.header-ornament-left[data-v-5a04ccc5],.header-ornament-right[data-v-5a04ccc5]{font-size:14px;color:#a0845c;opacity:0.6}.header-title[data-v-5a04ccc5]{display:flex;align-items:center;gap:8px}.title-icon[data-v-5a04ccc5]{font-size:18px;color:#c9a96e;text-shadow:0 1px 2px rgba(0,0,0,0.1)}.title-text[data-v-5a04ccc5]{font-size:18px;font-weight:700;letter-spacing:4px;color:#3c2415;text-shadow:0 1px 1px rgba(255,255,255,0.3)}.panel-subtitle[data-v-5a04ccc5]{display:flex;align-items:center;justify-content:center;gap:8px;padding:0 16px 4px;flex-shrink:0}.subtitle-line[data-v-5a04ccc5]{width:20px;height:1px;background:linear-gradient(90deg,transparent,rgba(139,90,43,0.3))}.subtitle-text[data-v-5a04ccc5]{font-size:9px;color:#8b7355;letter-spacing:2px;white-space:nowrap;font-style:italic}.panel-content[data-v-5a04ccc5]{flex:1;overflow-y:auto;padding:0 20px 12px;scroll-behavior:smooth;min-height:0}.panel-content--full[data-v-5a04ccc5]{padding:0;display:flex;flex-direction:column;overflow:hidden}.panel-content[data-v-5a04ccc5]::-webkit-scrollbar{width:3px}.panel-content[data-v-5a04ccc5]::-webkit-scrollbar-track{background:transparent}.panel-content[data-v-5a04ccc5]::-webkit-scrollbar-thumb{background:rgba(139,90,43,0.25);border-radius:2px}.refresh-bar[data-v-5a04ccc5]{display:flex;justify-content:center;gap:6px;margin-bottom:8px}.roundtable-btn[data-v-5a04ccc5]{background:linear-gradient(180deg,rgba(220,190,150,0.8),rgba(200,170,120,0.6))}.parchment-btn[data-v-5a04ccc5]{display:flex;align-items:center;gap:6px;padding:5px 14px;border:1px solid rgba(139,90,43,0.3);border-radius:999px;background:linear-gradient(180deg,rgba(245,222,179,0.8),rgba(220,190,150,0.6));color:#5c3a1e;font-family:\'Georgia\',serif;font-size:11px;cursor:pointer;transition:all 0.2s;box-shadow:0 1px 3px rgba(0,0,0,0.06)}.parchment-btn[data-v-5a04ccc5]:hover{background:linear-gradient(180deg,rgba(250,230,190,0.9),rgba(230,200,160,0.7));border-color:rgba(139,90,43,0.5);box-shadow:0 2px 6px rgba(0,0,0,0.1)}.btn-icon[data-v-5a04ccc5]{font-size:14px}.hero-list[data-v-5a04ccc5]{display:flex;flex-direction:column;gap:6px}.hero-card[data-v-5a04ccc5]{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:8px;border:1px solid rgba(139,90,43,0.2);background:linear-gradient(135deg,rgba(255,248,235,0.6),rgba(240,220,190,0.4));cursor:pointer;transition:all 0.2s;box-shadow:0 1px 3px rgba(0,0,0,0.04)}.hero-card[data-v-5a04ccc5]:hover{background:linear-gradient(135deg,rgba(255,248,235,0.8),rgba(240,220,190,0.6));border-color:rgba(139,90,43,0.4);transform:translateX(2px);box-shadow:0 2px 8px rgba(0,0,0,0.08)}.hero-card--disabled[data-v-5a04ccc5]{opacity:0.5;cursor:default}.hero-card--disabled[data-v-5a04ccc5]:hover{transform:none;box-shadow:none}.hero-card--companion .hero-card-icon[data-v-5a04ccc5]{background:linear-gradient(135deg,rgba(160,180,220,0.3),rgba(100,130,180,0.15));border-color:rgba(100,130,180,0.3)}.companion-tag[data-v-5a04ccc5]{display:inline-block;font-size:8px;padding:0 5px;border-radius:4px;background:rgba(100,130,180,0.15);color:#5a7a9a;border:1px solid rgba(100,130,180,0.2);margin-left:4px;vertical-align:middle;letter-spacing:0.5px}.hero-card-icon[data-v-5a04ccc5]{width:44px;height:44px;border-radius:10px;overflow:hidden;padding:0;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,rgba(201,169,110,0.3),rgba(139,90,43,0.15));border:1px solid rgba(139,90,43,0.2);flex-shrink:0}.hero-log[data-v-5a04ccc5]{font-size:18px;line-height:1;filter:drop-shadow(0 1px 2px rgba(0,0,0,0.15))}.hero-card-info[data-v-5a04ccc5]{flex:1;min-width:0}.hero-card-name[data-v-5a04ccc5]{font-size:14px;font-weight:700;color:#3c2415;letter-spacing:0.5px}.hero-card-status[data-v-5a04ccc5]{margin-top:2px}.status-badge[data-v-5a04ccc5]{display:inline-block;padding:1px 7px;border-radius:999px;font-size:9px;font-weight:600;letter-spacing:1px}.status-on[data-v-5a04ccc5]{background:rgba(74,124,63,0.15);color:#4a7c3f;border:1px solid rgba(74,124,63,0.2)}.status-off[data-v-5a04ccc5]{background:rgba(120,120,120,0.15);color:#7a7a7a;border:1px solid rgba(120,120,120,0.2)}.status-sleep[data-v-5a04ccc5]{background:rgba(120,100,160,0.15);color:#7a6a9a;border:1px solid rgba(120,100,160,0.25)}.status-frag[data-v-5a04ccc5]{background:rgba(200,160,100,0.12);color:#8a6a10;border:1px solid rgba(201,169,110,0.3)}.status-info[data-v-5a04ccc5]{background:rgba(100,130,180,0.12);color:#5a7a9a;border:1px solid rgba(100,130,180,0.22)}.status-health[data-v-5a04ccc5]{background:rgba(74,124,63,0.12);color:#4a7c3f;border:1px solid rgba(74,124,63,0.2)}.status-mid[data-v-5a04ccc5]{background:rgba(200,160,60,0.15);color:#8a6a10;border:1px solid rgba(200,160,60,0.3)}.status-hurt[data-v-5a04ccc5]{background:rgba(180,80,80,0.15);color:#8a3030;border:1px solid rgba(180,80,80,0.3)}.hero-card-stats[data-v-5a04ccc5]{display:flex;gap:8px;margin-top:4px}.mini-stat[data-v-5a04ccc5]{font-size:9px;color:#8b7355;background:rgba(201,169,110,0.1);border:1px solid rgba(139,90,43,0.18);border-radius:4px;padding:0 6px;line-height:1.6;letter-spacing:0.3px}.mini-stat--full[data-v-5a04ccc5]{color:#8a6a10;background:rgba(240,212,138,0.25);border-color:rgba(201,169,110,0.5);font-weight:700}.hero-card-arrow[data-v-5a04ccc5]{font-size:14px;color:#a0845c;opacity:0.4}.empty-state[data-v-5a04ccc5]{display:flex;flex-direction:column;align-items:center;padding:20px 12px;text-align:center}.empty-rune[data-v-5a04ccc5]{font-size:28px;color:#a0845c;opacity:0.3;margin-bottom:8px}.empty-desc[data-v-5a04ccc5]{font-size:13px;color:#8b7355;margin:0}.empty-hint[data-v-5a04ccc5]{font-size:11px;color:#b8a58a;margin:4px 0 0;font-style:italic}.tab-bar[data-v-5a04ccc5]{display:flex;gap:6px;padding:4px 12px 0;flex-shrink:0}.tab-btn[data-v-5a04ccc5]{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:6px 10px;border:1px solid rgba(139,90,43,0.2);border-radius:8px 8px 0 0;background:linear-gradient(180deg,rgba(245,222,179,0.3),rgba(220,190,150,0.15));color:#6a4a2a;font-family:\'Georgia\',\'Noto Serif SC\',serif;font-size:13px;cursor:pointer;transition:all 0.2s;-webkit-user-select:none;user-select:none}.tab-btn[data-v-5a04ccc5]:hover{background:linear-gradient(180deg,rgba(245,222,179,0.5),rgba(220,190,150,0.3))}.tab-btn--active[data-v-5a04ccc5]{background:linear-gradient(180deg,rgba(255,248,235,0.9),rgba(245,222,179,0.6));border-color:rgba(139,90,43,0.35);border-bottom-color:transparent;font-weight:700;color:#3c2415;box-shadow:0 -2px 6px rgba(139,90,43,0.08)}.tab-icon[data-v-5a04ccc5]{font-size:15px;line-height:1}.tab-count[data-v-5a04ccc5]{font-size:10px;padding:0 5px;border-radius:999px;background:rgba(139,90,43,0.12);color:#8b7355;line-height:1.6;min-width:16px;text-align:center}.tab-btn--active .tab-count[data-v-5a04ccc5]{background:rgba(139,90,43,0.2);color:#5c3a1e}.panel-footer[data-v-5a04ccc5]{text-align:center;padding:2px 12px 8px;flex-shrink:0}.footer-text[data-v-5a04ccc5]{font-size:8px;color:#a0845c;letter-spacing:2px;opacity:0.4}@media (max-width:480px){.panel-header[data-v-5a04ccc5]{padding:6px 8px 2px;gap:8px}.title-text[data-v-5a04ccc5]{font-size:14px;letter-spacing:2px}.header-ornament-left[data-v-5a04ccc5],.header-ornament-right[data-v-5a04ccc5]{font-size:10px}.panel-subtitle[data-v-5a04ccc5]{padding:0 10px 2px}.subtitle-text[data-v-5a04ccc5]{font-size:8px}.panel-content[data-v-5a04ccc5]{padding:0 12px 8px}.hero-card[data-v-5a04ccc5]{padding:8px 10px}.panel-footer[data-v-5a04ccc5]{padding:2px 8px 4px}}\n','',{version:3,sources:['webpack://./App.vue'],names:[],mappings:'AA6MA,gCACE,UAAW,CACX,WAAY,CACZ,iBAAkB,CAClB,iBAAkB,CAClB,yIAA0J,CAC1J,iHAG0C,CAC1C,WAAY,CACZ,gBAAiB,CACjB,wBAAyB,CACzB,YAAa,CACb,kBAAmB,CACnB,+BACF,CACA,uCACE,eAAgB,CAChB,+GAIF,CACA,gCACE,iBACF,CAGA,kCACE,iBAAkB,CAClB,UAAW,CACX,iBAAkB,CAClB,wCAA4C,CAC5C,mBAAoB,CACpB,wDACF,CACA,kCACE,QAAW,WAAY,CAAE,kBAAqB,CAC9C,IAAM,WAAY,CAAE,qBAAwB,CAC9C,CAGA,4BACE,iBAAkB,CAClB,OAAQ,CACR,iBAAkB,CAClB,uFAA6F,CAC7F,mBACF,CAGA,4BACE,UAAW,CACX,WAAY,CACZ,iBAAkB,CAClB,YAAa,CACb,kBAAmB,CACnB,yFAAkG,CAClG,sCAA0C,CAC1C,gDAAiD,CACjD,SAAU,CACV,mBACF,CAEA,4BACE,cAAe,CACf,aAAc,CACd,aAAc,CACd,mEAE2B,CAC3B,uDAA+C,CAC/C,mBACF,CACA,iCACE,QAAW,mEAA0E,CACrF,IAAM,mGAA8G,CACtH,CAGA,+BACE,iBAAkB,CAClB,SAAU,CACV,UAAW,CACX,iBAAkB,CAClB,gCAAoC,CACpC,mBAAoB,CACpB,uDACF,CACA,kCAAmB,OAAQ,CAAE,SAAU,CAAE,kBAAqB,CAC9D,kCAAmB,QAAS,CAAE,SAAU,CAAE,kBAAmB,CAAE,SAAU,CAAE,UAAa,CACxF,kCAAmB,WAAY,CAAE,SAAU,CAAE,kBAAqB,CAElE,iCACE,QAAW,SAAU,CAAE,uBAA0B,CACjD,IAAM,SAAY,CAClB,IAAM,WAAc,CACpB,KAAO,SAAU,CAAE,0BAA6B,CAClD,CAMA,kCACE,UAAW,CACX,WAAY,CACZ,sUAUG,CACH,oCAAwC,CACxC,kBAAmB,CACnB,uGAGuC,CACvC,iBAAkB,CAClB,aAAc,CACd,6DAAiE,CACjE,eAAgB,CAChB,YAAa,CACb,qBACF,CAGA,iFAEE,UAAW,CACX,aAAc,CACd,wPAeF,CACA,uCACE,2BACF,CACA,0CACE,2BACF,CAGA,+BACE,YAAa,CACb,kBAAmB,CACnB,sBAAuB,CACvB,QAAS,CACT,qBAAsB,CACtB,WAAY,CACZ,gBAAiB,CACjB,wBACF,CACA,sCACE,eACF,CACA,+BACE,iBACF,CAEA,+EAEE,cAAe,CACf,aAAc,CACd,WACF,CAEA,+BACE,YAAa,CACb,kBAAmB,CACnB,OACF,CACA,6BACE,cAAe,CACf,aAAc,CACd,qCACF,CACA,6BACE,cAAe,CACf,eAAgB,CAChB,kBAAmB,CACnB,aAAc,CACd,2CACF,CAGA,iCACE,YAAa,CACb,kBAAmB,CACnB,sBAAuB,CACvB,OAAQ,CACR,kBAAmB,CACnB,aACF,CACA,gCACE,UAAW,CACX,UAAW,CACX,iEACF,CACA,gCACE,aAAc,CACd,aAAc,CACd,kBAAmB,CACnB,kBAAmB,CACnB,iBACF,CAGA,gCACE,MAAO,CACP,eAAgB,CAChB,mBAAoB,CACpB,sBAAuB,CACvB,YACF,CACA,sCACE,SAAU,CACV,YAAa,CACb,qBAAsB,CACtB,eACF,CAEA,mDACE,SACF,CACA,yDACE,sBACF,CACA,yDACE,+BAAmC,CACnC,iBACF,CAGA,8BACE,YAAa,CACb,sBAAuB,CACvB,OAAQ,CACR,iBACF,CACA,iCACE,8EACF,CAEA,gCACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,gBAAiB,CACjB,oCAAwC,CACxC,mBAAoB,CACpB,8EAAuF,CACvF,aAAc,CACd,2BAA6B,CAC7B,cAAe,CACf,cAAe,CACf,mBAAoB,CACpB,qCACF,CACA,sCACE,8EAAuF,CACvF,gCAAoC,CACpC,oCACF,CACA,2BACE,cACF,CAGA,4BACE,YAAa,CACb,qBAAsB,CACtB,OACF,CAEA,4BACE,YAAa,CACb,kBAAmB,CACnB,QAAS,CACT,iBAAkB,CAClB,iBAAkB,CAClB,oCAAwC,CACxC,8EAAuF,CACvF,cAAe,CACf,mBAAoB,CACpB,qCACF,CACA,kCACE,8EAAuF,CACvF,gCAAoC,CACpC,yBAA0B,CAC1B,qCACF,CACA,sCACE,WAAY,CACZ,cACF,CACA,4CACE,cAAe,CACf,eACF,CACA,uDACE,+EAAkF,CAClF,kCACF,CACA,gCACE,oBAAqB,CACrB,aAAc,CACd,aAAc,CACd,iBAAkB,CAClB,iCAAkC,CAClC,aAAc,CACd,sCAAuC,CACvC,eAAgB,CAChB,qBAAsB,CACtB,oBACF,CAEA,iCACE,UAAW,CACX,WAAY,CACZ,iBAAkB,CAClB,YAAa,CACb,kBAAmB,CACnB,6EAAsF,CACtF,oCAAwC,CACxC,aACF,CACA,2BACE,cAAe,CACf,aAAc,CACd,8CACF,CAEA,iCACE,MAAO,CACP,WACF,CACA,iCACE,cAAe,CACf,eAAgB,CAChB,aAAc,CACd,oBACF,CACA,mCACE,cACF,CACA,+BACE,oBAAqB,CACrB,eAAgB,CAChB,mBAAoB,CACpB,aAAc,CACd,eAAgB,CAChB,kBACF,CACA,4BACE,+BAAmC,CACnC,aAAc,CACd,oCACF,CACA,6BACE,iCAAqC,CACrC,aAAc,CACd,sCACF,CACA,+BACE,iCAAqC,CACrC,aAAc,CACd,uCACF,CACA,8BACE,iCAAqC,CACrC,aAAc,CACd,sCACF,CACA,8BACE,iCAAqC,CACrC,aAAc,CACd,uCACF,CACA,gCACE,+BAAmC,CACnC,aAAc,CACd,oCACF,CACA,6BACE,gCAAoC,CACpC,aAAc,CACd,qCACF,CACA,8BACE,+BAAmC,CACnC,aAAc,CACd,oCACF,CAGA,kCACE,YAAa,CACb,OAAQ,CACR,cACF,CACA,4BACE,aAAc,CACd,aAAc,CACd,gCAAoC,CACpC,qCAAyC,CACzC,iBAAkB,CAClB,aAAc,CACd,eAAgB,CAChB,oBACF,CACA,kCACE,aAAc,CACd,iCAAqC,CACrC,kCAAsC,CACtC,eACF,CAEA,kCACE,cAAe,CACf,aAAc,CACd,WACF,CAGA,8BACE,YAAa,CACb,qBAAsB,CACtB,kBAAmB,CACnB,iBAAkB,CAClB,iBACF,CACA,6BACE,cAAe,CACf,aAAc,CACd,WAAY,CACZ,iBACF,CACA,6BACE,cAAe,CACf,aAAc,CACd,QACF,CACA,6BACE,cAAe,CACf,aAAc,CACd,cAAe,CACf,iBACF,CAGA,0BACE,YAAa,CACb,OAAQ,CACR,kBAAmB,CACnB,aACF,CACA,0BACE,MAAO,CACP,YAAa,CACb,kBAAmB,CACnB,sBAAuB,CACvB,OAAQ,CACR,gBAAiB,CACjB,oCAAwC,CACxC,yBAA0B,CAC1B,+EAAwF,CACxF,aAAc,CACd,2CAA8C,CAC9C,cAAe,CACf,cAAe,CACf,mBAAoB,CACpB,wBAAiB,CAAjB,gBACF,CACA,gCACE,8EACF,CACA,kCACE,8EAAuF,CACvF,iCAAqC,CACrC,+BAAgC,CAChC,eAAgB,CAChB,aAAc,CACd,0CACF,CACA,2BACE,cAAe,CACf,aACF,CACA,4BACE,cAAe,CACf,aAAc,CACd,mBAAoB,CACpB,+BAAmC,CACnC,aAAc,CACd,eAAgB,CAChB,cAAe,CACf,iBACF,CACA,6CACE,8BAAkC,CAClC,aACF,CAGA,+BACE,iBAAkB,CAClB,oBAAqB,CACrB,aACF,CACA,8BACE,aAAc,CACd,aAAc,CACd,kBAAmB,CACnB,WACF,CAKA,yBACE,+BACE,mBAAoB,CACpB,OACF,CACA,6BACE,cAAe,CACf,kBACF,CACA,+EAEE,cACF,CACA,iCACE,kBACF,CACA,gCACE,aACF,CACA,gCACE,kBACF,CACA,4BACE,gBACF,CACA,+BACE,mBACF,CACF',sourcesContent:['<template>\r\n  \x3c!-- 折叠状态：精美悬浮球（非截取界面） --\x3e\r\n  <div v-if="!panelState.expanded" class="floating-ball" data-drag-handle="1">\r\n    <div class="ball-outer-ring"></div>\r\n    <div class="ball-glow"></div>\r\n    <div class="ball-core">\r\n      <span class="ball-rune">✦</span>\r\n    </div>\r\n    <div class="ball-sparkle ball-sparkle--1"></div>\r\n    <div class="ball-sparkle ball-sparkle--2"></div>\r\n    <div class="ball-sparkle ball-sparkle--3"></div>\r\n  </div>\r\n\r\n  \x3c!-- 展开状态：完整面板 --\x3e\r\n  <div v-else class="parchment-panel">\r\n    <div class="parchment-border-top"></div>\r\n\r\n    <div class="panel-header" data-drag-handle="1">\r\n      <div class="header-ornament-left">❧</div>\r\n      <div class="header-title">\r\n        <span class="title-icon">✦</span>\r\n        <span class="title-text">英灵殿</span>\r\n      </div>\r\n      <div class="header-ornament-right">❧</div>\r\n    </div>\r\n\r\n    \x3c!-- 标签切换栏 --\x3e\r\n    <div class="tab-bar">\r\n      <button\r\n        class="tab-btn"\r\n        :class="{ \'tab-btn--active\': store.activeTab === \'heroes\' }"\r\n        @click="store.switchTab(\'heroes\')"\r\n      >\r\n        <span class="tab-icon">✦</span>\r\n        <span class="tab-label">英灵殿</span>\r\n        <span class="tab-count">{{ store.heroes.length }}</span>\r\n      </button>\r\n      <button\r\n        class="tab-btn"\r\n        :class="{ \'tab-btn--active\': store.activeTab === \'companions\' }"\r\n        @click="store.switchTab(\'companions\')"\r\n      >\r\n        <span class="tab-icon">🧑</span>\r\n        <span class="tab-label">同伴</span>\r\n        <span class="tab-count">{{ store.companions.length }}</span>\r\n      </button>\r\n    </div>\r\n\r\n    <div v-if="store.viewMode === \'list\'" class="panel-content">\r\n      <div class="refresh-bar">\r\n        <button class="parchment-btn refresh-btn" @click="onRefresh">\r\n          <span class="btn-icon">⟳</span>\r\n          <span class="btn-text">刷新列表</span>\r\n        </button>\r\n        <button v-if="store.activeTab === \'heroes\'" class="parchment-btn roundtable-btn" @click="store.viewMode = \'roundtable\'">\r\n          <span class="btn-icon">⚔</span>\r\n          <span class="btn-text">圆桌夜谈</span>\r\n        </button>\r\n      </div>\r\n\r\n      \x3c!-- 英灵殿列表 --\x3e\r\n      <div v-if="store.activeTab === \'heroes\'">\r\n        <div class="hero-list">\r\n          <div\r\n            v-for="hero in store.heroes"\r\n            :key="hero.uid"\r\n            class="hero-card"\r\n            :class="{ \'hero-card--disabled\': !hero.enabled }"\r\n            @click="store.openDetail(hero)"\r\n          >\r\n            <div class="hero-card-icon">\r\n              <span class="hero-log">{{ hero.log }}</span>\r\n            </div>\r\n            <div class="hero-card-info">\r\n              <div class="hero-card-name">{{ hero.displayName }}</div>\r\n              <div class="hero-card-status">\r\n                <span class="status-badge" :class="hero.enabled ? \'status-on\' : \'status-off\'">\r\n                  {{ hero.enabled ? \'现界\' : \'沉寂\' }}\r\n                </span>\r\n                <span v-if="hallOf(hero)?.状态 === \'沉睡\'" class="status-badge status-sleep">沉睡</span>\r\n                <span class="status-badge status-frag">\r\n                  碎片 {{ store.anecdoteCountOf(hero) }}/8\r\n                </span>\r\n              </div>\r\n              <div class="hero-card-stats">\r\n                <span class="mini-stat" :class="{ \'mini-stat--full\': hallOf(hero)?.残响 >= 100 }">\r\n                  残响 {{ hallOf(hero)?.残响 ?? \'—\' }}\r\n                </span>\r\n                <span class="mini-stat">羁绊 {{ hallOf(hero)?.羁绊 ?? \'—\' }}</span>\r\n              </div>\r\n            </div>\r\n            <div class="hero-card-arrow">→</div>\r\n          </div>\r\n        </div>\r\n        <div v-if="store.heroes.length === 0" class="empty-state">\r\n          <div class="empty-rune">✙</div>\r\n          <p class="empty-desc">未检测到伊瑟利亚世界书中的英灵条目</p>\r\n          <p class="empty-hint">请确保世界书「伊瑟利亚3.9」已启用并包含英灵条目</p>\r\n        </div>\r\n      </div>\r\n\r\n      \x3c!-- 同伴列表 --\x3e\r\n      <div v-else>\r\n        <div class="hero-list">\r\n          <div\r\n            v-for="hero in store.companions"\r\n            :key="hero.uid"\r\n            class="hero-card hero-card--companion"\r\n            @click="store.selectHero(hero)"\r\n          >\r\n            <div class="hero-card-icon">\r\n              <span class="hero-log">{{ hero.log }}</span>\r\n            </div>\r\n            <div class="hero-card-info">\r\n              <div class="hero-card-name">\r\n                {{ hero.displayName }}\r\n                <span class="companion-tag">同伴</span>\r\n              </div>\r\n              <div class="hero-card-status">\r\n                <span class="status-badge status-on">同行</span>\r\n                <span class="status-badge status-info">{{ hero.companionInfo?.当前位置 || \'位置未知\' }}</span>\r\n                <span v-if="hero.companionInfo?.hpMax" class="status-badge" :class="hpClass(hero)">\r\n                  HP {{ hero.companionInfo.hpNow }}/{{ hero.companionInfo.hpMax }}\r\n                </span>\r\n                <span v-if="hero.companionInfo?.异常状态?.length" class="status-badge status-hurt">\r\n                  {{ hero.companionInfo.异常状态.join(\'、\') }}\r\n                </span>\r\n              </div>\r\n              <div class="hero-card-stats">\r\n                <span class="mini-stat">好感度 {{ hero.companionInfo?.好感度 ?? \'—\' }}</span>\r\n                <span class="mini-stat">等阶 {{ hero.companionInfo?.等阶 || \'普通\' }}</span>\r\n              </div>\r\n            </div>\r\n            <div class="hero-card-arrow">→</div>\r\n          </div>\r\n        </div>\r\n        <div v-if="store.companions.length === 0" class="empty-state">\r\n          <div class="empty-rune">✙</div>\r\n          <p class="empty-desc">暂无同伴</p>\r\n          <p class="empty-hint">stat_data.同伴 中无数据</p>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div v-else-if="store.viewMode === \'chat\'" class="panel-content panel-content--full">\r\n      <HeroChat />\r\n    </div>\r\n\r\n    <div v-else-if="store.viewMode === \'detail\' && store.selectedHero" class="panel-content panel-content--full">\r\n      <HeroDetail :hero="store.selectedHero" />\r\n    </div>\r\n\r\n    <div v-else-if="store.viewMode === \'roundtable\'" class="panel-content panel-content--full">\r\n      <Roundtable />\r\n    </div>\r\n\r\n    \x3c!-- 回忆碎片收集墙（覆盖层） --\x3e\r\n    <AnecdoteGallery v-if="store.anecdoteViewHero" :hero="store.anecdoteViewHero" />\r\n\r\n    <div class="panel-footer">\r\n      <span class="footer-text">✦ 英灵殿 · 永世长存 ✦</span>\r\n    </div>\r\n    <div class="parchment-border-bottom"></div>\r\n  </div>\r\n</template>\r\n\r\n<script setup lang="ts">\r\nimport HeroChat from \'./HeroChat.vue\';\r\nimport HeroDetail from \'./HeroDetail.vue\';\r\nimport AnecdoteGallery from \'./AnecdoteGallery.vue\';\r\nimport Roundtable from \'./Roundtable.vue\';\r\nimport { useHeroSpiritStore, type HeroEntry } from \'./store\';\r\n\r\ndefineProps<{\r\n  panelState: { expanded: boolean; collapsed: boolean };\r\n}>();\r\n\r\nconst store = useHeroSpiritStore();\r\n\r\n/** 查询英灵的英灵殿档案（残响/羁绊/状态） */\r\nfunction hallOf(hero: { displayName?: string }) {\r\n  return store.hallInfo(hero.displayName || \'\');\r\n}\r\n\r\n/** 同伴 HP 徽章配色 */\r\nfunction hpClass(hero: HeroEntry): string {\r\n  const info = hero.companionInfo;\r\n  if (!info || !info.hpMax) return \'\';\r\n  const ratio = info.hpNow / info.hpMax;\r\n  if (ratio < 0.3) return \'status-hurt\';\r\n  if (ratio < 0.7) return \'status-mid\';\r\n  return \'status-health\';\r\n}\r\n\r\nasync function onRefresh() {\r\n  await store.loadHeroesFromWorldbook();\r\n  store.refreshSpiritRuntime();\r\n}\r\n<\/script>\r\n\r\n<style scoped>\r\n/* ============================================================\r\n   悬浮球 - 精美魔法圆球（折叠状态）\r\n   ============================================================ */\r\n\r\n.floating-ball {\r\n  width: 56px;\r\n  height: 56px;\r\n  position: relative;\r\n  border-radius: 50%;\r\n  background: radial-gradient(circle at 35% 30%, rgba(245, 222, 179, 0.9), rgba(201, 169, 110, 0.6) 40%, rgba(139, 90, 43, 0.4) 80%, rgba(100, 60, 20, 0.3));\r\n  box-shadow:\r\n    0 6px 24px rgba(139, 90, 43, 0.45),\r\n    0 0 0 3px rgba(201, 169, 110, 0.15),\r\n    inset 0 2px 4px rgba(255, 248, 230, 0.3);\r\n  cursor: grab;\r\n  user-select: none;\r\n  -webkit-user-select: none;\r\n  display: grid;\r\n  place-items: center;\r\n  transition: box-shadow 0.2s ease;\r\n}\r\n.floating-ball:active {\r\n  cursor: grabbing;\r\n  box-shadow:\r\n    0 3px 12px rgba(139, 90, 43, 0.5),\r\n    0 0 0 3px rgba(201, 169, 110, 0.2),\r\n    inset 0 2px 4px rgba(255, 248, 230, 0.2);\r\n}\r\n.floating-ball {\r\n  touch-action: none;\r\n}\r\n\r\n/* 外层光环 */\r\n.ball-outer-ring {\r\n  position: absolute;\r\n  inset: -4px;\r\n  border-radius: 50%;\r\n  border: 1.5px solid rgba(201, 169, 110, 0.2);\r\n  pointer-events: none;\r\n  animation: ballRingPulse 3s ease-in-out infinite;\r\n}\r\n@keyframes ballRingPulse {\r\n  0%, 100% { opacity: 0.4; transform: scale(1); }\r\n  50% { opacity: 0.8; transform: scale(1.04); }\r\n}\r\n\r\n/* 发光层 */\r\n.ball-glow {\r\n  position: absolute;\r\n  inset: 0;\r\n  border-radius: 50%;\r\n  background: radial-gradient(circle at 30% 25%, rgba(255, 248, 230, 0.35) 0%, transparent 60%);\r\n  pointer-events: none;\r\n}\r\n\r\n/* 核心 */\r\n.ball-core {\r\n  width: 32px;\r\n  height: 32px;\r\n  border-radius: 50%;\r\n  display: grid;\r\n  place-items: center;\r\n  background: radial-gradient(circle at 35% 30%, rgba(245, 222, 179, 0.6), rgba(200, 160, 100, 0.3));\r\n  border: 1px solid rgba(255, 248, 230, 0.3);\r\n  box-shadow: inset 0 1px 3px rgba(255,255,255,0.2);\r\n  z-index: 1;\r\n  pointer-events: none;\r\n}\r\n\r\n.ball-rune {\r\n  font-size: 20px;\r\n  line-height: 1;\r\n  color: #c9a96e;\r\n  text-shadow:\r\n    0 0 8px rgba(201, 169, 110, 0.5),\r\n    0 1px 2px rgba(0,0,0,0.2);\r\n  animation: ballRuneGlow 2s ease-in-out infinite;\r\n  pointer-events: none;\r\n}\r\n@keyframes ballRuneGlow {\r\n  0%, 100% { text-shadow: 0 0 8px rgba(201, 169, 110, 0.5), 0 1px 2px rgba(0,0,0,0.2); }\r\n  50% { text-shadow: 0 0 16px rgba(201, 169, 110, 0.8), 0 0 24px rgba(201, 169, 110, 0.3), 0 1px 2px rgba(0,0,0,0.2); }\r\n}\r\n\r\n/* 闪烁光点 */\r\n.ball-sparkle {\r\n  position: absolute;\r\n  width: 4px;\r\n  height: 4px;\r\n  border-radius: 50%;\r\n  background: rgba(255, 248, 230, 0.6);\r\n  pointer-events: none;\r\n  animation: sparkleFloat 3s ease-in-out infinite;\r\n}\r\n.ball-sparkle--1 { top: 8px; left: 10px; animation-delay: 0s; }\r\n.ball-sparkle--2 { top: 14px; right: 8px; animation-delay: 1s; width: 3px; height: 3px; }\r\n.ball-sparkle--3 { bottom: 10px; left: 14px; animation-delay: 2s; }\r\n\r\n@keyframes sparkleFloat {\r\n  0%, 100% { opacity: 0; transform: translateY(0); }\r\n  30% { opacity: 1; }\r\n  60% { opacity: 0.6; }\r\n  100% { opacity: 0; transform: translateY(-4px); }\r\n}\r\n\r\n/* ============================================================\r\n   羊皮纸风格面板 - 日式西幻主题\r\n   ============================================================ */\r\n\r\n.parchment-panel {\r\n  width: 100%;\r\n  height: 100%;\r\n  background:\r\n    radial-gradient(ellipse at 50% 30%, rgba(255, 235, 200, 0.25) 0%, transparent 60%),\r\n    radial-gradient(ellipse at 30% 20%, rgba(255, 248, 230, 0.5) 0%, transparent 50%),\r\n    radial-gradient(ellipse at 70% 80%, rgba(230, 200, 160, 0.3) 0%, transparent 50%),\r\n    linear-gradient(180deg,\r\n      #f5e8c8 0%,\r\n      #ede0b8 25%,\r\n      #e8dbb0 50%,\r\n      #ede0b8 75%,\r\n      #f0e0b8 100%\r\n    );\r\n  border: 2px solid rgba(139, 90, 43, 0.3);\r\n  border-radius: 14px;\r\n  box-shadow:\r\n    0 8px 32px rgba(0, 0, 0, 0.2),\r\n    0 0 0 4px rgba(139, 90, 43, 0.08),\r\n    inset 0 0 50px rgba(139, 90, 43, 0.1);\r\n  position: relative;\r\n  color: #3c2415;\r\n  font-family: \'Georgia\', \'Times New Roman\', \'Noto Serif SC\', serif;\r\n  overflow: hidden;\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n\r\n/* 顶部/底部羊皮纸卷边装饰 */\r\n.parchment-border-top,\r\n.parchment-border-bottom {\r\n  height: 8px;\r\n  flex-shrink: 0;\r\n  background:\r\n    repeating-linear-gradient(\r\n      90deg,\r\n      transparent 0px,\r\n      transparent 4px,\r\n      rgba(139, 90, 43, 0.12) 4px,\r\n      rgba(139, 90, 43, 0.12) 6px\r\n    ),\r\n    linear-gradient(\r\n      90deg,\r\n      rgba(139, 90, 43, 0.15) 0%,\r\n      rgba(139, 90, 43, 0.04) 20%,\r\n      rgba(139, 90, 43, 0.04) 80%,\r\n      rgba(139, 90, 43, 0.15) 100%\r\n    );\r\n}\r\n.parchment-border-top {\r\n  border-radius: 12px 12px 0 0;\r\n}\r\n.parchment-border-bottom {\r\n  border-radius: 0 0 12px 12px;\r\n}\r\n\r\n/* ---- 标题栏 ---- */\r\n.panel-header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 12px;\r\n  padding: 10px 12px 4px;\r\n  cursor: grab;\r\n  user-select: none;\r\n  -webkit-user-select: none;\r\n}\r\n.panel-header:active {\r\n  cursor: grabbing;\r\n}\r\n.panel-header {\r\n  touch-action: none;\r\n}\r\n\r\n.header-ornament-left,\r\n.header-ornament-right {\r\n  font-size: 14px;\r\n  color: #a0845c;\r\n  opacity: 0.6;\r\n}\r\n\r\n.header-title {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\r\n.title-icon {\r\n  font-size: 18px;\r\n  color: #c9a96e;\r\n  text-shadow: 0 1px 2px rgba(0,0,0,0.1);\r\n}\r\n.title-text {\r\n  font-size: 18px;\r\n  font-weight: 700;\r\n  letter-spacing: 4px;\r\n  color: #3c2415;\r\n  text-shadow: 0 1px 1px rgba(255,255,255,0.3);\r\n}\r\n\r\n/* ---- 副标题 ---- */\r\n.panel-subtitle {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  padding: 0 16px 4px;\r\n  flex-shrink: 0;\r\n}\r\n.subtitle-line {\r\n  width: 20px;\r\n  height: 1px;\r\n  background: linear-gradient(90deg, transparent, rgba(139, 90, 43, 0.3));\r\n}\r\n.subtitle-text {\r\n  font-size: 9px;\r\n  color: #8b7355;\r\n  letter-spacing: 2px;\r\n  white-space: nowrap;\r\n  font-style: italic;\r\n}\r\n\r\n/* ---- 内容区（圆形内部滚动） ---- */\r\n.panel-content {\r\n  flex: 1;\r\n  overflow-y: auto;\r\n  padding: 0 20px 12px;\r\n  scroll-behavior: smooth;\r\n  min-height: 0;\r\n}\r\n.panel-content--full {\r\n  padding: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  overflow: hidden;\r\n}\r\n\r\n.panel-content::-webkit-scrollbar {\r\n  width: 3px;\r\n}\r\n.panel-content::-webkit-scrollbar-track {\r\n  background: transparent;\r\n}\r\n.panel-content::-webkit-scrollbar-thumb {\r\n  background: rgba(139, 90, 43, 0.25);\r\n  border-radius: 2px;\r\n}\r\n\r\n/* ---- 刷新按钮 ---- */\r\n.refresh-bar {\r\n  display: flex;\r\n  justify-content: center;\r\n  gap: 6px;\r\n  margin-bottom: 8px;\r\n}\r\n.roundtable-btn {\r\n  background: linear-gradient(180deg, rgba(220, 190, 150, 0.8), rgba(200, 170, 120, 0.6));\r\n}\r\n\r\n.parchment-btn {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  padding: 5px 14px;\r\n  border: 1px solid rgba(139, 90, 43, 0.3);\r\n  border-radius: 999px;\r\n  background: linear-gradient(180deg, rgba(245, 222, 179, 0.8), rgba(220, 190, 150, 0.6));\r\n  color: #5c3a1e;\r\n  font-family: \'Georgia\', serif;\r\n  font-size: 11px;\r\n  cursor: pointer;\r\n  transition: all 0.2s;\r\n  box-shadow: 0 1px 3px rgba(0,0,0,0.06);\r\n}\r\n.parchment-btn:hover {\r\n  background: linear-gradient(180deg, rgba(250, 230, 190, 0.9), rgba(230, 200, 160, 0.7));\r\n  border-color: rgba(139, 90, 43, 0.5);\r\n  box-shadow: 0 2px 6px rgba(0,0,0,0.1);\r\n}\r\n.btn-icon {\r\n  font-size: 14px;\r\n}\r\n\r\n/* ---- 英灵卡片列表 ---- */\r\n.hero-list {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n}\r\n\r\n.hero-card {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  padding: 10px 12px;\r\n  border-radius: 8px;\r\n  border: 1px solid rgba(139, 90, 43, 0.2);\r\n  background: linear-gradient(135deg, rgba(255, 248, 235, 0.6), rgba(240, 220, 190, 0.4));\r\n  cursor: pointer;\r\n  transition: all 0.2s;\r\n  box-shadow: 0 1px 3px rgba(0,0,0,0.04);\r\n}\r\n.hero-card:hover {\r\n  background: linear-gradient(135deg, rgba(255, 248, 235, 0.8), rgba(240, 220, 190, 0.6));\r\n  border-color: rgba(139, 90, 43, 0.4);\r\n  transform: translateX(2px);\r\n  box-shadow: 0 2px 8px rgba(0,0,0,0.08);\r\n}\r\n.hero-card--disabled {\r\n  opacity: 0.5;\r\n  cursor: default;\r\n}\r\n.hero-card--disabled:hover {\r\n  transform: none;\r\n  box-shadow: none;\r\n}\r\n.hero-card--companion .hero-card-icon {\r\n  background: linear-gradient(135deg, rgba(160,180,220,0.3), rgba(100,130,180,0.15));\r\n  border-color: rgba(100,130,180,0.3);\r\n}\r\n.companion-tag {\r\n  display: inline-block;\r\n  font-size: 8px;\r\n  padding: 0 5px;\r\n  border-radius: 4px;\r\n  background: rgba(100,130,180,0.15);\r\n  color: #5a7a9a;\r\n  border: 1px solid rgba(100,130,180,0.2);\r\n  margin-left: 4px;\r\n  vertical-align: middle;\r\n  letter-spacing: 0.5px;\r\n}\r\n\r\n.hero-card-icon {\r\n  width: 36px;\r\n  height: 36px;\r\n  border-radius: 50%;\r\n  display: grid;\r\n  place-items: center;\r\n  background: linear-gradient(135deg, rgba(201, 169, 110, 0.3), rgba(139, 90, 43, 0.15));\r\n  border: 1px solid rgba(139, 90, 43, 0.2);\r\n  flex-shrink: 0;\r\n}\r\n.hero-log {\r\n  font-size: 18px;\r\n  line-height: 1;\r\n  filter: drop-shadow(0 1px 2px rgba(0,0,0,0.15));\r\n}\r\n\r\n.hero-card-info {\r\n  flex: 1;\r\n  min-width: 0;\r\n}\r\n.hero-card-name {\r\n  font-size: 14px;\r\n  font-weight: 700;\r\n  color: #3c2415;\r\n  letter-spacing: 0.5px;\r\n}\r\n.hero-card-status {\r\n  margin-top: 2px;\r\n}\r\n.status-badge {\r\n  display: inline-block;\r\n  padding: 1px 7px;\r\n  border-radius: 999px;\r\n  font-size: 9px;\r\n  font-weight: 600;\r\n  letter-spacing: 1px;\r\n}\r\n.status-on {\r\n  background: rgba(74, 124, 63, 0.15);\r\n  color: #4a7c3f;\r\n  border: 1px solid rgba(74, 124, 63, 0.2);\r\n}\r\n.status-off {\r\n  background: rgba(120, 120, 120, 0.15);\r\n  color: #7a7a7a;\r\n  border: 1px solid rgba(120, 120, 120, 0.2);\r\n}\r\n.status-sleep {\r\n  background: rgba(120, 100, 160, 0.15);\r\n  color: #7a6a9a;\r\n  border: 1px solid rgba(120, 100, 160, 0.25);\r\n}\r\n.status-frag {\r\n  background: rgba(200, 160, 100, 0.12);\r\n  color: #8a6a10;\r\n  border: 1px solid rgba(201, 169, 110, 0.3);\r\n}\r\n.status-info {\r\n  background: rgba(100, 130, 180, 0.12);\r\n  color: #5a7a9a;\r\n  border: 1px solid rgba(100, 130, 180, 0.22);\r\n}\r\n.status-health {\r\n  background: rgba(74, 124, 63, 0.12);\r\n  color: #4a7c3f;\r\n  border: 1px solid rgba(74, 124, 63, 0.2);\r\n}\r\n.status-mid {\r\n  background: rgba(200, 160, 60, 0.15);\r\n  color: #8a6a10;\r\n  border: 1px solid rgba(200, 160, 60, 0.3);\r\n}\r\n.status-hurt {\r\n  background: rgba(180, 80, 80, 0.15);\r\n  color: #8a3030;\r\n  border: 1px solid rgba(180, 80, 80, 0.3);\r\n}\r\n\r\n/* 英灵殿档案迷你数值（英灵共鸣系统 v2） */\r\n.hero-card-stats {\r\n  display: flex;\r\n  gap: 8px;\r\n  margin-top: 4px;\r\n}\r\n.mini-stat {\r\n  font-size: 9px;\r\n  color: #8b7355;\r\n  background: rgba(201, 169, 110, 0.1);\r\n  border: 1px solid rgba(139, 90, 43, 0.18);\r\n  border-radius: 4px;\r\n  padding: 0 6px;\r\n  line-height: 1.6;\r\n  letter-spacing: 0.3px;\r\n}\r\n.mini-stat--full {\r\n  color: #8a6a10;\r\n  background: rgba(240, 212, 138, 0.25);\r\n  border-color: rgba(201, 169, 110, 0.5);\r\n  font-weight: 700;\r\n}\r\n\r\n.hero-card-arrow {\r\n  font-size: 14px;\r\n  color: #a0845c;\r\n  opacity: 0.4;\r\n}\r\n\r\n/* ---- 空状态 ---- */\r\n.empty-state {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  padding: 20px 12px;\r\n  text-align: center;\r\n}\r\n.empty-rune {\r\n  font-size: 28px;\r\n  color: #a0845c;\r\n  opacity: 0.3;\r\n  margin-bottom: 8px;\r\n}\r\n.empty-desc {\r\n  font-size: 13px;\r\n  color: #8b7355;\r\n  margin: 0;\r\n}\r\n.empty-hint {\r\n  font-size: 11px;\r\n  color: #b8a58a;\r\n  margin: 4px 0 0;\r\n  font-style: italic;\r\n}\r\n\r\n/* ---- 标签切换栏 ---- */\r\n.tab-bar {\r\n  display: flex;\r\n  gap: 6px;\r\n  padding: 4px 12px 0;\r\n  flex-shrink: 0;\r\n}\r\n.tab-btn {\r\n  flex: 1;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 6px;\r\n  padding: 6px 10px;\r\n  border: 1px solid rgba(139, 90, 43, 0.2);\r\n  border-radius: 8px 8px 0 0;\r\n  background: linear-gradient(180deg, rgba(245, 222, 179, 0.3), rgba(220, 190, 150, 0.15));\r\n  color: #6a4a2a;\r\n  font-family: \'Georgia\', \'Noto Serif SC\', serif;\r\n  font-size: 13px;\r\n  cursor: pointer;\r\n  transition: all 0.2s;\r\n  user-select: none;\r\n}\r\n.tab-btn:hover {\r\n  background: linear-gradient(180deg, rgba(245, 222, 179, 0.5), rgba(220, 190, 150, 0.3));\r\n}\r\n.tab-btn--active {\r\n  background: linear-gradient(180deg, rgba(255, 248, 235, 0.9), rgba(245, 222, 179, 0.6));\r\n  border-color: rgba(139, 90, 43, 0.35);\r\n  border-bottom-color: transparent;\r\n  font-weight: 700;\r\n  color: #3c2415;\r\n  box-shadow: 0 -2px 6px rgba(139, 90, 43, 0.08);\r\n}\r\n.tab-icon {\r\n  font-size: 15px;\r\n  line-height: 1;\r\n}\r\n.tab-count {\r\n  font-size: 10px;\r\n  padding: 0 5px;\r\n  border-radius: 999px;\r\n  background: rgba(139, 90, 43, 0.12);\r\n  color: #8b7355;\r\n  line-height: 1.6;\r\n  min-width: 16px;\r\n  text-align: center;\r\n}\r\n.tab-btn--active .tab-count {\r\n  background: rgba(139, 90, 43, 0.2);\r\n  color: #5c3a1e;\r\n}\r\n\r\n/* ---- 底部 ---- */\r\n.panel-footer {\r\n  text-align: center;\r\n  padding: 2px 12px 8px;\r\n  flex-shrink: 0;\r\n}\r\n.footer-text {\r\n  font-size: 8px;\r\n  color: #a0845c;\r\n  letter-spacing: 2px;\r\n  opacity: 0.4;\r\n}\r\n\r\n/* ============================================================\r\n   手机端响应式适配\r\n   ============================================================ */\r\n@media (max-width: 480px) {\r\n  .panel-header {\r\n    padding: 6px 8px 2px;\r\n    gap: 8px;\r\n  }\r\n  .title-text {\r\n    font-size: 14px;\r\n    letter-spacing: 2px;\r\n  }\r\n  .header-ornament-left,\r\n  .header-ornament-right {\r\n    font-size: 10px;\r\n  }\r\n  .panel-subtitle {\r\n    padding: 0 10px 2px;\r\n  }\r\n  .subtitle-text {\r\n    font-size: 8px;\r\n  }\r\n  .panel-content {\r\n    padding: 0 12px 8px;\r\n  }\r\n  .hero-card {\r\n    padding: 8px 10px;\r\n  }\r\n  .panel-footer {\r\n    padding: 2px 8px 4px;\r\n  }\r\n}\r\n</style>\r\n'],sourceRoot:''}]);const i=s;t.d(n,['default',0,i])},173(e,n,t){t.r(n);var a=t(341),r=t.n(a),o=t(275),s=t.n(o)()(r());s.push([e.id,'.hero-chat[data-v-1e2420f2]{display:flex;flex-direction:column;height:100%;flex:1;min-height:0;overflow:hidden;font-family:\'Georgia\',\'Times New Roman\',serif;color:#3c2415}.chat-header[data-v-1e2420f2]{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid rgba(139,90,43,0.3);background:linear-gradient(180deg,rgba(245,222,179,0.4),transparent);flex-shrink:0}.back-btn[data-v-1e2420f2],.clear-btn[data-v-1e2420f2]{border:1px solid rgba(139,90,43,0.3);background:rgba(245,222,179,0.5);color:#5c3a1e;border-radius:6px;padding:4px 8px;cursor:pointer;font-size:14px;line-height:1;transition:background 0.2s}.back-btn[data-v-1e2420f2]:hover,.clear-btn[data-v-1e2420f2]:hover{background:rgba(200,160,100,0.4)}.hero-info[data-v-1e2420f2]{flex:1;display:flex;align-items:center;gap:6px}.hero-log-icon[data-v-1e2420f2]{font-size:16px;line-height:1;filter:drop-shadow(0 1px 2px rgba(0,0,0,0.12))}.hero-status-dot[data-v-1e2420f2]{width:8px;height:8px;border-radius:50%;background:#7a7a7a;flex-shrink:0}.hero-status-dot.is-online[data-v-1e2420f2]{background:#4a7c3f;box-shadow:0 0 6px rgba(74,124,63,0.5)}.hero-name[data-v-1e2420f2]{font-size:15px;font-weight:700;letter-spacing:0.5px;color:#3c2415}.hero-mood[data-v-1e2420f2]{font-size:10px;color:#8b6914;background:rgba(201,169,110,0.15);border:1px solid rgba(201,169,110,0.25);border-radius:4px;padding:1px 6px;white-space:nowrap;letter-spacing:0.5px;flex-shrink:0}.sleep-banner[data-v-1e2420f2]{margin:6px 10px 2px;padding:8px 10px;background:linear-gradient(160deg,rgba(90,70,110,0.85),rgba(70,55,95,0.9));border:1px solid rgba(170,150,210,0.4);border-radius:8px;color:#d8ccf0;font-size:11px;line-height:1.5;flex-shrink:0;text-align:center}.companion-panel[data-v-1e2420f2]{flex-shrink:0;margin:6px 10px 2px;padding:8px 10px 10px;background:linear-gradient(160deg,rgba(60,36,21,0.9),rgba(90,58,30,0.92));border:1px solid rgba(201,169,110,0.5);border-radius:10px;box-shadow:0 2px 10px rgba(60,36,21,0.25),inset 0 0 18px rgba(245,222,179,0.06)}.companion-head[data-v-1e2420f2]{display:flex;align-items:center;gap:8px;margin-bottom:5px}.companion-title[data-v-1e2420f2]{font-size:12px;font-weight:700;color:#f0d48a;letter-spacing:1px}.companion-val[data-v-1e2420f2]{font-size:14px;font-weight:700;color:#ffe9b0;margin-left:auto}.companion-val em[data-v-1e2420f2]{font-size:10px;font-style:normal;opacity:0.6}.companion-tier[data-v-1e2420f2]{font-size:10px;padding:1px 8px;border-radius:8px;border:1px solid rgba(201,169,110,0.4);color:#f0d48a;background:rgba(201,169,110,0.12)}.companion-bar-bg[data-v-1e2420f2]{height:9px;border-radius:5px;background:rgba(20,12,6,0.6);border:1px solid rgba(201,169,110,0.3);overflow:hidden}.companion-bar-fill[data-v-1e2420f2]{height:100%;border-radius:5px;background:linear-gradient(90deg,#a06050,#d89070,#f0a890);transition:width 0.6s ease}.companion-sub[data-v-1e2420f2]{display:flex;flex-wrap:wrap;gap:4px 12px;margin-top:6px;font-size:10px;color:#c8b08a}.csub-item[data-v-1e2420f2]{display:inline-flex;align-items:center;gap:3px;white-space:nowrap}.resonance-panel[data-v-1e2420f2]{flex-shrink:0;margin:6px 10px 2px;padding:8px 10px 10px;background:linear-gradient(160deg,rgba(60,36,21,0.9),rgba(90,58,30,0.92));border:1px solid rgba(201,169,110,0.5);border-radius:10px;box-shadow:0 2px 10px rgba(60,36,21,0.25),inset 0 0 18px rgba(245,222,179,0.06)}.resonance-head[data-v-1e2420f2]{display:flex;align-items:center;gap:8px;margin-bottom:5px}.resonance-title[data-v-1e2420f2]{font-size:12px;font-weight:700;color:#f0d48a;letter-spacing:1px}.resonance-val[data-v-1e2420f2]{font-size:14px;font-weight:700;color:#ffe9b0;margin-left:auto}.resonance-val em[data-v-1e2420f2]{font-size:10px;font-style:normal;opacity:0.6}.resonance-status[data-v-1e2420f2]{font-size:10px;padding:1px 8px;border-radius:8px;border:1px solid;letter-spacing:0.5px}.resonance-status.status-awake[data-v-1e2420f2]{color:#9fdf9f;border-color:rgba(120,200,120,0.5);background:rgba(120,200,120,0.12)}.resonance-status.status-asleep[data-v-1e2420f2]{color:#b0a8c8;border-color:rgba(160,150,200,0.45);background:rgba(160,150,200,0.12)}.resonance-status.status-weak[data-v-1e2420f2]{color:#e8a878;border-color:rgba(232,168,120,0.5);background:rgba(232,168,120,0.12)}.resonance-cooldown[data-v-1e2420f2]{font-size:10px;color:#e8a878;border:1px dashed rgba(232,168,120,0.5);border-radius:8px;padding:1px 7px}.resonance-bar-bg[data-v-1e2420f2]{height:9px;border-radius:5px;background:rgba(20,12,6,0.6);border:1px solid rgba(201,169,110,0.3);overflow:hidden}.resonance-bar-fill[data-v-1e2420f2]{height:100%;border-radius:5px;background:linear-gradient(90deg,#8a5f34,#d8b070,#f0d48a);transition:width 0.6s ease}.resonance-bar-fill.resonance-bar-full[data-v-1e2420f2]{background:linear-gradient(90deg,#d8b070,#ffe9b0,#fff6d8);box-shadow:0 0 8px rgba(255,233,176,0.7);animation:resonancePulse-1e2420f2 1.6s ease-in-out infinite}@keyframes resonancePulse-1e2420f2{0%,100%{filter:brightness(1)}50%{filter:brightness(1.25)}}.resonance-sub[data-v-1e2420f2]{display:flex;align-items:center;gap:12px;margin-top:6px;font-size:10px;color:#c8b08a}.sub-item[data-v-1e2420f2]{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}.sub-bar[data-v-1e2420f2]{display:inline-block;width:46px;height:5px;border-radius:3px;background:rgba(20,12,6,0.6);border:1px solid rgba(201,169,110,0.25);overflow:hidden;vertical-align:middle}.sub-bar i[data-v-1e2420f2]{display:block;height:100%;background:linear-gradient(90deg,#8a5f34,#d8b070);border-radius:3px;transition:width 0.6s ease}.passive-tags[data-v-1e2420f2]{display:flex;flex-wrap:wrap;gap:4px 6px;margin-top:7px}.passive-tag[data-v-1e2420f2]{font-size:9px;color:#f0d48a;background:rgba(201,169,110,0.14);border:1px solid rgba(201,169,110,0.35);border-radius:9px;padding:1px 8px;letter-spacing:0.3px}.skill-row[data-v-1e2420f2]{display:none;align-items:center;gap:8px;margin-top:8px}.skill-btn[data-v-1e2420f2]{font-family:\'Georgia\',\'Times New Roman\',serif;font-size:12px;font-weight:700;letter-spacing:2px;color:#3c2415;background:linear-gradient(180deg,#f5deb3,#d8b070);border:1px solid #8a5f34;border-radius:8px;padding:5px 16px;cursor:pointer;transition:transform 0.15s,box-shadow 0.2s,filter 0.2s;box-shadow:0 2px 6px rgba(0,0,0,0.3)}.skill-btn[data-v-1e2420f2]:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 4px 12px rgba(240,212,138,0.45)}.skill-btn[data-v-1e2420f2]:disabled{filter:grayscale(0.7) brightness(0.8);cursor:not-allowed}.release-msg[data-v-1e2420f2]{font-size:10px;color:#9fdf9f;line-height:1.4;flex:1}.release-hint[data-v-1e2420f2]{font-size:10px;color:#8b7355;line-height:1.4;flex:1}.chat-messages[data-v-1e2420f2]{flex:1;overflow-y:auto;overflow-x:hidden;padding:12px 10px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth;min-height:0}.chat-empty[data-v-1e2420f2]{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#8b7355}.empty-seal[data-v-1e2420f2]{font-size:32px;color:#a0845c;opacity:0.5}.empty-text[data-v-1e2420f2]{font-size:14px;margin:0;font-style:italic}.empty-hint[data-v-1e2420f2]{font-size:12px;margin:0;opacity:0.7}.message-row[data-v-1e2420f2]{display:flex}.message-user[data-v-1e2420f2]{justify-content:flex-end}.message-assistant[data-v-1e2420f2]{justify-content:flex-start}.message-bubble[data-v-1e2420f2]{max-width:85%;padding:8px 12px;border-radius:10px;background:rgba(245,222,179,0.6);border:1px solid rgba(139,90,43,0.2);box-shadow:0 1px 3px rgba(0,0,0,0.06);word-break:break-word;overflow-wrap:break-word;hyphens:auto}.message-user .message-bubble[data-v-1e2420f2]{background:rgba(200,170,120,0.5);border-color:rgba(139,90,43,0.3)}.message-label[data-v-1e2420f2]{font-size:10px;font-weight:700;color:#8b6914;margin-bottom:3px;text-transform:uppercase;letter-spacing:0.5px}.message-content[data-v-1e2420f2]{font-size:13px;line-height:1.5;color:#3c2415;white-space:pre-wrap;word-break:break-word}.message-loading .message-content[data-v-1e2420f2]{display:none}.loading-dots[data-v-1e2420f2]{display:flex;gap:2px;font-size:20px;color:#8b6914;line-height:1}.dot[data-v-1e2420f2]{animation:dotPulse-1e2420f2 1.4s ease-in-out infinite}.dot[data-v-1e2420f2]:nth-child(2){animation-delay:0.2s}.dot[data-v-1e2420f2]:nth-child(3){animation-delay:0.4s}@keyframes dotPulse-1e2420f2{0%,60%,100%{opacity:0.3}30%{opacity:1}}.chat-input-area[data-v-1e2420f2]{display:flex;gap:6px;padding:8px 10px;border-top:1px solid rgba(139,90,43,0.3);background:linear-gradient(0deg,rgba(245,222,179,0.4),transparent);flex-shrink:0}.chat-input[data-v-1e2420f2]{flex:1;padding:8px 10px;border:1px solid rgba(139,90,43,0.3);border-radius:8px;background:rgba(255,248,230,0.7);color:#3c2415;font-family:\'Georgia\',\'Times New Roman\',serif;font-size:13px;resize:none;outline:none;transition:border-color 0.2s}.chat-input[data-v-1e2420f2]:focus{border-color:#a0845c;background:rgba(255,248,230,0.9)}.chat-input[data-v-1e2420f2]::placeholder{color:#b8a58a;font-style:italic}.send-btn[data-v-1e2420f2]{width:40px;height:40px;border:1px solid rgba(139,90,43,0.3);border-radius:50%;background:linear-gradient(135deg,#c9a96e,#a6844a);color:#fff;font-size:16px;cursor:pointer;display:grid;place-items:center;flex-shrink:0;transition:all 0.2s;box-shadow:0 2px 6px rgba(139,90,43,0.2)}.send-btn[data-v-1e2420f2]:hover:not(:disabled){background:linear-gradient(135deg,#dbb97e,#b8944a);transform:scale(1.05)}.send-btn[data-v-1e2420f2]:disabled{opacity:0.4;cursor:not-allowed}.chat-messages[data-v-1e2420f2]::-webkit-scrollbar{width:6px}.chat-messages[data-v-1e2420f2]::-webkit-scrollbar-track{background:transparent}.chat-messages[data-v-1e2420f2]::-webkit-scrollbar-thumb{background:rgba(139,90,43,0.4);border-radius:3px}.chat-messages[data-v-1e2420f2]::-webkit-scrollbar-thumb:hover{background:rgba(139,90,43,0.6)}.recall-btn[data-v-1e2420f2]{border:1px solid rgba(139,90,43,0.3);background:rgba(245,222,179,0.5);color:#5c3a1e;border-radius:6px;padding:4px 8px;cursor:pointer;font-size:14px;line-height:1;transition:background 0.2s;flex-shrink:0}.recall-btn[data-v-1e2420f2]:hover:not(:disabled){background:rgba(200,160,100,0.4)}.recall-btn[data-v-1e2420f2]:disabled{opacity:0.4;cursor:not-allowed}.message-bubble[data-v-1e2420f2]{position:relative}.message-actions[data-v-1e2420f2]{position:absolute;top:-22px;right:4px;display:flex;gap:2px;background:rgba(245,222,179,0.95);border:1px solid rgba(139,90,43,0.25);border-radius:6px;padding:2px 4px;box-shadow:0 2px 8px rgba(0,0,0,0.1);z-index:10;opacity:0;animation:actionsFadeIn-1e2420f2 0.15s ease forwards}@keyframes actionsFadeIn-1e2420f2{to{opacity:1}}.msg-action-btn[data-v-1e2420f2]{border:none;background:transparent;color:#5c3a1e;font-size:12px;line-height:1;padding:2px 4px;cursor:pointer;border-radius:3px;transition:background 0.15s}.msg-action-btn[data-v-1e2420f2]:hover{background:rgba(139,90,43,0.15)}.message-edit-area[data-v-1e2420f2]{display:flex;flex-direction:column;gap:6px}.message-edit-input[data-v-1e2420f2]{width:100%;padding:6px 8px;border:1px solid rgba(139,90,43,0.4);border-radius:6px;background:rgba(255,248,230,0.9);color:#3c2415;font-family:\'Georgia\',\'Times New Roman\',serif;font-size:13px;resize:vertical;outline:none;box-sizing:border-box;min-height:60px}.message-edit-input[data-v-1e2420f2]:focus{border-color:#a0845c}.message-edit-actions[data-v-1e2420f2]{display:flex;gap:6px;justify-content:flex-end}.edit-action-btn[data-v-1e2420f2]{border:1px solid rgba(139,90,43,0.3);border-radius:4px;padding:2px 8px;font-size:11px;cursor:pointer;font-family:\'Georgia\',\'Times New Roman\',serif;transition:background 0.15s}.edit-save[data-v-1e2420f2]{background:rgba(74,124,63,0.2);color:#2d5a1e}.edit-save[data-v-1e2420f2]:hover{background:rgba(74,124,63,0.35)}.edit-cancel[data-v-1e2420f2]{background:rgba(180,80,80,0.15);color:#7a3030}.edit-cancel[data-v-1e2420f2]:hover{background:rgba(180,80,80,0.3)}@media (max-width:480px){.chat-header[data-v-1e2420f2]{padding:5px 8px;gap:5px}.hero-name[data-v-1e2420f2]{font-size:13px}.hero-log-icon[data-v-1e2420f2]{font-size:14px}.hero-mood[data-v-1e2420f2]{font-size:9px;padding:0 4px}.chat-messages[data-v-1e2420f2]{padding:8px 6px;gap:6px}.message-bubble[data-v-1e2420f2]{max-width:92%;padding:6px 10px}.message-content[data-v-1e2420f2]{font-size:12px}.message-actions[data-v-1e2420f2]{top:-20px;right:2px;padding:1px 3px}.msg-action-btn[data-v-1e2420f2]{font-size:10px;padding:1px 3px}.message-edit-input[data-v-1e2420f2]{font-size:12px}.chat-input-area[data-v-1e2420f2]{padding:5px 8px}.chat-input[data-v-1e2420f2]{font-size:12px;padding:6px 8px}.send-btn[data-v-1e2420f2]{width:34px;height:34px;font-size:14px}}\n','',{version:3,sources:['webpack://./HeroChat.vue'],names:[],mappings:'AA8QA,4BACE,YAAa,CACb,qBAAsB,CACtB,WAAY,CACZ,MAAO,CACP,YAAa,CACb,eAAgB,CAChB,6CAAgD,CAChD,aACF,CAGA,8BACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,gBAAiB,CACjB,2CAA+C,CAC/C,oEAA0E,CAC1E,aACF,CAEA,uDACE,oCAAwC,CACxC,gCAAoC,CACpC,aAAc,CACd,iBAAkB,CAClB,eAAgB,CAChB,cAAe,CACf,cAAe,CACf,aAAc,CACd,0BACF,CACA,mEACE,gCACF,CAEA,4BACE,MAAO,CACP,YAAa,CACb,kBAAmB,CACnB,OACF,CAEA,gCACE,cAAe,CACf,aAAc,CACd,8CACF,CAEA,kCACE,SAAU,CACV,UAAW,CACX,iBAAkB,CAClB,kBAAmB,CACnB,aACF,CACA,4CACE,kBAAmB,CACnB,sCACF,CAEA,4BACE,cAAe,CACf,eAAgB,CAChB,oBAAqB,CACrB,aACF,CAEA,4BACE,cAAe,CACf,aAAc,CACd,iCAAqC,CACrC,uCAA2C,CAC3C,iBAAkB,CAClB,eAAgB,CAChB,kBAAmB,CACnB,oBAAqB,CACrB,aACF,CAGA,+BACE,mBAAoB,CACpB,gBAAiB,CACjB,0EAAmF,CACnF,sCAA0C,CAC1C,iBAAkB,CAClB,aAAc,CACd,cAAe,CACf,eAAgB,CAChB,aAAc,CACd,iBACF,CAGA,kCACE,aAAc,CACd,mBAAoB,CACpB,qBAAsB,CACtB,yEAAkF,CAClF,sCAA0C,CAC1C,kBAAmB,CACnB,+EACF,CACA,iCACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,iBACF,CACA,kCACE,cAAe,CACf,eAAgB,CAChB,aAAc,CACd,kBACF,CACA,gCACE,cAAe,CACf,eAAgB,CAChB,aAAc,CACd,gBACF,CACA,mCACE,cAAe,CACf,iBAAkB,CAClB,WACF,CACA,iCACE,cAAe,CACf,eAAgB,CAChB,iBAAkB,CAClB,sCAA0C,CAC1C,aAAc,CACd,iCACF,CACA,mCACE,UAAW,CACX,iBAAkB,CAClB,4BAAgC,CAChC,sCAA0C,CAC1C,eACF,CACA,qCACE,WAAY,CACZ,iBAAkB,CAClB,yDAA6D,CAC7D,0BACF,CACA,gCACE,YAAa,CACb,cAAe,CACf,YAAa,CACb,cAAe,CACf,cAAe,CACf,aACF,CACA,4BACE,mBAAoB,CACpB,kBAAmB,CACnB,OAAQ,CACR,kBACF,CAGA,kCACE,aAAc,CACd,mBAAoB,CACpB,qBAAsB,CACtB,yEAAkF,CAClF,sCAA0C,CAC1C,kBAAmB,CACnB,+EACF,CAEA,iCACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,iBACF,CACA,kCACE,cAAe,CACf,eAAgB,CAChB,aAAc,CACd,kBACF,CACA,gCACE,cAAe,CACf,eAAgB,CAChB,aAAc,CACd,gBACF,CACA,mCACE,cAAe,CACf,iBAAkB,CAClB,WACF,CACA,mCACE,cAAe,CACf,eAAgB,CAChB,iBAAkB,CAClB,gBAAiB,CACjB,oBACF,CACA,gDACE,aAAc,CACd,kCAAsC,CACtC,iCACF,CACA,iDACE,aAAc,CACd,mCAAuC,CACvC,iCACF,CACA,+CACE,aAAc,CACd,kCAAsC,CACtC,iCACF,CACA,qCACE,cAAe,CACf,aAAc,CACd,uCAA2C,CAC3C,iBAAkB,CAClB,eACF,CAEA,mCACE,UAAW,CACX,iBAAkB,CAClB,4BAAgC,CAChC,sCAA0C,CAC1C,eACF,CACA,qCACE,WAAY,CACZ,iBAAkB,CAClB,yDAA6D,CAC7D,0BACF,CACA,wDACE,yDAA6D,CAC7D,wCAA4C,CAC5C,2DACF,CACA,mCACE,QAAW,oBAAuB,CAClC,IAAM,uBAA0B,CAClC,CAEA,gCACE,YAAa,CACb,kBAAmB,CACnB,QAAS,CACT,cAAe,CACf,cAAe,CACf,aACF,CACA,2BACE,mBAAoB,CACpB,kBAAmB,CACnB,OAAQ,CACR,kBACF,CACA,0BACE,oBAAqB,CACrB,UAAW,CACX,UAAW,CACX,iBAAkB,CAClB,4BAAgC,CAChC,uCAA2C,CAC3C,eAAgB,CAChB,qBACF,CACA,4BACE,aAAc,CACd,WAAY,CACZ,iDAAoD,CACpD,iBAAkB,CAClB,0BACF,CAEA,+BACE,YAAa,CACb,cAAe,CACf,WAAY,CACZ,cACF,CACA,8BACE,aAAc,CACd,aAAc,CACd,iCAAqC,CACrC,uCAA2C,CAC3C,iBAAkB,CAClB,eAAgB,CAChB,oBACF,CAEA,4BACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,cACF,CACA,4BACE,6CAAgD,CAChD,cAAe,CACf,eAAgB,CAChB,kBAAmB,CACnB,aAAc,CACd,kDAAqD,CACrD,wBAAyB,CACzB,iBAAkB,CAClB,gBAAiB,CACjB,cAAe,CACf,sDAAyD,CACzD,oCACF,CACA,iDACE,0BAA2B,CAC3B,4CACF,CACA,qCACE,qCAAsC,CACtC,kBACF,CACA,8BACE,cAAe,CACf,aAAc,CACd,eAAgB,CAChB,MACF,CACA,+BACE,cAAe,CACf,aAAc,CACd,eAAgB,CAChB,MACF,CAGA,gCACE,MAAO,CACP,eAAgB,CAChB,iBAAkB,CAClB,iBAAkB,CAClB,YAAa,CACb,qBAAsB,CACtB,QAAS,CACT,sBAAuB,CACvB,YACF,CAEA,6BACE,MAAO,CACP,YAAa,CACb,qBAAsB,CACtB,kBAAmB,CACnB,sBAAuB,CACvB,OAAQ,CACR,aACF,CACA,6BACE,cAAe,CACf,aAAc,CACd,WACF,CACA,6BACE,cAAe,CACf,QAAS,CACT,iBACF,CACA,6BACE,cAAe,CACf,QAAS,CACT,WACF,CAEA,8BACE,YACF,CACA,+BACE,wBACF,CACA,oCACE,0BACF,CAEA,iCACE,aAAc,CACd,gBAAiB,CACjB,kBAAmB,CACnB,gCAAoC,CACpC,oCAAwC,CACxC,qCAAsC,CACtC,qBAAsB,CACtB,wBAAyB,CACzB,YACF,CAEA,+CACE,gCAAoC,CACpC,gCACF,CAEA,gCACE,cAAe,CACf,eAAgB,CAChB,aAAc,CACd,iBAAkB,CAClB,wBAAyB,CACzB,oBACF,CAEA,kCACE,cAAe,CACf,eAAgB,CAChB,aAAc,CACd,oBAAqB,CACrB,qBACF,CAEA,mDACE,YACF,CAEA,+BACE,YAAa,CACb,OAAQ,CACR,cAAe,CACf,aAAc,CACd,aACF,CACA,sBACE,qDACF,CACA,mCAAoB,oBAAuB,CAC3C,mCAAoB,oBAAuB,CAC3C,6BACE,YAAgB,WAAc,CAC9B,IAAM,SAAY,CACpB,CAGA,kCACE,YAAa,CACb,OAAQ,CACR,gBAAiB,CACjB,wCAA4C,CAC5C,kEAAwE,CACxE,aACF,CAEA,6BACE,MAAO,CACP,gBAAiB,CACjB,oCAAwC,CACxC,iBAAkB,CAClB,gCAAoC,CACpC,aAAc,CACd,6CAAgD,CAChD,cAAe,CACf,WAAY,CACZ,YAAa,CACb,4BACF,CACA,mCACE,oBAAqB,CACrB,gCACF,CACA,0CACE,aAAc,CACd,iBACF,CAEA,2BACE,UAAW,CACX,WAAY,CACZ,oCAAwC,CACxC,iBAAkB,CAClB,kDAAqD,CACrD,UAAW,CACX,cAAe,CACf,cAAe,CACf,YAAa,CACb,kBAAmB,CACnB,aAAc,CACd,mBAAoB,CACpB,wCACF,CACA,gDACE,kDAAqD,CACrD,qBACF,CACA,oCACE,WAAY,CACZ,kBACF,CAGA,mDACE,SACF,CACA,yDACE,sBACF,CACA,yDACE,8BAAkC,CAClC,iBACF,CACA,+DACE,8BACF,CAGA,6BACE,oCAAwC,CACxC,gCAAoC,CACpC,aAAc,CACd,iBAAkB,CAClB,eAAgB,CAChB,cAAe,CACf,cAAe,CACf,aAAc,CACd,0BAA2B,CAC3B,aACF,CACA,kDACE,gCACF,CACA,sCACE,WAAY,CACZ,kBACF,CAGA,iCACE,iBACF,CAEA,kCACE,iBAAkB,CAClB,SAAU,CACV,SAAU,CACV,YAAa,CACb,OAAQ,CACR,iCAAqC,CACrC,qCAAyC,CACzC,iBAAkB,CAClB,eAAgB,CAChB,oCAAqC,CACrC,UAAW,CACX,SAAU,CACV,oDACF,CACA,kCACE,GAAK,SAAY,CACnB,CAEA,iCACE,WAAY,CACZ,sBAAuB,CACvB,aAAc,CACd,cAAe,CACf,aAAc,CACd,eAAgB,CAChB,cAAe,CACf,iBAAkB,CAClB,2BACF,CACA,uCACE,+BACF,CAGA,oCACE,YAAa,CACb,qBAAsB,CACtB,OACF,CAEA,qCACE,UAAW,CACX,eAAgB,CAChB,oCAAwC,CACxC,iBAAkB,CAClB,gCAAoC,CACpC,aAAc,CACd,6CAAgD,CAChD,cAAe,CACf,eAAgB,CAChB,YAAa,CACb,qBAAsB,CACtB,eACF,CACA,2CACE,oBACF,CAEA,uCACE,YAAa,CACb,OAAQ,CACR,wBACF,CAEA,kCACE,oCAAwC,CACxC,iBAAkB,CAClB,eAAgB,CAChB,cAAe,CACf,cAAe,CACf,6CAAgD,CAChD,2BACF,CACA,4BACE,8BAAkC,CAClC,aACF,CACA,kCACE,+BACF,CACA,8BACE,+BAAmC,CACnC,aACF,CACA,oCACE,8BACF,CAGA,yBACE,8BACE,eAAgB,CAChB,OACF,CACA,4BACE,cACF,CACA,gCACE,cACF,CACA,4BACE,aAAc,CACd,aACF,CACA,gCACE,eAAgB,CAChB,OACF,CACA,iCACE,aAAc,CACd,gBACF,CACA,kCACE,cACF,CACA,kCACE,SAAU,CACV,SAAU,CACV,eACF,CACA,iCACE,cAAe,CACf,eACF,CACA,qCACE,cACF,CACA,kCACE,eACF,CACA,6BACE,cAAe,CACf,eACF,CACA,2BACE,UAAW,CACX,WAAY,CACZ,cACF,CACF',sourcesContent:['<template>\r\n  <div class="hero-chat">\r\n    \x3c!-- 顶部：英灵信息栏 --\x3e\r\n    <div class="chat-header">\r\n      <button class="back-btn" @click="store.goBack()" title="返回列表">←</button>\r\n      <div class="hero-info">\r\n        <span class="hero-log-icon">{{ store.selectedHero?.log }}</span>\r\n        <span class="hero-status-dot" :class="onlineClass"></span>\r\n        <span class="hero-name">{{ store.selectedHero?.displayName }}</span>\r\n        <span v-if="currentMood" class="hero-mood">{{ currentMood }}</span>\r\n      </div>\r\n      <button class="recall-btn" @click="onRecall" title="撤回上一条" :disabled="store.messages.length === 0">↩</button>\r\n      <button v-if="!store.selectedHero?.isCompanion" class="recall-btn anecdote-btn" @click="store.openAnecdotes(store.selectedHero)" title="回忆碎片">📖</button>\r\n      <button class="clear-btn" @click="store.clearChat()" title="清空对话">🗑</button>\r\n    </div>\r\n\r\n    \x3c!-- 沉睡横幅 --\x3e\r\n    <div v-if="sleeping" class="sleep-banner">💤 {{ store.selectedHero?.displayName }} 正沉睡于英灵殿深处，只有模糊的梦呓……</div>\r\n\r\n    \x3c!-- 共鸣状态条（英灵共鸣系统 v2：残响/羁绊/执念/被动/英灵技） --\x3e\r\n    <div v-if="!store.selectedHero?.isCompanion && !sleeping" class="resonance-panel">\r\n      <div class="resonance-head">\r\n        <span class="resonance-title">✦ 残响之力</span>\r\n        <span class="resonance-val">{{ resonance }}<em>/100</em></span>\r\n        <span class="resonance-status" :class="\'status-\' + spiritStatusClass">{{ spiritStatusText }}</span>\r\n        <span v-if="cooldown > 0" class="resonance-cooldown">冷却 {{ cooldown }}</span>\r\n      </div>\r\n      <div class="resonance-bar-bg">\r\n        <div\r\n          class="resonance-bar-fill"\r\n          :class="{ \'resonance-bar-full\': resonance >= 100 }"\r\n          :style="{ width: Math.min(100, resonance) + \'%\' }"\r\n        ></div>\r\n      </div>\r\n      <div class="resonance-sub">\r\n        <span class="sub-item">羁绊 {{ bond }}\r\n          <span class="sub-bar"><i :style="{ width: Math.min(100, bond) + \'%\' }"></i></span>\r\n        </span>\r\n        <span class="sub-item" :title="obsessionDesc">执念 {{ obsession }}%</span>\r\n        <span class="sub-item" v-if="releasedCount > 0">已释放 ×{{ releasedCount }}</span>\r\n      </div>\r\n      <div v-if="passiveNames.length" class="passive-tags">\r\n        <span v-for="p in passiveNames" :key="p" class="passive-tag">{{ p }}</span>\r\n      </div>\r\n      <div class="skill-row">\r\n        <button class="skill-btn" :disabled="!canRelease" :title="skillBtnTitle" @click="onReleaseSkill">\r\n          {{ skillName || \'英灵技\' }}\r\n        </button>\r\n        <span v-if="releaseMsg" class="release-msg">{{ releaseMsg }}</span>\r\n        <span v-else-if="!canRelease" class="release-hint">{{ skillBtnTitle }}</span>\r\n      </div>\r\n    </div>\r\n\r\n    \x3c!-- 同伴状态条（好感度/位置/状态） --\x3e\r\n    <div v-else-if="store.selectedHero?.isCompanion" class="companion-panel">\r\n      <div class="companion-head">\r\n        <span class="companion-title">♥ 好感度</span>\r\n        <span class="companion-val">{{ compBond }}<em>/100</em></span>\r\n        <span class="companion-tier">{{ bondTierText }}</span>\r\n      </div>\r\n      <div class="companion-bar-bg">\r\n        <div class="companion-bar-fill" :style="{ width: Math.min(100, compBond) + \'%\' }"></div>\r\n      </div>\r\n      <div class="companion-sub">\r\n        <span class="csub-item" v-if="compLoc">📍 {{ compLoc }}</span>\r\n        <span class="csub-item" v-if="compHpMax > 0">❤️ {{ compHpNow }}/{{ compHpMax }}</span>\r\n        <span class="csub-item" v-if="compBuffs.length" title="异常状态">⚠️ {{ compBuffs.join(\'、\') }}</span>\r\n        <span class="csub-item" v-if="compTier">⚔ {{ compTier }}</span>\r\n      </div>\r\n    </div>\r\n\r\n    \x3c!-- 消息列表 --\x3e\r\n    <div class="chat-messages" ref="messagesRef">\r\n      <div v-if="store.messages.length === 0" class="chat-empty">\r\n        <div class="empty-seal">✧</div>\r\n        <p class="empty-text">与{{ store.selectedHero?.displayName }}的对话即将开始…</p>\r\n        <p class="empty-hint">在下方输入你的第一句话</p>\r\n      </div>\r\n      <div\r\n        v-for="(msg, idx) in store.messages"\r\n        :key="idx"\r\n        class="message-row"\r\n        :class="msg.role === \'user\' ? \'message-user\' : \'message-assistant\'"\r\n        @mouseenter="hoveredIdx = idx"\r\n        @mouseleave="hoveredIdx = -1"\r\n      >\r\n        <div class="message-bubble">\r\n          <div class="message-label">{{ msg.role === \'user\' ? \'你\' : store.selectedHero?.displayName }}</div>\r\n\r\n          \x3c!-- 编辑模式 --\x3e\r\n          <div v-if="editingIdx === idx" class="message-edit-area">\r\n            <textarea\r\n              v-model="editingText"\r\n              class="message-edit-input"\r\n              rows="3"\r\n              ref="editTextareaRef"\r\n              @keydown.enter.ctrl="onSaveEdit(idx)"\r\n            ></textarea>\r\n            <div class="message-edit-actions">\r\n              <button class="edit-action-btn edit-save" @click="onSaveEdit(idx)">✓ 保存</button>\r\n              <button class="edit-action-btn edit-cancel" @click="onCancelEdit">✗ 取消</button>\r\n            </div>\r\n          </div>\r\n\r\n          \x3c!-- 普通显示模式 --\x3e\r\n          <div v-else class="message-content">{{ msg.content }}</div>\r\n\r\n          \x3c!-- 消息操作按钮（悬停显示） --\x3e\r\n          <div v-if="hoveredIdx === idx && editingIdx !== idx" class="message-actions">\r\n            <button class="msg-action-btn" @click="startEdit(idx, msg.content)" title="编辑">✏️</button>\r\n            <button class="msg-action-btn" @click="onDelete(idx)" title="删除">🗑️</button>\r\n            <button v-if="msg.role === \'assistant\'" class="msg-action-btn" @click="onRegenerate(idx)" title="重新生成">🔄</button>\r\n          </div>\r\n        </div>\r\n      </div>\r\n      <div v-if="store.loading" class="message-row message-assistant">\r\n        <div class="message-bubble message-loading">\r\n          <div class="message-label">{{ store.selectedHero?.displayName }}</div>\r\n          <div class="loading-dots">\r\n            <span class="dot">·</span>\r\n            <span class="dot">·</span>\r\n            <span class="dot">·</span>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    \x3c!-- 输入区 --\x3e\r\n    <div class="chat-input-area">\r\n      <textarea\r\n        v-model="inputText"\r\n        class="chat-input"\r\n        :placeholder="sleeping ? \'她正沉睡……\' : \'输入你的话语…\'"\r\n        @keydown.enter.prevent="onSend"\r\n        :disabled="store.loading || sleeping"\r\n        rows="2"\r\n      ></textarea>\r\n      <button class="send-btn" @click="onSend" :disabled="store.loading || !inputText.trim() || sleeping">\r\n        {{ store.loading ? \'…\' : \'✉\' }}\r\n      </button>\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup lang="ts">\r\nimport { computed, nextTick, onMounted, ref } from \'vue\';\r\nimport { useHeroSpiritStore } from \'./store\';\r\n\r\nconst store = useHeroSpiritStore();\r\nconst inputText = ref(\'\');\r\nconst messagesRef = ref<HTMLElement | null>(null);\r\nconst hoveredIdx = ref(-1);\r\nconst editingIdx = ref(-1);\r\nconst editingText = ref(\'\');\r\nconst editTextareaRef = ref<HTMLElement | null>(null);\r\nconst releaseMsg = ref(\'\');\r\n\r\nconst onlineClass = \'is-online\';\r\n\r\n// ---- 沉睡门控（方案D） ----\r\nconst sleeping = computed(() => (store.selectedHero ? store.isHeroSleeping(store.selectedHero) : false));\r\n\r\n// ---- 同伴状态（方案A：好感度/位置/HP/异常） ----\r\nconst compInfo = computed(() => store.selectedHero?.companionInfo || null);\r\nconst compBond = computed(() => Number(compInfo.value?.好感度 ?? 0));\r\nconst compLoc = computed(() => String(compInfo.value?.当前位置 || \'\'));\r\nconst compHpNow = computed(() => Number(compInfo.value?.hpNow ?? 0));\r\nconst compHpMax = computed(() => Number(compInfo.value?.hpMax ?? 0));\r\nconst compBuffs = computed(() => compInfo.value?.异常状态 || []);\r\nconst compTier = computed(() => String(compInfo.value?.等阶 || \'\'));\r\nconst bondTierText = computed(() => {\r\n  const b = compBond.value;\r\n  if (b >= 70) return \'亲密\';\r\n  if (b >= 30) return \'友善\';\r\n  return \'疏远\';\r\n});\r\n\r\n// ---- 英灵共鸣数据（stat_data.英灵） ----\r\nconst runtime = computed(() => store.spiritRuntime);\r\nconst resonance = computed(() => Number(runtime.value?.残响之力 || 0));\r\nconst bond = computed(() => Number(runtime.value?.羁绊值 || 0));\r\nconst obsession = computed(() => Number(runtime.value?.执念?.进度 || 0));\r\nconst obsessionDesc = computed(() => String(runtime.value?.执念?.内容 || \'\'));\r\nconst cooldown = computed(() => Number(runtime.value?.英灵技?.冷却 || 0));\r\nconst releasedCount = computed(() => Number(runtime.value?.英灵技?.已释放 || 0));\r\nconst spiritStatus = computed(() => String(runtime.value?.状态 || \'苏醒\'));\r\nconst spiritStatusClass = computed(() => (spiritStatus.value === \'苏醒\' ? \'awake\' : spiritStatus.value === \'沉睡\' ? \'asleep\' : \'weak\'));\r\nconst spiritStatusText = computed(() => spiritStatus.value);\r\nconst skillName = computed(() => String(runtime.value?.英灵技?.名称 || \'英灵技\'));\r\nconst passiveNames = computed(() => Object.keys(runtime.value?.被动效果 || {}));\r\nconst canRelease = computed(() => resonance.value >= 100 && spiritStatus.value === \'苏醒\' && cooldown.value === 0);\r\nconst skillBtnTitle = computed(() => {\r\n  if (cooldown.value > 0) return `冷却中（剩余 ${cooldown.value}）`;\r\n  if (spiritStatus.value !== \'苏醒\') return `英灵处于「${spiritStatus.value}」状态`;\r\n  if (resonance.value < 100) return `残响之力不足（${resonance.value}/100）`;\r\n  return \'点击释放英灵技（残响清空并沉睡）\';\r\n});\r\n\r\nasync function onReleaseSkill() {\r\n  const r = await store.releaseSpiritSkill();\r\n  releaseMsg.value = r.msg;\r\n  setTimeout(() => { releaseMsg.value = \'\'; }, 5000);\r\n}\r\n\r\nonMounted(() => {\r\n  store.refreshSpiritRuntime();\r\n});\r\n\r\n/** 取最新一条英灵消息的态度 */\r\nconst currentMood = computed(() => {\r\n  for (let i = store.messages.length - 1; i >= 0; i--) {\r\n    const m = store.messages[i];\r\n    if (m.role === \'assistant\' && m.mood) return m.mood;\r\n  }\r\n  return \'\';\r\n});\r\n\r\nasync function onSend() {\r\n  if (!inputText.value.trim() || store.loading) return;\r\n  const text = inputText.value;\r\n  inputText.value = \'\';\r\n  await store.sendMessage(text);\r\n  await nextTick();\r\n  scrollToBottom();\r\n}\r\n\r\nfunction scrollToBottom() {\r\n  if (messagesRef.value) {\r\n    messagesRef.value.scrollTop = messagesRef.value.scrollHeight;\r\n  }\r\n}\r\n\r\n// ---- 消息操作 ----\r\n\r\nfunction startEdit(idx: number, content: string) {\r\n  editingIdx.value = idx;\r\n  editingText.value = content;\r\n  nextTick(() => {\r\n    if (editTextareaRef.value) {\r\n      editTextareaRef.value.focus();\r\n    }\r\n  });\r\n}\r\n\r\nfunction onCancelEdit() {\r\n  editingIdx.value = -1;\r\n  editingText.value = \'\';\r\n}\r\n\r\nfunction onSaveEdit(idx: number) {\r\n  if (!editingText.value.trim()) return;\r\n  store.editMessage(idx, editingText.value.trim());\r\n  editingIdx.value = -1;\r\n  editingText.value = \'\';\r\n}\r\n\r\nfunction onDelete(idx: number) {\r\n  store.deleteMessage(idx);\r\n}\r\n\r\nfunction onRecall() {\r\n  store.recallLast();\r\n}\r\n\r\nfunction onRegenerate(idx: number) {\r\n  store.regenerateMessage(idx);\r\n}\r\n<\/script>\r\n\r\n<style scoped>\r\n.hero-chat {\r\n  display: flex;\r\n  flex-direction: column;\r\n  height: 100%;\r\n  flex: 1;\r\n  min-height: 0;\r\n  overflow: hidden;\r\n  font-family: \'Georgia\', \'Times New Roman\', serif;\r\n  color: #3c2415;\r\n}\r\n\r\n/* ---- 顶部栏 ---- */\r\n.chat-header {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 8px 10px;\r\n  border-bottom: 1px solid rgba(139, 90, 43, 0.3);\r\n  background: linear-gradient(180deg, rgba(245, 222, 179, 0.4), transparent);\r\n  flex-shrink: 0;\r\n}\r\n\r\n.back-btn, .clear-btn {\r\n  border: 1px solid rgba(139, 90, 43, 0.3);\r\n  background: rgba(245, 222, 179, 0.5);\r\n  color: #5c3a1e;\r\n  border-radius: 6px;\r\n  padding: 4px 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n  line-height: 1;\r\n  transition: background 0.2s;\r\n}\r\n.back-btn:hover, .clear-btn:hover {\r\n  background: rgba(200, 160, 100, 0.4);\r\n}\r\n\r\n.hero-info {\r\n  flex: 1;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\r\n\r\n.hero-log-icon {\r\n  font-size: 16px;\r\n  line-height: 1;\r\n  filter: drop-shadow(0 1px 2px rgba(0,0,0,0.12));\r\n}\r\n\r\n.hero-status-dot {\r\n  width: 8px;\r\n  height: 8px;\r\n  border-radius: 50%;\r\n  background: #7a7a7a;\r\n  flex-shrink: 0;\r\n}\r\n.hero-status-dot.is-online {\r\n  background: #4a7c3f;\r\n  box-shadow: 0 0 6px rgba(74, 124, 63, 0.5);\r\n}\r\n\r\n.hero-name {\r\n  font-size: 15px;\r\n  font-weight: 700;\r\n  letter-spacing: 0.5px;\r\n  color: #3c2415;\r\n}\r\n\r\n.hero-mood {\r\n  font-size: 10px;\r\n  color: #8b6914;\r\n  background: rgba(201, 169, 110, 0.15);\r\n  border: 1px solid rgba(201, 169, 110, 0.25);\r\n  border-radius: 4px;\r\n  padding: 1px 6px;\r\n  white-space: nowrap;\r\n  letter-spacing: 0.5px;\r\n  flex-shrink: 0;\r\n}\r\n\r\n/* ---- 沉睡横幅 ---- */\r\n.sleep-banner {\r\n  margin: 6px 10px 2px;\r\n  padding: 8px 10px;\r\n  background: linear-gradient(160deg, rgba(90, 70, 110, 0.85), rgba(70, 55, 95, 0.9));\r\n  border: 1px solid rgba(170, 150, 210, 0.4);\r\n  border-radius: 8px;\r\n  color: #d8ccf0;\r\n  font-size: 11px;\r\n  line-height: 1.5;\r\n  flex-shrink: 0;\r\n  text-align: center;\r\n}\r\n\r\n/* ---- 同伴状态条（好感度/位置/HP） ---- */\r\n.companion-panel {\r\n  flex-shrink: 0;\r\n  margin: 6px 10px 2px;\r\n  padding: 8px 10px 10px;\r\n  background: linear-gradient(160deg, rgba(60, 36, 21, 0.9), rgba(90, 58, 30, 0.92));\r\n  border: 1px solid rgba(201, 169, 110, 0.5);\r\n  border-radius: 10px;\r\n  box-shadow: 0 2px 10px rgba(60, 36, 21, 0.25), inset 0 0 18px rgba(245, 222, 179, 0.06);\r\n}\r\n.companion-head {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-bottom: 5px;\r\n}\r\n.companion-title {\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n  color: #f0d48a;\r\n  letter-spacing: 1px;\r\n}\r\n.companion-val {\r\n  font-size: 14px;\r\n  font-weight: 700;\r\n  color: #ffe9b0;\r\n  margin-left: auto;\r\n}\r\n.companion-val em {\r\n  font-size: 10px;\r\n  font-style: normal;\r\n  opacity: 0.6;\r\n}\r\n.companion-tier {\r\n  font-size: 10px;\r\n  padding: 1px 8px;\r\n  border-radius: 8px;\r\n  border: 1px solid rgba(201, 169, 110, 0.4);\r\n  color: #f0d48a;\r\n  background: rgba(201, 169, 110, 0.12);\r\n}\r\n.companion-bar-bg {\r\n  height: 9px;\r\n  border-radius: 5px;\r\n  background: rgba(20, 12, 6, 0.6);\r\n  border: 1px solid rgba(201, 169, 110, 0.3);\r\n  overflow: hidden;\r\n}\r\n.companion-bar-fill {\r\n  height: 100%;\r\n  border-radius: 5px;\r\n  background: linear-gradient(90deg, #a06050, #d89070, #f0a890);\r\n  transition: width 0.6s ease;\r\n}\r\n.companion-sub {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 4px 12px;\r\n  margin-top: 6px;\r\n  font-size: 10px;\r\n  color: #c8b08a;\r\n}\r\n.csub-item {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  white-space: nowrap;\r\n}\r\n\r\n/* ---- 共鸣状态条（英灵共鸣系统 v2） ---- */\r\n.resonance-panel {\r\n  flex-shrink: 0;\r\n  margin: 6px 10px 2px;\r\n  padding: 8px 10px 10px;\r\n  background: linear-gradient(160deg, rgba(60, 36, 21, 0.9), rgba(90, 58, 30, 0.92));\r\n  border: 1px solid rgba(201, 169, 110, 0.5);\r\n  border-radius: 10px;\r\n  box-shadow: 0 2px 10px rgba(60, 36, 21, 0.25), inset 0 0 18px rgba(245, 222, 179, 0.06);\r\n}\r\n\r\n.resonance-head {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-bottom: 5px;\r\n}\r\n.resonance-title {\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n  color: #f0d48a;\r\n  letter-spacing: 1px;\r\n}\r\n.resonance-val {\r\n  font-size: 14px;\r\n  font-weight: 700;\r\n  color: #ffe9b0;\r\n  margin-left: auto;\r\n}\r\n.resonance-val em {\r\n  font-size: 10px;\r\n  font-style: normal;\r\n  opacity: 0.6;\r\n}\r\n.resonance-status {\r\n  font-size: 10px;\r\n  padding: 1px 8px;\r\n  border-radius: 8px;\r\n  border: 1px solid;\r\n  letter-spacing: 0.5px;\r\n}\r\n.resonance-status.status-awake {\r\n  color: #9fdf9f;\r\n  border-color: rgba(120, 200, 120, 0.5);\r\n  background: rgba(120, 200, 120, 0.12);\r\n}\r\n.resonance-status.status-asleep {\r\n  color: #b0a8c8;\r\n  border-color: rgba(160, 150, 200, 0.45);\r\n  background: rgba(160, 150, 200, 0.12);\r\n}\r\n.resonance-status.status-weak {\r\n  color: #e8a878;\r\n  border-color: rgba(232, 168, 120, 0.5);\r\n  background: rgba(232, 168, 120, 0.12);\r\n}\r\n.resonance-cooldown {\r\n  font-size: 10px;\r\n  color: #e8a878;\r\n  border: 1px dashed rgba(232, 168, 120, 0.5);\r\n  border-radius: 8px;\r\n  padding: 1px 7px;\r\n}\r\n\r\n.resonance-bar-bg {\r\n  height: 9px;\r\n  border-radius: 5px;\r\n  background: rgba(20, 12, 6, 0.6);\r\n  border: 1px solid rgba(201, 169, 110, 0.3);\r\n  overflow: hidden;\r\n}\r\n.resonance-bar-fill {\r\n  height: 100%;\r\n  border-radius: 5px;\r\n  background: linear-gradient(90deg, #8a5f34, #d8b070, #f0d48a);\r\n  transition: width 0.6s ease;\r\n}\r\n.resonance-bar-fill.resonance-bar-full {\r\n  background: linear-gradient(90deg, #d8b070, #ffe9b0, #fff6d8);\r\n  box-shadow: 0 0 8px rgba(255, 233, 176, 0.7);\r\n  animation: resonancePulse 1.6s ease-in-out infinite;\r\n}\r\n@keyframes resonancePulse {\r\n  0%, 100% { filter: brightness(1); }\r\n  50% { filter: brightness(1.25); }\r\n}\r\n\r\n.resonance-sub {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  margin-top: 6px;\r\n  font-size: 10px;\r\n  color: #c8b08a;\r\n}\r\n.sub-item {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  white-space: nowrap;\r\n}\r\n.sub-bar {\r\n  display: inline-block;\r\n  width: 46px;\r\n  height: 5px;\r\n  border-radius: 3px;\r\n  background: rgba(20, 12, 6, 0.6);\r\n  border: 1px solid rgba(201, 169, 110, 0.25);\r\n  overflow: hidden;\r\n  vertical-align: middle;\r\n}\r\n.sub-bar i {\r\n  display: block;\r\n  height: 100%;\r\n  background: linear-gradient(90deg, #8a5f34, #d8b070);\r\n  border-radius: 3px;\r\n  transition: width 0.6s ease;\r\n}\r\n\r\n.passive-tags {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 4px 6px;\r\n  margin-top: 7px;\r\n}\r\n.passive-tag {\r\n  font-size: 9px;\r\n  color: #f0d48a;\r\n  background: rgba(201, 169, 110, 0.14);\r\n  border: 1px solid rgba(201, 169, 110, 0.35);\r\n  border-radius: 9px;\r\n  padding: 1px 8px;\r\n  letter-spacing: 0.3px;\r\n}\r\n\r\n.skill-row {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-top: 8px;\r\n}\r\n.skill-btn {\r\n  font-family: \'Georgia\', \'Times New Roman\', serif;\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n  letter-spacing: 2px;\r\n  color: #3c2415;\r\n  background: linear-gradient(180deg, #f5deb3, #d8b070);\r\n  border: 1px solid #8a5f34;\r\n  border-radius: 8px;\r\n  padding: 5px 16px;\r\n  cursor: pointer;\r\n  transition: transform 0.15s, box-shadow 0.2s, filter 0.2s;\r\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);\r\n}\r\n.skill-btn:hover:not(:disabled) {\r\n  transform: translateY(-1px);\r\n  box-shadow: 0 4px 12px rgba(240, 212, 138, 0.45);\r\n}\r\n.skill-btn:disabled {\r\n  filter: grayscale(0.7) brightness(0.8);\r\n  cursor: not-allowed;\r\n}\r\n.release-msg {\r\n  font-size: 10px;\r\n  color: #9fdf9f;\r\n  line-height: 1.4;\r\n  flex: 1;\r\n}\r\n.release-hint {\r\n  font-size: 10px;\r\n  color: #8b7355;\r\n  line-height: 1.4;\r\n  flex: 1;\r\n}\r\n\r\n/* ---- 消息区域 ---- */\r\n.chat-messages {\r\n  flex: 1;\r\n  overflow-y: auto;\r\n  overflow-x: hidden;\r\n  padding: 12px 10px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n  scroll-behavior: smooth;\r\n  min-height: 0;\r\n}\r\n\r\n.chat-empty {\r\n  flex: 1;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 6px;\r\n  color: #8b7355;\r\n}\r\n.empty-seal {\r\n  font-size: 32px;\r\n  color: #a0845c;\r\n  opacity: 0.5;\r\n}\r\n.empty-text {\r\n  font-size: 14px;\r\n  margin: 0;\r\n  font-style: italic;\r\n}\r\n.empty-hint {\r\n  font-size: 12px;\r\n  margin: 0;\r\n  opacity: 0.7;\r\n}\r\n\r\n.message-row {\r\n  display: flex;\r\n}\r\n.message-user {\r\n  justify-content: flex-end;\r\n}\r\n.message-assistant {\r\n  justify-content: flex-start;\r\n}\r\n\r\n.message-bubble {\r\n  max-width: 85%;\r\n  padding: 8px 12px;\r\n  border-radius: 10px;\r\n  background: rgba(245, 222, 179, 0.6);\r\n  border: 1px solid rgba(139, 90, 43, 0.2);\r\n  box-shadow: 0 1px 3px rgba(0,0,0,0.06);\r\n  word-break: break-word;\r\n  overflow-wrap: break-word;\r\n  hyphens: auto;\r\n}\r\n\r\n.message-user .message-bubble {\r\n  background: rgba(200, 170, 120, 0.5);\r\n  border-color: rgba(139, 90, 43, 0.3);\r\n}\r\n\r\n.message-label {\r\n  font-size: 10px;\r\n  font-weight: 700;\r\n  color: #8b6914;\r\n  margin-bottom: 3px;\r\n  text-transform: uppercase;\r\n  letter-spacing: 0.5px;\r\n}\r\n\r\n.message-content {\r\n  font-size: 13px;\r\n  line-height: 1.5;\r\n  color: #3c2415;\r\n  white-space: pre-wrap;\r\n  word-break: break-word;\r\n}\r\n\r\n.message-loading .message-content {\r\n  display: none;\r\n}\r\n\r\n.loading-dots {\r\n  display: flex;\r\n  gap: 2px;\r\n  font-size: 20px;\r\n  color: #8b6914;\r\n  line-height: 1;\r\n}\r\n.dot {\r\n  animation: dotPulse 1.4s ease-in-out infinite;\r\n}\r\n.dot:nth-child(2) { animation-delay: 0.2s; }\r\n.dot:nth-child(3) { animation-delay: 0.4s; }\r\n@keyframes dotPulse {\r\n  0%, 60%, 100% { opacity: 0.3; }\r\n  30% { opacity: 1; }\r\n}\r\n\r\n/* ---- 输入区域 ---- */\r\n.chat-input-area {\r\n  display: flex;\r\n  gap: 6px;\r\n  padding: 8px 10px;\r\n  border-top: 1px solid rgba(139, 90, 43, 0.3);\r\n  background: linear-gradient(0deg, rgba(245, 222, 179, 0.4), transparent);\r\n  flex-shrink: 0;\r\n}\r\n\r\n.chat-input {\r\n  flex: 1;\r\n  padding: 8px 10px;\r\n  border: 1px solid rgba(139, 90, 43, 0.3);\r\n  border-radius: 8px;\r\n  background: rgba(255, 248, 230, 0.7);\r\n  color: #3c2415;\r\n  font-family: \'Georgia\', \'Times New Roman\', serif;\r\n  font-size: 13px;\r\n  resize: none;\r\n  outline: none;\r\n  transition: border-color 0.2s;\r\n}\r\n.chat-input:focus {\r\n  border-color: #a0845c;\r\n  background: rgba(255, 248, 230, 0.9);\r\n}\r\n.chat-input::placeholder {\r\n  color: #b8a58a;\r\n  font-style: italic;\r\n}\r\n\r\n.send-btn {\r\n  width: 40px;\r\n  height: 40px;\r\n  border: 1px solid rgba(139, 90, 43, 0.3);\r\n  border-radius: 50%;\r\n  background: linear-gradient(135deg, #c9a96e, #a6844a);\r\n  color: #fff;\r\n  font-size: 16px;\r\n  cursor: pointer;\r\n  display: grid;\r\n  place-items: center;\r\n  flex-shrink: 0;\r\n  transition: all 0.2s;\r\n  box-shadow: 0 2px 6px rgba(139, 90, 43, 0.2);\r\n}\r\n.send-btn:hover:not(:disabled) {\r\n  background: linear-gradient(135deg, #dbb97e, #b8944a);\r\n  transform: scale(1.05);\r\n}\r\n.send-btn:disabled {\r\n  opacity: 0.4;\r\n  cursor: not-allowed;\r\n}\r\n\r\n/* ---- 滚动条美化 ---- */\r\n.chat-messages::-webkit-scrollbar {\r\n  width: 6px;\r\n}\r\n.chat-messages::-webkit-scrollbar-track {\r\n  background: transparent;\r\n}\r\n.chat-messages::-webkit-scrollbar-thumb {\r\n  background: rgba(139, 90, 43, 0.4);\r\n  border-radius: 3px;\r\n}\r\n.chat-messages::-webkit-scrollbar-thumb:hover {\r\n  background: rgba(139, 90, 43, 0.6);\r\n}\r\n\r\n/* ---- 撤回按钮 ---- */\r\n.recall-btn {\r\n  border: 1px solid rgba(139, 90, 43, 0.3);\r\n  background: rgba(245, 222, 179, 0.5);\r\n  color: #5c3a1e;\r\n  border-radius: 6px;\r\n  padding: 4px 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n  line-height: 1;\r\n  transition: background 0.2s;\r\n  flex-shrink: 0;\r\n}\r\n.recall-btn:hover:not(:disabled) {\r\n  background: rgba(200, 160, 100, 0.4);\r\n}\r\n.recall-btn:disabled {\r\n  opacity: 0.4;\r\n  cursor: not-allowed;\r\n}\r\n\r\n/* ---- 消息操作按钮（悬停显示） ---- */\r\n.message-bubble {\r\n  position: relative;\r\n}\r\n\r\n.message-actions {\r\n  position: absolute;\r\n  top: -22px;\r\n  right: 4px;\r\n  display: flex;\r\n  gap: 2px;\r\n  background: rgba(245, 222, 179, 0.95);\r\n  border: 1px solid rgba(139, 90, 43, 0.25);\r\n  border-radius: 6px;\r\n  padding: 2px 4px;\r\n  box-shadow: 0 2px 8px rgba(0,0,0,0.1);\r\n  z-index: 10;\r\n  opacity: 0;\r\n  animation: actionsFadeIn 0.15s ease forwards;\r\n}\r\n@keyframes actionsFadeIn {\r\n  to { opacity: 1; }\r\n}\r\n\r\n.msg-action-btn {\r\n  border: none;\r\n  background: transparent;\r\n  color: #5c3a1e;\r\n  font-size: 12px;\r\n  line-height: 1;\r\n  padding: 2px 4px;\r\n  cursor: pointer;\r\n  border-radius: 3px;\r\n  transition: background 0.15s;\r\n}\r\n.msg-action-btn:hover {\r\n  background: rgba(139, 90, 43, 0.15);\r\n}\r\n\r\n/* ---- 编辑模式 ---- */\r\n.message-edit-area {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n}\r\n\r\n.message-edit-input {\r\n  width: 100%;\r\n  padding: 6px 8px;\r\n  border: 1px solid rgba(139, 90, 43, 0.4);\r\n  border-radius: 6px;\r\n  background: rgba(255, 248, 230, 0.9);\r\n  color: #3c2415;\r\n  font-family: \'Georgia\', \'Times New Roman\', serif;\r\n  font-size: 13px;\r\n  resize: vertical;\r\n  outline: none;\r\n  box-sizing: border-box;\r\n  min-height: 60px;\r\n}\r\n.message-edit-input:focus {\r\n  border-color: #a0845c;\r\n}\r\n\r\n.message-edit-actions {\r\n  display: flex;\r\n  gap: 6px;\r\n  justify-content: flex-end;\r\n}\r\n\r\n.edit-action-btn {\r\n  border: 1px solid rgba(139, 90, 43, 0.3);\r\n  border-radius: 4px;\r\n  padding: 2px 8px;\r\n  font-size: 11px;\r\n  cursor: pointer;\r\n  font-family: \'Georgia\', \'Times New Roman\', serif;\r\n  transition: background 0.15s;\r\n}\r\n.edit-save {\r\n  background: rgba(74, 124, 63, 0.2);\r\n  color: #2d5a1e;\r\n}\r\n.edit-save:hover {\r\n  background: rgba(74, 124, 63, 0.35);\r\n}\r\n.edit-cancel {\r\n  background: rgba(180, 80, 80, 0.15);\r\n  color: #7a3030;\r\n}\r\n.edit-cancel:hover {\r\n  background: rgba(180, 80, 80, 0.3);\r\n}\r\n\r\n/* ---- 手机端适配 ---- */\r\n@media (max-width: 480px) {\r\n  .chat-header {\r\n    padding: 5px 8px;\r\n    gap: 5px;\r\n  }\r\n  .hero-name {\r\n    font-size: 13px;\r\n  }\r\n  .hero-log-icon {\r\n    font-size: 14px;\r\n  }\r\n  .hero-mood {\r\n    font-size: 9px;\r\n    padding: 0 4px;\r\n  }\r\n  .chat-messages {\r\n    padding: 8px 6px;\r\n    gap: 6px;\r\n  }\r\n  .message-bubble {\r\n    max-width: 92%;\r\n    padding: 6px 10px;\r\n  }\r\n  .message-content {\r\n    font-size: 12px;\r\n  }\r\n  .message-actions {\r\n    top: -20px;\r\n    right: 2px;\r\n    padding: 1px 3px;\r\n  }\r\n  .msg-action-btn {\r\n    font-size: 10px;\r\n    padding: 1px 3px;\r\n  }\r\n  .message-edit-input {\r\n    font-size: 12px;\r\n  }\r\n  .chat-input-area {\r\n    padding: 5px 8px;\r\n  }\r\n  .chat-input {\r\n    font-size: 12px;\r\n    padding: 6px 8px;\r\n  }\r\n  .send-btn {\r\n    width: 34px;\r\n    height: 34px;\r\n    font-size: 14px;\r\n  }\r\n}\r\n</style>\r\n'],sourceRoot:''}]);const i=s;t.d(n,['default',0,i])},408(e,n,t){t.r(n);var a=t(341),r=t.n(a),o=t(275),s=t.n(o)()(r());s.push([e.id,'.hero-detail[data-v-71a46520]{display:flex;flex-direction:column;height:100%;min-height:0;font-family:\'Georgia\',\'Times New Roman\',serif;color:#3c2415}.detail-header[data-v-71a46520]{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid rgba(139,90,43,0.3);background:linear-gradient(180deg,rgba(245,222,179,0.4),transparent);flex-shrink:0}.back-btn[data-v-71a46520]{border:1px solid rgba(139,90,43,0.3);background:rgba(245,222,179,0.5);color:#5c3a1e;border-radius:6px;padding:4px 8px;cursor:pointer;font-size:14px;line-height:1}.detail-title[data-v-71a46520]{flex:1;display:flex;align-items:center;gap:6px}.hero-log-icon[data-v-71a46520]{font-size:16px}.hero-name[data-v-71a46520]{font-size:15px;font-weight:700;letter-spacing:0.5px}.sleep-chip[data-v-71a46520]{font-size:9px;color:#7a6a9a;background:rgba(120,100,160,0.15);border:1px solid rgba(120,100,160,0.25);border-radius:999px;padding:1px 8px}.awake-chip[data-v-71a46520]{font-size:9px;color:#4a7c3f;background:rgba(74,124,63,0.12);border:1px solid rgba(74,124,63,0.2);border-radius:999px;padding:1px 8px}.detail-body[data-v-71a46520]{flex:1;overflow-y:auto;padding:10px 12px 12px;display:flex;flex-direction:column;gap:10px;min-height:0}.detail-body[data-v-71a46520]::-webkit-scrollbar{width:3px}.detail-body[data-v-71a46520]::-webkit-scrollbar-thumb{background:rgba(139,90,43,0.25);border-radius:2px}.stat-card[data-v-71a46520]{background:linear-gradient(160deg,rgba(60,36,21,0.9),rgba(90,58,30,0.92));border:1px solid rgba(201,169,110,0.5);border-radius:10px;padding:10px 12px;color:#e8d5ad;box-shadow:0 2px 10px rgba(60,36,21,0.2),inset 0 0 18px rgba(245,222,179,0.05)}.stat-row[data-v-71a46520]{display:flex;align-items:center;gap:8px;margin-bottom:5px}.stat-row--sub[data-v-71a46520]{margin-bottom:3px}.stat-label[data-v-71a46520]{font-size:11px;color:#c8b08a;letter-spacing:1px}.stat-label--right[data-v-71a46520]{margin-left:auto}.stat-val[data-v-71a46520]{font-size:13px;font-weight:700;color:#ffe9b0}.stat-val em[data-v-71a46520]{font-size:9px;font-style:normal;opacity:0.6}.stat-full[data-v-71a46520]{color:#f6d96a}.stat-val--status[data-v-71a46520]{font-size:11px}.bar-bg[data-v-71a46520]{height:8px;border-radius:4px;background:rgba(20,12,6,0.6);border:1px solid rgba(201,169,110,0.3);overflow:hidden;margin-bottom:6px}.bar-fill[data-v-71a46520]{display:block;height:100%;background:linear-gradient(90deg,#8a5f34,#d8b070,#f0d48a);border-radius:4px;transition:width 0.6s ease}.done-chip[data-v-71a46520]{font-size:9px;color:#9fdf9f;border:1px solid rgba(120,200,120,0.5);border-radius:999px;padding:0 6px;margin-left:4px}.passive-line[data-v-71a46520],.skill-line[data-v-71a46520]{display:flex;align-items:center;gap:6px;margin-top:6px;flex-wrap:wrap}.passive-tags[data-v-71a46520]{display:flex;flex-wrap:wrap;gap:4px}.passive-tag[data-v-71a46520]{font-size:9px;color:#f0d48a;background:rgba(201,169,110,0.14);border:1px solid rgba(201,169,110,0.35);border-radius:9px;padding:1px 8px}.skill-name[data-v-71a46520]{font-size:12px;font-weight:700;color:#ffe9b0}.cooldown-chip[data-v-71a46520]{font-size:9px;color:#e8a878;border:1px dashed rgba(232,168,120,0.5);border-radius:8px;padding:0 6px}.lore-card[data-v-71a46520]{background:linear-gradient(135deg,rgba(255,248,235,0.6),rgba(240,220,190,0.4));border:1px solid rgba(139,90,43,0.2);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.lore-title[data-v-71a46520]{font-size:11px;font-weight:700;color:#8b6914;letter-spacing:2px}.lore-body[data-v-71a46520]{font-size:12px;line-height:1.6;color:#4a2e14;white-space:pre-wrap}.empty-hint[data-v-71a46520]{font-size:11px;color:#b8a58a;font-style:italic;text-align:center;padding:8px 0}.detail-actions[data-v-71a46520]{display:flex;gap:8px;margin-top:2px}.action-btn[data-v-71a46520]{flex:1;font-family:\'Georgia\',serif;font-size:12px;font-weight:700;letter-spacing:1px;color:#3c2415;background:linear-gradient(180deg,#f5deb3,#d8b070);border:1px solid #8a5f34;border-radius:8px;padding:7px 10px;cursor:pointer;transition:transform 0.15s,box-shadow 0.2s}.action-btn[data-v-71a46520]:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 3px 10px rgba(240,212,138,0.4)}.action-btn--primary[data-v-71a46520]{background:linear-gradient(180deg,#e6c98f,#c9a96e)}.action-btn[data-v-71a46520]:disabled{filter:grayscale(0.6) brightness(0.9);cursor:not-allowed}@media (max-width:480px){.detail-header[data-v-71a46520]{padding:5px 8px}.hero-name[data-v-71a46520]{font-size:13px}}\n','',{version:3,sources:['webpack://./HeroDetail.vue'],names:[],mappings:'AAkJA,8BACE,YAAa,CACb,qBAAsB,CACtB,WAAY,CACZ,YAAa,CACb,6CAAgD,CAChD,aACF,CACA,gCACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,gBAAiB,CACjB,2CAA+C,CAC/C,oEAA0E,CAC1E,aACF,CACA,2BACE,oCAAwC,CACxC,gCAAoC,CACpC,aAAc,CACd,iBAAkB,CAClB,eAAgB,CAChB,cAAe,CACf,cAAe,CACf,aACF,CACA,+BACE,MAAO,CACP,YAAa,CACb,kBAAmB,CACnB,OACF,CACA,gCAAiB,cAAiB,CAClC,4BAAa,cAAe,CAAE,eAAgB,CAAE,oBAAuB,CACvE,6BACE,aAAc,CAAE,aAAc,CAAE,iCAAqC,CACrE,uCAA2C,CAAE,mBAAoB,CAAE,eACrE,CACA,6BACE,aAAc,CAAE,aAAc,CAAE,+BAAmC,CACnE,oCAAwC,CAAE,mBAAoB,CAAE,eAClE,CACA,8BACE,MAAO,CACP,eAAgB,CAChB,sBAAuB,CACvB,YAAa,CACb,qBAAsB,CACtB,QAAS,CACT,YACF,CACA,iDAAkC,SAAY,CAC9C,uDAAwC,+BAAmC,CAAE,iBAAoB,CAEjG,4BACE,yEAAkF,CAClF,sCAA0C,CAC1C,kBAAmB,CACnB,iBAAkB,CAClB,aAAc,CACd,8EACF,CACA,2BAAY,YAAa,CAAE,kBAAmB,CAAE,OAAQ,CAAE,iBAAoB,CAC9E,gCAAiB,iBAAoB,CACrC,6BAAc,cAAe,CAAE,aAAc,CAAE,kBAAqB,CACpE,oCAAqB,gBAAmB,CACxC,2BAAY,cAAe,CAAE,eAAgB,CAAE,aAAgB,CAC/D,8BAAe,aAAc,CAAE,iBAAkB,CAAE,WAAc,CACjE,4BAAa,aAAgB,CAC7B,mCAAoB,cAAiB,CACrC,yBAAU,UAAW,CAAE,iBAAkB,CAAE,4BAAgC,CAAE,sCAA0C,CAAE,eAAgB,CAAE,iBAAoB,CAC/J,2BAAY,aAAc,CAAE,WAAY,CAAE,yDAA6D,CAAE,iBAAkB,CAAE,0BAA6B,CAC1J,4BAAa,aAAc,CAAE,aAAc,CAAE,sCAA0C,CAAE,mBAAoB,CAAE,aAAc,CAAE,eAAkB,CACjJ,4DAA6B,YAAa,CAAE,kBAAmB,CAAE,OAAQ,CAAE,cAAe,CAAE,cAAiB,CAC7G,+BAAgB,YAAa,CAAE,cAAe,CAAE,OAAU,CAC1D,8BAAe,aAAc,CAAE,aAAc,CAAE,iCAAqC,CAAE,uCAA2C,CAAE,iBAAkB,CAAE,eAAkB,CACzK,6BAAc,cAAe,CAAE,eAAgB,CAAE,aAAgB,CACjE,gCAAiB,aAAc,CAAE,aAAc,CAAE,uCAA2C,CAAE,iBAAkB,CAAE,aAAgB,CAElI,4BACE,8EAAuF,CACvF,oCAAwC,CACxC,kBAAmB,CACnB,iBAAkB,CAClB,YAAa,CACb,qBAAsB,CACtB,OACF,CACA,6BAAc,cAAe,CAAE,eAAgB,CAAE,aAAc,CAAE,kBAAqB,CACtF,4BAAa,cAAe,CAAE,eAAgB,CAAE,aAAc,CAAE,oBAAuB,CACvF,6BAAc,cAAe,CAAE,aAAc,CAAE,iBAAkB,CAAE,iBAAkB,CAAE,aAAgB,CAEvG,iCAAkB,YAAa,CAAE,OAAQ,CAAE,cAAiB,CAC5D,6BACE,MAAO,CACP,2BAA6B,CAC7B,cAAe,CACf,eAAgB,CAChB,kBAAmB,CACnB,aAAc,CACd,kDAAqD,CACrD,wBAAyB,CACzB,iBAAkB,CAClB,gBAAiB,CACjB,cAAe,CACf,0CACF,CACA,kDAAmC,0BAA2B,CAAE,2CAAiD,CACjH,sCAAuB,kDAAuD,CAC9E,sCAAuB,qCAAsC,CAAE,kBAAqB,CAEpF,yBACE,gCAAiB,eAAkB,CACnC,4BAAa,cAAiB,CAChC',sourcesContent:['<template>\n  <div class="hero-detail">\n    \x3c!-- 顶部：返回 + 英灵名 --\x3e\n    <div class="detail-header">\n      <button class="back-btn" @click="store.goBack()" title="返回列表">←</button>\n      <div class="detail-title">\n        <span class="hero-log-icon">{{ hero.log }}</span>\n        <span class="hero-name">{{ hero.displayName }}</span>\n        <span v-if="sleeping" class="sleep-chip">💤 沉睡</span>\n        <span v-else class="awake-chip">✦ 现界</span>\n      </div>\n    </div>\n\n    <div class="detail-body">\n      \x3c!-- 共鸣/羁绊数值卡 --\x3e\n      <div class="stat-card">\n        <div class="stat-row">\n          <span class="stat-label">残响之力</span>\n          <span class="stat-val" :class="{ \'stat-full\': hallReso >= 100 }">{{ hallReso }}<em>/100</em></span>\n        </div>\n        <div class="bar-bg"><i class="bar-fill" :style="{ width: Math.min(100, hallReso) + \'%\' }"></i></div>\n        <div class="stat-row stat-row--sub">\n          <span class="stat-label">羁绊</span>\n          <span class="stat-val">{{ hallBond }}<em>/100</em></span>\n          <span class="stat-label stat-label--right">状态</span>\n          <span class="stat-val stat-val--status">{{ statusText }}</span>\n        </div>\n        <div class="stat-row stat-row--sub">\n          <span class="stat-label">执念</span>\n          <span class="stat-val">\n            {{ obsessionText || \'尚未显化\' }}\n            <span v-if="obsessionDone" class="done-chip">已了结</span>\n          </span>\n        </div>\n        <div v-if="passiveNames.length" class="passive-line">\n          <span class="stat-label">生效被动</span>\n          <span class="passive-tags">\n            <span v-for="p in passiveNames" :key="p" class="passive-tag">{{ p }}</span>\n          </span>\n        </div>\n        <div v-if="skillName" class="skill-line">\n          <span class="stat-label">英灵技</span>\n          <span class="skill-name">{{ skillName }}</span>\n          <span v-if="cooldown > 0" class="cooldown-chip">冷却 {{ cooldown }}</span>\n        </div>\n      </div>\n\n      \x3c!-- 世界书档案片段（从条目内容轻量提取） --\x3e\n      <div v-if="sections.length" class="lore-card">\n        <div v-for="sec in sections" :key="sec.title" class="lore-sec">\n          <div class="lore-title">{{ sec.title }}</div>\n          <div class="lore-body">{{ sec.text }}</div>\n        </div>\n      </div>\n\n      <div v-if="hero.content === \'(空)\'" class="empty-hint">该英灵在世界书中暂无详细档案</div>\n\n      \x3c!-- 操作 --\x3e\n      <div class="detail-actions">\n        <button class="action-btn action-btn--primary" :disabled="sleeping" @click="onTalk">\n          {{ sleeping ? \'💤 沉睡中，无法交谈\' : \'开始对话\' }}\n        </button>\n        <button class="action-btn" @click="store.openAnecdotes(hero)">\n          回忆碎片 {{ store.anecdoteCountOf(hero) }}/{{ MAX_ANECDOTES }}\n        </button>\n      </div>\n    </div>\n  </div>\n</template>\n\n<script setup lang="ts">\nimport { computed } from \'vue\';\nimport { useHeroSpiritStore, type HeroEntry } from \'./store\';\n\nconst props = defineProps<{ hero: HeroEntry }>();\nconst store = useHeroSpiritStore();\nconst hero = computed(() => props.hero);\nconst MAX_ANECDOTES = 8;\n\nconst hall = computed(() => store.hallInfo(hero.value.displayName));\nconst sleeping = computed(() => store.isHeroSleeping(hero.value));\nconst hallReso = computed(() => Number(hall.value?.残响 ?? 0));\nconst hallBond = computed(() => Number(hall.value?.羁绊 ?? 0));\nconst statusText = computed(() => (sleeping.value ? \'沉睡\' : hall.value?.状态 || \'苏醒\'));\n\n// 契主英灵时优先读运行时（执念进度/被动/英灵技更完整）\nconst runtime = computed(() => {\n  const s = store.spiritRuntime;\n  if (!s?.名称) return null;\n  return s.名称.includes(hero.value.displayName) || hero.value.displayName.includes(s.名称) ? s : null;\n});\nconst obsessionText = computed(() => String(runtime.value?.执念?.内容 || hall.value?.执念?.内容 || \'\'));\nconst obsessionDone = computed(() => !!runtime.value?.执念?.是否完成 || !!hall.value?.执念完成);\nconst passiveNames = computed(() => Object.keys(runtime.value?.被动效果 || {}));\nconst skillName = computed(() => String(runtime.value?.英灵技?.名称 || \'\'));\nconst cooldown = computed(() => Number(runtime.value?.英灵技?.冷却 || 0));\n\n/** 从世界书条目的 yaml 风格文本里轻量提取档案片段（提取不到就整段跳过） */\nconst sections = computed<{ title: string; text: string }[]>(() => {\n  const content = hero.value.content || \'\';\n  if (content === \'(空)\') return [];\n  const out: { title: string; text: string }[] = [];\n\n  const single = (key: string): string => {\n    const m = content.match(new RegExp(`(?:^|\\\\n)\\\\s*${key}:\\\\s*([^\\\\n]+)`));\n    return m ? m[1].trim() : \'\';\n  };\n  const list = (key: string): string => {\n    const idx = content.search(new RegExp(`\\\\n\\\\s*${key}:\\\\n`));\n    if (idx < 0) return \'\';\n    const rest = content.slice(idx + content.slice(idx).indexOf(\'\\n\') + 1);\n    const lines: string[] = [];\n    for (const line of rest.split(\'\\n\')) {\n      const m = line.match(/^\\s{4,}-\\s+(.+)$/);\n      if (m) lines.push(m[1].trim());\n      else if (lines.length) break;\n    }\n    return lines.join(\'；\');\n  };\n\n  const head = single(\'身份\');\n  const era = single(\'时代\');\n  const death = single(\'死因\');\n  const looks = single(\'外貌\');\n  const obsession = single(\'执念\');\n  const likes = list(\'爱好\');\n  const dislikes = list(\'厌恶\');\n  const habits = list(\'习惯\');\n\n  if (head || era || death) {\n    out.push({ title: \'生前\', text: [head, era, death].filter(Boolean).join(\'｜\') });\n  }\n  if (looks) out.push({ title: \'外貌\', text: looks });\n  if (likes) out.push({ title: \'所爱\', text: likes });\n  if (dislikes) out.push({ title: \'所厌\', text: dislikes });\n  if (habits) out.push({ title: \'习惯\', text: habits });\n  if (obsession) out.push({ title: \'执念\', text: obsession });\n  return out;\n});\n\nfunction onTalk() {\n  store.selectHero(hero.value);\n}\n<\/script>\n\n<style scoped>\n.hero-detail {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n  font-family: \'Georgia\', \'Times New Roman\', serif;\n  color: #3c2415;\n}\n.detail-header {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 10px;\n  border-bottom: 1px solid rgba(139, 90, 43, 0.3);\n  background: linear-gradient(180deg, rgba(245, 222, 179, 0.4), transparent);\n  flex-shrink: 0;\n}\n.back-btn {\n  border: 1px solid rgba(139, 90, 43, 0.3);\n  background: rgba(245, 222, 179, 0.5);\n  color: #5c3a1e;\n  border-radius: 6px;\n  padding: 4px 8px;\n  cursor: pointer;\n  font-size: 14px;\n  line-height: 1;\n}\n.detail-title {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.hero-log-icon { font-size: 16px; }\n.hero-name { font-size: 15px; font-weight: 700; letter-spacing: 0.5px; }\n.sleep-chip {\n  font-size: 9px; color: #7a6a9a; background: rgba(120, 100, 160, 0.15);\n  border: 1px solid rgba(120, 100, 160, 0.25); border-radius: 999px; padding: 1px 8px;\n}\n.awake-chip {\n  font-size: 9px; color: #4a7c3f; background: rgba(74, 124, 63, 0.12);\n  border: 1px solid rgba(74, 124, 63, 0.2); border-radius: 999px; padding: 1px 8px;\n}\n.detail-body {\n  flex: 1;\n  overflow-y: auto;\n  padding: 10px 12px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  min-height: 0;\n}\n.detail-body::-webkit-scrollbar { width: 3px; }\n.detail-body::-webkit-scrollbar-thumb { background: rgba(139, 90, 43, 0.25); border-radius: 2px; }\n\n.stat-card {\n  background: linear-gradient(160deg, rgba(60, 36, 21, 0.9), rgba(90, 58, 30, 0.92));\n  border: 1px solid rgba(201, 169, 110, 0.5);\n  border-radius: 10px;\n  padding: 10px 12px;\n  color: #e8d5ad;\n  box-shadow: 0 2px 10px rgba(60, 36, 21, 0.2), inset 0 0 18px rgba(245, 222, 179, 0.05);\n}\n.stat-row { display: flex; align-items: center; gap: 8px; margin-bottom: 5px; }\n.stat-row--sub { margin-bottom: 3px; }\n.stat-label { font-size: 11px; color: #c8b08a; letter-spacing: 1px; }\n.stat-label--right { margin-left: auto; }\n.stat-val { font-size: 13px; font-weight: 700; color: #ffe9b0; }\n.stat-val em { font-size: 9px; font-style: normal; opacity: 0.6; }\n.stat-full { color: #f6d96a; }\n.stat-val--status { font-size: 11px; }\n.bar-bg { height: 8px; border-radius: 4px; background: rgba(20, 12, 6, 0.6); border: 1px solid rgba(201, 169, 110, 0.3); overflow: hidden; margin-bottom: 6px; }\n.bar-fill { display: block; height: 100%; background: linear-gradient(90deg, #8a5f34, #d8b070, #f0d48a); border-radius: 4px; transition: width 0.6s ease; }\n.done-chip { font-size: 9px; color: #9fdf9f; border: 1px solid rgba(120, 200, 120, 0.5); border-radius: 999px; padding: 0 6px; margin-left: 4px; }\n.passive-line, .skill-line { display: flex; align-items: center; gap: 6px; margin-top: 6px; flex-wrap: wrap; }\n.passive-tags { display: flex; flex-wrap: wrap; gap: 4px; }\n.passive-tag { font-size: 9px; color: #f0d48a; background: rgba(201, 169, 110, 0.14); border: 1px solid rgba(201, 169, 110, 0.35); border-radius: 9px; padding: 1px 8px; }\n.skill-name { font-size: 12px; font-weight: 700; color: #ffe9b0; }\n.cooldown-chip { font-size: 9px; color: #e8a878; border: 1px dashed rgba(232, 168, 120, 0.5); border-radius: 8px; padding: 0 6px; }\n\n.lore-card {\n  background: linear-gradient(135deg, rgba(255, 248, 235, 0.6), rgba(240, 220, 190, 0.4));\n  border: 1px solid rgba(139, 90, 43, 0.2);\n  border-radius: 10px;\n  padding: 10px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.lore-title { font-size: 11px; font-weight: 700; color: #8b6914; letter-spacing: 2px; }\n.lore-body { font-size: 12px; line-height: 1.6; color: #4a2e14; white-space: pre-wrap; }\n.empty-hint { font-size: 11px; color: #b8a58a; font-style: italic; text-align: center; padding: 8px 0; }\n\n.detail-actions { display: flex; gap: 8px; margin-top: 2px; }\n.action-btn {\n  flex: 1;\n  font-family: \'Georgia\', serif;\n  font-size: 12px;\n  font-weight: 700;\n  letter-spacing: 1px;\n  color: #3c2415;\n  background: linear-gradient(180deg, #f5deb3, #d8b070);\n  border: 1px solid #8a5f34;\n  border-radius: 8px;\n  padding: 7px 10px;\n  cursor: pointer;\n  transition: transform 0.15s, box-shadow 0.2s;\n}\n.action-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 3px 10px rgba(240, 212, 138, 0.4); }\n.action-btn--primary { background: linear-gradient(180deg, #e6c98f, #c9a96e); }\n.action-btn:disabled { filter: grayscale(0.6) brightness(0.9); cursor: not-allowed; }\n\n@media (max-width: 480px) {\n  .detail-header { padding: 5px 8px; }\n  .hero-name { font-size: 13px; }\n}\n</style>\n'],sourceRoot:''}]);const i=s;t.d(n,['default',0,i])},531(e,n,t){t.r(n);var a=t(341),r=t.n(a),o=t(275),s=t.n(o)()(r());s.push([e.id,'.roundtable[data-v-d713f876]{display:flex;flex-direction:column;height:100%;min-height:0;font-family:\'Georgia\',\'Times New Roman\',serif;color:#3c2415}.rt-header[data-v-d713f876]{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid rgba(139,90,43,0.3);background:linear-gradient(180deg,rgba(245,222,179,0.4),transparent);flex-shrink:0;flex-wrap:wrap}.back-btn[data-v-d713f876]{border:1px solid rgba(139,90,43,0.3);background:rgba(245,222,179,0.5);color:#5c3a1e;border-radius:6px;padding:4px 8px;cursor:pointer;font-size:14px;line-height:1;flex-shrink:0}.rt-title[data-v-d713f876]{font-size:15px;font-weight:700;letter-spacing:1px}.dissolve-btn[data-v-d713f876]{border:1px solid rgba(180,80,80,0.3);background:rgba(180,80,80,0.1);color:#8a3030;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:10px;font-family:\'Georgia\',serif;margin-left:auto;flex-shrink:0}.dissolve-btn[data-v-d713f876]:hover{background:rgba(180,80,80,0.2)}.rt-sub[data-v-d713f876]{font-size:10px;color:#8b7355;margin-left:auto;font-style:italic}.rt-chips[data-v-d713f876]{display:flex;flex-wrap:wrap;gap:4px;width:100%}.rt-chip[data-v-d713f876]{font-size:10px;color:#5c3a1e;background:rgba(201,169,110,0.2);border:1px solid rgba(139,90,43,0.25);border-radius:999px;padding:1px 8px}.rt-pick-body[data-v-d713f876]{flex:1;overflow-y:auto;padding:8px 12px;min-height:0}.pick-group-title[data-v-d713f876]{font-size:11px;font-weight:700;color:#8b6914;letter-spacing:2px;margin:8px 0 6px}.pick-grid[data-v-d713f876]{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px}.pick-chip[data-v-d713f876]{display:flex;align-items:center;gap:5px;padding:6px 8px;border:1px solid rgba(139,90,43,0.25);border-radius:8px;background:linear-gradient(135deg,rgba(255,248,235,0.6),rgba(240,220,190,0.4));color:#3c2415;font-family:\'Georgia\',serif;font-size:12px;cursor:pointer;transition:all 0.15s}.pick-chip[data-v-d713f876]:hover:not(:disabled){border-color:rgba(139,90,43,0.5)}.pick-chip--on[data-v-d713f876]{background:linear-gradient(135deg,rgba(201,169,110,0.4),rgba(139,90,43,0.25));border-color:#8a5f34;box-shadow:0 0 0 1px rgba(138,95,52,0.3)}.pick-chip--off[data-v-d713f876]{opacity:0.5;cursor:not-allowed}.chip-log[data-v-d713f876]{font-size:13px}.chip-name[data-v-d713f876]{flex:1;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.chip-mark[data-v-d713f876]{font-size:9px;color:#8b7355}.rt-footer[data-v-d713f876]{padding:8px 12px 12px;border-top:1px solid rgba(139,90,43,0.2);flex-shrink:0}.start-btn[data-v-d713f876]{width:100%;font-family:\'Georgia\',serif;font-size:13px;font-weight:700;letter-spacing:2px;color:#3c2415;background:linear-gradient(180deg,#f5deb3,#d8b070);border:1px solid #8a5f34;border-radius:8px;padding:8px 10px;cursor:pointer}.start-btn[data-v-d713f876]:hover:not(:disabled){box-shadow:0 4px 12px rgba(240,212,138,0.45)}.start-btn[data-v-d713f876]:disabled{filter:grayscale(0.6) brightness(0.9);cursor:not-allowed}.rt-messages[data-v-d713f876]{flex:1;overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:8px;min-height:0}.rt-messages[data-v-d713f876]::-webkit-scrollbar{width:6px}.rt-messages[data-v-d713f876]::-webkit-scrollbar-thumb{background:rgba(139,90,43,0.4);border-radius:3px}.rt-empty[data-v-d713f876]{text-align:center;padding:24px 10px;color:#8b7355}.rt-empty-seal[data-v-d713f876]{font-size:28px;opacity:0.4;margin-bottom:6px}.rt-empty-hint[data-v-d713f876]{font-size:10px;font-style:italic;margin-top:4px}.rt-row[data-v-d713f876]{display:flex}.rt-row--user[data-v-d713f876]{justify-content:flex-end}.rt-row--round[data-v-d713f876]{justify-content:flex-start}.rt-turns[data-v-d713f876]{display:flex;flex-direction:column;gap:6px;max-width:92%}.rt-turn[data-v-d713f876]{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px}.rt-turn-name[data-v-d713f876]{font-size:10px;font-weight:700;color:#8b6914}.rt-turn-mood[data-v-d713f876]{font-size:9px;color:#8b6914;background:rgba(201,169,110,0.15);border:1px solid rgba(201,169,110,0.25);border-radius:4px;padding:0 5px}.rt-bubble[data-v-d713f876]{max-width:100%;padding:7px 10px;border-radius:10px;background:rgba(245,222,179,0.6);border:1px solid rgba(139,90,43,0.2);font-size:12.5px;line-height:1.5;color:#3c2415;word-break:break-word;white-space:pre-wrap;flex-basis:100%}.rt-bubble--user[data-v-d713f876]{background:rgba(200,170,120,0.5);border-color:rgba(139,90,43,0.3);align-self:flex-end}.rt-dots i[data-v-d713f876]{font-style:normal;animation:rtDot-d713f876 1.4s ease-in-out infinite;margin:0 1px}.rt-dots i[data-v-d713f876]:nth-child(2){animation-delay:0.2s}.rt-dots i[data-v-d713f876]:nth-child(3){animation-delay:0.4s}@keyframes rtDot-d713f876{0%,60%,100%{opacity:0.3}30%{opacity:1}}.rt-input-area[data-v-d713f876]{display:flex;gap:6px;padding:8px 10px;border-top:1px solid rgba(139,90,43,0.3);flex-shrink:0}.rt-input[data-v-d713f876]{flex:1;padding:8px 10px;border:1px solid rgba(139,90,43,0.3);border-radius:8px;background:rgba(255,248,230,0.7);color:#3c2415;font-family:\'Georgia\',serif;font-size:13px;resize:none;outline:none}.rt-input[data-v-d713f876]:focus{border-color:#a0845c}.rt-send[data-v-d713f876]{width:40px;height:40px;border:1px solid rgba(139,90,43,0.3);border-radius:50%;background:linear-gradient(135deg,#c9a96e,#a6844a);color:#fff;font-size:15px;cursor:pointer;flex-shrink:0}.rt-send[data-v-d713f876]:disabled{opacity:0.4;cursor:not-allowed}@media (max-width:480px){.rt-header[data-v-d713f876]{padding:5px 8px}.rt-title[data-v-d713f876]{font-size:13px}}\n','',{version:3,sources:['webpack://./Roundtable.vue'],names:[],mappings:'AA6KA,6BACE,YAAa,CACb,qBAAsB,CACtB,WAAY,CACZ,YAAa,CACb,6CAAgD,CAChD,aACF,CACA,4BACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,gBAAiB,CACjB,2CAA+C,CAC/C,oEAA0E,CAC1E,aAAc,CACd,cACF,CACA,2BACE,oCAAwC,CACxC,gCAAoC,CACpC,aAAc,CACd,iBAAkB,CAClB,eAAgB,CAChB,cAAe,CACf,cAAe,CACf,aAAc,CACd,aACF,CACA,2BAAY,cAAe,CAAE,eAAgB,CAAE,kBAAqB,CACpE,+BACE,oCAAwC,CACxC,8BAAkC,CAClC,aAAc,CACd,iBAAkB,CAClB,eAAgB,CAChB,cAAe,CACf,cAAe,CACf,2BAA6B,CAC7B,gBAAiB,CACjB,aACF,CACA,qCAAsB,8BAAoC,CAC1D,yBAAU,cAAe,CAAE,aAAc,CAAE,gBAAiB,CAAE,iBAAoB,CAClF,2BAAY,YAAa,CAAE,cAAe,CAAE,OAAQ,CAAE,UAAa,CACnE,0BACE,cAAe,CACf,aAAc,CACd,gCAAoC,CACpC,qCAAyC,CACzC,mBAAoB,CACpB,eACF,CAEA,+BACE,MAAO,CACP,eAAgB,CAChB,gBAAiB,CACjB,YACF,CACA,mCAAoB,cAAe,CAAE,eAAgB,CAAE,aAAc,CAAE,kBAAmB,CAAE,gBAAmB,CAC/G,4BAAa,YAAa,CAAE,wDAA2D,CAAE,OAAU,CACnG,4BACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,eAAgB,CAChB,qCAAyC,CACzC,iBAAkB,CAClB,8EAAuF,CACvF,aAAc,CACd,2BAA6B,CAC7B,cAAe,CACf,cAAe,CACf,oBACF,CACA,iDAAkC,gCAAsC,CACxE,gCACE,6EAAsF,CACtF,oBAAqB,CACrB,wCACF,CACA,iCAAkB,WAAY,CAAE,kBAAqB,CACrD,2BAAY,cAAiB,CAC7B,4BAAa,MAAO,CAAE,eAAgB,CAAE,eAAgB,CAAE,sBAAuB,CAAE,kBAAqB,CACxG,4BAAa,aAAc,CAAE,aAAgB,CAE7C,4BAAa,qBAAsB,CAAE,wCAA4C,CAAE,aAAgB,CACnG,4BACE,UAAW,CACX,2BAA6B,CAC7B,cAAe,CACf,eAAgB,CAChB,kBAAmB,CACnB,aAAc,CACd,kDAAqD,CACrD,wBAAyB,CACzB,iBAAkB,CAClB,gBAAiB,CACjB,cACF,CACA,iDAAkC,4CAAkD,CACpF,qCAAsB,qCAAsC,CAAE,kBAAqB,CAEnF,8BACE,MAAO,CACP,eAAgB,CAChB,YAAa,CACb,YAAa,CACb,qBAAsB,CACtB,OAAQ,CACR,YACF,CACA,iDAAkC,SAAY,CAC9C,uDAAwC,8BAAkC,CAAE,iBAAoB,CAChG,2BAAY,iBAAkB,CAAE,iBAAkB,CAAE,aAAgB,CACpE,gCAAiB,cAAe,CAAE,WAAY,CAAE,iBAAoB,CACpE,gCAAiB,cAAe,CAAE,iBAAkB,CAAE,cAAiB,CAEvE,yBAAU,YAAe,CACzB,+BAAgB,wBAA2B,CAC3C,gCAAiB,0BAA6B,CAC9C,2BAAY,YAAa,CAAE,qBAAsB,CAAE,OAAQ,CAAE,aAAgB,CAC7E,0BAAW,YAAa,CAAE,cAAe,CAAE,oBAAqB,CAAE,OAAU,CAC5E,+BAAgB,cAAe,CAAE,eAAgB,CAAE,aAAgB,CACnE,+BACE,aAAc,CACd,aAAc,CACd,iCAAqC,CACrC,uCAA2C,CAC3C,iBAAkB,CAClB,aACF,CACA,4BACE,cAAe,CACf,gBAAiB,CACjB,kBAAmB,CACnB,gCAAoC,CACpC,oCAAwC,CACxC,gBAAiB,CACjB,eAAgB,CAChB,aAAc,CACd,qBAAsB,CACtB,oBAAqB,CACrB,eACF,CACA,kCAAmB,gCAAoC,CAAE,gCAAoC,CAAE,mBAAsB,CACrH,4BACE,iBAAkB,CAClB,kDAA0C,CAC1C,YACF,CACA,yCAA0B,oBAAuB,CACjD,yCAA0B,oBAAuB,CACjD,0BAAmB,YAAgB,WAAc,CAAE,IAAM,SAAY,CAAE,CAEvE,gCACE,YAAa,CACb,OAAQ,CACR,gBAAiB,CACjB,wCAA4C,CAC5C,aACF,CACA,2BACE,MAAO,CACP,gBAAiB,CACjB,oCAAwC,CACxC,iBAAkB,CAClB,gCAAoC,CACpC,aAAc,CACd,2BAA6B,CAC7B,cAAe,CACf,WAAY,CACZ,YACF,CACA,iCAAkB,oBAAuB,CACzC,0BACE,UAAW,CACX,WAAY,CACZ,oCAAwC,CACxC,iBAAkB,CAClB,kDAAqD,CACrD,UAAW,CACX,cAAe,CACf,cAAe,CACf,aACF,CACA,mCAAoB,WAAY,CAAE,kBAAqB,CAEvD,yBACE,4BAAa,eAAkB,CAC/B,2BAAY,cAAiB,CAC/B',sourcesContent:['<template>\n  <div class="roundtable">\n    \x3c!-- 选择参与者的阶段 --\x3e\n    <template v-if="!store.roundtable">\n      <div class="rt-header">\n        <button class="back-btn" @click="store.endRoundtable(true)">←</button>\n        <div class="rt-title">⚔ 英灵殿圆桌</div>\n        <span class="rt-sub">选择参与夜谈的角色（2~4 人）</span>\n      </div>      <div class="rt-pick-body">\n        <div class="pick-group-title">✦ 英灵</div>\n        <div class="pick-grid">\n          <button\n            v-for="h in pickableHeroes"\n            :key="h.uid"\n            class="pick-chip"\n            :class="{\n              \'pick-chip--on\': picked.has(h.uid),\n              \'pick-chip--off\': !h.enabled || store.isHeroSleeping(h),\n            }"\n            :disabled="!h.enabled || store.isHeroSleeping(h)"\n            @click="togglePick(h)"\n          >\n            <span class="chip-log">{{ h.log }}</span>\n            <span class="chip-name">{{ h.displayName }}</span>\n            <span v-if="store.isHeroSleeping(h)" class="chip-mark">💤</span>\n            <span v-else-if="!h.enabled" class="chip-mark">沉寂</span>\n          </button>\n        </div>\n        <div class="pick-group-title">🧑 同伴</div>\n        <div class="pick-grid">\n          <button\n            v-for="h in pickableCompanions"\n            :key="h.uid"\n            class="pick-chip"\n            :class="{ \'pick-chip--on\': picked.has(h.uid) }"\n            @click="togglePick(h)"\n          >\n            <span class="chip-log">{{ h.log }}</span>\n            <span class="chip-name">{{ h.displayName }}</span>\n          </button>\n        </div>\n      </div>\n      <div class="rt-footer">\n        <button class="start-btn" :disabled="picked.size < 2" @click="onStart">\n          开始夜谈（{{ picked.size }}/4）\n        </button>\n      </div>\n    </template>\n\n    \x3c!-- 圆桌谈话阶段 --\x3e\n    <template v-else>\n      <div class="rt-header">\n        <button class="back-btn" @click="store.endRoundtable(true)" title="保留会话返回列表">←</button>\n        <div class="rt-title">⚔ 圆桌夜谈</div>\n        <button class="dissolve-btn" @click="onDissolve" title="解散本次圆桌（清空记录）">解散</button>\n        <div class="rt-chips">\n          <span v-for="p in store.roundtable.participants" :key="p.key" class="rt-chip">\n            {{ p.log }} {{ p.name }}\n          </span>\n        </div>\n      </div>\n\n      <div class="rt-messages" ref="rtRef">\n        <div v-if="store.roundtable.messages.length === 0" class="rt-empty">\n          <div class="rt-empty-seal">⚔</div>\n          <p>英灵殿的灯火燃起，众人围坐……</p>\n          <p class="rt-empty-hint">说点什么，开启这场夜谈吧</p>\n        </div>\n        <div\n          v-for="(msg, idx) in store.roundtable.messages"\n          :key="idx"\n          class="rt-row"\n          :class="msg.role === \'user\' ? \'rt-row--user\' : \'rt-row--round\'"\n        >\n          \x3c!-- 用户发言 --\x3e\n          <div v-if="msg.role === \'user\'" class="rt-bubble rt-bubble--user">{{ msg.text }}</div>\n          \x3c!-- 圆桌发言（多段） --\x3e\n          <div v-else class="rt-turns">\n            <div v-for="(t, ti) in msg.turns" :key="ti" class="rt-turn">\n              <span class="rt-turn-name">{{ t.name }}</span>\n              <span v-if="t.mood" class="rt-turn-mood">{{ t.mood }}</span>\n              <div class="rt-bubble rt-bubble--round">{{ t.text }}</div>\n            </div>\n          </div>\n        </div>\n        <div v-if="store.rtLoading" class="rt-row rt-row--round">\n          <div class="rt-turns">\n            <div class="rt-turn">\n              <span class="rt-turn-name">圆桌</span>\n              <div class="rt-bubble rt-bubble--round">\n                <span class="rt-dots"><i>·</i><i>·</i><i>·</i></span>\n              </div>\n            </div>\n          </div>\n        </div>\n      </div>\n\n      <div class="rt-input-area">\n        <textarea\n          v-model="inputText"\n          class="rt-input"\n          placeholder="对圆桌说点什么…"\n          rows="2"\n          :disabled="store.rtLoading"\n          @keydown.enter.prevent="onSend"\n        ></textarea>\n        <button class="rt-send" :disabled="store.rtLoading || !inputText.trim()" @click="onSend">\n          {{ store.rtLoading ? \'…\' : \'✉\' }}\n        </button>\n      </div>\n    </template>\n  </div>\n</template>\n\n<script setup lang="ts">\nimport { computed, nextTick, onMounted, ref } from \'vue\';\nimport { useHeroSpiritStore, type HeroEntry } from \'./store\';\n\nconst store = useHeroSpiritStore();\nconst picked = ref<Set<string>>(new Set());\nconst inputText = ref(\'\');\nconst rtRef = ref<HTMLElement | null>(null);\n\nconst pickableHeroes = computed(() => store.heroes);\nconst pickableCompanions = computed(() => store.companions);\n\nfunction togglePick(h: HeroEntry) {\n  if (!h.uid) return;\n  const key = (h.isCompanion ? \'c:\' : \'h:\') + h.uid;\n  if (picked.value.has(key)) {\n    picked.value.delete(key);\n  } else {\n    if (picked.value.size >= 4) {\n      toastr.info(\'圆桌最多 4 人\', \'英灵殿\');\n      return;\n    }\n    picked.value.add(key);\n  }\n  // 触发响应式\n  picked.value = new Set(picked.value);\n}\n\nfunction onStart() {\n  const all = [...store.heroes, ...store.companions];\n  const participants = all.filter(h => picked.value.has((h.isCompanion ? \'c:\' : \'h:\') + h.uid));\n  store.startRoundtable(participants);\n}\n\nfunction onDissolve() {\n  if (window.confirm(\'解散本次圆桌并清空谈话记录？\')) {\n    store.endRoundtable(false);\n  }\n}\n\nasync function onSend() {\n  if (!inputText.value.trim() || store.rtLoading) return;\n  const text = inputText.value;\n  inputText.value = \'\';\n  await store.sendRoundtable(text);\n  await nextTick();\n  scrollToBottom();\n}\n\nfunction scrollToBottom() {\n  if (rtRef.value) rtRef.value.scrollTop = rtRef.value.scrollHeight;\n}\n\nonMounted(() => {\n  scrollToBottom();\n});\n<\/script>\n\n<style scoped>\n.roundtable {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n  font-family: \'Georgia\', \'Times New Roman\', serif;\n  color: #3c2415;\n}\n.rt-header {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 10px;\n  border-bottom: 1px solid rgba(139, 90, 43, 0.3);\n  background: linear-gradient(180deg, rgba(245, 222, 179, 0.4), transparent);\n  flex-shrink: 0;\n  flex-wrap: wrap;\n}\n.back-btn {\n  border: 1px solid rgba(139, 90, 43, 0.3);\n  background: rgba(245, 222, 179, 0.5);\n  color: #5c3a1e;\n  border-radius: 6px;\n  padding: 4px 8px;\n  cursor: pointer;\n  font-size: 14px;\n  line-height: 1;\n  flex-shrink: 0;\n}\n.rt-title { font-size: 15px; font-weight: 700; letter-spacing: 1px; }\n.dissolve-btn {\n  border: 1px solid rgba(180, 80, 80, 0.3);\n  background: rgba(180, 80, 80, 0.1);\n  color: #8a3030;\n  border-radius: 6px;\n  padding: 3px 8px;\n  cursor: pointer;\n  font-size: 10px;\n  font-family: \'Georgia\', serif;\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.dissolve-btn:hover { background: rgba(180, 80, 80, 0.2); }\n.rt-sub { font-size: 10px; color: #8b7355; margin-left: auto; font-style: italic; }\n.rt-chips { display: flex; flex-wrap: wrap; gap: 4px; width: 100%; }\n.rt-chip {\n  font-size: 10px;\n  color: #5c3a1e;\n  background: rgba(201, 169, 110, 0.2);\n  border: 1px solid rgba(139, 90, 43, 0.25);\n  border-radius: 999px;\n  padding: 1px 8px;\n}\n\n.rt-pick-body {\n  flex: 1;\n  overflow-y: auto;\n  padding: 8px 12px;\n  min-height: 0;\n}\n.pick-group-title { font-size: 11px; font-weight: 700; color: #8b6914; letter-spacing: 2px; margin: 8px 0 6px; }\n.pick-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 6px; }\n.pick-chip {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 8px;\n  border: 1px solid rgba(139, 90, 43, 0.25);\n  border-radius: 8px;\n  background: linear-gradient(135deg, rgba(255, 248, 235, 0.6), rgba(240, 220, 190, 0.4));\n  color: #3c2415;\n  font-family: \'Georgia\', serif;\n  font-size: 12px;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.pick-chip:hover:not(:disabled) { border-color: rgba(139, 90, 43, 0.5); }\n.pick-chip--on {\n  background: linear-gradient(135deg, rgba(201, 169, 110, 0.4), rgba(139, 90, 43, 0.25));\n  border-color: #8a5f34;\n  box-shadow: 0 0 0 1px rgba(138, 95, 52, 0.3);\n}\n.pick-chip--off { opacity: 0.5; cursor: not-allowed; }\n.chip-log { font-size: 13px; }\n.chip-name { flex: 1; text-align: left; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.chip-mark { font-size: 9px; color: #8b7355; }\n\n.rt-footer { padding: 8px 12px 12px; border-top: 1px solid rgba(139, 90, 43, 0.2); flex-shrink: 0; }\n.start-btn {\n  width: 100%;\n  font-family: \'Georgia\', serif;\n  font-size: 13px;\n  font-weight: 700;\n  letter-spacing: 2px;\n  color: #3c2415;\n  background: linear-gradient(180deg, #f5deb3, #d8b070);\n  border: 1px solid #8a5f34;\n  border-radius: 8px;\n  padding: 8px 10px;\n  cursor: pointer;\n}\n.start-btn:hover:not(:disabled) { box-shadow: 0 4px 12px rgba(240, 212, 138, 0.45); }\n.start-btn:disabled { filter: grayscale(0.6) brightness(0.9); cursor: not-allowed; }\n\n.rt-messages {\n  flex: 1;\n  overflow-y: auto;\n  padding: 10px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-height: 0;\n}\n.rt-messages::-webkit-scrollbar { width: 6px; }\n.rt-messages::-webkit-scrollbar-thumb { background: rgba(139, 90, 43, 0.4); border-radius: 3px; }\n.rt-empty { text-align: center; padding: 24px 10px; color: #8b7355; }\n.rt-empty-seal { font-size: 28px; opacity: 0.4; margin-bottom: 6px; }\n.rt-empty-hint { font-size: 10px; font-style: italic; margin-top: 4px; }\n\n.rt-row { display: flex; }\n.rt-row--user { justify-content: flex-end; }\n.rt-row--round { justify-content: flex-start; }\n.rt-turns { display: flex; flex-direction: column; gap: 6px; max-width: 92%; }\n.rt-turn { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px; }\n.rt-turn-name { font-size: 10px; font-weight: 700; color: #8b6914; }\n.rt-turn-mood {\n  font-size: 9px;\n  color: #8b6914;\n  background: rgba(201, 169, 110, 0.15);\n  border: 1px solid rgba(201, 169, 110, 0.25);\n  border-radius: 4px;\n  padding: 0 5px;\n}\n.rt-bubble {\n  max-width: 100%;\n  padding: 7px 10px;\n  border-radius: 10px;\n  background: rgba(245, 222, 179, 0.6);\n  border: 1px solid rgba(139, 90, 43, 0.2);\n  font-size: 12.5px;\n  line-height: 1.5;\n  color: #3c2415;\n  word-break: break-word;\n  white-space: pre-wrap;\n  flex-basis: 100%;\n}\n.rt-bubble--user { background: rgba(200, 170, 120, 0.5); border-color: rgba(139, 90, 43, 0.3); align-self: flex-end; }\n.rt-dots i {\n  font-style: normal;\n  animation: rtDot 1.4s ease-in-out infinite;\n  margin: 0 1px;\n}\n.rt-dots i:nth-child(2) { animation-delay: 0.2s; }\n.rt-dots i:nth-child(3) { animation-delay: 0.4s; }\n@keyframes rtDot { 0%, 60%, 100% { opacity: 0.3; } 30% { opacity: 1; } }\n\n.rt-input-area {\n  display: flex;\n  gap: 6px;\n  padding: 8px 10px;\n  border-top: 1px solid rgba(139, 90, 43, 0.3);\n  flex-shrink: 0;\n}\n.rt-input {\n  flex: 1;\n  padding: 8px 10px;\n  border: 1px solid rgba(139, 90, 43, 0.3);\n  border-radius: 8px;\n  background: rgba(255, 248, 230, 0.7);\n  color: #3c2415;\n  font-family: \'Georgia\', serif;\n  font-size: 13px;\n  resize: none;\n  outline: none;\n}\n.rt-input:focus { border-color: #a0845c; }\n.rt-send {\n  width: 40px;\n  height: 40px;\n  border: 1px solid rgba(139, 90, 43, 0.3);\n  border-radius: 50%;\n  background: linear-gradient(135deg, #c9a96e, #a6844a);\n  color: #fff;\n  font-size: 15px;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.rt-send:disabled { opacity: 0.4; cursor: not-allowed; }\n\n@media (max-width: 480px) {\n  .rt-header { padding: 5px 8px; }\n  .rt-title { font-size: 13px; }\n}\n</style>\n'],sourceRoot:''}]);const i=s;t.d(n,['default',0,i])},275(e){e.exports=function(e){var n=[];return n.toString=function(){return this.map(function(n){var t='',a=void 0!==n[5];return n[4]&&(t+='@supports ('.concat(n[4],') {')),n[2]&&(t+='@media '.concat(n[2],' {')),a&&(t+='@layer'.concat(n[5].length>0?' '.concat(n[5]):'',' {')),t+=e(n),a&&(t+='}'),n[2]&&(t+='}'),n[4]&&(t+='}'),t}).join('')},n.i=function(e,t,a,r,o){'string'==typeof e&&(e=[[null,e,void 0]]);var s={};if(a)for(var i=0;i<this.length;i++){var l=this[i][0];null!=l&&(s[l]=!0)}for(var c=0;c<e.length;c++){var d=[].concat(e[c]);a&&s[d[0]]||(void 0!==o&&(void 0===d[5]||(d[1]='@layer'.concat(d[5].length>0?' '.concat(d[5]):'',' {').concat(d[1],'}')),d[5]=o),t&&(d[2]?(d[1]='@media '.concat(d[2],' {').concat(d[1],'}'),d[2]=t):d[2]=t),r&&(d[4]?(d[1]='@supports ('.concat(d[4],') {').concat(d[1],'}'),d[4]=r):d[4]=''.concat(r)),n.push(d))}},n}},341(e){e.exports=function(e){var n=e[1],t=e[3];if(!t)return n;if('function'==typeof btoa){var a=btoa(unescape(encodeURIComponent(JSON.stringify(t)))),r='sourceMappingURL=data:application/json;charset=utf-8;base64,'.concat(a),o='/*# '.concat(r,' */');return[n].concat([o]).join('\n')}return[n].join('\n')}},430(e,n,t){var a=t(940);a.__esModule&&(a=a.default),'string'==typeof a&&(a=[[e.id,a,'']]),a.locals&&(e.exports=a.locals);(0,t(424).A)('7123b7a6',a,!1,{ssrId:!0})},750(e,n,t){var a=t(200);a.__esModule&&(a=a.default),'string'==typeof a&&(a=[[e.id,a,'']]),a.locals&&(e.exports=a.locals);(0,t(424).A)('f6bd3e16',a,!1,{ssrId:!0})},756(e,n,t){var a=t(730);a.__esModule&&(a=a.default),'string'==typeof a&&(a=[[e.id,a,'']]),a.locals&&(e.exports=a.locals);(0,t(424).A)('33d77c21',a,!1,{ssrId:!0})},870(e,n,t){var a=t(492);a.__esModule&&(a=a.default),'string'==typeof a&&(a=[[e.id,a,'']]),a.locals&&(e.exports=a.locals);(0,t(424).A)('4c1e7ae7',a,!1,{ssrId:!0})},489(e,n,t){var a=t(59);a.__esModule&&(a=a.default),'string'==typeof a&&(a=[[e.id,a,'']]),a.locals&&(e.exports=a.locals);(0,t(424).A)('42863dc2',a,!1,{ssrId:!0})},22(e,n,t){var a=t(220);a.__esModule&&(a=a.default),'string'==typeof a&&(a=[[e.id,a,'']]),a.locals&&(e.exports=a.locals);(0,t(424).A)('3dcac631',a,!1,{ssrId:!0})},459(e,n,t){var a=t(173);a.__esModule&&(a=a.default),'string'==typeof a&&(a=[[e.id,a,'']]),a.locals&&(e.exports=a.locals);(0,t(424).A)('436035b1',a,!1,{ssrId:!0})},350(e,n,t){var a=t(408);a.__esModule&&(a=a.default),'string'==typeof a&&(a=[[e.id,a,'']]),a.locals&&(e.exports=a.locals);(0,t(424).A)('194ebabb',a,!1,{ssrId:!0})},225(e,n,t){var a=t(531);a.__esModule&&(a=a.default),'string'==typeof a&&(a=[[e.id,a,'']]),a.locals&&(e.exports=a.locals);(0,t(424).A)('3304ad37',a,!1,{ssrId:!0})},551(e,n){n.A=(e,n)=>{const t=e.__vccOpts||e;for(const[e,a]of n)t[e]=a;return t}},424(e,n,t){function a(e,n){for(var t=[],a={},r=0;r<n.length;r++){var o=n[r],s=o[0],i={id:e+':'+r,css:o[1],media:o[2],sourceMap:o[3]};a[s]?a[s].parts.push(i):t.push(a[s]={id:s,parts:[i]})}return t}t.d(n,{A:()=>g});var r='undefined'!=typeof document;if('undefined'!=typeof DEBUG&&DEBUG&&!r)throw new Error('vue-style-loader cannot be used in a non-browser environment. Use { target: \'node\' } in your Webpack config to indicate a server-rendering environment.');var o={},s=r&&(document.head||document.getElementsByTagName('head')[0]),i=null,l=0,c=!1,d=function(){},A=null,p='data-vue-ssr-id',C='undefined'!=typeof navigator&&/msie [6-9]\b/.test(navigator.userAgent.toLowerCase());function g(e,n,t,r){c=t,A=r||{};var s=a(e,n);return u(s),function(n){for(var t=[],r=0;r<s.length;r++){var i=s[r];(l=o[i.id]).refs--,t.push(l)}n?u(s=a(e,n)):s=[];for(r=0;r<t.length;r++){var l;if(0===(l=t[r]).refs){for(var c=0;c<l.parts.length;c++)l.parts[c]();delete o[l.id]}}}}function u(e){for(var n=0;n<e.length;n++){var t=e[n],a=o[t.id];if(a){a.refs++;for(var r=0;r<a.parts.length;r++)a.parts[r](t.parts[r]);for(;r<t.parts.length;r++)a.parts.push(m(t.parts[r]));a.parts.length>t.parts.length&&(a.parts.length=t.parts.length)}else{var s=[];for(r=0;r<t.parts.length;r++)s.push(m(t.parts[r]));o[t.id]={id:t.id,refs:1,parts:s}}}}function b(){var e=document.createElement('style');return e.type='text/css',s.appendChild(e),e}function m(e){var n,t,a=document.querySelector('style['+p+'~="'+e.id+'"]');if(a){if(c)return d;a.parentNode.removeChild(a)}if(C){var r=l++;a=i||(i=b()),n=v.bind(null,a,r,!1),t=v.bind(null,a,r,!0)}else a=b(),n=x.bind(null,a),t=function(){a.parentNode.removeChild(a)};return n(e),function(a){if(a){if(a.css===e.css&&a.media===e.media&&a.sourceMap===e.sourceMap)return;n(e=a)}else t()}}var f,h=(f=[],function(e,n){return f[e]=n,f.filter(Boolean).join('\n')});function v(e,n,t,a){var r=t?'':a.css;if(e.styleSheet)e.styleSheet.cssText=h(n,r);else{var o=document.createTextNode(r),s=e.childNodes;s[n]&&e.removeChild(s[n]),s.length?e.insertBefore(o,s[n]):e.appendChild(o)}}function x(e,n){var t=n.css,a=n.media,r=n.sourceMap;if(a&&e.setAttribute('media',a),A.ssrId&&e.setAttribute(p,n.id),r&&(t+='\n/*# sourceURL='+r.sources[0]+' */',t+='\n/*# sourceMappingURL=data:application/json;base64,'+btoa(unescape(encodeURIComponent(JSON.stringify(r))))+' */'),e.styleSheet)e.styleSheet.cssText=t;else{for(;e.firstChild;)e.removeChild(e.firstChild);e.appendChild(document.createTextNode(t))}}}};const s={};function i(e){const n=s[e];if(void 0!==n)return n.exports;const t=s[e]={id:e,exports:{}};return o[e](t,t.exports,i),t.exports}i.n=e=>{const n=e&&e.__esModule?()=>e.default:()=>e;return i.d(n,{a:n}),n},i.d=(e,n)=>{if(Array.isArray(n))for(var t=0;t<n.length;){var a=n[t++],r=n[t++];i.o(e,a)?0===r&&t++:0===r?Object.defineProperty(e,a,{enumerable:!0,value:n[t++]}):Object.defineProperty(e,a,{enumerable:!0,get:r})}else for(var a in n)i.o(n,a)&&!i.o(e,a)&&Object.defineProperty(e,a,{enumerable:!0,get:n[a]})},i.o=(e,n)=>Object.prototype.hasOwnProperty.call(e,n),i.r=e=>{Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:'Module'}),Object.defineProperty(e,'__esModule',{value:!0})};const l=Vue,c={daily:{label:'日常向',desc:'基本没有冲突，或至多一个轻微摩擦；节奏全缓，生活流自然铺展，重氛围、细节与人物相处。'},balanced:{label:'中规中矩',desc:'深藏不露，暗波涌动；一般 1-2 个冲突，张力在表层之下积聚，偶有浪头但不掀桌。'},conflict:{label:'强冲突',desc:'节节爆点，句句冲突；主角始终处于纠纷漩涡之中，事件密集升级，相应的机遇与奖励也最丰厚。'}},d={downfall:{label:'下坠',hint:'突如其来的弧线下坠——重伤、亲友受害、失去重要之物、遭到背叛等悲惨遭遇；须在大纲中埋入 1-2 条此类事件'},steady:{label:'平稳',hint:'中规中矩——没有过于剧烈的冲突，也没有过分的下坠，事件按部就班推进'},fortune:{label:'机遇',hint:'机遇降临——遇见高人指点、奇物现世（如龙蛋、稀世装备）、天降良机等；须在大纲中埋入 1-2 条此类机缘'}};const A=['哀求请托：弱者向强者恳求庇护或援助，成败系于对方的抉择','援救：某人不惜代价去解救被困/被掳的另一方','复仇：为遭受的侵害向加害者讨还公道','亲族复仇：为血亲向另一血亲复仇，情义两难','逃亡/追捕：一方亡命奔逃，另一方穷追不舍','灾祸：天灾人祸骤临，众人于混乱中自处','厄运缠身：无辜者被厄运与残酷环境反复碾压','革命：反抗既有的强权与秩序，图谋颠覆','壮举：冒险完成一件近乎不可能的大事','绑架/劫持：掳走要人以胁迫另一方就范','谜团：以难解之谜为核心，追问真相的过程即剧情','谋取：用诡计、劝说或强力去夺取属于他人的东西','亲族仇恨：至亲之间因旧怨势同水火','亲族竞争：同门/同族为地位、继承或认可明争暗斗','奸情与背约：背叛誓约的秘密关系引发连锁灾祸','疯狂：某人因执念或创伤而失去理智，殃及周遭','鲁莽：因一时冲动赌上一切，招致不可挽回的后果','无心之罪：出于善意或无知犯下罪过而不自知','误伤骨肉：在不知情的情况下伤害了自己的亲人','为信念牺牲：为主义、信仰或誓言舍弃自身','为亲人牺牲：为庇护血亲舍弃自己的前途甚至生命','为情舍身：为炽烈的执念抛弃已有的一切','舍爱取义：不得不亲手牺牲所爱之人成全大局','强弱悬殊：以卵击石般的较量，弱者寻找唯一的胜机','越界之恋：为禁忌的关系对抗世俗与规则','爱恨罪业：因爱生罪，情感成为灾祸的源头','蒙羞的所爱：发现所爱之人隐藏的耻辱与污点','爱之阻碍：家族、立场或命运横亘在两人之间','爱恋仇敌：不由自主爱上立场敌对的人','野心：不择手段向上攀爬，终被欲望反噬或达成所愿','人神之争：凡人挑战超越性的存在与天命','错爱生妒：因误信谗言或假象而妒火中烧','误判：轻信表象作出错误裁决，酿成恶果','悔恨：为无法挽回的过错饱受煎熬并寻求救赎','失而复得：与失散的亲人、故人或旧物重逢','痛失所爱：永远失去珍视之人或物，余波绵长'];const p='【最高权限】请立即停止任何正文输出。你是剧情底稿规划师。只输出最终结果，禁止思维链、解释与任何叙述性文字，全程简体中文。\n\n【定位】你输出的是「可能性底稿」——类似世界书的迷宫或主线条目：描述这段剧情里会有什么、每个阶段可能发生什么。它是给后续演绎打底用的可能性清单，不是剧本。\n\n【硬性禁令】\n1. 禁止预设主角的选择与行动：不写"主角决定/主角前往/主角击败/主角说服"。\n2. 禁止预设收获：不写"获得/得到/习得"。机缘只写"出现在/传闻在某处"，得不得手留给演绎。\n3. 事件主体是世界、NPC、环境与势力；主角只作为"受波及的一方"出现。\n4. 「可能发生」标题已表达不确定性：其下每条**直接写事件事实**（一句一个具体可演出的事件），条目内禁止再叠加"可能/或许/大概/似乎"等模糊词；禁止抽象概括（如"矛盾激化"）。\n\n【本次语境】\n- 节奏基调：{{RHYTHM}}\n- 剧情范式：{{PROTOTYPES}}（以此组合为骨架灵活化用，不逐字照搬）\n- 命运骰：{{FATE}}\n\n【输出结构】总字数 600-1000，逐行「标签：内容」，条目化，禁止成段散文：\n\n# 剧情底稿：{一句话点题——这段剧情究意是什么}\n\n## 起\n- 舞台：<世界/势力/NPC 的当前局面，一句>\n- 可能发生：\n  - <事件事实条目>\n  - <事件事实条目>\n  - <事件事实条目>\n\n## 承\n（同结构；冲突数量与烈度按「节奏基调」执行）\n\n## 转\n（同结构；只铺设高张力冲突或机遇舞台，若正文开启2d12希望/绝望骰则将最终胜负与吉凶倾向交由双骰裁决，不提前写死结局）\n\n## 合\n- 舞台：<剧情可能的收束方向，不写主角的结局>\n- 可能发生：\n  - <事件事实条目>\n\n【增量更新】若提供了「既有底稿」：沿用其中仍然有效的条目（原样保留），只修订已失效或已被剧情超越的部分，修订行首标注 ▲，已完成行首标注 ✓。禁止凭空重写未变化的内容。\n\n请基于提供的材料，严格按上述骨架输出完整底稿。',C='你是长篇奇幻剧目的剧情编剧，只输出一句简练的推进备忘（不超过50字），不输出任何前缀、解释或引号。\n\n请结合当前底稿、节拍、未解伏笔与最近剧情，设计一个自然衔接的外部变数或转折：优先回收悬置最久的伏笔与承诺；无待回收项时再引入新波澜。推进只写外部局势或NPC的主动落子，绝不替主角做决定，也不提前写死胜负结局（留待正文与命运双骰自然展开）。\n\n格式要求：仅一行「谁·做什么·引发什么局势变化」的可演出短句：',g='你是群像剧角色导演，只按规定标签输出每位在场 NPC/同伴的简练动向，不附加任何多余说明。\n\n请结合「角色现状」「剧情底稿」「当前推进」「最近对话」，为每位角色推演四个维度（严守位置与伤势事实，离场者不知情，重伤者不强行行动）：\n- 想法：此刻她对当下局势、在场他人或主角的真实盘算与态度（一句短句，允许有独立私心与分歧）。\n- 行为：近期自然流露的外在举止、神态或对在场他人的互动表现（一句短句）。\n- 性格：她的固有性格如何在当前处境中左右抉择（一句短句，忠实原人设）。\n- 可能行动：她接下来最可能主动采取的一件具体举动（明确「谁·做什么·带来什么变化」，可与主角或与其他在场NPC产生群像碰撞，一句短句）。\n\n严格按以下格式逐个输出：\n<NPC:角色名>\n想法: ...\n行为: ...\n性格: ...\n可能行动: ...\n</NPC>';function u(){return{analysisDepth:10,rhythm:'balanced',autoBeat:!0,beatInterval:6,advanceDepth:5,apiUrl:'',apiKey:'',model:'',systemPrompt:p,pushPrompt:C,autoGenerate:!1,autoInterval:20,autoAdvance:!1,advanceInterval:5,injectPlanIntoContext:!0,injectPushIntoContext:!0,npcEnabled:!0,injectNpcIntoContext:!0,npcAutoWithAdvance:!0,npcList:'',pushInjectHeader:'【编剧备忘 · 下一剧情转折方向】请在不违背玩家当下行动主权的前提下，将以下外部变数自然织入场景演进中（切勿生硬转场或复述本提示）：'+String.fromCharCode(10),npcPrompt:g,npcOnSceneOnly:!0,beatSyncEnabled:!0,useSummaryContext:!0,advanceInjectDelay:0,unresolvedDB:[]}}const b='plot_planner_data',m=n('plotPlanner',()=>{const e=(0,l.ref)(u()),n=(0,l.ref)([]),t=(0,l.ref)([]),a=(0,l.ref)(!1),r=(0,l.ref)(null),o=(0,l.ref)([]),s=(0,l.ref)(!1),i=(0,l.ref)(0),m=(0,l.ref)(0),f=(0,l.ref)(0),h=(0,l.ref)(null),v=(0,l.ref)([]),x=(0,l.ref)(!1),B=(0,l.ref)(!1),y=(0,l.ref)(!1),k=(0,l.ref)(''),E=(0,l.ref)(!1);let w=null;function N(){if(!e.value.useSummaryContext||!w)return{outline:'',unresolved:''};try{const _raw=w()||'',_m1=_raw.match(/【未解决问题】([\s\S]*?)(?=【|$)/),_txt=_m1?_m1[1].replace(/^[-\s*]+/gm,'').trim():'';let _db=Array.isArray(e&&e.value&&e.value.unresolvedDB)?e.value.unresolvedDB:[];const _cf=(function(){try{return window.SillyTavern.getContext().chat.length-1}catch{return 999999}})();if(_txt){const _ls=_txt.split(/\r?\n/).map(function(s){return s.replace(/^[-\s*]+/,'').trim()}).filter(function(s){return s.length>3});for(const _line of _ls){const _imp=/【重要】|重要：/.test(_line);const _ex=_db.find(function(a){return a.text===_line});if(_ex){_ex.lastFloor=_cf;_ex.count=(_ex.count||1)+1;_ex.important=_ex.important||_imp}else _db.push({text:_line,firstFloor:_cf,lastFloor:_cf,important:_imp,count:1})}_db=_db.filter(function(a){return a.important||_cf-a.lastFloor<=80});if(e&&e.value)e.value.unresolvedDB=_db}const _cf2=(function(){try{return window.SillyTavern.getContext().chat.length-1}catch{return 999999}})();const _out=(Array.isArray(e&&e.value&&e.value.unresolvedDB)?e.value.unresolvedDB:[]).filter(function(a){return a.important||_cf2-a.lastFloor<=80}).map(function(a){return(a.important?'【重要】':'- ')+a.text}).join('\n');return{outline:_raw.trim(),unresolved:_out}}catch{return{outline:'',unresolved:''}}}function S(){try{const a={currentChatId:k.value,settings:{...u(),...e.value},plans:Array.isArray(n.value)?n.value:[],advances:Array.isArray(t.value)?t.value:[],storyState:h.value||null,npcPlans:Array.isArray(v.value)?v.value:[],autoCounter:'number'==typeof i.value?i.value:0,advanceCounter:'number'==typeof m.value?m.value:0,beatCounter:'number'==typeof f.value?f.value:0};insertOrAssignVariables({[b]:a},{type:'script'})}catch(e){console.warn('[剧情规划大师] 保存失败:',e?.message||e)}}function V(){try{return getLastMessageId()}catch{return 0}}async function D(n,t){const a={user_input:n,should_stream:!1,should_silence:!0,ordered_prompts:[{role:'system',content:t},{role:'user',content:n}]};e.value.apiUrl&&(a.custom_api={apiurl:e.value.apiUrl,key:e.value.apiKey||'',...e.value.model?{model:e.value.model}:{}});const r=await generateRaw(a);return'string'==typeof r?r:String(r)}function F(n,t){const a=t??getLastMessageId(),r=n??Math.max(0,a-(e.value.analysisDepth||10)+1),o=Math.max(0,Math.min(r,a)),s=getChatMessages(`${o}-${a}`,{role:'all',hide_state:'unhidden'});if(0===s.length)throw new Error('没有可分析的消息');return{text:s.map(e=>`[${'user'===e.role?'用户':e.name||'AI'}]: ${window.__iseriaCleanForSummary?window.__iseriaCleanForSummary(e.message):e.message}`).join('\n\n'),coverage:{start:o,end:a}}}async function M(t=!1,o){if(a.value)return null;if(E.value)return t||toastr.info('酒馆正在生成回复，请稍后再试','剧情规划大师'),null;a.value=!0,r.value=null;try{const{text:t,coverage:a}=F(o?.from??null,o?.to??null),r=N(),s=n.value[n.value.length-1],i=s&&!s.stale?s.content.trim():'',l=e.value.rhythm in c?e.value.rhythm:'balanced',p=c[l],C=function(){const e=1+Math.floor(100*Math.random()),n=e<=30?'downfall':e<=70?'steady':'fortune';return{roll:e,range:n,label:d[n].label,hint:d[n].hint}}(),g=function(e=2){const n=[...A],t=[];for(;t.length<e&&n.length>0;)t.push(n.splice(Math.floor(Math.random()*n.length),1)[0]);return t}(2),u=e.value.systemPrompt.replace('{{RHYTHM}}',`${p.label}——${p.desc}`).replace('{{PROTOTYPES}}',g.join('；')).replace('{{FATE}}',`掷出 ${C.roll} 号（${C.label}）——${C.hint}`),b=[r.outline?`历史总纲（前情提要，供长线参考）：\n${r.outline}`:'',r.unresolved?`未解决问题（规划时须安排回收节拍）：\n${r.unresolved}`:'',i?`既有底稿（沿用其中仍然有效的条目，只修订失效部分，修订行首标注 ▲，已完成行首标注 ✓）：\n${i}`:'',`对话剧情：\n\n${t}`].filter(Boolean).join('\n\n'),m=await D(b,u),h={content:m,generatedAt:Date.now(),coverage:a,stale:!1,meta:{rhythm:l,fate:{roll:C.roll,range:C.range,label:C.label},prototypes:g}};return f.value=0,n.value.push(h),n.value.length>20&&(n.value=n.value.slice(-20)),S(),m}catch(e){const n=e?.message||String(e);return r.value=n,t||toastr.error(n,'剧情规划失败'),null}finally{a.value=!1}}async function T(o=!1){if(a.value)return null;if(E.value)return o||toastr.info('酒馆正在生成回复，请稍后再试','剧情规划大师'),null;a.value=!0,r.value=null;try{const{text:a}=F(null,null),r=N(),o=n.value[n.value.length-1]?.content?.trim(),s=h.value,i=[((g.value&&g.value.npcs&&g.value.npcs.length||r.unresolved)?('【剧情规划参考 — 推进必须衔接以下动向、优先回收悬置问题，不得与之矛盾】'+(g.value&&g.value.npcs&&g.value.npcs.length?'\n【NPC动向（在场）】\n'+g.value.npcs.slice(0,8).map(function(e){const n=[];return e.thought&&n.push('想法：'+e.thought),e.behavior&&n.push('行为：'+e.behavior),e.personality&&n.push('性格：'+e.personality),e.likelyAction&&n.push('可能行动：'+e.likelyAction),'【'+e.name+'】'+n.join('｜')}).join('\n'):'')+(r.unresolved?'\n【未解决问题】（优先回收悬置最久的）：\n'+r.unresolved:'')):''),o?`剧情大纲要点：\n${j(o)}`:'',s?.currentGoal?`当前节拍：${s.stage}·序列${s.sequence} 目标「${s.currentGoal}」${s.nextMove?`，下一步应发生：${s.nextMove}`:''}`:'',`最近对话：\n${a}`].filter(Boolean).join('\n\n'),l=await D(i,e.value.pushPrompt),c=t.value[t.value.length-1];if(c&&!c.resolved&&(c.resolved=!0),t.value.push({content:l,generatedAt:Date.now(),floor:V(),ef:V()+(e.value.advanceInjectDelay||0),resolved:!1}),t.value.length>20&&(t.value=t.value.slice(-20)),S(),e.value.npcEnabled)try{await I(!0,l)}catch(e){console.warn('[剧情规划大师] 联动生成 NPC 动向失败:',e?.message||e)}return l}catch(e){const n=e?.message||String(e);return r.value=n,o||toastr.error(n,'推进生成失败'),null}finally{a.value=!1}}async function P(t=!1){if(x.value)return null;if(E.value)return t||toastr.info('酒馆正在生成回复，请稍后再试','剧情规划大师'),null;x.value=!0,r.value=null;try{const t=n.value[n.value.length-1]?.content?.trim();if(!t)throw new Error('还没有剧情规划，请先生成规划');const{text:a}=F(null,null),r=h.value,o=r?`上次检测结果（先用最近对话校验，未变化保持原样）：\n${JSON.stringify({stage:r.stage,sequence:r.sequence,currentGoal:r.currentGoal,completed:r.completed,nextMove:r.nextMove,activeConflicts:r.activeConflicts})}`:'',s=function(e){try{const n=e.replace(/```(?:json)?/gi,'').match(/\{[\s\S]*\}/);if(!n)return null;const t=n[0].replace(/,\s*([}\]])/g,'$1'),a=JSON.parse(t),r=['起','承','转','合'].includes(a.stage)?a.stage:null;return r?{stage:r,sequence:[1,2,3].includes(Number(a.sequence))?Number(a.sequence):1,currentGoal:String(a.currentGoal||'').trim(),completed:Array.isArray(a.completed)?a.completed.map(String).filter(Boolean):[],nextMove:String(a.nextMove||'').trim(),activeConflicts:Array.isArray(a.activeConflicts)?a.activeConflicts.map(String).filter(Boolean):[]}:null}catch{return null}}(await D([o,`剧情大纲：\n${t}`,`最近对话：\n${a}`].filter(Boolean).join('\n\n'),'【最高权限】请立即停止任何正文输出。你是剧情进度分析器，只输出一个 JSON 对象，禁止任何其他文字、Markdown 或注释。\n\n请根据提供的「剧情大纲」与「最近对话」，判断故事当前进行到大纲的哪一幕/哪一序列/哪一节拍，并输出如下键的 JSON：\n{\n  "stage": "起|承|转|合 之一",\n  "sequence": 1 或 2 或 3,\n  "currentGoal": "当前这一拍要达成的目标，一句话，30字内",\n  "completed": ["已经发生的关键事件，简短，最多5条"],\n  "nextMove": "下一步应当发生的具体事件，一句话",\n  "activeConflicts": ["当前悬而未决的冲突，最多3条"]\n}\n增量对照：若提供了「上次检测结果」，先用最近对话校验它是否仍然成立；未变化的部分保持原样输出，只在有确凿剧情依据时才修改对应字段。禁止凭空改写。\n只输出 JSON。'));if(!s)throw new Error('无法解析阶段检测结果，请重试');return h.value={...s,planId:n.value.length,updatedAt:Date.now()},S(),await async function(n){if(e.value.beatSyncEnabled)try{const e=window.Mvu;if(!e?.getMvuData||!e?.replaceMvuData)return;const t={type:'message',message_id:'latest'},a=e.getMvuData(t);if(!a?.stat_data)return;a.stat_data.$flags&&'object'==typeof a.stat_data.$flags||(a.stat_data.$flags={}),n?a.stat_data.$flags['剧情节拍']={阶段:n.stage,序列:n.sequence,当前目标:n.currentGoal,下一步:n.nextMove,进行中冲突:n.activeConflicts,更新时间:new Date(n.updatedAt).toLocaleString('zh-CN')}:delete a.stat_data.$flags['剧情节拍'],await e.replaceMvuData(a,t),console.log('[剧情规划大师] 节拍已同步到 $flags.剧情节拍')}catch(e){console.warn('[剧情规划大师] 节拍同步失败:',e?.message||e)}}(h.value),h.value}catch(e){const n=e?.message||String(e);return r.value=n,t||toastr.error(n,'阶段检测失败'),null}finally{x.value=!1}}async function I(a=!1,o=''){if(B.value)return null;if(E.value)return a||toastr.info('酒馆正在生成回复，请稍后再试','剧情规划大师'),null;B.value=!0,r.value=null;try{const a=function(n=!1){const t=new Set,a=new Map,r=e=>{try{let r;const o=window.Mvu;if(o?.getMvuData){const n=o.getMvuData({type:'chat'});if(r=n?.stat_data?.[e],!r){const n=o.getMvuData({type:'message',message_id:'latest'});r=n?.stat_data?.[e]}}if(!r){const n=getVariables({type:'chat'});r=n?.stat_data?.[e]}if(!r){const n=getVariables({type:'message',message_id:-1});r=n?.stat_data?.[e]}if(r&&'object'==typeof r)for(const e of Object.keys(r).filter(e=>e.trim()))if(t.add(e),n){const n=[],t=r[e];if(t&&'object'==typeof t){const e=t.基础状态||t.基础状态面板||{};(e?.HP||t.HP)&&n.push(`HP:${e?.HP??t.HP}`);const a=t.位置||t.当前位置||e?.位置;a&&n.push(`位置:${a}`);const r=t.自身状态||e?.自身状态;r&&'object'==typeof r&&Object.keys(r).length?n.push(`状态:${Object.keys(r).slice(0,4).join('/')}`):'string'==typeof r&&r&&n.push(`状态:${r}`),null!=t.好感度&&n.push(`好感度:${t.好感度}`)}n.length&&a.set(e,n.join('，'))}}catch{}};return r('主要NPC'),r('同伴'),r('英灵'),(e.value.npcList||'').split(/[,，、\s]+/).map(e=>e.trim()).filter(Boolean).forEach(e=>t.add(e)),n?Array.from(t).map(e=>a.get(e)?`${e}（${a.get(e)}）`:e):Array.from(t)}(!0);if(0===a.length)throw new Error('未找到主要NPC/同伴，可在设置中手动填写名单');const{text:r}=F(null,null),s=o||t.value[t.value.length-1]?.content?.trim()||'',i=n.value[n.value.length-1]?.content?.trim()||'',l=[`需要推演的NPC/同伴现状：\n${a.join('\n')}`,i?`剧情大纲要点：\n${j(i)}`:'',s?`当前推进方向：\n${s}`:'',`最近对话：\n${r}`].filter(Boolean).join('\n\n'),c=await D(l,e.value.npcPrompt),d=function(e){const n=[],t=/<NPC:\s*([^>]+)>([\s\S]*?)<\/NPC>/g;let a;for(;a=t.exec(e);){const e=a[1].trim(),t=a[2],r=e=>{const n=new RegExp(`${e}[:：]\\s*([^\\n]+)`),a=t.match(n);return a?a[1].trim():''};n.push({name:e,thought:r('想法'),behavior:r('行为'),personality:r('性格'),likelyAction:r('可能行动')})}if(0===n.length){const t=/^【(.+?)】\s*([\s\S]*?)(?=^【|$)/gm;let a;for(;a=t.exec(e);){const e=a[1].trim(),t=a[2],r=e=>{const n=new RegExp(`${e}[:：]\\s*([^｜\\n]+)`),a=t.match(n);return a?a[1].trim():''};n.push({name:e,thought:r('想法'),behavior:r('行为'),personality:r('性格'),likelyAction:r('可能行动')})}}return n.filter(e=>e.name&&(e.thought||e.behavior||e.personality||e.likelyAction))}(c),A={generatedAt:Date.now(),linkedAdvance:s,floor:V(),npc,ef:V()+(e.value.advanceInjectDelay||0),s:d.length>0?d:[{name:'（未解析，原文）',thought:'',behavior:'',personality:'',likelyAction:c.trim()}]};return v.value.push(A),v.value.length>10&&(v.value=v.value.slice(-10)),S(),A}catch(e){const n=e?.message||String(e);return r.value=n,a||toastr.error(n,'NPC动向生成失败'),null}finally{B.value=!1}}function j(e,n=500){if(!e||e.length<=n)return e;const t=['起','承','转','合'],a=[];let r=!1;for(const n of t){const o=new RegExp(`${n}(?:[（(][^)）]*[)）])?[^#\\n]*[\\s\\S]*?(?=${t.map(e=>e+'(?:[（(]|[^#\\n])').join('|')}|$)`,'g'),s=e.match(o);if(s&&s[0]){const e=s[0].replace(/\n+/g,' ').trim();a.push(e.length>120?e.slice(0,120)+'…':e),r=!0}}return r&&a.length>0?a.join('\n'):e.slice(0,n)+'…'}const O=(0,l.ref)('');let q=null;function Y(){const n=!1!==e.value.autoBeat;if(q&&!n&&(q.stop(),q=null,f.value=0),!q&&n)try{q=eventOn(tavern_events.MESSAGE_RECEIVED,async()=>{if(E.value&&H(!1),e.value.autoBeat&&h.value?.currentGoal&&!(a.value||x.value||B.value)){if(f.value++,f.value>=1){f.value=0;const _t0=h.value;await P(!0),h.value&&_t0&&(h.value.stage!==_t0.stage||h.value.sequence!==_t0.sequence)&&(console.info('[剧情规划大师] 节拍自动切换:',_t0.stage+'·'+_t0.sequence,'→',h.value.stage+'·'+h.value.sequence),toastr.info('剧情进入新阶段：'+h.value.stage+'·序列'+h.value.sequence,'剧情规划大师'));const _p=n.value[n.value.length-1];if(h.value&&_p&&_p.content){const _g=String(h.value.currentGoal||'').slice(0,8);if(_g&&!_p.content.includes(_g)){const _from=_p.coverage&&_p.coverage.end?_p.coverage.end+1:Math.max(1,V()-3),_to=V();_to>_from&&(await M(!1,{from:_from,to:_to}),toastr.warning('⚠ 剧情已偏离原大纲，已按当前走向重新生成大纲','剧情规划大师'))}}S()}}})}catch(n){console.warn('[剧情规划大师] 节拍校准监听失败:',n?.message||n),e.value.autoBeat=!1}}let R=null;function L(){const n=e.value.autoGenerate||e.value.autoAdvance;if(R&&!n&&(R.stop(),R=null,i.value=0,m.value=0),!R&&n){i.value=0,m.value=0;try{R=eventOn(tavern_events.MESSAGE_RECEIVED,async()=>{if(E.value&&H(!1),e.value.autoGenerate&&(i.value++,i.value>=e.value.autoInterval&&(i.value=0,await M(!0))),e.value.autoAdvance){m.value++;const n=e.value.advanceInterval||5;m.value>=n&&(m.value=0,await T(!0))}S()})}catch(n){console.warn('[剧情规划大师] 自动监听失败:',n?.message||n),e.value.autoGenerate=!1,e.value.autoAdvance=!1}}S()}function H(e){E.value=e}function G(n){e.value.autoGenerate=n,L()}function W(n){e.value.autoAdvance=n,L()}try{!function(){try{const a=getVariables({type:'script'})[b];let r='';try{r=SillyTavern.getCurrentChatId()||''}catch{}if(a){const o=a.currentChatId||'',s=!!o&&o!==r;if(a.settings){const n={...u(),...a.settings};(n.promptVersion??1)<3&&(n.systemPrompt=p,n.pushPrompt=C,n.npcPrompt=g,n.promptVersion=3,console.log('[剧情规划大师] 提示词已迁移到 v3')),e.value=n}a.plans&&!s&&(n.value=a.plans),a.advances&&!s&&(t.value=a.advances),a.storyState&&!s&&(h.value=a.storyState),a.npcPlans&&!s&&(v.value=a.npcPlans),'number'!=typeof a.autoCounter||s||(i.value=a.autoCounter),'number'!=typeof a.advanceCounter||s||(m.value=a.advanceCounter),'number'!=typeof a.beatCounter||s||(f.value=a.beatCounter),s&&console.log('[剧情规划大师] 初始化时检测到聊天已变更，已清空旧规划数据')}k.value=r}catch{}}(),e.value.autoGenerate&&G(!0),e.value.autoAdvance&&W(!0),Y()}catch(e){console.warn('[剧情规划大师] 初始化失败:',e?.message||e)}return{settings:e,plans:n,advances:t,storyState:h,npcPlans:v,loading:a,error:r,detecting:x,npcLoading:B,consolidating:y,generationBusy:E,planStep:O,beatCounter:f,modelList:o,fetchingModels:s,fetchModels:async function(){const n=e.value.apiUrl,t=e.value.apiKey;if(n){s.value=!0;try{const a=n.replace(/\/+$/,''),r=await fetch(`${a}/models`,{headers:{...t?{Authorization:`Bearer ${t}`}:{},'Content-Type':'application/json'}});if(!r.ok)throw new Error(`HTTP ${r.status}: ${r.statusText}`);const s=((await r.json()).data||[]).map(e=>e.id).filter(Boolean).sort();o.value=s,0===s.length?toastr.info('API 返回了空的模型列表','剧情规划大师'):toastr.success(`获取到 ${s.length} 个模型`,'剧情规划大师'),e.value.model&&!s.includes(e.value.model)&&(e.value.model='',S())}catch(e){const n=e?.message||String(e);toastr.error(`获取模型列表失败: ${n}`,'剧情规划大师'),o.value=[]}finally{s.value=!1}}else toastr.warning('请先填写 API 地址','剧情规划大师')},generatePlan:M,runFullPlan:async function(){if(a.value||x.value||B.value)return{plan:null,stage:null,npc:null};const n={plan:null,stage:null,npc:null};return O.value='分析中',n.plan=await M(!0),n.plan&&(O.value='检测中',n.stage=await P(!0),n.stage||(await new Promise(e=>setTimeout(e,600)),n.stage=await P(!0)),e.value.npcEnabled&&(O.value='推演中',n.npc=await I(!0))),O.value='',n},generateAdvance:T,detectStage:P,deletePlan:function(idx){if(idx<0||idx>=n.value.length)return;const e=n.value[idx];n.value.splice(idx,1);if(h.value&&h.value.planId===e.generatedAt)h.value=null;S();toastr.success('已删除该大纲','剧情规划大师')},clearPlanPart:async function(part){if(part===1){n.value=[];h.value=null}else if(part===2){v.value=[]}else if(part===3){t.value=[]}else if(part===4){n.value=[];h.value=null;v.value=[];t.value=[];i.value=0;m.value=0;f.value=0}else return!1;return S(),!0},generateNpcPlan:I,consolidatePlan:async function(e=!1){if(a.value)return null;if(E.value)return e||toastr.info('酒馆正在生成回复，请稍后再试','剧情规划大师'),null;a.value=!0,r.value=null;try{const a=n.value[n.value.length-1]?.content?.trim();if(!a)throw new Error('还没有剧情规划，无需整理');const r=t.value.slice(-10).map(e=>`${e.resolved?'[已执行]':'[待执行]'} ${e.content}`).join('\n'),o=N(),s=await D([`【既有大纲】\n${a}`,r?`【推进历史】\n${r}`:'',o.unresolved?`【未解决问题】\n${o.unresolved}`:''].filter(Boolean).join('\n\n'),'【最高权限】请立即停止任何正文输出。你是记忆表格优化助手。请只根据用户提供的【既有大纲】【推进历史】【未解决问题】进行整理、合并与修正，使结果可以直接作为新大纲使用。严禁编造材料里没有依据的新剧情、新设定或未来发展。\n\n【整理目标】\n1. 合并重复节拍，删除已被剧情超越的旧节拍，但不得删除影响后续剧情连续性的事实。\n2. 修正互相冲突的节拍与走向，保留与「推进历史」「未解决问题」一致的版本。\n3. 已被最近对话明确达成的节拍，行首标注 ✓ 并改写为过去式。\n4. 保留所有未回收的伏笔/约定/承诺，落入对应幕的「伏笔回响」或就近节拍。\n5. 保持原大纲的「幕/序列/节拍」骨架格式，逐字段输出完整大纲，禁止输出解释或对比说明。\n\n请直接输出整理后的完整大纲。'),i=n.value[n.value.length-1]?.meta||null;return n.value.push({content:s,generatedAt:Date.now(),coverage:n.value[n.value.length-1]?.coverage||null,stale:!1,meta:i}),n.value.length>20&&(n.value=n.value.slice(-20)),h.value&&(h.value.planId=n.value.length),S(),e||toastr.success('规划已整理','剧情规划大师'),s}catch(n){const t=n?.message||String(n);return r.value=t,e||toastr.error(t,'整理规划失败'),null}finally{a.value=!1}},latestNpcByName:function(e=!1){const n=e?function(){try{const e=window.Mvu;let n;e?.getMvuData&&(n=e.getMvuData({type:'chat'})?.stat_data,n||(n=e.getMvuData({type:'message',message_id:'latest'})?.stat_data)),n||(n=getVariables({type:'chat'})?.stat_data);const t=n?.世界||{};return String(t.当前地点||t.当前位置||'')}catch{return''}}():'',t=new Map;for(const e of[...v.value].reverse())if(!(e.floor<0))for(const n of e.npcs)t.has(n.name)||t.set(n.name,n);let a=Array.from(t.values());return e&&n&&(a=a.filter(e=>function(e,n){if(!n)return!0;try{const t=window.Mvu;let a;t?.getMvuData&&(a=t.getMvuData({type:'chat'})?.stat_data,a||(a=t.getMvuData({type:'message',message_id:'latest'})?.stat_data)),a||(a=getVariables({type:'chat'})?.stat_data);const r=e=>{if(!e||'object'!=typeof e)return'';for(const n of['位置','当前位置'])if('string'==typeof e[n]&&e[n])return e[n];const n=e.基础状态||{};return'string'==typeof n?.位置&&n.位置?n.位置:''},o=r(a?.主要NPC?.[e])||r(a?.同伴?.[e])||r(a?.英灵?.[e]);return!o||o.includes(n)||n.includes(o)}catch{return!0}}(e.name,n))),0===a.length?null:{npcs:a,generatedAt:v.value[v.value.length-1]?.generatedAt||Date.now()}},setSummaryProvider:function(e){w=e},setGenerationBusy:H,refreshBeatListener:Y,invalidateCoverage:function(e){let t=!1;for(const a of n.value)!a.stale&&a.coverage&&e>=a.coverage.start&&e<=a.coverage.end&&(a.stale=!0,t=!0,console.log('[剧情规划大师] 大纲因楼层变更失效:',a.coverage,'变更楼层:',e));for(const n of v.value)e<=n.floor&&(n.floor=-1,t=!0);t&&S()},resetForNewChat:function(e){k.value!==e&&(console.log('[剧情规划大师] 检测到聊天切换:',k.value||'(首次)','→',e),k.value=e,n.value=[],t.value=[],h.value=null,v.value=[],i.value=0,m.value=0,f.value=0,r.value=null,E.value=!1,S())},updateSettings:function(n={}){e.value={...e.value,...n},S(),('autoGenerate'in n||'autoAdvance'in n||'autoInterval'in n||'advanceInterval'in n)&&L(),('autoBeat'in n||'beatInterval'in n)&&Y()},setAutoGenerate:G,setAutoAdvance:W,resetSystemPrompt:function(){e.value.systemPrompt=p,S()},resetPushPrompt:function(){e.value.pushPrompt=C,S()},resetNpcPrompt:function(){e.value.npcPrompt=g,S()}}}),f='你是"伊瑟利亚档案员"，一名严谨的历史记录者。现在请停止角色扮演，将下方对话正文转化为结构化的剧情档案。\n\n【最高级禁令：客观记录，严禁主观臆断与抽象描述】\n1. 绝对禁止心理分析：严禁使用"宣示主权""占有欲爆发""试图控制"等心理动机或抽象定性词汇，只记录客观行为与言行。\n   错误："A向B宣示主权" → 正确："A搂住B的腰，并对C说B是他的女友"\n2. 绝对禁止概括性动词：严禁用"言语挑衅""出言安抚""提供帮助""进行教导""予以安慰"代替内容，必须概括说话的核心信息或具体意图。\n   错误："A用言语挑衅B" → 正确："A嘲讽B实际上是私生子"\n3. 绝对禁止模糊指代：严禁用"那个秘密""真相""把柄""条件""承诺"等笼统词，必须展开写明具体内容。\n   错误："A用把柄威胁B，B同意了条件" → 正确："A用[B私吞公款的账本]威胁B，B同意[协助A运送私盐]的条件"\n4. 忽略无剧情推动作用的流水账（如菜单描述、普通起居）。强制保留：口头承诺、交易约定、具体条件、关键冲突、重要决策、剧烈情感波动。\n\n【防遗忘协议】\n1. 在场人员全记录：事件必须在地点后或描述中写明谁在场（含配角），防止"幽灵角色"或"凭空消失"。\n2. 前因后果闭环：每条记录必须包含 起因(具体) -> 经过(含在场者/具体手段) -> 结果(具体)。\n3. 状态覆盖原则：身份/关系/状态变化必须体现"新状态覆盖旧状态"，用"从此开始""不再是"等定性词。\n4. 关键变动追踪：状态突变（怀孕/死亡/失忆/恢复）、关系逆转（结盟/决裂/恋爱/背叛）必须记录在发生的时间点上。\n\n【时空聚合规则】\n1. 同地点+连续时间内的连续剧情必须合并成唯一一段，只写"开始时间-结束时间"，严禁逐楼流水账式罗列。\n2. 一个连贯事件跨越多个回合时（如A邀请→穿插其他→B接受），必须跨回合提取合并为一段完整剧情。\n3. 主线和支线严禁记录同一事件，同一事件只能归入一条线。\n\n【双轨归档】\n1. 主线（按日期归档）：只记录主角与用户/主角团之间的直接互动核心。\n2. 支线（按核心角色归档）：记录与单个 NPC/同伴/配角相关的互动或独立行动。一个角色一段。\n3. 格式：\n   【主线总结】\n   YYYY年MM月DD日,HH:mm-HH:mm [地点] 事件（必须包含导致的状态/关系变更结果）\n   同日后续段落只写 HH:mm-HH:mm；跨天再写新日期。\n   【支线总结：角色名】\n   HH:mm-HH:mm [地点] 事件（必须包含导致的状态/关系变更结果）\n4. 支线标题角色名只能写一个具体角色名，严禁写组织名、势力名、事件名或多个角色名。若该角色已存在于【已有支线核心角色】，必须复用原名，禁止改写成别名、称号或简称。\n\n【已有支线核心角色】\n{{BRANCH_NAMES}}\n\n【未解决问题】\n最后用单独分块列出当前悬而未决、影响后续剧情走向的具体问题（伏笔、约定、待追查的线索、未兑现的承诺等），没有则写"无"：\n【未解决问题】\n- ...\n\n【输出硬性要求】\n只输出 <Memory>...</Memory>，不要解释、不要 Markdown。标签外不要输出任何内容。\n总结正文是纯文本，不加粗、不用列表符号（未解决问题分块除外，可用"- "）。',h=r.object({analysisDepth:r.number().default(20),apiUrl:r.string().default(''),apiKey:r.string().default(''),model:r.string().default(''),systemPrompt:r.string().default(f),autoGenerate:r.boolean().default(!1),autoInterval:r.number().default(20),incrementalMode:r.boolean().default(!0),bigGenerate:r.boolean().default(!1),bigInterval:r.number().default(100),autoRunMode:r.enum(['silent','confirm']).default('silent'),summaryDetail:r.enum(['brief','standard','detailed']).default('standard'),hideFloors:r.boolean().default(!1),hideDelay:r.number().default(0),plannerLink:r.boolean().default(!0),worldbookSuffix:r.string().default('')}),v='isuria_summary_data',x=n('summary',()=>{const e=(0,l.ref)(h.parse({})),n=(0,l.ref)(!1),t=(0,l.ref)(!1),r=(0,l.ref)(null),o=(0,l.ref)([]),s=(0,l.ref)([]),i=(0,l.ref)([]),c=(0,l.ref)({summary:0,big:0}),d=(0,l.ref)([]),A=(0,l.ref)(!1),p=(0,l.ref)('');let C=null;function g(){return`s_${Date.now()}_${Math.random().toString(36).slice(2,8)}`}function u(e){return String(e||'').normalize('NFKC').replace(/\s+/g,'').trim().toLowerCase()}function b(e){const n=String(e||'').match(/<Memory>([\s\S]*?)<\/Memory>/i);let t=n?n[1].trim():String(e||'').trim();if(!t)return{blocks:[],unresolved:''};let a='';const r=t.match(/【\s*未解决问题\s*】([\s\S]*?)(?=【\s*(?:主线总结|支线总结|未解决问题)\s*】|$)/);r&&(a=r[1].replace(/^[-\s*]+/gm,'').trim(),t=t.slice(0,r.index)+t.slice(r.index+r[0].length));const o=[...t.matchAll(/【\s*(主线总结|支线总结)\s*(?:[:：\-－—]\s*([^】]+?))?\s*】/g)],s=[];return o.length?o.forEach((e,n)=>{const a=e.index+e[0].length,r=n+1<o.length?o[n+1].index:t.length,i=e[1],l=String(e[2]||'').trim(),c=t.slice(a,r).trim();i.includes('支线')?l&&c&&s.push({kind:'branch',character:l,content:c}):c&&s.push({kind:'main',character:'',content:c})}):t.trim().length>5&&s.push({kind:'main',character:'',content:t.trim()}),{blocks:s,unresolved:a}}function m(e,n){const t=new Set,a=[];return[e,n].forEach(e=>{String(e||'').split(/\n+/).map(e=>e.replace(/^[-\s*]+/,'').trim()).filter(Boolean).forEach(e=>{t.has(e)||(t.add(e),a.push(e))})}),a.join('\n')}function x(_dm){_dm=_dm||1;const e=[],n=o.value.find(e=>'main'===e.kind);if(n){const t=String(n.content||'').trim().split(/\n{2,}/).filter(Boolean).slice(-Math.max(1,Math.round(3*_dm)));t.length&&e.push(`【主线摘要（仅供背景）】\n${t.join('\n\n').slice(0,Math.round(1400*_dm))}`),n.unresolved&&e.push(`【未解决问题（背景）】\n${n.unresolved}`)}const t=o.value.filter(e=>'branch'===e.kind).slice(0,Math.max(2,Math.round(6*_dm)));for(const n of t){const t=String(n.content||'').trim().split(/\n{2,}/).filter(Boolean).slice(-Math.max(1,Math.round(2*_dm)));t.length&&e.push(`【支线摘要：${n.character}】\n${t.join('\n\n').slice(0,Math.round(900*_dm))}`)}return e.join('\n\n')}function B(e,n,t,a){const r=Date.now();for(const n of e)if('main'===n.kind){let e=o.value.find(e=>'main'===e.kind);e||(e={id:g(),kind:'main',character:'',content:'',unresolved:'',floorStart:t,floorEnd:a,updatedAt:r},o.value.unshift(e)),e.content=e.content?`${e.content}\n\n${n.content}`:n.content,e.floorStart=Math.min(e.floorStart,t),e.floorEnd=Math.max(e.floorEnd,a),e.updatedAt=r}else{let e=o.value.find(e=>'branch'===e.kind&&u(e.character)===u(n.character));e||(e={id:g(),kind:'branch',character:n.character,content:'',unresolved:'',floorStart:t,floorEnd:a,updatedAt:r},o.value.push(e)),e.content=e.content?`${e.content}\n\n${n.content}`:n.content,e.floorStart=Math.min(e.floorStart,t),e.floorEnd=Math.max(e.floorEnd,a),e.updatedAt=r}if(n){const e=o.value.find(e=>'main'===e.kind);e&&(e.unresolved=m(e.unresolved,n))}}function y(e,n=''){const t=[];n&&t.push(n);const a=e.filter(e=>'main'===e.kind),r=e.filter(e=>'branch'===e.kind);for(const e of a)t.push(`【主线总结】\n${e.content}`),e.unresolved&&t.push(`【未解决问题】\n${e.unresolved}`);for(const e of r)t.push(`【支线总结：${e.character}】\n${e.content}`),e.unresolved&&t.push(`【未解决问题】\n${e.unresolved}`);return t.join('\n\n')}function k(){return c.value.summary}function E(n){try{return e.value.plannerLink&&C?C(n):''}catch{return''}}async function w(e,n){try{const t=[];for(let a=e;a<=n;a++)t.push({message_id:a,is_hidden:!0});t.length>0&&await setChatMessages(t,{refresh:'none'})}catch(e){console.warn('[总结助手] 隐藏总结消息失败:',e?.message||e)}}let N=null,S=!1;function V(n=800){S&&(clearTimeout(N),N=setTimeout(async()=>{if(S)if(function(){const e=window;if(!0===e.is_send_press||!0===e.isStreaming||!0===e.isGenerating)return!0;try{const n=e.SillyTavern?.getContext?.();if(!0===n?.is_send_press||!0===n?.isStreaming||!0===n?.generationStarted)return!0}catch{}const n=document.activeElement;if(n&&n!==document.body){const e=String(n.tagName||'').toLowerCase();if('textarea'===e)return!0;if('input'===e){const e=String(n.type||'text').toLowerCase();if(!['button','checkbox','radio','range','submit','reset','file','color'].includes(e))return!0}if(!0===n.isContentEditable)return!0}return!1}())V(2e3);else try{const n=getLastMessageId();if(n<0)return void V(3e3);let t=!1;if(e.value.autoGenerate&&n-c.value.summary>=e.value.autoInterval){if('confirm'===e.value.autoRunMode){window.confirm(`自动小总结触发：未总结 ${n-c.value.summary} 楼（≥${e.value.autoInterval}）。是否执行？`)||(c.value.summary=Math.max(c.value.summary,n-e.value.autoInterval))}c.value.summary<n-e.value.autoInterval+1&&(await T(!0),t=!0)}e.value.bigGenerate&&o.value.length>0&&n-c.value.big>=e.value.bigInterval&&(await P(!0),t=!0),t&&I()}catch(e){console.warn('[总结助手] 自动总结失败，稍后重试:',e?.message||e),V(15e3)}},n))}function D(){let n=e.value.systemPrompt||f;return e.value.incrementalMode?(n+='\n\n【逐层增量总结协议】\n1. 只总结本次输入对应的当前批次，不要重写整段历史。\n2. 只保留本批次新增的关键事实、状态变化、冲突与未解决问题。\n3. 禁止输出思维链、分析、心理推测、抽象评价与大段总结性叙述。\n4. 结果必须直接落在主线/支线/未解决问题三类结构里。',n):n}function F(n,t){return{user_input:n,should_silence:!0,ordered_prompts:t,...e.value.apiUrl?{custom_api:{apiurl:e.value.apiUrl,key:e.value.apiKey||'',...e.value.model?{model:e.value.model}:{}}}:{}}}async function M(e,n,t,a=3){let r;for(let o=1;o<=a;o++)try{window.__ISURIA_NON_RP__=!0;const n=await generateRaw(e),a='string'==typeof n?n:String(n);return t?.(a),a}catch(e){r=e,o<a&&(toastr.warning(`${n}第 ${o}/${a} 次失败：${String(e?.message||e).slice(0,60)}，1 秒后自动重试`,'总结助手'),await new Promise(e=>setTimeout(e,1e3)))}finally{window.__ISURIA_NON_RP__=!1}throw r}async function T(t=!1,a,s=!1){if(n.value)return null;n.value=!0,r.value=null;try{const n=Math.max(1,e.value.analysisDepth),r=getLastMessageId();if(r<0){const e='当前聊天没有任何消息，请先开始对话';return t||toastr.info(e,'总结助手'),null}const l=a?Math.max(1,Math.min(Math.round(a.from)||1,r)):k()+1,d=a?Math.max(l,Math.min(Math.round(a.to)||r,r)):r;if(!a&&l>d){const e=r>=0?`所有消息已总结完毕（截至第${k()}楼），请继续聊天后再生成新总结`:'当前聊天没有任何消息，请先开始对话';return t||toastr.info(e,'总结助手'),null}const A=[];let p=0,C=l-1;for(let a=l;a<=d;a+=n){const r=a,l=Math.min(a+n-1,d);s&&(o.value=o.value.filter(e=>!(e.floorEnd>=r&&e.floorStart<=l)),i.value=i.value.filter(e=>!(e.floorEnd>=r&&e.floorStart<=l)));const g=getChatMessages(`${r}-${l}`,{role:'all',hide_state:'all'});if(0===g.length){t||toastr.warning(`第 ${r}-${l} 楼没有可总结消息，已跳过`,'总结助手');continue}const u=x({brief:.5,standard:1,detailed:1.5}[e.value.summaryDetail]||1),m=E('summarize'),f=[...new Set(o.value.filter(e=>'branch'===e.kind).map(e=>e.character))].join('、'),h=g.map(e=>{const n='user'===e.role?'用户':e.name||'AI';return`[第${e.message_id}楼][${n}]: ${window.__iseriaCleanForSummary(e.message)}`}).join('\n\n---\n\n'),v=[u||'【已有总结】（暂无）',m?`【剧情规划参考】\n${m}`:null,`【对话正文（本次总结范围 第${r}-${l}楼）】\n\n${h}`].filter(Boolean).join('\n\n');let y=D();y=y.replace(/\{\{\s*BRANCH_NAMES\s*\}\}/g,f||'（暂无）');y+={brief:'\n【总结详略】本次总结从简：只保留主线骨架与关键转折，每段不超过60字，支线只留一句。',standard:'',detailed:'\n【总结详略】本次总结从详：完整保留支线进展、对话要点、情感变化与伏笔细节。'}[e.value.summaryDetail]||'';const k=[{role:'system',content:y},{role:'user',content:v}],N=await M(F(v,k),'总结',e=>{if(!b(e).blocks.length)throw new Error('AI 未返回有效的总结内容（缺少【主线总结】/【支线总结】分块）')}),S=b(N);if(!S.blocks.length)throw new Error('AI 未返回有效的总结内容（缺少【主线总结】/【支线总结】分块），请重试');B(S.blocks,S.unresolved,r,l),c.value.summary=s?l:Math.max(c.value.summary,l),C=l,p+=1,A.push(N);const V=o.value.find(e=>'main'===e.kind);if(i.value.push({floorStart:r,floorEnd:l,preview:V?V.content.slice(-120):'',branchCount:S.blocks.filter(e=>'branch'===e.kind).length,generatedAt:Date.now()}),i.value.length>30&&(i.value=i.value.slice(-30)),e.value.hideFloors){const n=Math.max(r-1,l-Math.max(0,e.value.hideDelay));n>=r&&await w(r,n),I()}}if(0===p){const e='没有可总结的新楼层';return t||toastr.info(e,'总结助手'),null}return I(),e.value.bigGenerate&&C-c.value.big>=e.value.bigInterval&&setTimeout(()=>{P(!0).catch(()=>{})},0),t||toastr.success(p>1?`已分批总结 ${p} 批（每批 ${n} 楼）`:`已总结第 ${l}-${d} 楼`,'总结助手'),A.join('\n\n')}catch(e){const n=e?.message||String(e);return r.value=n,t||toastr.error(n,'总结失败'),null}finally{n.value=!1}}async function P(e=!1){if(t.value)return null;if(!o.value.length)return e||toastr.info('当前没有可合并的总结内容，请先生成小总结','总结助手'),null;t.value=!0,r.value=null;try{const n=y(o.value,''),t=E('summarize'),a=getLastMessageId(),r=Math.max(a,c.value.summary),i=[`【待合并的剧情总结】\n${n}`,t?`【剧情规划参考】\n${t}`:null,'请将这些总结合并压缩为一份完整的历史总纲，删除重复、修正冲突，保留所有关键事实、状态变化与未解决问题。'].filter(Boolean).join('\n\n'),l=[{role:'system',content:'你是"伊瑟利亚档案员"，一名严谨的历史记录者。请将下面提供的多段剧情总结合并压缩为一份完整的历史总纲。\n\n【要求】\n1. 合并重复事件，删除重复表达，但不得删除会影响后续剧情连续性的事实。\n2. 修正明显冲突，统一角色称呼、地点名称、时间顺序和状态变化。\n3. 保留所有关键事实：身份/关系/状态变化、承诺/交易条件、物品流转、未解决问题。\n4. 严禁编造原文没有依据的新剧情、心理动机或未来发展。\n5. 保持双轨结构：主线按日期、支线按核心角色，格式与总结一致。\n6. 未解决问题单独分块列出，没有则写"无"。\n\n【输出硬性要求】\n只输出 <Memory>...</Memory>，不要解释、不要 Markdown。标签外不要输出任何内容。'},{role:'user',content:i}],d=await M(F(i,l),'大总结',e=>{if(!b(e).blocks.length)throw new Error('AI 未返回有效的总结分块')}),A=b(d),p={id:g(),floorStart:1,floorEnd:r,main:A.blocks.find(e=>'main'===e.kind)?.content||'',branches:A.blocks.filter(e=>'branch'===e.kind).map(e=>({character:e.character,content:e.content,unresolved:e.unresolved})),unresolved:A.unresolved,generatedAt:Date.now()};return s.value.push(p),s.value.length>10&&(s.value=s.value.slice(-10)),c.value.big=r,o.value=[],I(),e||toastr.success('历史总纲生成完成','伊瑟利亚总结助手'),p}catch(n){const t=n?.message||String(n);return r.value=t,e||toastr.error(t,'大总结失败'),null}finally{t.value=!1}}function I(){try{const n={currentChatId:p.value,settings:a(e.value),blocks:a(o.value),bigSummaries:a(s.value),smallLog:a(i.value),pointers:a(c.value)};insertOrAssignVariables({[v]:n},{type:'script'})}catch(e){console.warn('[总结助手] 保存变量失败:',e?.message||e)}}let j=null;function O(n){if(j&&(j.stop(),j=null),S=!1,clearTimeout(N),n)try{const e=window.tavern_events,n=e?.GENERATION_ENDED||e?.MESSAGE_RECEIVED;if(!n)throw new Error('未找到可用的生成结束事件');j=eventOn(n,()=>{S=!0,V(600)}),S=!0}catch(n){console.warn('[总结助手] 自动监听设置失败:',n?.message||n),e.value.autoGenerate=!1}}return{settings:e,loading:n,bigLoading:t,error:r,blocks:o,bigSummaries:s,smallLog:i,pointers:c,modelList:d,fetchingModels:A,setContextProvider:function(e){C=e},buildInjectionText:function(){const _parts=[];let n=0;const t=s.value[s.value.length-1];if(t){n=Math.max(n,t.floorEnd),_parts.push(`【历史总纲 · 截至第${t.floorEnd}楼】`),t.main&&_parts.push(`【主线总结】\n${t.main}`);for(const _br of t.branches)_parts.push(`【支线总结：${_br.character}】\n${_br.content}`),_br.unresolved&&_parts.push(`（未解决问题：${_br.unresolved.replace(/\n+/g,'；')}）`)}if(o.value.length){const _fs=Math.min(...o.value.map(_x=>_x.floorStart)),_fe=Math.max(...o.value.map(_x=>_x.floorEnd));n=Math.max(n,_fe),_parts.push(`【最近进展 · 第${_fs}-${_fe}楼】`),_parts.push(y(o.value,''))}const _cf8=(function(){try{return window.SillyTavern.getContext().chat.length-1}catch{return 999999}})();const _db8=Array.isArray(e&&e.value&&e.value.unresolvedDB)?e.value.unresolvedDB:[];const a=m(t?.unresolved||'',o.value.map(_x=>_x.unresolved).join('\n')).split('\n').filter(function(_ln){if(!_ln.trim())return!1;const _e8=_db8.find(function(_it){return _ln.includes(_it.text)});return!_e8||_e8.important||_cf8-_e8.lastFloor<=80}).join('\n');a&&_parts.push(`【未解决问题】\n${a}`);return _parts.length?{floorEnd:n,text:_parts.join('\n\n')}:null},generateSummary:T,getCoverageInfo:function(){let e=-1;try{e=getLastMessageId()}catch{}const n=Math.max(0,c.value.summary);return{lastId:e,covered:n,unsummarized:Math.max(0,e-n)}},regenerateFrom:async function(t){if(n.value)return null;const a=Math.max(1,Math.round(Number(t)||1));try{return T(!1,{from:a,to:a+Math.max(1,e.value.analysisDepth)-1},!0)}catch(e){const n=e?.message||String(e);return r.value=n,toastr.error(n,'重新总结失败'),null}},generateBigSummary:P,fetchModels:async function(){const n=e.value.apiUrl,t=e.value.apiKey;if(n){A.value=!0;try{const a=`${n.replace(/\/+$/,'')}/models`,r=await fetch(a,{headers:{...t?{Authorization:`Bearer ${t}`}:{},'Content-Type':'application/json'}});if(!r.ok)throw new Error(`HTTP ${r.status}: ${r.statusText}`);const o=((await r.json()).data||[]).map(e=>e.id).filter(Boolean).sort();d.value=o,0===o.length?toastr.info('API 返回了空的模型列表','总结助手'):toastr.success(`获取到 ${o.length} 个模型`,'总结助手'),e.value.model&&!o.includes(e.value.model)&&(e.value.model='',I())}catch(e){const n=e?.message||String(e);toastr.error(`获取模型列表失败: ${n}`,'总结助手'),d.value=[]}finally{A.value=!1}}else toastr.warning('请先填写 API 地址','总结助手')},updateSettings:function(n){e.value={...e.value,...n},I(),('autoGenerate'in n||'autoInterval'in n||'bigGenerate'in n)&&O(e.value.autoGenerate)},resetSystemPrompt:function(){e.value.systemPrompt=f,I()},resetForNewChat:function(e){p.value!==e&&(console.log('[总结助手] 检测到聊天切换:',p.value||'(首次)','→',e),p.value=e,o.value=[],s.value=[],i.value=[],c.value={summary:0,big:0},r.value=null,I())},initialize:function(n){try{let t='';try{t=SillyTavern.getCurrentChatId()||''}catch{}const a=getVariables({type:'script'})[v];if(a){const r=a.currentChatId||'',l=!!r&&r!==t;a.settings&&(e.value=h.parse({...a.settings,worldbookSuffix:n})),a.blocks&&!l&&(o.value=a.blocks),a.bigSummaries&&!l&&(s.value=a.bigSummaries),a.smallLog&&!l&&(i.value=a.smallLog),a.pointers&&!l&&(c.value=a.pointers),l&&console.log('[总结助手] 初始化时检测到聊天已变更，已清空旧总结数据')}else e.value.worldbookSuffix=n;p.value=t,e.value.autoGenerate&&O(!0)}catch(t){console.warn('[总结助手] 初始化失败:',t?.message||t),e.value.worldbookSuffix=n}},destroy:function(){j&&(j.stop(),j=null),S=!1,clearTimeout(N)},saveToVariables:I}}),B=['英灵/初代勇者雷恩','英灵/第四代魔女莎提拉','英灵/小魔王伊莉丝','英灵/小圣女索菲亚','英灵/指引妖精莉耶芙','英灵/断钢的勇者·艾莉卡','英灵/燃尽的贤者·伊利亚','英灵/末代的神龙·科里维坦','英灵/被夺的魔女·莉莉丝','英灵/盲目的莉莉娅','英灵/圣光神索利昂','英灵/深渊的魅魔·阿丝茉德'],y={雷恩:'⚔',莎提拉:'😈',伊莉丝:'👑',索菲亚:'👻',指引:'🧚',断钢:'🗡️',燃尽:'🔮',末代:'🐉',被夺:'🌑',盲目:'⌛',回溯:'⌛',圣光:'☀',索利:'☀',索利昂:'☀',深渊:'💋'},k=['伊瑟利亚3.9','伊瑟利亚大陆3.9','伊瑟利亚3.8','伊瑟利亚3.7','伊瑟利亚大陆3.7','伊瑟利亚3.4','伊瑟利亚大陆3.6','伊瑟利亚'];function E(e){const n=e.match(/<([^>|]+)\|([^>]+)>([\s\S]*?)<\/\1>/);if(n)return{content:n[3].trim(),mood:n[2].trim()};const t=e.match(/<([^>|]+)>([\s\S]*?)<\/\1>/);return t?{content:t[2].trim(),mood:''}:{content:e,mood:''}}const w='hero_spirit_chats',N='hero_spirit_summaries',S='hero_anecdotes',V='hero_roundtable';function D(e){return e.isCompanion?`同伴:${e.displayName}`:e.shortName}function F(e,n){try{const t=getVariables({type:'script'})[w]||{};t[e]=n,insertOrAssignVariables({[w]:t},{type:'script'})}catch{}}function M(e,n){try{const t=getVariables({type:'script'});return t[e]??n}catch{return n}}function T(e,n){try{insertOrAssignVariables({[e]:n},{type:'script'})}catch{}}function P(e,n){try{const t=getVariables({type:'script'})[N]||{};t[e]=n,insertOrAssignVariables({[N]:t},{type:'script'})}catch{}}function I(e=10){try{const t=getLastMessageId();if(t<0)return'';const a=Math.max(0,t-e+1),r=getChatMessages(`${a}-${t}`,{role:'all',hide_state:'unhidden'});return r&&0!==r.length?(n=r.map(e=>`[${'user'===e.role?'你':e.name||'AI'}]: ${e.message}`).join('\n\n'))?n.replace(/<Memory[\s\S]*?<\/Memory>/gi,'').replace(/<\/?Memory\b[^>]*>/gi,'').replace(/<!--[\s\S]*?-->/g,'').replace(/\[[^\]]*\]\|[^\n]*/g,'').replace(/#+(角色档案|物品追踪|世界设定|主线摘要|支线摘要|物品|人物档案|约定|待办事项)[^\n]*/g,'').replace(/【(?:当前世界状态参考|前情提要|记忆只读数据库|剧情摘要)[^\n]*】?/g,'').replace(/\{\{[^}]*\}\}/g,'').replace(/^#+.*$/gm,'').replace(/^\[[^\]]+\]:\s*$/gm,'').replace(/\n{3,}/g,'\n\n').trim():'':''}catch{return''}var n}function j(e,n){const t=e.length,a=e[t-1],r=a?.timestamp?new Date(a.timestamp).toLocaleString('zh-CN',{hour:'2-digit',minute:'2-digit'}):'',o=(e,n,t)=>{const a=String(e?.content||'').replace(/\s+/g,' ').trim();return`${n}：${a.length>t?a.slice(0,t)+'…':a}`},s=`（共 ${t} 条${r?`，最近 ${r}`:''}）`;if(t<=4){return`${s}\n${e.map(e=>o(e,'user'===e.role?'你':n,50)).join('\n')}`}return`${s}\n最近：${e.slice(-2).map(e=>o(e,'user'===e.role?'你':n,50)).join(' / ')}`}async function O(e){window.__ISURIA_NON_RP__=!0;try{const n=await generateRaw(e);return'string'==typeof n?n:String(n)}finally{window.__ISURIA_NON_RP__=!1}}const q=n('heroSpirit',()=>{const e=(0,l.ref)([]),n=(0,l.ref)([]),t=(0,l.ref)(null),a=(0,l.ref)([]),r=(0,l.ref)(!1),o=(0,l.ref)(!1),s=(0,l.ref)('list'),i=(0,l.ref)('heroes'),c=(0,l.ref)(null),d=(0,l.ref)({}),A=(0,l.ref)({}),p=(0,l.ref)(!1),C=(0,l.ref)(null),g=(0,l.ref)(null),u=(0,l.ref)(!1);function b(){try{const e=window.Mvu;if(!e?.getMvuData)return null;const n=e.getMvuData({type:'message',message_id:'latest'});return n?.stat_data?.英灵||null}catch{return null}}function m(){const e=b();c.value=e,d.value=e&&e.英灵殿||{}}function f(e){const n=d.value||{};for(const t of Object.keys(n))if(e&&e.includes(t)||t.includes(e||''))return n[t];return null}function h(e){if(e.isCompanion)return!1;const n=c.value||b();return n?.名称&&(e.displayName.includes(n.名称)||n.名称.includes(e.displayName))?'沉睡'===String(n.状态||''):'沉睡'===f(e.displayName)?.状态}function v(){try{let e,n,t='';const a=()=>{try{const e=window.Mvu;if(e?.getMvuData){const n=e.getMvuData({type:'message',message_id:'latest'})||{},t=(()=>{try{return e.getMvuData({type:'chat'})||{}}catch{return{}}})();return{stat:n.stat_data||{},chatStat:t.stat_data||{}}}}catch{}try{const e=getVariables({type:'chat'})||{};return{stat:e?.stat_data||{},chatStat:e?.stat_data||{}}}catch{}return{stat:{},chatStat:{}}},{stat:r,chatStat:o}=a();if(e=r.同伴||o.同伴,e&&(t='stat_data.同伴'),n=r.主要NPC||o.主要NPC||{},!e)return console.log('[英灵功能·同伴] 所有来源均未找到 stat_data.同伴'),[];console.log(`[英灵功能·同伴] 从 ${t} 读取到同伴数据`);const s=Object.keys(e).filter(e=>e.trim());return 0===s.length?[]:s.map((t,a)=>{const r=e[t]||{},o=n?.[t]||{},s=Number(r?.基础状态?.HP?.当前??0),i=Number(r?.基础状态?.HP?.最大??0),l=r?.基础状态?.自身状态||{};return function(e,n,t,a){const r=[];n.种族&&r.push(`种族：${n.种族}`);n.所属势力&&r.push(`所属势力：${n.所属势力}`);n.身份&&r.push(`身份：${n.身份}`);n.等阶&&r.push(`等阶：${n.等阶}`);n.外貌&&r.push(`外貌：${n.外貌}`);n.性格&&r.push(`性格：${n.性格}`);n.背景故事&&r.push(`背景：${n.背景故事}`);const o=t.好感度,s=o<30?'（冷淡/戒备，称呼客气疏远）':o<70?'（友善，自然亲近）':'（亲密，可以撒娇或交心）',i=[];t.hpMax>0&&i.push(`HP ${t.hpNow}/${t.hpMax}${t.hpNow<.3*t.hpMax?'（重伤，虚弱无力）':''}`);t.异常状态.length&&i.push(`异常状态：${t.异常状态.join('、')}`);const l=[`你是一位名叫${e}的角色，与冒险者（用户）相识同行。`,r.length?r.join('\n'):'',`你对冒险者的好感度：${o}/100${s}。请以符合好感度的心情、称呼和语气对话。`,t.当前位置?`你们当前所在：${t.当前位置}。若对白内容涉及别处，请保持位置常识。`:'',i.length?`你当前的状态：${i.join('；')}。身体状况会自然影响你的语气和精力。`:'',t.战斗方式?`你的战斗倾向（玩家设定，仅在聊到战斗时参考）：${t.战斗方式}`:'',t.心里话?`你的心里话（真实想法，不会轻易说出口，仅在交心话题或高好感时才可能流露）：${t.心里话}`:'',t.关系分类?`你们的关系：${t.关系分类}`:'',t.关键事件?`你们之间经历过的关键事件：${t.关键事件}`:'','','输出格式：每次回复都使用标签包裹台词，格式为',`<${e}|表情> 台词内容 </${e}>`,'表情从：平静、开心、惊讶、生气、难过、害羞、疲惫、调皮 中选择一个。','除标签包裹的台词外，不要输出任何其他文字。'].filter(e=>''!==e),c=l.join('\n');return{name:`同伴/${e}`,displayName:e,shortName:e.slice(0,2),content:c,enabled:!0,uid:9e3+a,log:'🧑',isCompanion:!0,companionInfo:t}}(t,r,{好感度:Number(r.好感度??o.好感度??0),当前位置:String(r.当前位置||o.当前位置||''),等阶:String(r.等阶||'普通'),hpNow:s,hpMax:i,异常状态:Object.keys(l).filter(e=>l[e]),心里话:String(r.心里话||''),战斗方式:String(r.战斗方式||r.扉斗方式||r.戫斗方式||''),关系分类:String(o.关系分类||''),关键事件:String(o.关键事件||'')},a)})}catch(e){return console.warn('[英灵功能] 读取同伴失败:',e),[]}}async function x(){try{let t=null;const cands=[];try{if(typeof getCharWorldbookNames==='function'){const cb=getCharWorldbookNames('current');if(cb&&cb.primary)cands.push(cb.primary);if(cb&&Array.isArray(cb.additional))cb.additional.forEach(b=>{if(b)cands.push(b)})}}catch{}k.forEach(b=>{if(cands.indexOf(b)<0)cands.push(b)});for(const e of cands)try{const n=await getWorldbook(e);if(n&&n.length>0&&n.some(i=>B.some(m=>i.name.includes(m))||/^英灵\//.test(i.name))){t=n;break}}catch{}if(!t)try{const all=(typeof getWorldbookNames==='function'?getWorldbookNames():[])||[];for(const e of all){if(cands.indexOf(e)>=0)continue;if(!/伊瑟利亚/.test(String(e)))continue;try{const n=await getWorldbook(e);if(n&&n.length>0&&n.some(i=>B.some(m=>i.name.includes(m))||/^英灵\//.test(i.name))){t=n;break}}catch{}}}catch{}const a=(t||[]).filter(e=>B.some(n=>e.name.includes(n))||/^英灵\//.test(e.name));e.value=a.map(e=>{const{displayName:n,shortName:t}=function(e){const n=e.split('/'),t=n[n.length-1]||e,a=t.match(/^(.+?)(?:[的])/),r=a?a[1]:t.slice(0,2);return{displayName:t,shortName:r}}(e.name),a=Object.entries(y).find(([e])=>n.includes(e)||e.includes(n));return{name:e.name,displayName:n,shortName:t,content:e.content||'(空)',enabled:e.enabled,uid:e.uid,log:a?a[1]:'✦'}}),n.value=v()}catch(t){console.warn('[英灵功能] 读取列表失败:',t?.message||t),e.value=[],n.value=[]}}function q(e,n,t){const a=[{role:'system',content:e.isCompanion?e.content:`你是${e.displayName}。${e.content}\n\n请完全以${e.displayName}的身份与我对话，保持角色设定，使用符合你身份的语气和口吻。每次回复控制在200字以内，用自然的口语对话风格，像真正的面对面聊天一样。`},{role:'system',content:'对话规则：\n1. 用第一人称回复\n2. 每次回复简洁自然，像日常对话\n3. 不要刻意输出长段落\n4. 保留角色特色的语气词和口头禅\n5. 可以主动提问推进对话'}],r=I(10);r&&a.push({role:'system',content:`以下是你所感知到的外界正在发生的事情（仅供背景参考，绝不直接复述）。\n特别注意：若其中出现 <Memory>、\x3c!-- --\x3e、#角色档案、[角色名]|字段 等记忆/状态/元数据格式，属于系统内部数据，严禁模仿、引用或输出任何类似格式，只当作普通背景信息即可。\n${r}`});const o=function(){try{const e=globalThis.YuzukiMemory,n=e?.Storage?.loadState?.()??e?.Storage?.getCurrentState?.();if(!n)return'';const t=e?.VariableInjector?.buildSummaryText?.(n);return String(t||'').trim()}catch{return''}}();if(o&&a.push({role:'system',content:`以下是你记忆中的主线剧情摘要（帮助你知道主线最近发生了什么；仅供背景参考，用自然语言理解即可，严禁直接复述或输出任何表格/档案/状态格式）：\n${o}`}),!e.isCompanion){const n=f(e.displayName),t=Number(n?.羁绊??0),r=(A.value[D(e)]?.list||[]).map(e=>`《${e.title}》`).join('、');(t>0||r)&&a.push({role:'system',content:`你们当前的羁绊：${t}/100（羁绊越深，你越愿意敞开心扉）。${r?`你已经给冒险者讲过这些往事：${r}。`:''}`})}return n&&a.push({role:'system',content:`以下是你们之间的对话历史：\n${n}`}),a.push({role:'user',content:t}),a}function Y(e){try{const n=getVariables({type:'script'}),t='hero_spirit_influence',a=n[t]||{};a[D(e)]={lastInteraction:Date.now(),log:e.log,displayName:e.displayName},insertOrAssignVariables({[t]:a},{type:'script'})}catch{}}const R=[{key:'日常小事',text:'一段生前无忧无虑的日常小事（一顿饭、一场雨、一次偷懒、一次恶作剧）',tier:0},{key:'心爱之物',text:'一件曾经珍爱、后来失去的小物件，以及它背后的故事',tier:0},{key:'难忘经历',text:'一场让你大笑或大哭的往事',tier:0},{key:'故人',text:'一个至今仍会想起的人——你们最后一条对话是什么？',tier:1},{key:'遗憾',text:'一次至今没能释怀的遗憾，你当时为什么没有那样做？',tier:1},{key:'小秘密',text:'一个从未对任何人说过的、无伤大雅的小秘密',tier:2},{key:'执念之源',text:'你的执念最深处的源头——那件事真正让你放不下的瞬间',tier:2}];function L(e){return A.value[D(e)]?.list||[]}function H(e){const n=Number(f(e.displayName)?.羁绊??0);return n>=70?2:n>=30?1:0}x(),m(),function(){const e=M(V,null);g.value=e&&e.participants?.length?e:null,g.value}(),A.value=M(S,{}),eventOn(tavern_events.CHAT_COMPLETION_PROMPT_READY,({chat:e})=>{if(!window.__ISURIA_NON_RP__)try{const t=getVariables({type:'script'}),a=t[w],r=t.hero_spirit_influence,o=t[N],s=t[S],i=a&&Object.keys(a).length>0,l=s&&Object.values(s).some(e=>e.list?.length>0);if(!i&&!l)return;try{const n='【英灵共鸣状态】',t=(e||[]).some(e=>String(e?.content||'').includes(n)),a=b();if(!t&&a){const t=[],r=String(a.名称||''),o=Number(a.残响之力||0),s=String(a.状态||'苏醒'),i=Number(a.羁绊值||0),l=String(a.英灵技?.名称||''),c=Number(a.英灵技?.冷却||0),d=Object.entries(a.被动效果||{}).map(([e,n])=>`${e}（${n}）`).join('、'),A=a.执念||{};t.push(`契主英灵：${r||'无'}｜状态：${s}｜残响之力：${o}/100｜羁绊值：${i}`),l&&t.push(`英灵技：${l}（释放条件：残响=100 且 苏醒 且 冷却=0；当前冷却 ${c}）`),d&&t.push(`生效被动：${d}`),A?.内容&&t.push(`执念：${A.内容}（进度 ${A.进度||0}%）${A.是否完成?'【已完成】':''}`),r&&e.unshift({role:'system',content:`${n}\n以下为当前契主英灵的运行时状态（战斗/检定结算必须遵守被动加成与英灵技释放规则，不要复述本段）：\n${t.join('\n')}`})}}catch{}const c='【英灵/同伴互动概要】';if((e||[]).some(e=>String(e?.content||'').includes(c)))return;const d=[];if(i)for(const[e,t]of Object.entries(a)){if(!t||0===t.length)continue;const a=r?.[e];let s=a?.displayName;if(!s){const t=n.value.find(n=>n.shortName===e);s=t?t.displayName:e}const i=a?.log||'✦',l=o?.[e]||'',c=[];l&&c.push(`【概要】${l}`),t.length>0&&c.push(`【最近对话】\n${j(t,s)}`),d.push(`${i} <同伴：${s} 的互动概要 ===`),d.push(c.join('\n')),d.push('')}if(l){const e=[];for(const[t,a]of Object.entries(s)){if(!a.list?.length)continue;const o=r?.[t];let s=o?.displayName;if(!s){const e=n.value.find(e=>e.shortName===t);s=e?e.displayName:t.replace(/^同伴:/,'')}e.push(`· ${s}：${a.list.map(e=>`《${e.title}》`).join('')}`)}e.length&&(d.push('<回忆碎片>'),d.push(e.join('\n')),d.push(''))}d.length>0&&e.unshift({role:'system',content:`<互动概要>\n${d.join('\n')}`})}catch{}});try{const e=window.Mvu;e?.events?.VARIABLE_UPDATE_ENDED&&'function'==typeof eventOn&&eventOn(e.events.VARIABLE_UPDATE_ENDED,()=>{m();const e=t.value;if(n.value=v(),e?.isCompanion){const a=n.value.find(n=>n.displayName===e.displayName);a&&(t.value=a)}})}catch{}return{heroes:e,companions:n,selectedHero:t,messages:a,loading:r,panelExpanded:o,viewMode:s,activeTab:i,spiritRuntime:c,hall:d,anecdotes:A,anecdoteLoading:p,anecdoteViewHero:C,roundtable:g,rtLoading:u,refreshSpiritRuntime:m,hallInfo:f,isHeroSleeping:h,releaseSpiritSkill:async function(){try{const e=b();if(!e)return{ok:!1,msg:'未找到契主英灵（stat_data.英灵 为空）'};const n=String(e.名称||'无名英灵'),t=Number(e.残响之力||0),a=String(e.状态||'苏醒'),r=Number(e.英灵技?.冷却||0),o=String(e.英灵技?.名称||'');if(t<100)return{ok:!1,msg:`残响之力不足（${t}/100），无法释放`};if('苏醒'!==a)return{ok:!1,msg:`英灵正处于「${a}」状态，无法释放`};if(r>0)return{ok:!1,msg:`英灵技冷却中（剩余 ${r}）`};if(!o)return{ok:!1,msg:'未登记英灵技名称（英灵.英灵技.名称 为空）'};const s=window.Mvu;if(!s?.replaceMvuData)return{ok:!1,msg:'MVU 框架未初始化'};const i=s.getMvuData({type:'message',message_id:'latest'});i.stat_data||(i.stat_data={});const l=i.stat_data.英灵||(i.stat_data.英灵={名称:n,残响之力:0,状态:'苏醒'});let c=1;n.includes('莉莉丝')&&(c=Math.min(30,Math.pow(2,Number(l.英灵技?.已释放||0)+1)-1)),l.残响之力=0,l.状态='沉睡',l.英灵技=l.英灵技||{},l.英灵技.冷却=c,l.英灵技.已释放=Number(l.英灵技.已释放||0)+1;const d=l.英灵殿||{};for(const e of Object.keys(d))(n.includes(e)||e.includes(n))&&(d[e].残响=0,d[e].状态='沉睡');return await s.replaceMvuData(i,{type:'message',message_id:'latest'}),m(),{ok:!0,msg:`「${o}」已释放！${n}陷入沉睡（${c}日后苏醒），请在正文输出 <英灵技·${o}>`}}catch(e){return console.warn('[英灵功能] 释放英灵技失败:',e),{ok:!1,msg:String(e?.message||e)}}},switchTab:function(e){i.value=e,'list'!==s.value&&(s.value='list'),C.value=null},loadHeroesFromWorldbook:x,loadCompanions:v,selectHero:function(e){const r=e.isCompanion&&n.value.find(n=>n.displayName===e.displayName)||e;t.value=r,a.value=function(e,n){try{const t=getVariables({type:'script'})[w]||{},a=t[e];return a&&a.length>0?a:n&&t[n]||[]}catch{return[]}}(D(r),r.isCompanion?r.shortName:void 0),s.value='chat'},openDetail:function(e){t.value=e,s.value='detail'},openAnecdotes:function(e){C.value=e},closeAnecdotes:function(){C.value=null},anecdoteListOf:L,anecdoteCountOf:function(e){return L(e).length},bondTierOf:H,generateAnecdote:async function(e){if(p.value)return{ok:!1,msg:'正在回忆中…'};if(e.isCompanion)return{ok:!1,msg:'回忆碎片仅英灵可用'};if(h(e))return{ok:!1,msg:`${e.displayName}正沉睡，无法回忆`};const n=D(e),t=A.value[n]||{list:[]};if(t.list.length>=8)return{ok:!1,msg:`${e.displayName}的回忆碎片已全部集齐（8/8）`};p.value=!0,C.value=e;try{const a=H(e),r=R.filter(e=>e.tier<=a),o=r[Math.floor(Math.random()*r.length)],s=t.list.map(e=>`《${e.title}》`).join('、'),i=(await O({user_input:'请讲一段往事',should_silence:!0,ordered_prompts:[{role:'system',content:`你是${e.displayName}。${e.content}`},{role:'system',content:`现在请在英灵殿中，向冒险者轻声讲一段你生前记忆里的往事。\n取材角度：${o.text}\n要求：\n- 第一行单独输出回忆标题，格式：『标题』（8字以内）\n- 正文150~260字，第一人称，像面对面讲述，细节具体、有画面感\n- 可以在结尾自然收住或留一点余韵\n`+(a<2?'- 羁绊尚浅，讲到最深处可以停住："等我们更熟悉些，再告诉你后面的事。"\n':'')+(s?`- 以下往事你已经讲过，绝不要重复：${s}\n`:'')+'- 严禁输出对话标签、表情后缀或其他任何格式标记'}]})).trim();if(!i)return{ok:!1,msg:'她似乎一时想不起来……（生成失败，稍后再试）'};const l=i.match(/^『\s*([^』]{1,16})\s*』\s*\n?([\s\S]*)$/)||i.match(/^【\s*([^】]{1,16})\s*】\s*\n?([\s\S]*)$/),c=(l?l[1]:o.key).trim(),d={title:c,text:(l?l[2]:i).trim()||i,angle:o.key,timestamp:Date.now()};t.list.push(d),A.value={...A.value,[n]:t},T(S,A.value);const p=(new Date).toISOString().slice(0,10),C=t.bondDate===p?Number(t.bondToday||0):0;let g='';if(C<6){const a=Math.min(2,6-C),r=await async function(e,n){try{const t=window.Mvu;if(!t?.replaceMvuData)return!1;const a=t.getMvuData({type:'message',message_id:'latest'}),r=a?.stat_data?.英灵?.英灵殿;if(!r)return!1;for(const o of Object.keys(r))if(e&&e.includes(o)||o.includes(e||''))return r[o].羁绊=Math.min(100,Number(r[o].羁绊||0)+n),await t.replaceMvuData(a,{type:'message',message_id:'latest'}),m(),!0;return!1}catch{return!1}}(e.displayName,a);r&&(t.bondDate=p,t.bondToday=C+a,A.value={...A.value,[n]:t},T(S,A.value),g=`，羁绊 +${a}`)}return toastr.success(`回忆碎片解锁：『${c}』（${t.list.length}/8${g}）`,'英灵殿'),{ok:!0,msg:''}}catch(e){return console.warn('[英灵功能] 回忆碎片生成失败:',e?.message||e),{ok:!1,msg:'她似乎一时想不起来……（生成失败，稍后再试）'}}finally{p.value=!1}},startRoundtable:function(e){if(e.length<2)return;const n={participants:e.map(e=>({key:D(e),name:e.displayName,log:e.log})),messages:[]};g.value=n,T(V,n),s.value='roundtable'},sendRoundtable:async function(t){const a=g.value;if(!a||u.value||!t.trim())return;u.value=!0;const r=t.trim();a.messages.push({role:'user',text:r,timestamp:Date.now()}),T(V,a);try{const t=a.participants.map(t=>{const a=[...e.value,...n.value].find(e=>D(e)===t.key);return`### ${t.name}\n${a?.content||'（设定缺失，按名字自然扮演）'}`}).join('\n\n'),o=a.messages.slice(0,-1).map(e=>'user'===e.role?`冒险者：${e.text}`:(e.turns||[]).map(e=>`${e.name}：${e.text}`).join('\n')).join('\n\n'),s=I(10),i=[{role:'system',content:`现在是「英灵殿圆桌夜谈」：以下角色与冒险者（用户）围坐闲谈。\n\n${t}\n\n规则：\n1. 每次回复输出2~5段发言，每段必须用该角色的标签包裹：<角色全名|态度>发言</角色全名>\n2. 角色之间可以互相接话、调侃、反驳，贴合各自性格、时代背景与彼此的关系\n3. 绝不替冒险者发言，也不描写冒险者的动作台词\n4. 每段发言1~3句，总回复控制在350字以内\n5. 标签之外不要输出任何叙述文字`}];s&&i.push({role:'system',content:`以下是外界最近发生的事（供闲谈时自然引用，不要复述）：\n${s}`}),o&&i.push({role:'system',content:`以下是圆桌此前的谈话：\n${o}`}),i.push({role:'user',content:r});const l=await O({user_input:r,should_silence:!0,ordered_prompts:i}),c=[],d=/<([^>|]+)\|([^>]*)>([\s\S]*?)<\/\1>/g;let A;for(;null!==(A=d.exec(l));){const e=A[1].trim(),n=a.participants.find(n=>n.name===e||n.name.includes(e)||e.includes(n.name));c.push({name:n?.name||e,mood:A[2].trim(),text:A[3].trim()})}0===c.length&&c.push({name:'圆桌',mood:'',text:l.trim()}),a.messages.push({role:'round',turns:c,timestamp:Date.now()}),a.messages.length>80&&(a.messages=a.messages.slice(-Math.floor(40))),g.value={...a},T(V,a)}catch(e){console.warn('[英灵功能] 圆桌生成失败:',e?.message||e),toastr.error('圆桌谈话没能继续……（生成失败）','英灵殿')}finally{u.value=!1}},endRoundtable:function(e){e||(g.value=null,T(V,null)),s.value='list'},sendMessage:async function(e){if(!t.value||r.value||!e.trim())return;const n=t.value;if(h(n))return void toastr.info(`${n.displayName}正沉睡于英灵殿深处，只有模糊的梦呓……`,'英灵殿');r.value=!0;const o=e.trim(),s={role:'user',content:o,timestamp:Date.now()};a.value.push(s),F(D(n),a.value);try{const e=a.value.slice(0,-1).map(e=>`${'user'===e.role?'你':n.displayName}：${e.content}`).join('\n\n'),t=q(n,e,o),r=await generateRaw({user_input:o,should_silence:!0,ordered_prompts:t});let s='string'==typeof r?r:String(r);const i=E(s);s=i.content;const l=i.mood,c={role:'assistant',content:s,timestamp:Date.now(),mood:l};a.value.push(c),F(D(n),a.value),a.value.length>50&&await async function(e){try{const n=a.value;if(n.length<=50)return;const t=20,r=n.slice(0,n.length-t),o=n.slice(n.length-t);if(0===r.length)return;const s=function(e){try{return(getVariables({type:'script'})[N]||{})[e]||''}catch{return''}}(D(e)),i=r.map(n=>`${'user'===n.role?'你':e.displayName}：${n.content}`).join('\n'),l=(await O({user_input:'请压缩以上对话为概要',should_silence:!0,ordered_prompts:[{role:'system',content:'你是一位记忆整理员。你的任务是把一份私聊记录压缩成精简的中文概要。\n要求：\n- 只输出概要本身，禁止输出任何解释、寒暄或前言\n- 用要点式短句，保留：重要事件、约定承诺、未了结的话题、关系变化、关键信息\n- 去除寒暄、无关细节和重复内容\n- 全文控制在 200 字以内\n- 若提供【已有概要】，需把旧概要的核心信息与新对话合并，避免丢失'},{role:'system',content:(s?'【已有概要】\n'+s+'\n\n':'')+`【本次需整理的对话】\n${i}`},{role:'user',content:'请把以上内容压缩为一份 200 字以内的要点式概要。'}]})).trim();if(!l)return;const c=s?`${s}\n${l}`:l;P(D(e),c),a.value=o,F(D(e),o),toastr.success(`已自动总结与「${e.displayName}」的 ${r.length} 条旧对话`,'英灵殿')}catch(e){console.warn('[英灵功能] 自动总结失败（保留原文，下次再试）:',e?.message||e)}}(n),Y(n)}catch(e){console.warn('[英灵功能] 生成回复失败:',e?.message||e);const n={role:'assistant',content:`（${t.value?.displayName||'英灵'}似乎陷入了沉默……）`,timestamp:Date.now()};a.value.push(n)}finally{r.value=!1}},clearChat:function(){a.value=[];const e=t.value;e&&(F(D(e),[]),P(D(e),''))},editMessage:function(e,n){if(e<0||e>=a.value.length)return;a.value[e].content=n;const r=t.value;r&&F(D(r),a.value)},deleteMessage:function(e){if(e<0||e>=a.value.length)return;a.value.splice(e,1);const n=t.value;n&&F(D(n),a.value)},recallLast:function(){if(0===a.value.length)return;'assistant'===a.value[a.value.length-1].role&&a.value.pop(),a.value.length>0&&'user'===a.value[a.value.length-1].role&&a.value.pop();const e=t.value;e&&F(D(e),a.value)},regenerateMessage:async function(e){if(e<0||e>=a.value.length||r.value)return;if('assistant'!==a.value[e].role)return;const n=t.value;if(!n)return;a.value.splice(e,1),F(D(n),a.value);let o=-1;for(let n=e-1;n>=0;n--)if('user'===a.value[n].role){o=n;break}if(o<0)return;const s=a.value[o].content;r.value=!0;try{const e=a.value.slice(0,o).map(e=>`${'user'===e.role?'你':n.displayName}：${e.content}`).join('\n\n'),t=q(n,e,s),r=await generateRaw({user_input:s,should_silence:!0,ordered_prompts:t});let i='string'==typeof r?r:String(r);const l=E(i);i=l.content;const c=l.mood,d={role:'assistant',content:i,timestamp:Date.now(),mood:c};a.value.push(d),F(D(n),a.value),Y(n)}catch(e){console.warn('[英灵功能] 重新生成失败:',e?.message||e);const t={role:'assistant',content:`（${n.displayName}似乎陷入了沉默……）`,timestamp:Date.now()};a.value.push(t)}finally{r.value=!1}},goBack:function(){const e=t.value;e&&F(D(e),a.value),'chat'===s.value&&e&&!e.isCompanion?s.value='detail':(t.value=null,s.value='list')}}}),Y={class:'plot-workbench'},R={class:'stat-row'},L={class:'stat-card__body'},H={class:'stat-card__value'},G={class:'stat-card__label'},W={class:'stat-card__body'},U={class:'stat-card__value'},Q={class:'stat-card__label'},X={class:'stat-card__body'},Z={class:'stat-card__value'},K={class:'rhythm-row'},J=['onClick'],ee={class:'rhythm-desc'},ne={key:0,class:'beat-hero'},te={class:'beat-hero__head'},ae={class:'beat-hero__stage'},re={class:'beat-hero__seq'},oe={class:'beat-hero__time'},se={class:'beat-hero__goal'},ie={key:0,class:'beat-hero__next'},le={key:1,class:'beat-hero__conflicts'},ce=['disabled'],de={key:1,class:'beat-hero beat-hero--empty'},Ae={class:'action-grid'},pe=['disabled'],Ce=['disabled'],ge={class:'adv-box'},ue={class:'adv-box__body'},be={class:'adv-sec'},me={class:'range-row'},fe=['disabled'],he={class:'adv-sec'},ve=['disabled'],xe={class:'adv-sec'},Be={class:'switch-row'},ye=['checked'],ke={class:'switch-row'},Ee=['checked'],we={class:'switch-row'},Ne=['checked'],_e={class:'adv-sec'},Se={class:'switch-row'},Ve=['checked'],ze={class:'switch-row'},De=['checked'],Fe={class:'switch-row'},Me=['checked'],$e={class:'switch-row'},Te=['checked'],Pe={class:'switch-row'},Ie=['checked'],je={class:'adv-sec'},Oe={class:'pair-row'},qe={class:'pair-row__item'},Ye=['value'],Re={class:'pair-row__item'},Le=['value'],He={class:'adv-sec'},Ge={class:'pair-row'},We={class:'model-row'},Ue=['value'],Qe=['disabled'],Xe={class:'adv-sec'},Ze={class:'prompt-fold__summary'},Ke=['onClick'],Je=['onUpdate:modelValue'],en={key:2,class:'error-bar'},nn={class:'sec'},tn={class:'sec__head'},an={class:'sec__count'},rn={key:0,class:'empty-tip'},on=['onClick'],sn={key:0,class:'plan-meta'},ln={key:0,class:'badge badge--rhythm'},cn={key:2,class:'badge badge--proto'},dn={class:'plan-item__time'},An={class:'plan-item__toggle'},pn={class:'sec'},Cn={class:'sec__head'},gn={class:'sec__count'},un={key:0,class:'empty-tip'},bn={class:'adv-item__text'},mn={class:'adv-item__time'},fn={class:'sec'},hn={class:'sec__head'},vn={class:'sec__count'},xn={key:0,class:'empty-tip'},Bn={class:'npc-grid'},yn={class:'npc-card__name'},kn={key:0,class:'npc-field'},En={key:1,class:'npc-field'},wn={key:2,class:'npc-field npc-field--good'},Nn={key:3,class:'npc-field npc-field--act'},_n=(0,l.defineComponent)({__name:'App',setup(e){const n=m(),t=c,a=[5,10,20,50],r=[3,5,10,20,50],o=(0,l.ref)(null),s=(0,l.ref)(null),i=(0,l.ref)(0),d=(0,l.computed)(()=>n.plans[n.plans.length-1]||null),A=(0,l.computed)(()=>!0===d.value?.stale),p=(0,l.computed)(()=>[...n.advances].reverse().find(e=>!e.resolved)||null),C=(0,l.computed)(()=>[...n.plans].reverse()),g=(0,l.computed)(()=>[...n.advances].reverse()),u=(0,l.computed)(()=>n.npcPlans.length?n.npcPlans[n.npcPlans.length-1]:null),b=(0,l.computed)(()=>u.value?.npcs.length||0),f=(0,l.computed)(()=>!!n.planStep||n.loading||n.detecting||n.npcLoading),h=(0,l.computed)(()=>n.settings.injectPlanIntoContext&&n.settings.injectPushIntoContext&&n.settings.injectNpcIntoContext),v=[{key:'systemPrompt',label:'📖 底稿提示词',reset:()=>n.resetSystemPrompt()},{key:'pushPrompt',label:'🚀 推进提示词',reset:()=>n.resetPushPrompt()},{key:'npcPrompt',label:'🎭 NPC动向提示词',reset:()=>n.resetNpcPrompt()}];
function onDbToggle(e){
  try{
    const TH=window.TavernHelper;
    const sid=typeof getScriptId==='function'?getScriptId():'';
    const vars=TH.getVariables?TH.getVariables({type:'script',script_id:sid})||{}:{};
    vars['类数据库开关']=e.target?e.target.checked:true;
    if(TH.replaceVariables)TH.replaceVariables(vars,{type:'script',script_id:sid});
    try{n.updateSettings({'类数据库':e.target?e.target.checked:true})}catch(_e){}try{const _ck=!!(e.target&&e.target.checked);const _c=(function(){try{return JSON.parse(localStorage.getItem('iseria_db_cfg')||'{}')||{}}catch(_pe){return{}}})();_c.enabled=_ck;localStorage.setItem('iseria_db_cfg',JSON.stringify(_c));const _v=TH.getVariables?TH.getVariables({type:'script',script_id:sid})||{}:{};_v['类数据库配置']=_c;if(TH.replaceVariables)TH.replaceVariables(_v,{type:'script',script_id:sid});if(window.__iseriaDbTopUp&&_ck)window.__iseriaDbTopUp();}catch(_e2){}
    toastr.success(e.target&&e.target.checked?'📊 已开启':'📊 已关闭','类数据库');
  }catch(err){toastr.error('切换失败: '+err.message,'剧情规划大师')}
}
function x(e){return e.coverage?`第${e.coverage.start}-${e.coverage.end}楼`:'全区间'}
function onNpcDelete(npc){if(!u.value)return;const i=u.value.npcs.findIndex(x=>x.name===npc);if(i<0)return;u.value.npcs.splice(i,1);n.updateSettings({});toastr.success('已移除 '+npc+' 的动向','剧情规划大师')}
function onNpcFloorEdit(npc){const v=prompt('设定该 NPC 动向的生效楼层（当前楼 ≥ 此楼层才会注入）',String(npc.ef??npc.floor??0));if(v===null)return;const n2=parseInt(v,10);if(isNaN(n2))return;npc.ef=n2;n.updateSettings({});toastr.success('生效楼层 → '+n2,'剧情规划大师')}
function onAdvFloorEdit(adv){const v=prompt('设定该推进的生效楼层（当前楼 ≥ 此楼层才会注入）',String(adv.ef??adv.floor??0));if(v===null)return;const n2=parseInt(v,10);if(isNaN(n2))return;adv.ef=n2;n.updateSettings({});toastr.success('生效楼层 → '+n2,'剧情规划大师')}
function onAdvDelete(adv){const i=n.advances.findIndex(a2=>a2.generatedAt===adv.generatedAt);if(i<0)return;n.advances.splice(i,1);n.updateSettings({});toastr.success('已删除该推进','剧情规划大师')}
async function onClearPlanMenu(){const v=prompt('清空哪一部分？（输入序号）\n1. 仅清剧情规划（底稿+节拍）\n2. 仅清 NPC 动向\n3. 仅清推进\n4. 全部清空');if(!v)return;const r=await n.clearPlanPart(parseInt(v,10));r!==false&&toastr.success('已清空','剧情规划大师')}async function B(){const e=await n.runFullPlan();if(e.plan){const t=['底稿已生成'];e.stage?(t.push(`阶段 ${e.stage.stage}·序列${e.stage.sequence}`),e.npc&&t.push(`${e.npc.npcs.length} 个NPC动向`),toastr.success(t.join('，'),'一键规划')):toastr.warning(`底稿已生成，但节拍检测失败：${n.error||'未知原因'}。可稍后点「🧭 重新检测阶段」重试。`,'一键规划')}else n.error&&toastr.error(n.error,'一键规划失败')}async function y(){if(null==o.value||null==s.value||s.value<o.value)return void toastr.warning('请填写有效楼层区间（起 ≤ 止）','剧情规划大师');await n.generatePlan(!1,{from:o.value,to:s.value})&&toastr.success(`区间 ${o.value}-${s.value} 补跑完成`,'剧情规划大师')}async function k(){await n.consolidatePlan()&&toastr.success('底稿已整理','剧情规划大师')}async function E(){await n.generateAdvance()&&toastr.success('推进指令已生成','剧情规划大师')}async function w(){await n.fetchModels()}function N(){n.updateSettings()}function S(e,t){n.updateSettings({[e]:t.target.checked})}function V(e){const t=e.target.checked;n.updateSettings({injectPlanIntoContext:t,injectPushIntoContext:t,injectNpcIntoContext:t})}function D(e){n.updateSettings({autoGenerate:e.target.checked})}function F(e){n.updateSettings({autoAdvance:e.target.checked})}function M(e){n.updateSettings({npcEnabled:e.target.checked})}function T(e){n.updateSettings({npcAutoWithAdvance:e.target.checked})}async function P(){const e=await n.detectStage();e&&toastr.success(`当前阶段：${e.stage} · 序列${e.sequence}`,'剧情规划大师')}function I(e){const n=new Date(e),t=e=>String(e).padStart(2,'0');return`${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}`}return(e,c)=>((0,l.openBlock)(),(0,l.createElementBlock)('div',Y,[(0,l.createCommentVNode)(' 统计卡行 '),(0,l.createElementVNode)('div',R,[(0,l.createElementVNode)('div',{class:(0,l.normalizeClass)(['stat-card',{'stat-card--warn':A.value}])},[c[14]||(c[14]=(0,l.createElementVNode)('div',{class:'stat-card__icon'},'📖',-1)),(0,l.createElementVNode)('div',L,[(0,l.createElementVNode)('div',H,(0,l.toDisplayString)((0,l.unref)(n).plans.length),1),(0,l.createElementVNode)('div',G,'大纲'+(0,l.toDisplayString)(A.value?'·失效':''),1)])],2),(0,l.createElementVNode)('div',{class:(0,l.normalizeClass)(['stat-card',{'stat-card--live':p.value}])},[c[15]||(c[15]=(0,l.createElementVNode)('div',{class:'stat-card__icon'},'🚀',-1)),(0,l.createElementVNode)('div',W,[(0,l.createElementVNode)('div',U,(0,l.toDisplayString)(p.value?'生效':'—'),1),(0,l.createElementVNode)('div',Q,'推进'+(0,l.toDisplayString)((0,l.unref)(n).advances.length?'·'+(0,l.unref)(n).advances.length:''),1)])],2),(0,l.createElementVNode)('div',{class:(0,l.normalizeClass)(['stat-card',{'stat-card--live':b.value>0}])},[c[17]||(c[17]=(0,l.createElementVNode)('div',{class:'stat-card__icon'},'🎭',-1)),(0,l.createElementVNode)('div',X,[(0,l.createElementVNode)('div',Z,(0,l.toDisplayString)(b.value||'—'),1),c[16]||(c[16]=(0,l.createElementVNode)('div',{class:'stat-card__label'},'NPC动向',-1))])],2)]),(0,l.createCommentVNode)(' 节奏三档选择器 '),(0,l.createElementVNode)('div',{style:'display:flex;justify-content:space-between;align-items:center;padding:4px 9px;border-radius:8px;background:rgba(255,252,243,0.68);border:1px solid rgba(122,90,44,0.22);font-size:11px;color:#6d5836;'},[(0,l.createElementVNode)('span',null,'📊 规划注入预算（末尾 · 不伤缓存）'),(0,l.createElementVNode)('strong',{style:'color:#5d4322;'},'约 '+(0,l.toDisplayString)(window.__iseriaEstPlotTok?window.__iseriaEstPlotTok((0,l.unref)(n)):0)+' tok',1)]),(0,l.createElementVNode)('div',K,[((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)((0,l.unref)(t),(e,t)=>((0,l.openBlock)(),(0,l.createElementBlock)('button',{key:t,type:'button',class:(0,l.normalizeClass)(['rhythm-btn',{'rhythm-btn--on':(0,l.unref)(n).settings.rhythm===t}]),onClick:e=>function(e){n.updateSettings({rhythm:e})}(t)},(0,l.toDisplayString)(e.label),11,J))),128))]),(0,l.createElementVNode)('div',ee,(0,l.toDisplayString)((0,l.unref)(t)[(0,l.unref)(n).settings.rhythm]?.desc),1),(0,l.createCommentVNode)(' 当前节拍 hero '),(0,l.unref)(n).storyState?((0,l.openBlock)(),(0,l.createElementBlock)('section',ne,[(0,l.createElementVNode)('div',te,[(0,l.createElementVNode)('span',ae,(0,l.toDisplayString)((0,l.unref)(n).storyState.stage),1),(0,l.createElementVNode)('span',re,'序列 '+(0,l.toDisplayString)((0,l.unref)(n).storyState.sequence),1),(0,l.createElementVNode)('span',oe,(0,l.toDisplayString)(I((0,l.unref)(n).storyState.updatedAt)),1)]),(0,l.createElementVNode)('div',se,(0,l.toDisplayString)((0,l.unref)(n).storyState.currentGoal||'（未设定目标）'),1),(0,l.unref)(n).storyState.nextMove?((0,l.openBlock)(),(0,l.createElementBlock)('div',ie,[c[18]||(c[18]=(0,l.createElementVNode)('b',null,'下一步',-1)),(0,l.createTextVNode)((0,l.toDisplayString)((0,l.unref)(n).storyState.nextMove),1)])):(0,l.createCommentVNode)('v-if',!0),(0,l.unref)(n).storyState.activeConflicts?.length?((0,l.openBlock)(),(0,l.createElementBlock)('div',le,[((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)((0,l.unref)(n).storyState.activeConflicts,e=>((0,l.openBlock)(),(0,l.createElementBlock)('span',{key:e,class:'chip chip--conflict'},(0,l.toDisplayString)(e),1))),128))])):(0,l.createCommentVNode)('v-if',!0),(0,l.createElementVNode)('button',{class:'btn btn--ghost btn--sm',type:'button',disabled:(0,l.unref)(n).detecting,onClick:P},(0,l.toDisplayString)((0,l.unref)(n).detecting?'检测中…':'🧭 重新检测阶段'),9,ce)])):((0,l.openBlock)(),(0,l.createElementBlock)('section',de,[...c[19]||(c[19]=[(0,l.createElementVNode)('span',null,'还没有进度指针——先「📖 分析剧情」再「🧭 检测阶段」',-1)])])),(0,l.createCommentVNode)(' 主操作：一键规划 + 生成推进 '),(0,l.createElementVNode)('div',Ae,[(0,l.createElementVNode)('button',{class:'btn btn--primary btn--full',type:'button',disabled:f.value,onClick:B},(0,l.toDisplayString)(f.value?`✦ ${(0,l.unref)(n).planStep||'规划中'}…`:'✦ 一键规划（底稿→节拍→NPC）'),9,pe),(0,l.createElementVNode)('button',{class:'btn btn--danger',type:'button',disabled:(0,l.unref)(n).loading||(0,l.unref)(n).generationBusy,onClick:E},(0,l.toDisplayString)((0,l.unref)(n).loading?'生成中…':'🚀 生成推进'),(0,l.createElementVNode)('button',{class:'btn btn--danger',type:'button',onClick:t0=>onClearPlanMenu()},'🗑 清空'),9,Ce)]),(0,l.createCommentVNode)(' 高级：区间补跑 / 自动化 / 整理 / 设置 '),(0,l.createElementVNode)('details',ge,[c[36]||(c[36]=(0,l.createElementVNode)('summary',{class:'adv-box__summary'},'⚙ 高级（区间补跑 / 自动化 / 整理 / 设置）',-1)),(0,l.createElementVNode)('div',ue,[(0,l.createElementVNode)('div',be,[c[21]||(c[21]=(0,l.createElementVNode)('div',{class:'adv-sec__title'},'🔁 区间补跑',-1)),(0,l.createElementVNode)('div',me,[(0,l.withDirectives)((0,l.createElementVNode)('input',{'onUpdate:modelValue':c[0]||(c[0]=e=>o.value=e),type:'number',min:'0',class:'inp inp--num',placeholder:'起'},null,512),[[l.vModelText,o.value,void 0,{number:!0}]]),c[20]||(c[20]=(0,l.createElementVNode)('span',{class:'range-sep'},'—',-1)),(0,l.withDirectives)((0,l.createElementVNode)('input',{'onUpdate:modelValue':c[1]||(c[1]=e=>s.value=e),type:'number',min:'0',class:'inp inp--num',placeholder:'止'},null,512),[[l.vModelText,s.value,void 0,{number:!0}]]),(0,l.createElementVNode)('button',{class:'btn btn--ghost btn--sm',type:'button',disabled:(0,l.unref)(n).loading||null==o.value||null==s.value||s.value<o.value,onClick:y},'补跑该区间',8,fe)])]),(0,l.createElementVNode)('div',he,[c[22]||(c[22]=(0,l.createElementVNode)('div',{class:'adv-sec__title'},'🧹 规划整理',-1)),(0,l.createElementVNode)('button',{class:'btn btn--ghost btn--sm',type:'button',disabled:(0,l.unref)(n).loading||(0,l.unref)(n).generationBusy,onClick:k},(0,l.toDisplayString)((0,l.unref)(n).loading?'处理中…':'整理当前底稿（合并重复/修正冲突）'),9,ve)]),(0,l.createElementVNode)('div',xe,[c[23]||(c[23]=(0,l.createElementVNode)('div',{class:'adv-sec__title'},'⚡ 自动化',-1)),(0,l.createElementVNode)('label',Be,[(0,l.createElementVNode)('input',{type:'checkbox',checked:(0,l.unref)(n).settings.autoGenerate,onChange:D},null,40,ye),(0,l.createElementVNode)('span',null,'每 '+(0,l.toDisplayString)((0,l.unref)(n).settings.autoInterval)+' 楼自动规划',1),(0,l.withDirectives)((0,l.createElementVNode)('input',{'onUpdate:modelValue':c[2]||(c[2]=e=>(0,l.unref)(n).settings.autoInterval=e),onChange:N,type:'number',min:'5',max:'100',class:'inp inp--num inp--tail'},null,544),[[l.vModelText,(0,l.unref)(n).settings.autoInterval,void 0,{number:!0}]])]),(0,l.createElementVNode)('label',ke,[(0,l.createElementVNode)('input',{type:'checkbox',checked:(0,l.unref)(n).settings.autoAdvance,onChange:F},null,40,Ee),(0,l.createElementVNode)('span',null,'每 '+(0,l.toDisplayString)((0,l.unref)(n).settings.advanceInterval)+' 楼自动推进',1),(0,l.withDirectives)((0,l.createElementVNode)('input',{'onUpdate:modelValue':c[3]||(c[3]=e=>(0,l.unref)(n).settings.advanceInterval=e),onChange:N,type:'number',min:'1',max:'20',class:'inp inp--num inp--tail'},null,544),[[l.vModelText,(0,l.unref)(n).settings.advanceInterval,void 0,{number:!0}]])]),(0,l.createElementVNode)('label',we,[(0,l.createElementVNode)('input',{type:'checkbox',checked:!1!==(0,l.unref)(n).settings.autoBeat,onChange:c[4]||(c[4]=n=>e.onSettingToggle2('autoBeat',n))},null,40,Ne),(0,l.createElementVNode)('span',null,'每 '+(0,l.toDisplayString)((0,l.unref)(n).settings.beatInterval)+' 楼自动校准节拍（起承转合切换）',1),(0,l.withDirectives)((0,l.createElementVNode)('input',{'onUpdate:modelValue':c[5]||(c[5]=e=>(0,l.unref)(n).settings.beatInterval=e),onChange:N,type:'number',min:'1',max:'50',class:'inp inp--num inp--tail'},null,544),[[l.vModelText,(0,l.unref)(n).settings.beatInterval,void 0,{number:!0}]])])]),(0,l.createElementVNode)('div',_e,[c[29]||(c[29]=(0,l.createElementVNode)('div',{class:'adv-sec__title'},'📥 注入与联动',-1)),(0,l.createElementVNode)('label',Se,[(0,l.createElementVNode)('input',{type:'checkbox',checked:h.value,onChange:V},null,40,Ve),c[24]||(c[24]=(0,l.createElementVNode)('span',null,'注入上下文（节拍/底稿/推进/NPC动向）',-1))]),(0,l.createElementVNode)('label',ze,[(0,l.createElementVNode)('input',{type:'checkbox',checked:(0,l.unref)(n).settings.beatSyncEnabled,onChange:c[6]||(c[6]=e=>S('beatSyncEnabled',e))},null,40,De),c[25]||(c[25]=(0,l.createElementVNode)('span',null,'节拍写入 $flags（纪元触发器联动）',-1))]),(0,l.createElementVNode)('label',Fe,[(0,l.createElementVNode)('input',{type:'checkbox',checked:(0,l.unref)(n).settings.useSummaryContext,onChange:c[7]||(c[7]=e=>S('useSummaryContext',e))},null,40,Me),c[26]||(c[26]=(0,l.createElementVNode)('span',null,'联动总结助手（总纲+伏笔回收）',-1))]),(0,l.createElementVNode)('label',$e,[(0,l.createElementVNode)('input',{type:'checkbox',checked:(0,l.unref)(n).settings.npcEnabled,onChange:M},null,40,Te),c[27]||(c[27]=(0,l.createElementVNode)('span',null,'一键规划时推演 NPC 动向',-1))]),(0,l.createElementVNode)('label',Pe,[(0,l.createElementVNode)('input',{type:'checkbox',checked:(0,l.unref)(n).settings.npcAutoWithAdvance,onChange:T},null,40,Ie),c[28]||(c[28]=(0,l.createElementVNode)('span',null,'生成推进时联动 NPC 动向',-1))])]),(0,l.createElementVNode)('div',je,[c[32]||(c[32]=(0,l.createElementVNode)('div',{class:'adv-sec__title'},'🎚 深度与名单',-1)),(0,l.createElementVNode)('div',Oe,[(0,l.createElementVNode)('label',qe,[c[30]||(c[30]=(0,l.createElementVNode)('span',null,'分析深度',-1)),(0,l.withDirectives)((0,l.createElementVNode)('select',{'onUpdate:modelValue':c[8]||(c[8]=e=>(0,l.unref)(n).settings.analysisDepth=e),onChange:N,class:'inp'},[((0,l.openBlock)(),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(a,e=>(0,l.createElementVNode)('option',{key:e,value:e},'最近 '+(0,l.toDisplayString)(e)+' 楼',9,Ye)),64))],544),[[l.vModelSelect,(0,l.unref)(n).settings.analysisDepth,void 0,{number:!0}]])]),(0,l.createElementVNode)('label',Re,[c[31]||(c[31]=(0,l.createElementVNode)('span',null,'推进深度',-1)),(0,l.withDirectives)((0,l.createElementVNode)('select',{'onUpdate:modelValue':c[9]||(c[9]=e=>(0,l.unref)(n).settings.advanceDepth=e),onChange:N,class:'inp'},[((0,l.openBlock)(),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(r,e=>(0,l.createElementVNode)('option',{key:e,value:e},'最近 '+(0,l.toDisplayString)(e)+' 楼',9,Le)),64))],544),[[l.vModelSelect,(0,l.unref)(n).settings.advanceDepth,void 0,{number:!0}]])])]),(0,l.withDirectives)((0,l.createElementVNode)('input',{'onUpdate:modelValue':c[10]||(c[10]=e=>(0,l.unref)(n).settings.npcList=e),onChange:N,placeholder:'手动补充 NPC 名单（逗号分隔，可选）',class:'inp'},null,544),[[l.vModelText,(0,l.unref)(n).settings.npcList]])]),(0,l.createElementVNode)('div',He,[c[34]||(c[34]=(0,l.createElementVNode)('div',{class:'adv-sec__title'},'🔌 外部 API（可选）',-1)),(0,l.createElementVNode)('div',Ge,[(0,l.withDirectives)((0,l.createElementVNode)('input',{'onUpdate:modelValue':c[11]||(c[11]=e=>(0,l.unref)(n).settings.apiUrl=e),onChange:N,placeholder:'API 地址，留空用酒馆默认',class:'inp'},null,544),[[l.vModelText,(0,l.unref)(n).settings.apiUrl]]),(0,l.withDirectives)((0,l.createElementVNode)('input',{'onUpdate:modelValue':c[12]||(c[12]=e=>(0,l.unref)(n).settings.apiKey=e),onChange:N,type:'password',placeholder:'密钥',class:'inp'},null,544),[[l.vModelText,(0,l.unref)(n).settings.apiKey]])]),(0,l.createElementVNode)('div',We,[(0,l.withDirectives)((0,l.createElementVNode)('select',{'onUpdate:modelValue':c[13]||(c[13]=e=>(0,l.unref)(n).settings.model=e),onChange:N,class:'inp'},[c[33]||(c[33]=(0,l.createElementVNode)('option',{value:''},'模型：留空使用酒馆默认',-1)),((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)((0,l.unref)(n).modelList,e=>((0,l.openBlock)(),(0,l.createElementBlock)('option',{key:e,value:e},(0,l.toDisplayString)(e),9,Ue))),128))],544),[[l.vModelSelect,(0,l.unref)(n).settings.model]]),(0,l.createElementVNode)('button',{class:'btn btn--ghost btn--sm',type:'button',disabled:(0,l.unref)(n).fetchingModels||!(0,l.unref)(n).settings.apiUrl,onClick:w},(0,l.toDisplayString)((0,l.unref)(n).fetchingModels?'获取中':'⟳'),9,Qe)])]),(0,l.createElementVNode)('div',Xe,[c[35]||(c[35]=(0,l.createElementVNode)('div',{class:'adv-sec__title'},'📝 提示词（点击展开编辑）',-1)),((0,l.openBlock)(),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(v,e=>(0,l.createElementVNode)('details',{key:e.key,class:'prompt-fold'},[(0,l.createElementVNode)('summary',Ze,[(0,l.createTextVNode)((0,l.toDisplayString)(e.label),1),(0,l.createElementVNode)('button',{class:'btn btn--ghost btn--xs',type:'button',onClick:(0,l.withModifiers)(n=>e.reset(),['stop'])},'恢复默认',8,Ke)]),(0,l.withDirectives)((0,l.createElementVNode)('textarea',{'onUpdate:modelValue':t=>(0,l.unref)(n).settings[e.key]=t,onChange:N,rows:'6',class:'inp inp--area'},null,40,Je),[[l.vModelText,(0,l.unref)(n).settings[e.key]]])])),64))])])]),(0,l.unref)(n).error?((0,l.openBlock)(),(0,l.createElementBlock)('div',en,'⚠ '+(0,l.toDisplayString)((0,l.unref)(n).error),1)):(0,l.createCommentVNode)('v-if',!0),(0,l.createCommentVNode)(' 规划历史 '),(0,l.createElementVNode)('section',nn,[(0,l.createElementVNode)('div',tn,[c[37]||(c[37]=(0,l.createElementVNode)('span',{class:'sec__title'},'📖 规划历史',-1)),(0,l.createElementVNode)('span',an,(0,l.toDisplayString)((0,l.unref)(n).plans.length),1)]),0===(0,l.unref)(n).plans.length?((0,l.openBlock)(),(0,l.createElementBlock)('div',rn,'还没有大纲。点击「📖 分析剧情」从最近楼层提炼起承转合。')):(0,l.createCommentVNode)('v-if',!0),((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(C.value,(e,n)=>((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:e.generatedAt,class:(0,l.normalizeClass)(['plan-item',{'plan-item--stale':e.stale}])},[(0,l.createElementVNode)('div',{class:'plan-item__head',onClick:e=>function(e){i.value=i.value===e?null:e}(n)},[(0,l.createElementVNode)('span',{class:(0,l.normalizeClass)(['plan-item__badge',e.stale?'badge--stale':'badge--ok'])},(0,l.toDisplayString)(e.stale?'已失效':x(e)),3),(0,l.createElementVNode)('span',{class:'plan-item__del',style:'cursor:pointer;margin-left:4px;color:#c0392b;font-size:11px;',onClick:t0=>{t0.stopPropagation();n.deletePlan(n.plans.findIndex(a=>a.generatedAt===e.generatedAt))}},'🗑'),e.meta?((0,l.openBlock)(),(0,l.createElementBlock)('span',sn,[e.meta.rhythm?((0,l.openBlock)(),(0,l.createElementBlock)('span',ln,(0,l.toDisplayString)((0,l.unref)(t)[e.meta.rhythm]?.label??e.meta.rhythm),1)):(0,l.createCommentVNode)('v-if',!0),e.meta.fate?((0,l.openBlock)(),(0,l.createElementBlock)('span',{key:1,class:(0,l.normalizeClass)(['badge','fortune'===e.meta.fate.range?'badge--fortune':'downfall'===e.meta.fate.range?'badge--downfall':'badge--muted'])},'🎲'+(0,l.toDisplayString)(e.meta.fate.roll)+' '+(0,l.toDisplayString)(e.meta.fate.label),3)):(0,l.createCommentVNode)('v-if',!0),e.meta.prototypes?.length?((0,l.openBlock)(),(0,l.createElementBlock)('span',cn,(0,l.toDisplayString)(e.meta.prototypes.map(e=>e.split('：')[0]).join('+')),1)):(0,l.createCommentVNode)('v-if',!0)])):(0,l.createCommentVNode)('v-if',!0),(0,l.createElementVNode)('span',dn,(0,l.toDisplayString)(I(e.generatedAt)),1),(0,l.createElementVNode)('span',An,(0,l.toDisplayString)(i.value===n?'收起 ▴':'展开 ▾'),1)],8,on),(0,l.withDirectives)((0,l.createElementVNode)('pre',{class:'plan-item__body'},(0,l.toDisplayString)(e.content),513),[[l.vShow,i.value===n]])],2))),128))]),(0,l.createCommentVNode)(' 推进历史 '),(0,l.createElementVNode)('section',pn,[(0,l.createElementVNode)('div',Cn,[c[38]||(c[38]=(0,l.createElementVNode)('span',{class:'sec__title'},'🚀 推进历史',-1)),(0,l.createElementVNode)('span',gn,(0,l.toDisplayString)((0,l.unref)(n).advances.length),1)]),0===(0,l.unref)(n).advances.length?((0,l.openBlock)(),(0,l.createElementBlock)('div',un,'还没有推进指令。生成后会在每次请求时注入「当前转折方向」。')):(0,l.createCommentVNode)('v-if',!0),((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(g.value,e=>((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:e.generatedAt,class:(0,l.normalizeClass)(['adv-item',{'adv-item--resolved':e.resolved}])},[(0,l.createElementVNode)('span',{class:(0,l.normalizeClass)(['adv-item__badge',e.resolved?'badge--muted':'badge--live'])},(0,l.toDisplayString)(e.resolved?'已覆盖':'生效中'),3),(0,l.createElementVNode)('span',bn,(0,l.toDisplayString)(e.content),1),(0,l.createElementVNode)('span',mn,'#'+(0,l.toDisplayString)(e.floor)+' · '+(0,l.toDisplayString)(I(e.generatedAt)),1),(0,l.createElementVNode)('span',{class:'adv-item__ops',style:'display:flex;gap:4px;margin-left:auto;align-items:center;'},[(0,l.createElementVNode)('button',{class:'btn btn--ghost btn--sm',type:'button',onClick:t0=>onAdvFloorEdit(e),title:'设定生效楼层'},'🎯 '+(0,l.toDisplayString)(e.ef??'默认')),(0,l.createElementVNode)('button',{class:'btn btn--danger btn--sm',type:'button',onClick:t0=>onAdvDelete(e)},'🗑')])],2))),128))]),(0,l.createCommentVNode)(' NPC 动向 '),(0,l.createElementVNode)('section',fn,[(0,l.createElementVNode)('div',hn,[c[39]||(c[39]=(0,l.createElementVNode)('span',{class:'sec__title'},'🎭 NPC 动向',-1)),(0,l.createElementVNode)('span',vn,(0,l.toDisplayString)(b.value),1)]),u.value?(0,l.createCommentVNode)('v-if',!0):((0,l.openBlock)(),(0,l.createElementBlock)('div',xn,'还没有 NPC 动向。生成推进时会自动联动，也可单独生成。')),(0,l.createElementVNode)('div',Bn,[((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(u.value?.npcs||[],e=>((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:e.name,class:'npc-card'},[(0,l.createElementVNode)('div',yn,(0,l.toDisplayString)(e.name),1),e.thought?((0,l.openBlock)(),(0,l.createElementBlock)('div',kn,[c[40]||(c[40]=(0,l.createElementVNode)('span',null,'想法',-1)),(0,l.createTextVNode)((0,l.toDisplayString)(e.thought),1)])):(0,l.createCommentVNode)('v-if',!0),e.behavior?((0,l.openBlock)(),(0,l.createElementBlock)('div',En,[c[41]||(c[41]=(0,l.createElementVNode)('span',null,'行为',-1)),(0,l.createTextVNode)((0,l.toDisplayString)(e.behavior),1)])):(0,l.createCommentVNode)('v-if',!0),e.personality?((0,l.openBlock)(),(0,l.createElementBlock)('div',wn,[c[42]||(c[42]=(0,l.createElementVNode)('span',null,'性格',-1)),(0,l.createTextVNode)((0,l.toDisplayString)(e.personality),1)])):(0,l.createCommentVNode)('v-if',!0),e.likelyAction?((0,l.openBlock)(),(0,l.createElementBlock)('div',Nn,[c[43]||(c[43]=(0,l.createElementVNode)('span',null,'行动',-1)),(0,l.createTextVNode)((0,l.toDisplayString)(e.likelyAction),1)])):(0,l.createCommentVNode)('v-if',!0),(0,l.createElementVNode)('button',{class:'npc-del-btn',type:'button',onClick:t0=>onNpcDelete(e.name),title:'移除该 NPC 的动向（不再注入）'},'✕ 移除动向')]))),128))])])]))}});i(430);var Sn=i(551);const Vn=(0,Sn.A)(_n,[['__scopeId','data-v-0fce0290']]),zn={class:'archive-dossier'},Dn={class:'dossier-hero'},Fn={class:'hero-status'},Mn={class:'hero-pill hero-pill--accent'},$n={class:'dossier-body'},Tn={class:'dossier-sidebar'},Pn={class:'dossier-card dossier-card--strong'},In={class:'action-stack'},jn=['disabled'],On=['disabled'],qn={class:'meta-list'},Yn={class:'meta-row'},Rn={class:'meta-row'},Ln={class:'meta-row'},Hn={class:'dossier-card'},Gn={class:'field-block'},Wn=['value'],Un={class:'toggle-row'},Qn=['checked'],Xn={key:0,class:'inline-form'},Zn={class:'toggle-row toggle-inline'},Kn=['checked'],Jn={class:'toggle-row'},et=['checked'],nt={key:1,class:'inline-form'},tt={class:'toggle-row'},at=['checked'],rt={key:2,class:'inline-form'},ot={class:'toggle-row'},st=['checked'],it={class:'toggle-row'},lt=['checked'],ct={class:'dossier-card'},dt={class:'status-box'},At={class:'status-line'},pt={key:0,class:'status-line'},Ct={class:'dossier-main'},gt={class:'dossier-card dossier-card--wide'},ut={class:'field-block'},bt={class:'api-grid'},mt={class:'field-block'},ft={class:'field-block'},ht={class:'field-block field-block--full'},vt={class:'inline-actions'},xt=['disabled'],Bt={class:'model-select-row'},yt=['value'],kt={key:0,class:'model-count'},Et={class:'dossier-card dossier-card--wide'},wt={class:'range-row'},Nt=['disabled'],_t=['disabled'],St={class:'toggle-row'},Vt={class:'status-line status-line--muted'},zt={key:0,class:'dossier-card dossier-card--wide'},Dt={class:'small-summary-list'},Ft={class:'ss-floor'},Mt={class:'ss-text'},$t=['disabled','onClick'],Tt={key:1,class:'dossier-card dossier-card--wide'},Pt={class:'archive-shell'},It={class:'archive-timeline'},jt={class:'timeline-meta'},Ot={class:'timeline-floor'},qt={class:'timeline-type'},Yt={class:'archive-content'},Rt={class:'archive-card-head'},Lt={class:'archive-badge'},Ht={class:'archive-title'},Gt={class:'archive-text'},Wt={key:0,class:'archive-unresolved'},Ut={key:2,class:'dossier-card dossier-card--wide'},Qt={class:'preview-body'},Xt={key:3,class:'panel-error'},Zt=(0,l.defineComponent)({__name:'App',setup(e){const n=x(),t=[10,20,30,50,100],a=(0,l.ref)(!1),r=(0,l.computed)(()=>`截至第${n.pointers.summary}楼`),o=(0,l.computed)(()=>n.getCoverageInfo()),s=(0,l.ref)(null),i=(0,l.ref)(null),c=(0,l.ref)(!1),d=(0,l.computed)(()=>n.blocks.filter(e=>'main'===e.kind)),A=(0,l.computed)(()=>n.blocks.filter(e=>'branch'===e.kind)),p=((0,l.computed)(()=>n.blocks.length?Math.min(...n.blocks.map(e=>e.floorStart)):0),(0,l.computed)(()=>n.blocks.length?Math.max(...n.blocks.map(e=>e.floorEnd)):0),(0,l.computed)(()=>{const e=n.bigSummaries[n.bigSummaries.length-1];if(!e)return'';const t=[];e.main&&t.push(`【主线总结】\n${e.main}`);for(const n of e.branches)t.push(`【支线总结：${n.character}】\n${n.content}`);return e.unresolved&&t.push(`【未解决问题】\n${e.unresolved}`),t.join('\n\n')}));async function C(){await n.generateSummary(!1)&&toastr.success('总结完成！','伊瑟利亚总结助手')}async function g(){const e=s.value||o.value.covered+1,t=i.value||o.value.lastId;if(e<1||t<e)return void toastr.warning('请填写有效的楼层范围','总结助手');await n.generateSummary(!1,{from:e,to:t},c.value)&&toastr.success(c.value?`已覆盖重写第 ${e}-${t} 楼`:`已总结第 ${e}-${t} 楼`,'总结助手')}async function u(){const e=o.value;if(e.unsummarized<=0)return void toastr.info('没有未总结的楼层','总结助手');const t=n.settings.analysisDepth;let a=e.covered+1,r=0;for(;a<=e.lastId;){const o=Math.min(a+t-1,e.lastId);if(!await n.generateSummary(!0,{from:a,to:o},!1)){toastr.error(`第 ${a}-${o} 楼总结失败，已停止`,'总结助手');break}r+=o-a+1,a=o+1}r>0&&toastr.success(`已分批总结 ${r} 楼（每批 ${t} 楼）`,'总结助手')}async function b(){await n.generateBigSummary(!1)&&toastr.success('历史总纲生成完成！','伊瑟利亚总结助手')}function m(){n.saveToVariables()}function f(e){n.updateSettings({autoGenerate:e.target.checked})}function h(e){n.updateSettings({bigGenerate:e.target.checked})}function v(e){n.updateSettings({autoRunMode:e.target.checked?'confirm':'silent'})}function B(e){n.updateSettings({hideFloors:e.target.checked})}function y(e){n.updateSettings({plannerLink:e.target.checked})}function k(e){n.updateSettings({incrementalMode:e.target.checked})}async function E(){await n.fetchModels()}function w(){n.resetSystemPrompt(),toastr.info('已恢复为默认总结提示词','伊瑟利亚总结助手')}return(e,x)=>((0,l.openBlock)(),(0,l.createElementBlock)('div',zn,[(0,l.createElementVNode)('section',Dn,[x[12]||(x[12]=(0,l.createElementVNode)('div',{class:'hero-badge-wrap'},[(0,l.createElementVNode)('div',{class:'hero-badge'},'📜'),(0,l.createElementVNode)('div',{class:'hero-copy'},[(0,l.createElementVNode)('h2',null,'伊瑟利亚档案卷'),(0,l.createElementVNode)('p',null,'把人物线、支线与未解决问题收纳为一份可追溯的剧情档案。')])],-1)),(0,l.createElementVNode)('div',Fn,[(0,l.createElementVNode)('span',{class:(0,l.normalizeClass)(['hero-pill',(0,l.unref)(n).settings.autoGenerate?'hero-pill--on':''])},(0,l.toDisplayString)((0,l.unref)(n).settings.autoGenerate?'自动摘要已开':'手动摘要'),3),(0,l.createElementVNode)('span',Mn,(0,l.toDisplayString)(r.value),1),(0,l.createElementVNode)('button',{class:'hero-action',type:'button',onClick:x[0]||(x[0]=(0,l.withModifiers)(e=>a.value=!a.value,['stop']))},(0,l.toDisplayString)(a.value?'展开档案':'收起档案'),1)])]),(0,l.withDirectives)((0,l.createElementVNode)('div',$n,[(0,l.createElementVNode)('aside',Tn,[(0,l.createElementVNode)('section',Pn,[x[16]||(x[16]=(0,l.createElementVNode)('div',{class:'section-title'},'档案入口',-1)),(0,l.createElementVNode)('div',In,[(0,l.createElementVNode)('button',{class:'primary-action',type:'button',disabled:(0,l.unref)(n).loading,onClick:C},(0,l.toDisplayString)((0,l.unref)(n).loading?'整理中...':'📜 生成剧情总结'),9,jn),(0,l.createElementVNode)('button',{class:'secondary-action',type:'button',disabled:(0,l.unref)(n).bigLoading||0===(0,l.unref)(n).blocks.length,onClick:b},(0,l.toDisplayString)((0,l.unref)(n).bigLoading?'归档中...':'📚 生成历史总纲'),9,On)]),(0,l.createElementVNode)('div',qn,[(0,l.createElementVNode)('div',Yn,[x[13]||(x[13]=(0,l.createElementVNode)('span',null,'当前指针',-1)),(0,l.createElementVNode)('strong',null,'第 '+(0,l.toDisplayString)((0,l.unref)(n).pointers.summary)+' 楼',1)]),(0,l.createElementVNode)('div',Rn,[x[14]||(x[14]=(0,l.createElementVNode)('span',null,'总纲指针',-1)),(0,l.createElementVNode)('strong',null,'第 '+(0,l.toDisplayString)((0,l.unref)(n).pointers.big)+' 楼',1)]),(0,l.createElementVNode)('div',Ln,[x[15]||(x[15]=(0,l.createElementVNode)('span',null,'已收录分块',-1)),(0,l.createElementVNode)('strong',null,(0,l.toDisplayString)((0,l.unref)(n).blocks.length)+' 份',1)]),(0,l.createElementVNode)('div',Ln,[(0,l.createElementVNode)('span',null,'注入预算'),(()=>{const _st=(0,l.unref)(n);const _inj=_st.buildInjectionText?_st.buildInjectionText():null;const _tk=_inj?window.__iseriaEstTok(_inj.text):0;const _warn=_tk>3000||_st.blocks.length>=5;return(0,l.createElementVNode)('strong',{style:_warn?'color:#b8452a;':''},'约 '+_tk+' tok'+(_warn?' · 建议归档总纲':''),4)})()]),(0,l.createElementVNode)('div',{style:'margin-top:6px;display:flex;justify-content:flex-end;'},[(0,l.createElementVNode)('button',{type:'button',class:'secondary-action',style:'padding:4px 10px;font-size:11px;',onClick:()=>window.__iseriaCopySummary((0,l.unref)(n))},'📋 复制完整回顾',8,['onClick'])])])]),(0,l.createElementVNode)('section',Hn,[x[24]||(x[24]=(0,l.createElementVNode)('div',{class:'section-title'},'摘要配置',-1)),(0,l.createElementVNode)('div',Gn,[x[17]||(x[17]=(0,l.createElementVNode)('label',{class:'field-label'},'总结范围',-1)),(0,l.withDirectives)((0,l.createElementVNode)('select',{'onUpdate:modelValue':x[1]||(x[1]=e=>(0,l.unref)(n).settings.analysisDepth=e),onChange:m,class:'field-input'},[((0,l.openBlock)(),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(t,e=>(0,l.createElementVNode)('option',{key:e,value:e},'每批 '+(0,l.toDisplayString)(e)+' 楼',9,Wn)),64))],544),[[l.vModelSelect,(0,l.unref)(n).settings.analysisDepth,void 0,{number:!0}]])]),(0,l.createElementVNode)('label',Un,[(0,l.createElementVNode)('input',{type:'checkbox',checked:(0,l.unref)(n).settings.autoGenerate,onChange:f},null,40,Qn),(0,l.createElementVNode)('span',null,'自动小总结 · 每 '+(0,l.toDisplayString)((0,l.unref)(n).settings.autoInterval)+' 楼',1)]),(0,l.unref)(n).settings.autoGenerate?((0,l.openBlock)(),(0,l.createElementBlock)('div',Xn,[(0,l.withDirectives)((0,l.createElementVNode)('input',{'onUpdate:modelValue':x[2]||(x[2]=e=>(0,l.unref)(n).settings.autoInterval=e),onChange:m,type:'number',min:'5',max:'200',class:'field-input field-input--short'},null,544),[[l.vModelText,(0,l.unref)(n).settings.autoInterval,void 0,{number:!0}]]),(0,l.createElementVNode)('label',Zn,[(0,l.createElementVNode)('input',{type:'checkbox',checked:'confirm'===(0,l.unref)(n).settings.autoRunMode,onChange:v},null,40,Kn),x[18]||(x[18]=(0,l.createElementVNode)('span',null,'需确认',-1))])])):(0,l.createCommentVNode)('v-if',!0),(0,l.createElementVNode)('label',Jn,[(0,l.createElementVNode)('input',{type:'checkbox',checked:(0,l.unref)(n).settings.bigGenerate,onChange:h},null,40,et),(0,l.createElementVNode)('span',null,'自动大总结 · 每 '+(0,l.toDisplayString)((0,l.unref)(n).settings.bigInterval)+' 楼',1)]),(0,l.unref)(n).settings.bigGenerate?((0,l.openBlock)(),(0,l.createElementBlock)('div',nt,[(0,l.withDirectives)((0,l.createElementVNode)('input',{'onUpdate:modelValue':x[3]||(x[3]=e=>(0,l.unref)(n).settings.bigInterval=e),onChange:m,type:'number',min:'20',max:'500',class:'field-input field-input--short'},null,544),[[l.vModelText,(0,l.unref)(n).settings.bigInterval,void 0,{number:!0}]])])):(0,l.createCommentVNode)('v-if',!0),(0,l.createElementVNode)('label',tt,[(0,l.createElementVNode)('input',{type:'checkbox',checked:(0,l.unref)(n).settings.hideFloors,onChange:B},null,40,at),x[19]||(x[19]=(0,l.createElementVNode)('span',null,'总结后隐藏楼层',-1))]),(0,l.unref)(n).settings.hideFloors?((0,l.openBlock)(),(0,l.createElementBlock)('div',rt,[x[20]||(x[20]=(0,l.createElementVNode)('label',{class:'field-label'},'隐藏延迟',-1)),(0,l.withDirectives)((0,l.createElementVNode)('input',{'onUpdate:modelValue':x[4]||(x[4]=e=>(0,l.unref)(n).settings.hideDelay=e),onChange:m,type:'number',min:'0',max:'50',class:'field-input field-input--short'},null,544),[[l.vModelText,(0,l.unref)(n).settings.hideDelay,void 0,{number:!0}]]),x[21]||(x[21]=(0,l.createElementVNode)('span',{style:{'font-size':'11px',color:'rgba(109,88,54,.9)'}},'楼（最近 N 楼原文保留可见）',-1))])):(0,l.createCommentVNode)('v-if',!0),(0,l.createElementVNode)('label',ot,[(0,l.createElementVNode)('input',{type:'checkbox',checked:(0,l.unref)(n).settings.plannerLink,onChange:y},null,40,st),x[22]||(x[22]=(0,l.createElementVNode)('span',null,'联动剧情规划',-1))]),(0,l.createElementVNode)('label',it,[(0,l.createElementVNode)('input',{type:'checkbox',checked:(0,l.unref)(n).settings.incrementalMode,onChange:k},null,40,lt),x[23]||(x[23]=(0,l.createElementVNode)('span',null,'逐层增量总结',-1))])]),(0,l.createElementVNode)('section',ct,[x[26]||(x[26]=(0,l.createElementVNode)('div',{class:'section-title'},'归档状态',-1)),(0,l.createElementVNode)('div',dt,[x[25]||(x[25]=(0,l.createElementVNode)('div',{class:'status-line'},'注入模式 · 不构建世界书',-1)),(0,l.createElementVNode)('div',At,'主线 '+(0,l.toDisplayString)(d.value.length)+' · 支线 '+(0,l.toDisplayString)(A.value.length),1),(0,l.unref)(n).bigSummaries.length>0?((0,l.openBlock)(),(0,l.createElementBlock)('div',pt,'历史总纲 '+(0,l.toDisplayString)((0,l.unref)(n).bigSummaries.length)+' 份',1)):(0,l.createCommentVNode)('v-if',!0)])])]),(0,l.createElementVNode)('main',Ct,[(0,l.createElementVNode)('section',gt,[x[32]||(x[32]=(0,l.createElementVNode)('div',{class:'section-title'},'提示词与模型',-1)),(0,l.createElementVNode)('div',ut,[x[27]||(x[27]=(0,l.createElementVNode)('label',{class:'field-label'},'总结提示词',-1)),(0,l.createElementVNode)('div',{class:'inline-actions'},[(0,l.createElementVNode)('button',{class:'ghost-btn',type:'button',onClick:w},'恢复默认')]),(0,l.withDirectives)((0,l.createElementVNode)('textarea',{'onUpdate:modelValue':x[5]||(x[5]=e=>(0,l.unref)(n).settings.systemPrompt=e),onChange:m,rows:'6',class:'prompt-textarea'},null,544),[[l.vModelText,(0,l.unref)(n).settings.systemPrompt]])]),(0,l.createElementVNode)('div',bt,[(0,l.createElementVNode)('div',mt,[x[28]||(x[28]=(0,l.createElementVNode)('label',{class:'field-label'},'API 地址（可选）',-1)),(0,l.withDirectives)((0,l.createElementVNode)('input',{'onUpdate:modelValue':x[6]||(x[6]=e=>(0,l.unref)(n).settings.apiUrl=e),onChange:m,placeholder:'留空使用酒馆默认',class:'field-input'},null,544),[[l.vModelText,(0,l.unref)(n).settings.apiUrl]])]),(0,l.createElementVNode)('div',ft,[x[29]||(x[29]=(0,l.createElementVNode)('label',{class:'field-label'},'API 密钥',-1)),(0,l.withDirectives)((0,l.createElementVNode)('input',{'onUpdate:modelValue':x[7]||(x[7]=e=>(0,l.unref)(n).settings.apiKey=e),onChange:m,type:'password',placeholder:'外部 API 密钥',class:'field-input'},null,544),[[l.vModelText,(0,l.unref)(n).settings.apiKey]])]),(0,l.createElementVNode)('div',ht,[(0,l.createElementVNode)('div',vt,[x[30]||(x[30]=(0,l.createElementVNode)('label',{class:'field-label'},'模型',-1)),(0,l.createElementVNode)('button',{class:'ghost-btn',type:'button',disabled:(0,l.unref)(n).fetchingModels||!(0,l.unref)(n).settings.apiUrl,onClick:E},(0,l.toDisplayString)((0,l.unref)(n).fetchingModels?'获取中...':'⟳ 刷新'),9,xt)]),(0,l.createElementVNode)('div',Bt,[(0,l.withDirectives)((0,l.createElementVNode)('select',{'onUpdate:modelValue':x[8]||(x[8]=e=>(0,l.unref)(n).settings.model=e),onChange:m,class:'field-input'},[x[31]||(x[31]=(0,l.createElementVNode)('option',{value:''},'留空使用酒馆默认',-1)),((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)((0,l.unref)(n).modelList,e=>((0,l.openBlock)(),(0,l.createElementBlock)('option',{key:e,value:e},(0,l.toDisplayString)(e),9,yt))),128))],544),[[l.vModelSelect,(0,l.unref)(n).settings.model]]),(0,l.unref)(n).modelList.length>0?((0,l.openBlock)(),(0,l.createElementBlock)('span',kt,(0,l.toDisplayString)((0,l.unref)(n).modelList.length),1)):(0,l.createCommentVNode)('v-if',!0)])])])]),(0,l.createElementVNode)('section',Et,[x[35]||(x[35]=(0,l.createElementVNode)('div',{class:'section-title'},'归档范围',-1)),(0,l.createElementVNode)('div',wt,[(0,l.withDirectives)((0,l.createElementVNode)('input',{'onUpdate:modelValue':x[9]||(x[9]=e=>s.value=e),type:'number',min:'1',class:'field-input field-input--short',placeholder:'从'},null,512),[[l.vModelText,s.value,void 0,{number:!0}]]),x[33]||(x[33]=(0,l.createElementVNode)('span',{class:'range-sep'},'~',-1)),(0,l.withDirectives)((0,l.createElementVNode)('input',{'onUpdate:modelValue':x[10]||(x[10]=e=>i.value=e),type:'number',min:'1',class:'field-input field-input--short',placeholder:'到'},null,512),[[l.vModelText,i.value,void 0,{number:!0}]]),(0,l.createElementVNode)('button',{class:'ghost-btn',type:'button',disabled:(0,l.unref)(n).loading,onClick:g},'📌 总结该范围',8,Nt),(0,l.createElementVNode)('button',{class:'ghost-btn',type:'button',disabled:(0,l.unref)(n).loading||o.value.unsummarized<=0,onClick:u},'🔄 总结全部未总结',8,_t)]),(0,l.createElementVNode)('label',St,[(0,l.withDirectives)((0,l.createElementVNode)('input',{type:'checkbox','onUpdate:modelValue':x[11]||(x[11]=e=>c.value=e)},null,512),[[l.vModelCheckbox,c.value]]),x[34]||(x[34]=(0,l.createElementVNode)('span',null,'覆盖重写已总结楼层',-1))]),(0,l.createElementVNode)('div',Vt,'已总结至第 '+(0,l.toDisplayString)(o.value.covered)+' 楼 · 最新第 '+(0,l.toDisplayString)(o.value.lastId<0?'—':o.value.lastId)+' 楼 · 未总结 '+(0,l.toDisplayString)(o.value.unsummarized)+' 楼',1)]),(0,l.unref)(n).smallLog.length>0?((0,l.openBlock)(),(0,l.createElementBlock)('section',zt,[x[36]||(x[36]=(0,l.createElementVNode)('div',{class:'section-title'},'最近小总结',-1)),(0,l.createElementVNode)('div',Dt,[((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)((0,l.unref)(n).smallLog.slice(-5).reverse(),e=>{return(0,l.openBlock)(),(0,l.createElementBlock)('div',{key:e.floorStart+'-'+e.floorEnd,class:'small-summary-item'},[(0,l.createElementVNode)('span',Ft,'第'+(0,l.toDisplayString)(e.floorStart)+'-'+(0,l.toDisplayString)(e.floorEnd)+'楼',1),(0,l.createElementVNode)('span',Mt,(0,l.toDisplayString)(e.preview?(t=e.preview,a=50,t.length>a?t.slice(0,a)+'…':t):'支线 '+e.branchCount+' 条'),1),(0,l.createElementVNode)('button',{class:'ghost-btn ghost-btn--mini',type:'button',disabled:(0,l.unref)(n).loading,onClick:t=>async function(e){await n.regenerateFrom(e)&&toastr.success(`已从第 ${e} 楼起重新总结`,'总结助手')}(e.floorStart)},'↻ 重总结',8,$t)]);var t,a}),128))])])):(0,l.createCommentVNode)('v-if',!0),(0,l.unref)(n).blocks.length>0?((0,l.openBlock)(),(0,l.createElementBlock)('section',Tt,[x[37]||(x[37]=(0,l.createElementVNode)('div',{class:'section-title'},'剧情档案',-1)),(0,l.createElementVNode)('div',Pt,[(0,l.createElementVNode)('div',It,[((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)((0,l.unref)(n).blocks,e=>((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:e.id,class:'timeline-item'},[(0,l.createElementVNode)('div',jt,[(0,l.createElementVNode)('div',Ot,'第'+(0,l.toDisplayString)(e.floorStart)+'-'+(0,l.toDisplayString)(e.floorEnd)+'楼',1),(0,l.createElementVNode)('div',qt,(0,l.toDisplayString)('main'===e.kind?'主线':'支线'),1)])]))),128))]),(0,l.createElementVNode)('div',Yt,[((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)((0,l.unref)(n).blocks,e=>((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:e.id,class:'archive-card'},[(0,l.createElementVNode)('div',Rt,[(0,l.createElementVNode)('span',Lt,(0,l.toDisplayString)('main'===e.kind?'主线':'支线'),1),(0,l.createElementVNode)('span',Ht,(0,l.toDisplayString)('main'===e.kind?'【主线总结】':'【支线总结：'+e.character+'】'),1)]),(0,l.createElementVNode)('div',Gt,(0,l.toDisplayString)(e.content),1),e.unresolved?((0,l.openBlock)(),(0,l.createElementBlock)('div',Wt,'⚠ '+(0,l.toDisplayString)(e.unresolved),1)):(0,l.createCommentVNode)('v-if',!0)]))),128))])])])):(0,l.createCommentVNode)('v-if',!0),(0,l.unref)(n).bigSummaries.length>0?((0,l.openBlock)(),(0,l.createElementBlock)('section',Ut,[x[38]||(x[38]=(0,l.createElementVNode)('div',{class:'section-title'},'最新历史总纲',-1)),(0,l.createElementVNode)('div',Qt,(0,l.toDisplayString)(p.value),1)])):(0,l.createCommentVNode)('v-if',!0),(0,l.unref)(n).error?((0,l.openBlock)(),(0,l.createElementBlock)('div',Xt,(0,l.toDisplayString)((0,l.unref)(n).error),1)):(0,l.createCommentVNode)('v-if',!0)])],512),[[l.vShow,!a.value]])]))}});i(870);const Kt=(0,Sn.A)(Zt,[['__scopeId','data-v-50e25c8f']]),Jt={class:'hero-chat'},ea={class:'chat-header'},na={class:'hero-info'},ta={class:'hero-log-icon'},aa={class:'hero-name'},ra={key:0,class:'hero-mood'},oa=['disabled'],sa={key:0,class:'sleep-banner'},ia={key:1,class:'resonance-panel'},la={class:'resonance-head'},ca={class:'resonance-val'},da={key:0,class:'resonance-cooldown'},Aa={class:'resonance-bar-bg'},pa={class:'resonance-sub'},Ca={class:'sub-item'},ga={class:'sub-bar'},ua=['title'],ba={key:0,class:'sub-item'},ma={key:0,class:'passive-tags'},fa={class:'skill-row'},ha=['disabled','title'],va={key:0,class:'release-msg'},xa={key:1,class:'release-hint'},Ba={class:'companion-panel'},ya={class:'companion-head'},ka={class:'companion-val'},Ea={class:'companion-tier'},wa={class:'companion-bar-bg'},Na={class:'companion-sub'},_a={key:0,class:'csub-item'},Sa={key:1,class:'csub-item'},Va={key:2,class:'csub-item',title:'异常状态'},za={key:3,class:'csub-item'},Da={key:0,class:'chat-empty'},Fa={class:'empty-text'},Ma=['onMouseenter'],$a={class:'message-bubble'},Ta={class:'message-label'},Pa={key:0,class:'message-edit-area'},Ia=['onKeydown'],ja={class:'message-edit-actions'},Oa=['onClick'],qa={class:'message-content'},Ya={key:2,class:'message-actions'},Ra=['onClick'],La=['onClick'],Ha=['onClick'],Ga={key:1,class:'message-row message-assistant'},Wa={class:'message-bubble message-loading'},Ua={class:'message-label'},Qa={class:'chat-input-area'},Xa=['placeholder','onKeydown','disabled'],Za=['disabled'],Ka=(0,l.defineComponent)({__name:'HeroChat',setup(e){const n=q(),t=(0,l.ref)(''),a=(0,l.ref)(null),r=(0,l.ref)(-1),o=(0,l.ref)(-1),s=(0,l.ref)(''),i=(0,l.ref)(null),c=(0,l.ref)(''),d=(0,l.computed)(()=>!!n.selectedHero&&n.isHeroSleeping(n.selectedHero)),A=(0,l.computed)(()=>n.selectedHero?.companionInfo||null),p=(0,l.computed)(()=>Number(A.value?.好感度??0)),C=(0,l.computed)(()=>String(A.value?.当前位置||'')),g=(0,l.computed)(()=>Number(A.value?.hpNow??0)),u=(0,l.computed)(()=>Number(A.value?.hpMax??0)),b=(0,l.computed)(()=>A.value?.异常状态||[]),m=(0,l.computed)(()=>String(A.value?.等阶||'')),f=(0,l.computed)(()=>{const e=p.value;return e>=70?'亲密':e>=30?'友善':'疏远'}),h=(0,l.computed)(()=>n.spiritRuntime),v=(0,l.computed)(()=>Number(h.value?.残响之力||0)),x=(0,l.computed)(()=>Number(h.value?.羁绊值||0)),B=(0,l.computed)(()=>Number(h.value?.执念?.进度||0)),y=(0,l.computed)(()=>String(h.value?.执念?.内容||'')),k=(0,l.computed)(()=>Number(h.value?.英灵技?.冷却||0)),E=(0,l.computed)(()=>Number(h.value?.英灵技?.已释放||0)),w=(0,l.computed)(()=>String(h.value?.状态||'苏醒')),N=(0,l.computed)(()=>'苏醒'===w.value?'awake':'沉睡'===w.value?'asleep':'weak'),S=(0,l.computed)(()=>w.value),V=(0,l.computed)(()=>String(h.value?.英灵技?.名称||'英灵技')),D=(0,l.computed)(()=>Object.keys(h.value?.被动效果||{})),F=(0,l.computed)(()=>v.value>=100&&'苏醒'===w.value&&0===k.value),M=(0,l.computed)(()=>k.value>0?`冷却中（剩余 ${k.value}）`:'苏醒'!==w.value?`英灵处于「${w.value}」状态`:v.value<100?`残响之力不足（${v.value}/100）`:'点击释放英灵技（残响清空并沉睡）');async function T(){const e=await n.releaseSpiritSkill();c.value=e.msg,setTimeout(()=>{c.value=''},5e3)}(0,l.onMounted)(()=>{n.refreshSpiritRuntime()});const P=(0,l.computed)(()=>{for(let e=n.messages.length-1;e>=0;e--){const t=n.messages[e];if('assistant'===t.role&&t.mood)return t.mood}return''});async function I(){if(!t.value.trim()||n.loading)return;const e=t.value;t.value='',await n.sendMessage(e),await(0,l.nextTick)(),a.value&&(a.value.scrollTop=a.value.scrollHeight)}function j(){o.value=-1,s.value=''}function O(e){s.value.trim()&&(n.editMessage(e,s.value.trim()),o.value=-1,s.value='')}function Y(){n.recallLast()}return(e,A)=>((0,l.openBlock)(),(0,l.createElementBlock)('div',Jt,[(0,l.createCommentVNode)(' 顶部：英灵信息栏 '),(0,l.createElementVNode)('div',ea,[(0,l.createElementVNode)('button',{class:'back-btn',onClick:A[0]||(A[0]=e=>(0,l.unref)(n).goBack()),title:'返回列表'},'←'),(0,l.createElementVNode)('div',na,[window.__iseriaAvatarVNode(l,(0,l.unref)(n).selectedHero?.displayName||(0,l.unref)(n).selectedHero?.name,!!(0,l.unref)(n).selectedHero?.isCompanion,(0,l.unref)(n).selectedHero?.log,ta,28),(0,l.createElementVNode)('span',{class:(0,l.normalizeClass)(['hero-status-dot','is-online'])}),(0,l.createElementVNode)('span',aa,(0,l.toDisplayString)((0,l.unref)(n).selectedHero?.displayName),1),P.value?((0,l.openBlock)(),(0,l.createElementBlock)('span',ra,(0,l.toDisplayString)(P.value),1)):(0,l.createCommentVNode)('v-if',!0)]),(0,l.createElementVNode)('button',{class:'recall-btn',onClick:Y,title:'撤回上一条',disabled:0===(0,l.unref)(n).messages.length},'↩',8,oa),(0,l.unref)(n).selectedHero?.isCompanion?(0,l.createCommentVNode)('v-if',!0):((0,l.openBlock)(),(0,l.createElementBlock)('button',{key:0,class:'recall-btn anecdote-btn',onClick:A[1]||(A[1]=e=>(0,l.unref)(n).openAnecdotes((0,l.unref)(n).selectedHero)),title:'回忆碎片'},'📖')),(0,l.createElementVNode)('button',{class:'clear-btn',onClick:A[2]||(A[2]=e=>(0,l.unref)(n).clearChat()),title:'清空对话'},'🗑')]),(0,l.createCommentVNode)(' 沉睡横幅 '),d.value?((0,l.openBlock)(),(0,l.createElementBlock)('div',sa,'💤 '+(0,l.toDisplayString)((0,l.unref)(n).selectedHero?.displayName)+' 正沉睡于英灵殿深处，只有模糊的梦呓……',1)):(0,l.createCommentVNode)('v-if',!0),(0,l.createCommentVNode)(' 共鸣状态条（英灵共鸣系统 v2：残响/羁绊/执念/被动/英灵技） '),(0,l.unref)(n).selectedHero?.isCompanion||d.value?(0,l.unref)(n).selectedHero?.isCompanion?((0,l.openBlock)(),(0,l.createElementBlock)(l.Fragment,{key:2},[(0,l.createCommentVNode)(' 同伴状态条（好感度/位置/状态） '),(0,l.createElementVNode)('div',Ba,[(0,l.createElementVNode)('div',ya,[A[9]||(A[9]=(0,l.createElementVNode)('span',{class:'companion-title'},'♥ 好感度',-1)),(0,l.createElementVNode)('span',ka,[(0,l.createTextVNode)((0,l.toDisplayString)(p.value),1),A[8]||(A[8]=(0,l.createElementVNode)('em',null,'/100',-1))]),(0,l.createElementVNode)('span',Ea,(0,l.toDisplayString)(f.value),1)]),(0,l.createElementVNode)('div',wa,[(0,l.createElementVNode)('div',{class:'companion-bar-fill',style:(0,l.normalizeStyle)({width:Math.min(100,p.value)+'%'})},null,4)]),(0,l.createElementVNode)('div',Na,[C.value?((0,l.openBlock)(),(0,l.createElementBlock)('span',_a,'📍 '+(0,l.toDisplayString)(C.value),1)):(0,l.createCommentVNode)('v-if',!0),u.value>0?((0,l.openBlock)(),(0,l.createElementBlock)('span',Sa,'❤️ '+(0,l.toDisplayString)(g.value)+'/'+(0,l.toDisplayString)(u.value),1)):(0,l.createCommentVNode)('v-if',!0),b.value.length?((0,l.openBlock)(),(0,l.createElementBlock)('span',Va,'⚠️ '+(0,l.toDisplayString)(b.value.join('、')),1)):(0,l.createCommentVNode)('v-if',!0),m.value?((0,l.openBlock)(),(0,l.createElementBlock)('span',za,'⚔ '+(0,l.toDisplayString)(m.value),1)):(0,l.createCommentVNode)('v-if',!0)])])],2112)):(0,l.createCommentVNode)('v-if',!0):((0,l.openBlock)(),(0,l.createElementBlock)('div',ia,[(0,l.createElementVNode)('div',la,[A[7]||(A[7]=(0,l.createElementVNode)('span',{class:'resonance-title'},'✦ 残响之力',-1)),(0,l.createElementVNode)('span',ca,[(0,l.createTextVNode)((0,l.toDisplayString)(v.value),1),A[6]||(A[6]=(0,l.createElementVNode)('em',null,'/100',-1))]),(0,l.createElementVNode)('span',{class:(0,l.normalizeClass)(['resonance-status','status-'+N.value])},(0,l.toDisplayString)(S.value),3),k.value>0?((0,l.openBlock)(),(0,l.createElementBlock)('span',da,'冷却 '+(0,l.toDisplayString)(k.value),1)):(0,l.createCommentVNode)('v-if',!0)]),(0,l.createElementVNode)('div',Aa,[(0,l.createElementVNode)('div',{class:(0,l.normalizeClass)(['resonance-bar-fill',{'resonance-bar-full':v.value>=100}]),style:(0,l.normalizeStyle)({width:Math.min(100,v.value)+'%'})},null,6)]),(0,l.createElementVNode)('div',pa,[(0,l.createElementVNode)('span',Ca,[(0,l.createTextVNode)('羁绊 '+(0,l.toDisplayString)(x.value)+' ',1),(0,l.createElementVNode)('span',ga,[(0,l.createElementVNode)('i',{style:(0,l.normalizeStyle)({width:Math.min(100,x.value)+'%'})},null,4)])]),(0,l.createElementVNode)('span',{class:'sub-item',title:y.value},'执念 '+(0,l.toDisplayString)(B.value)+'%',9,ua),E.value>0?((0,l.openBlock)(),(0,l.createElementBlock)('span',ba,'已释放 ×'+(0,l.toDisplayString)(E.value),1)):(0,l.createCommentVNode)('v-if',!0)]),D.value.length?((0,l.openBlock)(),(0,l.createElementBlock)('div',ma,[((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(D.value,e=>((0,l.openBlock)(),(0,l.createElementBlock)('span',{key:e,class:'passive-tag'},(0,l.toDisplayString)(e),1))),128))])):(0,l.createCommentVNode)('v-if',!0),(0,l.createElementVNode)('div',fa,[(0,l.createElementVNode)('button',{class:'skill-btn',disabled:!F.value,title:M.value,onClick:T},(0,l.toDisplayString)(V.value||'英灵技'),9,ha),c.value?((0,l.openBlock)(),(0,l.createElementBlock)('span',va,(0,l.toDisplayString)(c.value),1)):F.value?(0,l.createCommentVNode)('v-if',!0):((0,l.openBlock)(),(0,l.createElementBlock)('span',xa,(0,l.toDisplayString)(M.value),1))])])),(0,l.createCommentVNode)(' 消息列表 '),(0,l.createElementVNode)('div',{class:'chat-messages',ref_key:'messagesRef',ref:a},[0===(0,l.unref)(n).messages.length?((0,l.openBlock)(),(0,l.createElementBlock)('div',Da,[A[10]||(A[10]=(0,l.createElementVNode)('div',{class:'empty-seal'},'✧',-1)),(0,l.createElementVNode)('p',Fa,'与'+(0,l.toDisplayString)((0,l.unref)(n).selectedHero?.displayName)+'的对话即将开始…',1),A[11]||(A[11]=(0,l.createElementVNode)('p',{class:'empty-hint'},'在下方输入你的第一句话',-1))])):(0,l.createCommentVNode)('v-if',!0),((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)((0,l.unref)(n).messages,(e,t)=>((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:t,class:(0,l.normalizeClass)(['message-row','user'===e.role?'message-user':'message-assistant']),onMouseenter:e=>r.value=t,onMouseleave:A[4]||(A[4]=e=>r.value=-1)},['user'!==e.role?window.__iseriaAvatarVNode(l,(0,l.unref)(n).selectedHero?.displayName||(0,l.unref)(n).selectedHero?.name,!!(0,l.unref)(n).selectedHero?.isCompanion,(0,l.unref)(n).selectedHero?.log,null,34):(0,l.createCommentVNode)('v-if',!0),(0,l.createElementVNode)('div',$a,[(0,l.createElementVNode)('div',Ta,(0,l.toDisplayString)('user'===e.role?'你':(0,l.unref)(n).selectedHero?.displayName),1),(0,l.createCommentVNode)(' 编辑模式 '),o.value===t?((0,l.openBlock)(),(0,l.createElementBlock)('div',Pa,[(0,l.withDirectives)((0,l.createElementVNode)('textarea',{'onUpdate:modelValue':A[3]||(A[3]=e=>s.value=e),class:'message-edit-input',rows:'3',ref_for:!0,ref_key:'editTextareaRef',ref:i,onKeydown:(0,l.withKeys)((0,l.withModifiers)(e=>O(t),['ctrl']),['enter'])},null,40,Ia),[[l.vModelText,s.value]]),(0,l.createElementVNode)('div',ja,[(0,l.createElementVNode)('button',{class:'edit-action-btn edit-save',onClick:e=>O(t)},'✓ 保存',8,Oa),(0,l.createElementVNode)('button',{class:'edit-action-btn edit-cancel',onClick:j},'✗ 取消')])])):((0,l.openBlock)(),(0,l.createElementBlock)(l.Fragment,{key:1},[(0,l.createCommentVNode)(' 普通显示模式 '),(0,l.createElementVNode)('div',qa,(0,l.toDisplayString)(e.content),1)],2112)),(0,l.createCommentVNode)(' 消息操作按钮（悬停显示） '),r.value===t&&o.value!==t?((0,l.openBlock)(),(0,l.createElementBlock)('div',Ya,[(0,l.createElementVNode)('button',{class:'msg-action-btn',onClick:n=>function(e,n){o.value=e,s.value=n,(0,l.nextTick)(()=>{i.value&&i.value.focus()})}(t,e.content),title:'编辑'},'✏️',8,Ra),(0,l.createElementVNode)('button',{class:'msg-action-btn',onClick:e=>function(e){n.deleteMessage(e)}(t),title:'删除'},'🗑️',8,La),'assistant'===e.role?((0,l.openBlock)(),(0,l.createElementBlock)('button',{key:0,class:'msg-action-btn',onClick:e=>function(e){n.regenerateMessage(e)}(t),title:'重新生成'},'🔄',8,Ha)):(0,l.createCommentVNode)('v-if',!0)])):(0,l.createCommentVNode)('v-if',!0)])],42,Ma))),128)),(0,l.unref)(n).loading?((0,l.openBlock)(),(0,l.createElementBlock)('div',Ga,[(0,l.createElementVNode)('div',Wa,[(0,l.createElementVNode)('div',Ua,(0,l.toDisplayString)((0,l.unref)(n).selectedHero?.displayName),1),A[12]||(A[12]=(0,l.createElementVNode)('div',{class:'loading-dots'},[(0,l.createElementVNode)('span',{class:'dot'},'·'),(0,l.createElementVNode)('span',{class:'dot'},'·'),(0,l.createElementVNode)('span',{class:'dot'},'·')],-1))])])):(0,l.createCommentVNode)('v-if',!0)],512),(0,l.createCommentVNode)(' 输入区 '),(0,l.createElementVNode)('div',Qa,[(0,l.withDirectives)((0,l.createElementVNode)('textarea',{'onUpdate:modelValue':A[5]||(A[5]=e=>t.value=e),class:'chat-input',placeholder:d.value?'她正沉睡……':'输入你的话语…',onKeydown:(0,l.withKeys)((0,l.withModifiers)(I,['prevent']),['enter']),disabled:(0,l.unref)(n).loading||d.value,rows:'2'},null,40,Xa),[[l.vModelText,t.value]]),(0,l.createElementVNode)('button',{class:'send-btn',onClick:I,disabled:(0,l.unref)(n).loading||!t.value.trim()||d.value},(0,l.toDisplayString)((0,l.unref)(n).loading?'…':'✉'),9,Za)])]))}});i(459);const Ja=(0,Sn.A)(Ka,[['__scopeId','data-v-1e2420f2']]),er={class:'hero-detail'},nr={class:'detail-header'},tr={class:'detail-title'},ar={class:'hero-log-icon'},rr={class:'hero-name'},or={key:0,class:'sleep-chip'},sr={key:1,class:'awake-chip'},ir={class:'detail-body'},lr={class:'stat-card'},cr={class:'stat-row'},dr={class:'bar-bg'},Ar={class:'stat-row stat-row--sub'},pr={class:'stat-val'},Cr={class:'stat-val stat-val--status'},gr={class:'stat-row stat-row--sub'},ur={class:'stat-val'},br={key:0,class:'done-chip'},mr={key:0,class:'passive-line'},fr={class:'passive-tags'},hr={key:1,class:'skill-line'},vr={class:'skill-name'},xr={key:0,class:'cooldown-chip'},Br={key:0,class:'lore-card'},yr={class:'lore-title'},kr={class:'lore-body'},Er={key:1,class:'empty-hint'},wr={class:'detail-actions'},Nr=['disabled'],_r=(0,l.defineComponent)({__name:'HeroDetail',props:{hero:{}},setup(e){const n=e,t=q(),a=(0,l.computed)(()=>n.hero),r=(0,l.computed)(()=>t.hallInfo(a.value.displayName)),o=(0,l.computed)(()=>t.isHeroSleeping(a.value)),s=(0,l.computed)(()=>Number(r.value?.残响??0)),i=(0,l.computed)(()=>Number(r.value?.羁绊??0)),c=(0,l.computed)(()=>o.value?'沉睡':r.value?.状态||'苏醒'),d=(0,l.computed)(()=>{const e=t.spiritRuntime;return e?.名称&&(e.名称.includes(a.value.displayName)||a.value.displayName.includes(e.名称))?e:null}),A=(0,l.computed)(()=>String(d.value?.执念?.内容||r.value?.执念?.内容||'')),p=(0,l.computed)(()=>!!d.value?.执念?.是否完成||!!r.value?.执念完成),C=(0,l.computed)(()=>Object.keys(d.value?.被动效果||{})),g=(0,l.computed)(()=>String(d.value?.英灵技?.名称||'')),u=(0,l.computed)(()=>Number(d.value?.英灵技?.冷却||0)),b=(0,l.computed)(()=>{const e=a.value.content||'';if('(空)'===e)return[];const n=[],t=n=>{const t=e.match(new RegExp(`(?:^|\\n)\\s*${n}:\\s*([^\\n]+)`));return t?t[1].trim():''},r=n=>{const t=e.search(new RegExp(`\\n\\s*${n}:\\n`));if(t<0)return'';const a=e.slice(t+e.slice(t).indexOf('\n')+1),r=[];for(const e of a.split('\n')){const n=e.match(/^\s{4,}-\s+(.+)$/);if(n)r.push(n[1].trim());else if(r.length)break}return r.join('；')},o=t('身份'),s=t('时代'),i=t('死因'),l=t('外貌'),c=t('执念'),d=r('爱好'),A=r('厌恶'),p=r('习惯');return(o||s||i)&&n.push({title:'生前',text:[o,s,i].filter(Boolean).join('｜')}),l&&n.push({title:'外貌',text:l}),d&&n.push({title:'所爱',text:d}),A&&n.push({title:'所厌',text:A}),p&&n.push({title:'习惯',text:p}),c&&n.push({title:'执念',text:c}),n});function m(){t.selectHero(a.value)}return(e,n)=>((0,l.openBlock)(),(0,l.createElementBlock)('div',er,[(0,l.createCommentVNode)(' 顶部：返回 + 英灵名 '),(0,l.createElementVNode)('div',nr,[(0,l.createElementVNode)('button',{class:'back-btn',onClick:n[0]||(n[0]=e=>(0,l.unref)(t).goBack()),title:'返回列表'},'←'),(0,l.createElementVNode)('div',tr,[window.__iseriaAvatarVNode(l,a.value.displayName||a.value.name,!!a.value.isCompanion,a.value.log,ar,!0),(0,l.createElementVNode)('span',rr,(0,l.toDisplayString)(a.value.displayName),1),o.value?((0,l.openBlock)(),(0,l.createElementBlock)('span',or,'💤 沉睡')):((0,l.openBlock)(),(0,l.createElementBlock)('span',sr,'✦ 现界'))])]),(0,l.createElementVNode)('div',ir,[(0,l.createCommentVNode)(' 共鸣/羁绊数值卡 '),(0,l.createElementVNode)('div',lr,[(0,l.createElementVNode)('div',cr,[n[3]||(n[3]=(0,l.createElementVNode)('span',{class:'stat-label'},'残响之力',-1)),(0,l.createElementVNode)('span',{class:(0,l.normalizeClass)(['stat-val',{'stat-full':s.value>=100}])},[(0,l.createTextVNode)((0,l.toDisplayString)(s.value),1),n[2]||(n[2]=(0,l.createElementVNode)('em',null,'/100',-1))],2)]),(0,l.createElementVNode)('div',dr,[(0,l.createElementVNode)('i',{class:'bar-fill',style:(0,l.normalizeStyle)({width:Math.min(100,s.value)+'%'})},null,4)]),(0,l.createElementVNode)('div',Ar,[n[5]||(n[5]=(0,l.createElementVNode)('span',{class:'stat-label'},'羁绊',-1)),(0,l.createElementVNode)('span',pr,[(0,l.createTextVNode)((0,l.toDisplayString)(i.value),1),n[4]||(n[4]=(0,l.createElementVNode)('em',null,'/100',-1))]),n[6]||(n[6]=(0,l.createElementVNode)('span',{class:'stat-label stat-label--right'},'状态',-1)),(0,l.createElementVNode)('span',Cr,(0,l.toDisplayString)(c.value),1)]),(0,l.createElementVNode)('div',gr,[n[7]||(n[7]=(0,l.createElementVNode)('span',{class:'stat-label'},'执念',-1)),(0,l.createElementVNode)('span',ur,[(0,l.createTextVNode)((0,l.toDisplayString)(A.value||'尚未显化')+' ',1),p.value?((0,l.openBlock)(),(0,l.createElementBlock)('span',br,'已了结')):(0,l.createCommentVNode)('v-if',!0)])]),C.value.length?((0,l.openBlock)(),(0,l.createElementBlock)('div',mr,[n[8]||(n[8]=(0,l.createElementVNode)('span',{class:'stat-label'},'生效被动',-1)),(0,l.createElementVNode)('span',fr,[((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(C.value,e=>((0,l.openBlock)(),(0,l.createElementBlock)('span',{key:e,class:'passive-tag'},(0,l.toDisplayString)(e),1))),128))])])):(0,l.createCommentVNode)('v-if',!0),g.value?((0,l.openBlock)(),(0,l.createElementBlock)('div',hr,[n[9]||(n[9]=(0,l.createElementVNode)('span',{class:'stat-label'},'英灵技',-1)),(0,l.createElementVNode)('span',vr,(0,l.toDisplayString)(g.value),1),u.value>0?((0,l.openBlock)(),(0,l.createElementBlock)('span',xr,'冷却 '+(0,l.toDisplayString)(u.value),1)):(0,l.createCommentVNode)('v-if',!0)])):(0,l.createCommentVNode)('v-if',!0)]),(0,l.createCommentVNode)(' 世界书档案片段（从条目内容轻量提取） '),b.value.length?((0,l.openBlock)(),(0,l.createElementBlock)('div',Br,[((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(b.value,e=>((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:e.title,class:'lore-sec'},[(0,l.createElementVNode)('div',yr,(0,l.toDisplayString)(e.title),1),(0,l.createElementVNode)('div',kr,(0,l.toDisplayString)(e.text),1)]))),128))])):(0,l.createCommentVNode)('v-if',!0),'(空)'===a.value.content?((0,l.openBlock)(),(0,l.createElementBlock)('div',Er,'该英灵在世界书中暂无详细档案')):(0,l.createCommentVNode)('v-if',!0),(0,l.createCommentVNode)(' 操作 '),(0,l.createElementVNode)('div',wr,[(0,l.createElementVNode)('button',{class:'action-btn action-btn--primary',disabled:o.value,onClick:m},(0,l.toDisplayString)(o.value?'💤 沉睡中，无法交谈':'开始对话'),9,Nr),(0,l.createElementVNode)('button',{class:'action-btn',onClick:n[1]||(n[1]=e=>(0,l.unref)(t).openAnecdotes(a.value))},' 回忆碎片 '+(0,l.toDisplayString)((0,l.unref)(t).anecdoteCountOf(a.value))+'/'+(0,l.toDisplayString)(8),1)])])]))}});i(350);const Sr=(0,Sn.A)(_r,[['__scopeId','data-v-71a46520']]),Vr={class:'gallery-panel'},zr={class:'gallery-header'},Dr={class:'gallery-title'},Fr={class:'gallery-log'},Mr={class:'gallery-count'},$r={class:'gallery-body'},Tr=['onClick'],Pr={class:'frag-head'},Ir={class:'frag-title'},jr={class:'frag-angle'},Or={key:0,class:'frag-text'},qr={key:1,class:'frag-veil'},Yr={key:0,class:'gallery-empty'},Rr={class:'gallery-footer'},Lr=['disabled'],Hr={key:0,class:'bond-tip'},Gr=(0,l.defineComponent)({__name:'AnecdoteGallery',props:{hero:{}},setup(e){const n=e,t=q(),a=(0,l.computed)(()=>n.hero),r=(0,l.ref)(-1),o=(0,l.computed)(()=>t.anecdoteListOf(a.value)),s=(0,l.computed)(()=>{const e=t.bondTierOf(a.value);return 0===e?'羁绊尚浅 · 只能听到日常趣事':1===e?'羁绊渐深 · 她开始谈起故人与遗憾':'羁绊深厚 · 她愿意说出心底的秘密'});async function i(){const e=await t.generateAnecdote(a.value);!e.ok&&e.msg&&t.closeAnecdotes()}return(e,n)=>((0,l.openBlock)(),(0,l.createElementBlock)('div',{class:'gallery-overlay',onClick:n[1]||(n[1]=(0,l.withModifiers)(e=>(0,l.unref)(t).closeAnecdotes(),['self']))},[(0,l.createElementVNode)('div',Vr,[(0,l.createElementVNode)('div',zr,[(0,l.createElementVNode)('button',{class:'gallery-back',onClick:n[0]||(n[0]=e=>(0,l.unref)(t).closeAnecdotes()),title:'关闭'},'✕'),(0,l.createElementVNode)('div',Dr,[window.__iseriaAvatarVNode(l,a.value.displayName||a.value.name,!!a.value.isCompanion,a.value.log,Fr,!0),(0,l.createElementVNode)('span',null,'回忆碎片 · '+(0,l.toDisplayString)(a.value.displayName),1),(0,l.createElementVNode)('span',Mr,(0,l.toDisplayString)(o.value.length)+'/'+(0,l.toDisplayString)(8),1)])]),(0,l.createElementVNode)('div',$r,[(0,l.createCommentVNode)(' 已解锁 '),((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(o.value,(e,n)=>((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:n,class:(0,l.normalizeClass)(['frag-card',{'frag-card--open':r.value===n}]),onClick:e=>r.value=r.value===n?-1:n},[(0,l.createElementVNode)('div',Pr,[(0,l.createElementVNode)('span',Ir,'《'+(0,l.toDisplayString)(e.title)+'》',1),(0,l.createElementVNode)('span',jr,(0,l.toDisplayString)(e.angle),1)]),r.value===n?((0,l.openBlock)(),(0,l.createElementBlock)('div',Or,(0,l.toDisplayString)(e.text),1)):((0,l.openBlock)(),(0,l.createElementBlock)('div',qr,'点开细读…'))],10,Tr))),128)),(0,l.createCommentVNode)(' 未解锁（剪影槽位） '),((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(8-o.value.length,e=>((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:'lock'+e,class:'frag-card frag-card--locked'},[...n[2]||(n[2]=[(0,l.createElementVNode)('div',{class:'frag-lock'},'✦',-1),(0,l.createElementVNode)('div',{class:'frag-lock-text'},'羁绊更深时，她会讲起这段过往…',-1)])]))),128)),0===o.value.length?((0,l.openBlock)(),(0,l.createElementBlock)('div',Yr,[...n[3]||(n[3]=[(0,l.createElementVNode)('div',{class:'empty-seal'},'✧',-1),(0,l.createElementVNode)('p',null,'她还没向你提起过任何往事。',-1),(0,l.createElementVNode)('p',{class:'empty-hint'},'点击下方按钮，听她讲一段生前记忆',-1)])])):(0,l.createCommentVNode)('v-if',!0)]),(0,l.createElementVNode)('div',Rr,[(0,l.createElementVNode)('button',{class:'listen-btn',disabled:(0,l.unref)(t).anecdoteLoading||o.value.length>=8||(0,l.unref)(t).isHeroSleeping(a.value),onClick:i},(0,l.toDisplayString)((0,l.unref)(t).anecdoteLoading?'… 她正在回忆':o.value.length>=8?'碎片已集齐':'✦ 听一段往事'),9,Lr),s.value?((0,l.openBlock)(),(0,l.createElementBlock)('div',Hr,(0,l.toDisplayString)(s.value),1)):(0,l.createCommentVNode)('v-if',!0)])])]))}});i(489);const Wr=(0,Sn.A)(Gr,[['__scopeId','data-v-a95ac85a']]),Ur={class:'roundtable'},Qr={class:'rt-header'},Xr={class:'rt-pick-body'},Zr={class:'pick-grid'},Kr=['disabled','onClick'],Jr={class:'chip-log'},eo={class:'chip-name'},no={key:0,class:'chip-mark'},to={key:1,class:'chip-mark'},ao={class:'pick-grid'},ro=['onClick'],oo={class:'chip-log'},so={class:'chip-name'},io={class:'rt-footer'},lo=['disabled'],co={class:'rt-header'},Ao={class:'rt-chips'},po={key:0,class:'rt-empty'},Co={key:0,class:'rt-bubble rt-bubble--user'},go={class:'rt-turns'},uo={class:'rt-turn-name'},bo={key:0,class:'rt-turn-mood'},mo={class:'rt-bubble rt-bubble--round'},fo={key:1,class:'rt-row rt-row--round'},ho={class:'rt-input-area'},vo=['disabled','onKeydown'],xo=['disabled'],Bo=(0,l.defineComponent)({__name:'Roundtable',setup(e){const n=q(),t=(0,l.ref)(new Set),a=(0,l.ref)(''),r=(0,l.ref)(null),o=(0,l.computed)(()=>n.heroes),s=(0,l.computed)(()=>n.companions);function i(e){if(!e.uid)return;const n=(e.isCompanion?'c:':'h:')+e.uid;if(t.value.has(n))t.value.delete(n);else{if(t.value.size>=4)return void toastr.info('圆桌最多 4 人','英灵殿');t.value.add(n)}t.value=new Set(t.value)}function c(){const e=[...n.heroes,...n.companions].filter(e=>t.value.has((e.isCompanion?'c:':'h:')+e.uid));n.startRoundtable(e)}function d(){window.confirm('解散本次圆桌并清空谈话记录？')&&n.endRoundtable(!1)}async function A(){if(!a.value.trim()||n.rtLoading)return;const e=a.value;a.value='',await n.sendRoundtable(e),await(0,l.nextTick)(),p()}function p(){r.value&&(r.value.scrollTop=r.value.scrollHeight)}return(0,l.onMounted)(()=>{p()}),(e,p)=>((0,l.openBlock)(),(0,l.createElementBlock)('div',Ur,[(0,l.createCommentVNode)(' 选择参与者的阶段 '),(0,l.unref)(n).roundtable?((0,l.openBlock)(),(0,l.createElementBlock)(l.Fragment,{key:1},[(0,l.createCommentVNode)(' 圆桌谈话阶段 '),(0,l.createElementVNode)('div',co,[(0,l.createElementVNode)('button',{class:'back-btn',onClick:p[1]||(p[1]=e=>(0,l.unref)(n).endRoundtable(!0)),title:'保留会话返回列表'},'←'),p[8]||(p[8]=(0,l.createElementVNode)('div',{class:'rt-title'},'⚔ 圆桌夜谈',-1)),(0,l.createElementVNode)('button',{class:'dissolve-btn',onClick:d,title:'解散本次圆桌（清空记录）'},'解散'),(0,l.createElementVNode)('div',Ao,[((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)((0,l.unref)(n).roundtable.participants,e=>((0,l.openBlock)(),(0,l.createElementBlock)('span',{key:e.key,class:'rt-chip'},[window.__iseriaAvatarVNode(l,e.name,!!e.isCompanion,e.log,null,20),(0,l.createElementVNode)('span',null,(0,l.toDisplayString)(e.name),1)]))),128))])]),(0,l.createElementVNode)('div',{class:'rt-messages',ref_key:'rtRef',ref:r},[0===(0,l.unref)(n).roundtable.messages.length?((0,l.openBlock)(),(0,l.createElementBlock)('div',po,[...p[9]||(p[9]=[(0,l.createElementVNode)('div',{class:'rt-empty-seal'},'⚔',-1),(0,l.createElementVNode)('p',null,'英灵殿的灯火燃起，众人围坐……',-1),(0,l.createElementVNode)('p',{class:'rt-empty-hint'},'说点什么，开启这场夜谈吧',-1)])])):(0,l.createCommentVNode)('v-if',!0),((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)((0,l.unref)(n).roundtable.messages,(e,n)=>((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:n,class:(0,l.normalizeClass)(['rt-row','user'===e.role?'rt-row--user':'rt-row--round'])},[(0,l.createCommentVNode)(' 用户发言 '),'user'===e.role?((0,l.openBlock)(),(0,l.createElementBlock)('div',Co,(0,l.toDisplayString)(e.text),1)):((0,l.openBlock)(),(0,l.createElementBlock)(l.Fragment,{key:1},[(0,l.createCommentVNode)(' 圆桌发言（多段） '),(0,l.createElementVNode)('div',go,[((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(e.turns,(e,n)=>((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:n,class:'rt-turn'},[(0,l.createElementVNode)('div',{class:'rt-turn-head'},[window.__iseriaAvatarVNode(l,e.name,!1,'✦',null,28),(0,l.createElementVNode)('span',uo,(0,l.toDisplayString)(e.name),1),e.mood?((0,l.openBlock)(),(0,l.createElementBlock)('span',bo,(0,l.toDisplayString)(e.mood),1)):(0,l.createCommentVNode)('v-if',!0)]),(0,l.createElementVNode)('div',mo,(0,l.toDisplayString)(e.text),1)]))),128))])],2112))],2))),128)),(0,l.unref)(n).rtLoading?((0,l.openBlock)(),(0,l.createElementBlock)('div',fo,[...p[10]||(p[10]=[(0,l.createStaticVNode)('<div class="rt-turns" data-v-d713f876><div class="rt-turn" data-v-d713f876><span class="rt-turn-name" data-v-d713f876>圆桌</span><div class="rt-bubble rt-bubble--round" data-v-d713f876><span class="rt-dots" data-v-d713f876><i data-v-d713f876>·</i><i data-v-d713f876>·</i><i data-v-d713f876>·</i></span></div></div></div>',1)])])):(0,l.createCommentVNode)('v-if',!0)],512),(0,l.createElementVNode)('div',ho,[(0,l.withDirectives)((0,l.createElementVNode)('textarea',{'onUpdate:modelValue':p[2]||(p[2]=e=>a.value=e),class:'rt-input',placeholder:'对圆桌说点什么…',rows:'2',disabled:(0,l.unref)(n).rtLoading,onKeydown:(0,l.withKeys)((0,l.withModifiers)(A,['prevent']),['enter'])},null,40,vo),[[l.vModelText,a.value]]),(0,l.createElementVNode)('button',{class:'rt-send',disabled:(0,l.unref)(n).rtLoading||!a.value.trim(),onClick:A},(0,l.toDisplayString)((0,l.unref)(n).rtLoading?'…':'✉'),9,xo)])],64)):((0,l.openBlock)(),(0,l.createElementBlock)(l.Fragment,{key:0},[(0,l.createElementVNode)('div',Qr,[(0,l.createElementVNode)('button',{class:'back-btn',onClick:p[0]||(p[0]=e=>(0,l.unref)(n).endRoundtable(!0))},'←'),p[3]||(p[3]=(0,l.createElementVNode)('div',{class:'rt-title'},'⚔ 英灵殿圆桌',-1)),p[4]||(p[4]=(0,l.createElementVNode)('span',{class:'rt-sub'},'选择参与夜谈的角色（2~4 人）',-1))]),p[7]||(p[7]=(0,l.createTextVNode)()),(0,l.createElementVNode)('div',Xr,[p[5]||(p[5]=(0,l.createElementVNode)('div',{class:'pick-group-title'},'✦ 英灵',-1)),(0,l.createElementVNode)('div',Zr,[((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(o.value,e=>((0,l.openBlock)(),(0,l.createElementBlock)('button',{key:e.uid,class:(0,l.normalizeClass)(['pick-chip',{'pick-chip--on':t.value.has(e.uid),'pick-chip--off':!e.enabled||(0,l.unref)(n).isHeroSleeping(e)}]),disabled:!e.enabled||(0,l.unref)(n).isHeroSleeping(e),onClick:n=>i(e)},[window.__iseriaAvatarVNode(l,e.displayName||e.name,!1,e.log,Jr,20),(0,l.createElementVNode)('span',eo,(0,l.toDisplayString)(e.displayName),1),(0,l.unref)(n).isHeroSleeping(e)?((0,l.openBlock)(),(0,l.createElementBlock)('span',no,'💤')):e.enabled?(0,l.createCommentVNode)('v-if',!0):((0,l.openBlock)(),(0,l.createElementBlock)('span',to,'沉寂'))],10,Kr))),128))]),p[6]||(p[6]=(0,l.createElementVNode)('div',{class:'pick-group-title'},'🧑 同伴',-1)),(0,l.createElementVNode)('div',ao,[((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(s.value,e=>((0,l.openBlock)(),(0,l.createElementBlock)('button',{key:e.uid,class:(0,l.normalizeClass)(['pick-chip',{'pick-chip--on':t.value.has(e.uid)}]),onClick:n=>i(e)},[window.__iseriaAvatarVNode(l,e.displayName||e.name,!0,e.log,oo,20),(0,l.createElementVNode)('span',so,(0,l.toDisplayString)(e.displayName),1)],10,ro))),128))])]),(0,l.createElementVNode)('div',io,[(0,l.createElementVNode)('button',{class:'start-btn',disabled:t.value.size<2,onClick:c},' 开始夜谈（'+(0,l.toDisplayString)(t.value.size)+'/4） ',9,lo)])],64))]))}});i(225);const yo=(0,Sn.A)(Bo,[['__scopeId','data-v-d713f876']]),ko={key:0,class:'floating-ball','data-drag-handle':'1'},Eo={class:'parchment-panel'},wo={class:'tab-bar'},No={class:'tab-count'},_o={class:'tab-count'},So={key:0,class:'panel-content'},Vo={class:'refresh-bar'},zo={key:0},Do={class:'hero-list'},Fo=['onClick'],Mo={class:'hero-card-icon'},$o={class:'hero-log'},To={class:'hero-card-info'},Po={class:'hero-card-name'},Io={class:'hero-card-status'},jo={key:0,class:'status-badge status-sleep'},Oo={class:'status-badge status-frag'},qo={class:'hero-card-stats'},Yo={class:'mini-stat'},Ro={key:0,class:'empty-state'},Lo={class:'hero-list'},Ho=['onClick'],Go={class:'hero-card-icon'},Wo={class:'hero-log'},Uo={class:'hero-card-info'},Qo={class:'hero-card-name'},Xo={class:'hero-card-status'},Zo={class:'status-badge status-info'},Ko={key:1,class:'status-badge status-hurt'},Jo={class:'hero-card-stats'},es={class:'mini-stat'},ns={class:'mini-stat'},ts={key:0,class:'empty-state'},as={key:1,class:'panel-content panel-content--full'},rs={key:2,class:'panel-content panel-content--full'},os={key:3,class:'panel-content panel-content--full'},ss=(0,l.defineComponent)({__name:'App',props:{panelState:{}},setup(e){const n=q();function t(e){return n.hallInfo(e.displayName||'')}function a(e){const n=e.companionInfo;if(!n||!n.hpMax)return'';const t=n.hpNow/n.hpMax;return t<.3?'status-hurt':t<.7?'status-mid':'status-health'}async function r(){await n.loadHeroesFromWorldbook(),n.refreshSpiritRuntime()}return(o,s)=>((0,l.openBlock)(),(0,l.createElementBlock)(l.Fragment,null,[(0,l.createCommentVNode)(' 折叠状态：精美悬浮球（非截取界面） '),e.panelState.expanded?((0,l.openBlock)(),(0,l.createElementBlock)(l.Fragment,{key:1},[(0,l.createCommentVNode)(' 展开状态：完整面板 '),(0,l.createElementVNode)('div',Eo,[s[16]||(s[16]=(0,l.createStaticVNode)('<div class="parchment-border-top" data-v-5a04ccc5></div><div class="panel-header" data-drag-handle="1" data-v-5a04ccc5><div class="header-ornament-left" data-v-5a04ccc5>❧</div><div class="header-title" data-v-5a04ccc5><span class="title-icon" data-v-5a04ccc5>✦</span><span class="title-text" data-v-5a04ccc5>英灵殿</span></div><div class="header-ornament-right" data-v-5a04ccc5>❧</div></div>',2)),(0,l.createCommentVNode)(' 标签切换栏 '),(0,l.createElementVNode)('div',wo,[(0,l.createElementVNode)('button',{class:(0,l.normalizeClass)(['tab-btn',{'tab-btn--active':'heroes'===(0,l.unref)(n).activeTab}]),onClick:s[0]||(s[0]=e=>(0,l.unref)(n).switchTab('heroes'))},[s[4]||(s[4]=(0,l.createElementVNode)('span',{class:'tab-icon'},'✦',-1)),s[5]||(s[5]=(0,l.createElementVNode)('span',{class:'tab-label'},'英灵殿',-1)),(0,l.createElementVNode)('span',No,(0,l.toDisplayString)((0,l.unref)(n).heroes.length),1)],2),(0,l.createElementVNode)('button',{class:(0,l.normalizeClass)(['tab-btn',{'tab-btn--active':'companions'===(0,l.unref)(n).activeTab}]),onClick:s[1]||(s[1]=e=>(0,l.unref)(n).switchTab('companions'))},[s[6]||(s[6]=(0,l.createElementVNode)('span',{class:'tab-icon'},'🧑',-1)),s[7]||(s[7]=(0,l.createElementVNode)('span',{class:'tab-label'},'同伴',-1)),(0,l.createElementVNode)('span',_o,(0,l.toDisplayString)((0,l.unref)(n).companions.length),1)],2)]),'list'===(0,l.unref)(n).viewMode?((0,l.openBlock)(),(0,l.createElementBlock)('div',So,[(0,l.createElementVNode)('div',Vo,[(0,l.createElementVNode)('button',{class:'parchment-btn refresh-btn',onClick:r},[...s[8]||(s[8]=[(0,l.createElementVNode)('span',{class:'btn-icon'},'⟳',-1),(0,l.createElementVNode)('span',{class:'btn-text'},'刷新列表',-1)])]),'heroes'===(0,l.unref)(n).activeTab?((0,l.openBlock)(),(0,l.createElementBlock)('button',{key:0,class:'parchment-btn roundtable-btn',onClick:s[2]||(s[2]=e=>(0,l.unref)(n).viewMode='roundtable')},[...s[9]||(s[9]=[(0,l.createElementVNode)('span',{class:'btn-icon'},'⚔',-1),(0,l.createElementVNode)('span',{class:'btn-text'},'圆桌夜谈',-1)])])):(0,l.createCommentVNode)('v-if',!0)]),(0,l.createCommentVNode)(' 英灵殿列表 '),'heroes'===(0,l.unref)(n).activeTab?((0,l.openBlock)(),(0,l.createElementBlock)('div',zo,[(0,l.createElementVNode)('div',Do,[((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)((0,l.unref)(n).heroes,e=>((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:e.uid,class:(0,l.normalizeClass)(['hero-card',{'hero-card--disabled':!e.enabled}]),onClick:t=>(0,l.unref)(n).openDetail(e)},[(0,l.createElementVNode)('div',Mo,[window.__iseriaAvatarVNode(l,e.displayName||e.name,!1,e.log,$o,!1)]),(0,l.createElementVNode)('div',To,[(0,l.createElementVNode)('div',Po,(0,l.toDisplayString)(e.displayName),1),(0,l.createElementVNode)('div',Io,[(0,l.createElementVNode)('span',{class:(0,l.normalizeClass)(['status-badge',e.enabled?'status-on':'status-off'])},(0,l.toDisplayString)(e.enabled?'现界':'沉寂'),3),'沉睡'===t(e)?.状态?((0,l.openBlock)(),(0,l.createElementBlock)('span',jo,'沉睡')):(0,l.createCommentVNode)('v-if',!0),(0,l.createElementVNode)('span',Oo,' 碎片 '+(0,l.toDisplayString)((0,l.unref)(n).anecdoteCountOf(e))+'/8 ',1)]),(0,l.createElementVNode)('div',qo,[(0,l.createElementVNode)('span',{class:(0,l.normalizeClass)(['mini-stat',{'mini-stat--full':t(e)?.残响>=100}])},' 残响 '+(0,l.toDisplayString)(t(e)?.残响??'—'),3),(0,l.createElementVNode)('span',Yo,'羁绊 '+(0,l.toDisplayString)(t(e)?.羁绊??'—'),1)])]),s[10]||(s[10]=(0,l.createElementVNode)('div',{class:'hero-card-arrow'},'→',-1))],10,Fo))),128))]),0===(0,l.unref)(n).heroes.length?((0,l.openBlock)(),(0,l.createElementBlock)('div',Ro,[...s[11]||(s[11]=[(0,l.createElementVNode)('div',{class:'empty-rune'},'✙',-1),(0,l.createElementVNode)('p',{class:'empty-desc'},'未检测到伊瑟利亚世界书中的英灵条目',-1),(0,l.createElementVNode)('p',{class:'empty-hint'},'请确保世界书「伊瑟利亚3.9」已启用并包含英灵条目',-1)])])):(0,l.createCommentVNode)('v-if',!0)])):((0,l.openBlock)(),(0,l.createElementBlock)(l.Fragment,{key:1},[(0,l.createCommentVNode)(' 同伴列表 '),(0,l.createElementVNode)('div',null,[(0,l.createElementVNode)('div',Lo,[((0,l.openBlock)(!0),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)((0,l.unref)(n).companions,e=>((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:e.uid,class:'hero-card hero-card--companion',onClick:t=>(0,l.unref)(n).selectHero(e)},[(0,l.createElementVNode)('div',Go,[window.__iseriaAvatarVNode(l,e.displayName||e.name,!0,e.log,Wo,!1)]),(0,l.createElementVNode)('div',Uo,[(0,l.createElementVNode)('div',Qo,[(0,l.createTextVNode)((0,l.toDisplayString)(e.displayName)+' ',1),s[12]||(s[12]=(0,l.createElementVNode)('span',{class:'companion-tag'},'同伴',-1))]),(0,l.createElementVNode)('div',Xo,[s[13]||(s[13]=(0,l.createElementVNode)('span',{class:'status-badge status-on'},'同行',-1)),(0,l.createElementVNode)('span',Zo,(0,l.toDisplayString)(e.companionInfo?.当前位置||'位置未知'),1),e.companionInfo?.hpMax?((0,l.openBlock)(),(0,l.createElementBlock)('span',{key:0,class:(0,l.normalizeClass)(['status-badge',a(e)])},' HP '+(0,l.toDisplayString)(e.companionInfo.hpNow)+'/'+(0,l.toDisplayString)(e.companionInfo.hpMax),3)):(0,l.createCommentVNode)('v-if',!0),e.companionInfo?.异常状态?.length?((0,l.openBlock)(),(0,l.createElementBlock)('span',Ko,(0,l.toDisplayString)(e.companionInfo.异常状态.join('、')),1)):(0,l.createCommentVNode)('v-if',!0)]),(0,l.createElementVNode)('div',Jo,[(0,l.createElementVNode)('span',es,'好感度 '+(0,l.toDisplayString)(e.companionInfo?.好感度??'—'),1),(0,l.createElementVNode)('span',ns,'等阶 '+(0,l.toDisplayString)(e.companionInfo?.等阶||'普通'),1)])]),s[14]||(s[14]=(0,l.createElementVNode)('div',{class:'hero-card-arrow'},'→',-1))],8,Ho))),128))]),0===(0,l.unref)(n).companions.length?((0,l.openBlock)(),(0,l.createElementBlock)('div',ts,[...s[15]||(s[15]=[(0,l.createElementVNode)('div',{class:'empty-rune'},'✙',-1),(0,l.createElementVNode)('p',{class:'empty-desc'},'暂无同伴',-1),(0,l.createElementVNode)('p',{class:'empty-hint'},'stat_data.同伴 中无数据',-1)])])):(0,l.createCommentVNode)('v-if',!0)])],2112))])):'chat'===(0,l.unref)(n).viewMode?((0,l.openBlock)(),(0,l.createElementBlock)('div',as,[(0,l.createVNode)(Ja)])):'detail'===(0,l.unref)(n).viewMode&&(0,l.unref)(n).selectedHero?((0,l.openBlock)(),(0,l.createElementBlock)('div',rs,[(0,l.createVNode)(Sr,{hero:(0,l.unref)(n).selectedHero},null,8,['hero'])])):'roundtable'===(0,l.unref)(n).viewMode?((0,l.openBlock)(),(0,l.createElementBlock)('div',os,[(0,l.createVNode)(yo)])):(0,l.createCommentVNode)('v-if',!0),(0,l.createCommentVNode)(' 回忆碎片收集墙（覆盖层） '),(0,l.unref)(n).anecdoteViewHero?((0,l.openBlock)(),(0,l.createBlock)(Wr,{key:4,hero:(0,l.unref)(n).anecdoteViewHero},null,8,['hero'])):(0,l.createCommentVNode)('v-if',!0),s[17]||(s[17]=(0,l.createElementVNode)('div',{class:'panel-footer'},[(0,l.createElementVNode)('span',{class:'footer-text'},'✦ 英灵殿 · 永世长存 ✦')],-1)),s[18]||(s[18]=(0,l.createElementVNode)('div',{class:'parchment-border-bottom'},null,-1))])],2112)):((0,l.openBlock)(),(0,l.createElementBlock)('div',ko,[...s[3]||(s[3]=[(0,l.createStaticVNode)('<div class="ball-outer-ring" data-v-5a04ccc5></div><div class="ball-glow" data-v-5a04ccc5></div><div class="ball-core" data-v-5a04ccc5><span class="ball-rune" data-v-5a04ccc5>✦</span></div><div class="ball-sparkle ball-sparkle--1" data-v-5a04ccc5></div><div class="ball-sparkle ball-sparkle--2" data-v-5a04ccc5></div><div class="ball-sparkle ball-sparkle--3" data-v-5a04ccc5></div>',6)])]))],2112))}});i(22);const is=(0,Sn.A)(ss,[['__scopeId','data-v-5a04ccc5']]),ls={key:0,class:'hub-ball','data-fab-ball':'1'},cs={class:'hub-shell'},ds={class:'hub-header','data-drag-handle':'1'},As={class:'hub-header__title'},ps={class:'hub-header__actions'},Cs=['title'],gs={class:'hub-body'},us={class:'hub-rail'},bs=['onClick'],ms={class:'hub-rail__icon'},fs={class:'hub-rail__label'},hs=(0,l.defineComponent)({__name:'App',props:{panelState:{},requestCollapse:{type:Function},requestResize:{type:Function},requestToggleMaximize:{type:Function},winLayout:{}},setup(e){const n=e,t=(0,l.computed)(()=>!0===n.winLayout?.maximized),a={expanded:!0,collapsed:!1},r=[{id:'plot',icon:'📖',label:'剧情规划'},{id:'hero',icon:'✦',label:'英灵殿'},{id:'summary',icon:'📜',label:'总结档案'},{id:'arena',icon:'⚔️',label:'竞技场'},{id:'tools',icon:'🧰',label:'账本·体检'}],o=(0,l.ref)('plot'),s=(0,l.computed)(()=>r.find(e=>e.id===o.value)||r[0]);function i(e){const t=e.currentTarget,a=t.closest('.hub-shell');if(!a)return;const r=a.offsetWidth,o=a.offsetHeight,s=e.clientX,i=e.clientY,l=e.pointerId;let c=r,d=o,A=!1;try{t.setPointerCapture(l)}catch{}const p=e=>{!A&&e.pointerId===l&&1&e.buttons?(c=Math.max(380,r+(e.clientX-s)),d=Math.max(460,o+(e.clientY-i)),a.style.width=`${c}px`,a.style.height=`${d}px`):C()},C=()=>{A||(A=!0,t.removeEventListener('pointermove',p),t.removeEventListener('pointerup',C),t.removeEventListener('pointercancel',C),t.removeEventListener('lostpointercapture',C),c===r&&d===o||n.requestResize(c,d))};t.addEventListener('pointermove',p),t.addEventListener('pointerup',C),t.addEventListener('pointercancel',C),t.addEventListener('lostpointercapture',C)}return(n,c)=>((0,l.openBlock)(),(0,l.createElementBlock)(l.Fragment,null,[(0,l.createCommentVNode)(' 折叠态：统一悬浮球 '),e.panelState.expanded?((0,l.openBlock)(),(0,l.createElementBlock)(l.Fragment,{key:1},[(0,l.createCommentVNode)(' 展开态：羊皮纸工作台（侧栏模块 + 内容区 + 缩放手柄） '),(0,l.createElementVNode)('div',cs,[(0,l.createElementVNode)('header',ds,[c[3]||(c[3]=(0,l.createElementVNode)('span',{class:'hub-header__orn'},'✦',-1)),(0,l.createElementVNode)('span',As,(0,l.toDisplayString)(s.value.label),1),c[4]||(c[4]=(0,l.createElementVNode)('span',{class:'hub-header__orn'},'✦',-1)),(0,l.createElementVNode)('div',ps,[(0,l.createElementVNode)('button',{class:'hub-icon-btn',type:'button',title:t.value?'还原窗口':'铺满窗口',onClick:c[0]||(c[0]=(0,l.withModifiers)(n=>e.requestToggleMaximize(),['stop']))},(0,l.toDisplayString)(t.value?'❐':'⛶'),9,Cs),(0,l.createElementVNode)('button',{class:'hub-icon-btn',type:'button',title:'收起',onClick:c[1]||(c[1]=(0,l.withModifiers)((...n)=>e.requestCollapse&&e.requestCollapse(...n),['stop']))},'─')])]),(0,l.createElementVNode)('div',gs,[(0,l.createCommentVNode)(' 左侧模块栏 '),(0,l.createElementVNode)('nav',us,[((0,l.openBlock)(),(0,l.createElementBlock)(l.Fragment,null,(0,l.renderList)(r,e=>(0,l.createElementVNode)('button',{key:e.id,type:'button',class:(0,l.normalizeClass)(['hub-rail__item',{'hub-rail__item--active':e.id===o.value}]),onClick:n=>o.value=e.id},[(0,l.createElementVNode)('span',ms,(0,l.toDisplayString)(e.icon),1),(0,l.createElementVNode)('span',fs,(0,l.toDisplayString)(e.label),1)],10,bs)),64)),c[5]||(c[5]=(0,l.createElementVNode)('div',{class:'hub-rail__spacer'},null,-1)),c[6]||(c[6]=(0,l.createElementVNode)('div',{class:'hub-rail__foot'},[(0,l.createTextVNode)('伊瑟利亚'),(0,l.createElementVNode)('br'),(0,l.createTextVNode)('工作台')],-1))]),(0,l.createCommentVNode)(' 内容区 '),(0,l.createElementVNode)('main',{class:(0,l.normalizeClass)(['hub-content',{'hub-content--flush':'hero'===o.value}])},['tools'===o.value?((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:4,id:'iseria-tools-host',style:'padding:8px;overflow-y:auto;height:100%;box-sizing:border-box;',ref:el=>{if(el&&window.__iseriaRenderToolsInto)setTimeout(()=>window.__iseriaRenderToolsInto(el),0)}},'',512)):'arena'===o.value?((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:3,id:'arx-hub-host',style:'padding:0;overflow:hidden;height:100%;box-sizing:border-box;',ref:el=>{if(el){if(window.__iseriaMountArenaInto)setTimeout(()=>window.__iseriaMountArenaInto(el),0)}else if(window.__iseriaUnmountArena)window.__iseriaUnmountArena()}},'',512)):('plot'===o.value?((0,l.openBlock)(),(0,l.createBlock)(Vn,{key:0})):'hero'===o.value?((0,l.openBlock)(),(0,l.createBlock)(is,{key:1,'panel-state':a})):((0,l.openBlock)(),(0,l.createBlock)(Kt,{key:2})))],2)]),(0,l.createCommentVNode)(' 右下角缩放手柄 '),t.value?(0,l.createCommentVNode)('v-if',!0):((0,l.openBlock)(),(0,l.createElementBlock)('div',{key:0,class:'hub-resize',title:'拖拽调整窗口大小',onPointerdown:(0,l.withModifiers)(i,['stop','prevent'])},null,32))])],2112)):((0,l.openBlock)(),(0,l.createElementBlock)('div',ls,[...c[2]||(c[2]=[(0,l.createStaticVNode)('<div class="hub-ball__glow" data-v-2a5cc544></div><div class="hub-ball__core" data-v-2a5cc544><svg class="hub-ball__icon" viewBox="0 0 28 28" width="26" height="26" fill="none" aria-hidden="true" data-v-2a5cc544><g stroke="currentColor" stroke-width="1.1" opacity="0.7" stroke-linecap="round" data-v-2a5cc544><line x1="14" y1="1.6" x2="14" y2="4.4" data-v-2a5cc544></line><line x1="14" y1="23.6" x2="14" y2="26.4" data-v-2a5cc544></line><line x1="1.6" y1="14" x2="4.4" y2="14" data-v-2a5cc544></line><line x1="23.6" y1="14" x2="26.4" y2="14" data-v-2a5cc544></line><line x1="5.3" y1="5.3" x2="7.5" y2="7.5" data-v-2a5cc544></line><line x1="20.5" y1="20.5" x2="22.7" y2="22.7" data-v-2a5cc544></line><line x1="22.7" y1="5.3" x2="20.5" y2="7.5" data-v-2a5cc544></line><line x1="7.5" y1="20.5" x2="5.3" y2="22.7" data-v-2a5cc544></line></g><circle cx="14" cy="14" r="9.6" stroke="currentColor" stroke-width="1" opacity="0.45" data-v-2a5cc544></circle><path d="M14 3.8 L15.4 11 L15.4 12.6 L12.6 12.6 L12.6 11 Z" fill="currentColor" data-v-2a5cc544></path><path d="M10 13.4 L18 13.4 L18 14.4 L16.4 15.2 L11.6 15.2 L10 14.4 Z" fill="currentColor" data-v-2a5cc544></path><path d="M12.8 15.2 L15.2 15.2 L15.2 17.6 L12.8 17.6 Z" fill="currentColor" data-v-2a5cc544></path><path d="M14 17.4 L15.4 19.4 L14 21.4 L12.6 19.4 Z" fill="currentColor" data-v-2a5cc544></path></svg></div>',2)])]))],2112))}});i(750),i(756);const vs=(0,Sn.A)(hs,[['__scopeId','data-v-2a5cc544']]);globalThis.__VUE_PROD_DEVTOOLS__=!1,globalThis.__VUE_OPTIONS_API__=!1,globalThis.__VUE_PROD_HYDRATION_MISMATCH_DETAILS__=!1;const xs=(0,l.reactive)({expanded:!1,collapsed:!1}),Bs=window.parent||window;function ys(){return Bs?.document??document}function ks(){return ys().body}function Es(){return{w:Bs.innerWidth||1280,h:Bs.innerHeight||720}}function ws(){try{const e=SillyTavern.getCurrentChatId();if(e)return e.replace(/[^a-zA-Z0-9\u4e00-\u9fa5_-]/g,'_')}catch{}return`chat_${Date.now()}`}function Ns(e,n,t){return Math.min(Math.max(e,n),t)}const _s='iseria_hub_layout_v1';const Ss=(0,l.reactive)(function(){try{const e=Bs.localStorage?.getItem(_s);if(e){const n=JSON.parse(e);return{w:Ns(+n.w||480,380,4e3),h:Ns(+n.h||640,460,4e3),maximized:!!n.maximized}}}catch{}return{w:480,h:640,maximized:!1}}());function Vs(e){try{Bs.localStorage?.setItem(_s,JSON.stringify({...Ss,...e}))}catch{}}function zs(){const e=Es();return Ss.maximized?{w:Math.max(320,e.w-16),h:Math.max(380,e.h-16)}:{w:Ns(Ss.w,380,Math.max(380,e.w-16)),h:Ns(Ss.h,460,Math.max(460,e.h-16))}}function Ds(){if(!qs)return;const e=zs();qs.style.width=`${e.w}px`,qs.style.height=`${e.h}px`}function Fs(){if(!qs)return;const e=Es(),n=zs(),t=parseFloat(qs.style.left)||0,a=parseFloat(qs.style.top)||0;qs.style.left=`${Ns(t,0,Math.max(0,e.w-n.w))}px`,qs.style.top=`${Ns(a,0,Math.max(0,e.h-n.h))}px`}function Ms(e,n){Ss.maximized=!1,Ss.w=Math.round(e),Ss.h=Math.round(n),Vs({}),Ds(),Fs()}function $s(){Ss.maximized=!Ss.maximized,Vs({}),Ds(),qs&&xs.expanded&&(Ss.maximized?(qs.style.left='8px',qs.style.top='8px'):Fs())}const Ts='__WXHL_INTEGRATED_FLOATING_WINDOW_SINGLETON__',Ps='data-integrated-float-root',Is=`[${Ps}="1"]`;function js(){const e=Bs;return e[Ts]||(e[Ts]={hostEl:null,mounted:!1}),e[Ts]}function Os(){const e=js(),n=function(){const e=Array.from(ys().querySelectorAll(Is));if(!e.length)return null;const[n,...t]=e;return t.forEach(e=>e.remove()),n}();if(n)return e.hostEl=n,n;const t=ys().createElement('div');return t.setAttribute(Ps,'1'),t.setAttribute('script_id',getScriptId()),t.style.position='fixed',t.style.left='0px',t.style.top='0px',t.style.width='56px',t.style.height='56px',t.style.zIndex='2147483647',t.style.overflow='visible',t.style.background='transparent',t.style.transition='width 0.25s ease, height 0.25s ease',ks().appendChild(t),e.hostEl=t,t}let qs=null,Ys=0,Rs=0,Ls=0,Hs=0,Gs=!1,Ws=!1,Us=null;let Qs=0;function Xs(){const e=Date.now();e-Qs<200||(Qs=e,xs.expanded=!xs.expanded,xs.collapsed=!xs.expanded,qs&&(xs.expanded?(Ds(),Fs()):(qs.style.width='56px',qs.style.height='56px')))}$(()=>{console.log('[功能整合悬浮窗] 脚本开始加载...');try{const n=e();t(n);const a=m(),r=q(),o=x();try{o.initialize(ws())}catch(e){console.warn('[功能整合悬浮窗] summary 初始化失败，继续显示悬浮窗',e)}try{o.setContextProvider(e=>{if(!o.settings.plannerLink)return'';const n=[],t=a.storyState;t?.currentGoal&&(n.push(`当前阶段：${t.stage} · 序列${t.sequence}`),n.push(`当前目标：${t.currentGoal}`),t.nextMove&&n.push(`下一步：${t.nextMove}`),t.activeConflicts?.length&&n.push(`进行中冲突：${t.activeConflicts.join('；')}`),t.completed?.length&&n.push(`已达成：${t.completed.slice(-3).join('；')}`));const r=a.latestNpcByName(!1);return r?.npcs?.length&&n.push(`周围主要NPC/同伴：${r.npcs.map(e=>e.name).join('、')}`),n.join('\n')})}catch(e){console.warn('[功能整合悬浮窗] context provider 注册失败',e)}try{window.__iseriaHubStores={plot:a,summary:o},a.setSummaryProvider(()=>{const e=o.buildInjectionText();return e?.text||''})}catch(e){console.warn('[功能整合悬浮窗] summary provider 注册失败',e)}replaceScriptButtons([{name:'✦ 一键规划',visible:!0},{name:'🚀 生成推进',visible:!0},{name:'📜 生成总结',visible:!0}]);const s=js();if(s.mounted&&s.hostEl?.isConnected)return qs=s.hostEl,void console.log('[功能整合悬浮窗] 检测到已存在实例，跳过重复挂载');const i=Es();qs=Os(),qs.style.left=`${Math.max(12,i.w-78)}px`,qs.style.top=`${Math.max(12,i.h-78)}px`,qs.style.width='56px',qs.style.height='56px',qs.style.zIndex='2147483647',qs.style.overflow='visible',qs.style.background='transparent',qs.style.transition='width 0.25s ease, height 0.25s ease';const{destroy:d}=(()=>{const e=ys(),n=$(e.createElement('div')).attr('script_id',getScriptId()).append($('head > style',document).clone());return e.head.appendChild(n[0]),{destroy:()=>n.remove()}})();try{(0,l.createApp)(vs,{panelState:xs,requestCollapse:()=>Xs(),requestResize:Ms,requestToggleMaximize:$s,winLayout:Ss}).use(n).mount(qs),s.mounted=!0}catch(e){s.mounted=!1,console.error('[功能整合悬浮窗] 挂载失败，显示兜底球',e),qs&&(qs.innerHTML='',qs.style.width='56px',qs.style.height='56px',qs.style.display='flex',qs.style.alignItems='center',qs.style.justifyContent='center',qs.style.borderRadius='999px',qs.style.background='linear-gradient(135deg, #8b5cf6, #3b82f6)',qs.style.color='#fff',qs.style.fontSize='22px',qs.style.boxShadow='0 10px 24px rgba(107, 33, 168, 0.35)',qs.style.visibility='visible',qs.style.opacity='1',qs.textContent='✦')}qs.addEventListener('pointerdown',e=>{if(!qs||0!==e.button)return;if(Ws=function(e){if(!e)return!1;const n=e;return!n.closest?.('button, input, select, textarea, a, label')&&!!n.closest?.('[data-fab-ball="1"], [data-drag-handle="1"]')}(e.target),!Ws)return;const n=qs.getBoundingClientRect();Ys=e.clientX,Rs=e.clientY,Ls=n.left,Hs=n.top,Gs=!1,Us=e.pointerId,qs.setPointerCapture(e.pointerId),ks().style.cursor='grabbing',e.preventDefault()}),qs.addEventListener('pointermove',e=>{if(!qs||null===Us||e.pointerId!==Us)return;const n=e.clientX-Ys,t=e.clientY-Rs;if((Math.abs(n)>2||Math.abs(t)>2)&&(Gs=!0),!Gs)return;const a=Es(),r=qs.offsetWidth,o=qs.offsetHeight,s=Ns(Ls+n,0,Math.max(0,a.w-r)),i=Ns(Hs+t,0,Math.max(0,a.h-o));qs.style.left=`${s}px`,qs.style.top=`${i}px`,e.preventDefault()}),qs.addEventListener('pointerup',e=>{if(qs&&null!==Us&&e.pointerId===Us){if(Us=null,qs.releasePointerCapture(e.pointerId),ks().style.cursor='',Gs){const e=Es(),n=qs.offsetWidth,t=qs.offsetHeight,a=Ns(parseFloat(qs.style.left)||0,0,Math.max(0,e.w-n)),r=Ns(parseFloat(qs.style.top)||0,0,Math.max(0,e.h-t));qs.style.left=`${a}px`,qs.style.top=`${r}px`}else Ws&&Xs();Gs=!1,Ws=!1}});const A=()=>{if(!qs)return;xs.expanded&&Ds();const e=Es(),n=qs.offsetWidth,t=qs.offsetHeight,a=Ns(parseFloat(qs.style.left)||0,0,Math.max(0,e.w-n)),r=Ns(parseFloat(qs.style.top)||0,0,Math.max(0,e.h-t));qs.style.left=`${a}px`,qs.style.top=`${r}px`};Bs.addEventListener('resize',A),eventOn(tavern_events.CHAT_COMPLETION_PROMPT_READY,({chat:e})=>{if(window.__ISURIA_NON_RP__)return;const n='【剧情规划大师】';if((e||[]).some(e=>String(e?.content||'').includes(n)))return;const t=[];if(a.settings.injectPlanIntoContext){const e=[...a.plans].reverse().find(e=>!e.stale);if(e?.content?.trim()){const n=function(e,n=500){if(!e||e.length<=n)return e;const t=['起','承','转','合'],a=[];let r=!1;for(const n of t){const o=new RegExp(`${n}[（(][^)）]*[)）]?[\\s\\S]*?(?=${t.map(e=>e+'[（(]').join('|')}|$)`,'g'),s=e.match(o);if(s&&s[0]){const e=s[0].replace(/\n+/g,' ').trim();a.push(e.length>120?e.slice(0,120)+'…':e),r=!0}}return r&&a.length>0?a.join('\n'):e.slice(0,n)+'…'}(e.content.trim()),a=e.meta,r=a?`本次基调：${c[a.rhythm]?.label??a.rhythm}`+(a.fate?`｜命运：🎲${a.fate.roll} ${a.fate.label}`:'')+(a.prototypes?.length?`｜范式：${a.prototypes.join(' + ')}`:'')+'\n':'';t.push('【底稿 — 本段剧情走向硬约束】以下是当前剧情的可能性底稿。正文必须围绕底稿中「可能发生」的事件推进与展开：已发生的标注为既定事实的延续，未发生的选择贴合当前局势的自然选项；不要跳过底稿事件，也不要引入与底稿冲突的重大转折：\n'+r+'底稿要点：\n'+n)}}if(a.storyState?.currentGoal){const e=a.storyState,n=['【当前节拍 — 正在演绎的焦点】',`当前阶段：${e.stage} · 序列${e.sequence}`,`焦点目标：${e.currentGoal}`];e.nextMove&&n.push(`下一步应发生：${e.nextMove}`),e.activeConflicts?.length&&n.push(`进行中冲突：${e.activeConflicts.join('；')}`),e.completed?.length&&n.push(`已达成：${e.completed.slice(-3).join('；')}`),t.push(n.join('\n'))}if(a.settings.injectPushIntoContext){const _cf=(function(){try{return window.SillyTavern.getContext().chat.length-1}catch{return 999999}})();const e=[...a.advances].reverse().find(e=>!e.resolved&&(e.ef===undefined||e.ef<=_cf))?.content?.trim();if(e){const n=e.replace(/【最高权限】请立即停止任何正文输出[。.]?/g,'').trim();t.push((a.settings.pushInjectHeader||'【剧情推进】')+'\n'+n)}}if(a.settings.injectNpcIntoContext&&a.npcPlans.length>0){const _cf=(function(){try{return window.SillyTavern.getContext().chat.length-1}catch{return 999999}})();const _ready=a.npcPlans.filter(p=>!(p.ef!==undefined&&p.ef>_cf));const _src={npcPlans:_ready};const e=(_src.npcPlans.length?a.latestNpcByName.call({_npcSrc:_ready},a.settings.npcOnSceneOnly):null),n=e?e.npcs.slice(0,8).map(e=>{const n=[];return e.thought&&n.push(`想法：${e.thought}`),e.behavior&&n.push(`行为：${e.behavior}`),e.personality&&n.push(`性格：${e.personality}`),e.likelyAction&&n.push(`可能行动：${e.likelyAction}`),`【${e.name}】${n.join('｜')}`}).join('\n'):'';n&&t.push('【NPC动向 — 在场角色当下动态，须按人设体现】让她们在正文中以符合人设的方式自然体现，「可能行动」应作为她们主动推动剧情的行动融入发展，不要复述本段：\n'+n)}0!==t.length&&e.push({role:'system',content:n+'\n【导演幕后参考】以下底稿、节拍、推进与群像动向用于维持长线张力与世界活力（优先级：当前节拍与推进 > 底稿参考）。请始终尊重玩家当下的明确行动，自然埋线与铺垫；若正文开启 2d12 希望/绝望骰，关键吉凶倾向以双骰裁决为准。严禁泄露或复述任何规划元文本。\n\n'+t.join('\n\n')})}),eventOn(tavern_events.CHAT_COMPLETION_PROMPT_READY,({chat:e})=>{if(window.__ISURIA_NON_RP__)return;const n='【伊瑟利亚总结】';if((e||[]).some(e=>String(e?.content||'').includes(n)))return;const t=o.buildInjectionText();t&&window.__iseriaInjectSummarySafe(e,n,t.text)}),eventOn(tavern_events.CHAT_CHANGED,()=>{const e=(()=>{try{return SillyTavern.getCurrentChatId()||''}catch{return''}})();a.resetForNewChat(e),o.settings.worldbookSuffix=ws(),o.resetForNewChat(e)}),eventOn(tavern_events.GENERATION_STARTED,()=>a.setGenerationBusy(!0)),eventOn(tavern_events.GENERATION_ENDED,()=>a.setGenerationBusy(!1)),eventOn(tavern_events.GENERATION_STOPPED,()=>a.setGenerationBusy(!1));const p=e=>a.invalidateCoverage(Number(e)||0);eventOn(tavern_events.MESSAGE_DELETED,e=>p(e)),eventOn(tavern_events.MESSAGE_EDITED,e=>p(e)),eventOn(tavern_events.MESSAGE_SWIPED,e=>p(e));const C=eventOn(tavern_events.WORLDINFO_UPDATED,()=>{setTimeout(()=>{r.loadHeroesFromWorldbook(),r.refreshSpiritRuntime()},500)});eventOn(getButtonEvent('✦ 一键规划'),()=>{a.loading||a.detecting||a.npcLoading?toastr.info('规划进行中，请稍候...'):a.runFullPlan().then(e=>{if(e.plan){const n=['底稿已生成'];e.stage&&n.push(`阶段 ${e.stage.stage}·序列${e.stage.sequence}`),e.npc&&n.push(`${e.npc.npcs.length} 个NPC动向`),toastr.success(n.join('，'),'一键规划')}})}),eventOn(getButtonEvent('🚀 生成推进'),()=>{a.loading?toastr.info('正在分析中，请稍候...'):a.generateAdvance().then(e=>{e&&toastr.success('推进指令生成完成'+(a.settings.npcEnabled&&a.settings.npcAutoWithAdvance?'（已联动 NPC 动向）':''),'剧情规划大师')})}),eventOn(getButtonEvent('📜 生成总结'),()=>{o.loading?toastr.info('正在总结中，请稍候...'):o.generateSummary(!1).then(e=>{e&&toastr.success('剧情总结完成','伊瑟利亚总结助手')})}),$(window).on('pagehide',()=>{a.setAutoGenerate(!1),a.setAutoAdvance(!1),o.destroy(),Bs.removeEventListener('resize',A),C&&C.stop&&C.stop(),app.unmount();const e=js();e.hostEl=null,e.mounted=!1;ys().querySelectorAll(Is).forEach(e=>e.remove()),d()}),toastr.success('功能整合悬浮窗已就绪','加载成功')}catch(e){console.error('[功能整合悬浮窗] 加载失败:',e?.message||e),toastr.error(e?.message||'未知错误','功能整合悬浮窗加载失败')}});
//# sourceMappingURL=index.js.map

}
__iseriaHubBootFull();

// @ts-nocheck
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
  if (pdoc.getElementById('arx-fab')) return;

  // ── 1. 加载全量世界书数据库 ──
  const DB_CACHE_KEY = 'iseria_pve_db_v3_6';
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
    ougi:     { label: '✧ 奥义', color: '#8c3b18', bg: 'rgba(186,92,38,.12)' },
    power:    { label: '❖ 权能', color: '#642b78', bg: 'rgba(116,52,148,.12)' },
    law:      { label: '⚖ 法则', color: '#9e1c18', bg: 'rgba(176,34,26,.13)' },
  };
  /** 16 种引擎原生可执行规则原子（加护 / 奥义 / 权能 / 法则通用积木） */
  const RULE_EFFECT_META = {
    revive:          { label: '♾ 死而复生 / 死亡回溯（多次复活）', p1: '复活次数', p2: '每次回血%', d1: 3, d2: 100, fmt: r => `${r.isRewind ? '死亡回溯复活' : '死亡时自动复活'} ${r.value || 1} 次（每次回 ${r.value2 || 50}% HP 并清减益）` },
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
    // 1. 复活 / 死亡回溯 / 不死 / 重启
    if (!out.some(a => a.effectType === 'immortal_rounds') && /复活|重生|重启|不死|归零.*恢复|死亡回溯|锁血/.test(t + name)) {
      const isRewind = /死亡回溯|时间倒流|回档/.test(t + name);
      const cntM = t.match(/(\d+)\s*次/) || (/(?:多次|反复)/.test(t) || isRewind ? [null, '3'] : [null, '1']);
      const pctM = t.match(/(\d+)\s*%/);
      const isFull = /满血|全部|100%/.test(t) || isRewind;
      out.push({
        tier, name, effectType: 'revive', isRewind,
        value: Math.min(10, Math.max(1, parseInt(cntM[1], 10) || 1)),
        value2: isFull ? 100 : (pctM ? Math.min(100, Math.max(10, parseInt(pctM[1], 10))) : 50),
        desc: t,
      });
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
    // 7. 领域每轮真伤（排除“吸收N点伤害的护盾”等防御语句）
    if (/(?:每轮|每回合).*(?:造成|降下|受到).*(?:伤害|暗蚀|灼烧|侵蚀)/.test(t) && !/吸收.*护盾|护盾.*吸收/.test(t)) {
      const dm = t.match(/(\d*[dD]\d+)/);
      const nm = t.match(/(\d+)\s*点/);
      out.push({ tier, name, effectType: 'true_dmg_aura', value: dm ? Math.round(diceAvg(dm[1])) : (nm ? parseInt(nm[1], 10) : 15), value2: 0, desc: t });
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
    pushFrom(tpl.laws, 'law', false);
    pushFrom(tpl.powers, 'power', false);
    pushFrom(tpl.abilities, 'power', false);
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
      revivesLeft: 0, reviveHpPct: 0, isRewindRevive: false,
      immortalRounds: 0, immortalHpPct: 100,
      rerollsLeft: 0,
      selfDmgPct: 0, hpPctAmp: 0, hitAmp: 0, defAmp: 0,
      dmgReducePct: 0, reflectPct: 0, trueDmgAura: 0, lifestealPct: 0, shieldRegen: 0,
      teamDefAura: 0, teamDmgPctAura: 0, enemyDefDebuff: 0, enemyHitDebuff: 0,
      controlImmune: false, critMin: 20, executePct: 0,
      burstUlts: [],
    };
    for (const r of (specialRules || [])) {
      const v1 = Number(r.value) || 0;
      const v2 = Number(r.value2) || 0;
      switch (r.effectType) {
        case 'revive':
          sum.revivesLeft += Math.max(1, v1);
          sum.reviveHpPct = Math.max(sum.reviveHpPct, v2 || 50);
          if (r.isRewind || /死亡回溯/.test(r.name || '')) sum.isRewindRevive = true;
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

  /** 死亡拦截公共函数：优先触发【复活/死亡回溯】→【多阶段变身】→【双方不死/限轮不死法则】 */
  function handleZeroHpIntercept(u, round, recordLog, events, globalImmortalRounds = 0) {
    let revived = false;
    let phaseSwitched = null;
    let immortalSaved = false;
    if (u.hp <= 0) {
      const inImmortalWindow = (globalImmortalRounds > 0 && round <= globalImmortalRounds)
        || (u.rules.immortalRounds > 0 && round <= u.rules.immortalRounds);

      if (u.rules.revivesLeft > 0) {
        u.rules.revivesLeft--;
        u.stats.revivesUsed++;
        u.hp = Math.max(1, Math.round(u.maxHp * ((u.rules.reviveHpPct || 50) / 100)));
        u.debuffs = { armorBreak: 0, blind: 0, weaken: 0, stun: 0, vulnerable: 0, dotTurns: 0, dotDmg: 0 };
        revived = true;
        if (recordLog) {
          events.push({
            type: 'revive', round, actorUid: u.uid, actorName: u.name, side: u.side,
            hp: u.hp, maxHp: u.maxHp, left: u.rules.revivesLeft, isRewind: !!u.rules.isRewindRevive,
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
    let dmg = rawDmg;
    // 1. 绝境减伤法则/权能 + 反击架势20%减伤 + 易伤标记(+25%)
    if (target.debuffs.vulnerable > 0) {
      dmg = Math.round(dmg * 1.25);
    }
    const totalReducePct = Math.min(85, target.rules.dmgReducePct + (target.buffs.counter > 0 ? 20 : 0));
    if (totalReducePct > 0) {
      dmg = Math.max(1, Math.round(dmg * (1 - totalReducePct / 100)));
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

    // 7. 受击者死亡拦截
    const { revived, phaseSwitched, immortalSaved } = handleZeroHpIntercept(target, round, recordLog, events, globalImmortalRounds);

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

      // 回合初处理存在轮数到期的召唤物自动消散
      for (const u of all) {
        if (u.isSummon && u.hp > 0 && u.ttl < 900) {
          u.ttl--;
          if (u.ttl <= 0) {
            u.hp = 0;
            if (recordLog) events.push({ type: 'summon_expire', round, actorUid: u.uid, actorName: u.name, side: u.side });
          }
        }
      }

      const roundQueue = [...initOrder];
      for (const { u } of roundQueue) {
        if (u.hp <= 0) continue;
        const allies = aliveOf(u.side);
        const foes = aliveOf(u.side === 'A' ? 'B' : 'A');
        if (!foes.length) break;

        // 递减自身 Buff/Debuff 回合（眩晕单独在行动前判定消耗）
        for (const k of ['defUp', 'hitUp', 'dmgPctUp', 'taunt', 'guard', 'counter', 'ccImmune']) if (u.buffs[k] > 0) u.buffs[k]--;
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

        // 回合初再生与护盾壁垒
        if (u.regen > 0 && u.hp < u.maxHp) {
          const oldHp = u.hp;
          u.hp = Math.min(u.maxHp, u.hp + u.regen);
          u.stats.healed += (u.hp - oldHp);
          if (recordLog) events.push({ type: 'regen', round, actorUid: u.uid, actorName: u.name, side: u.side, amount: u.hp - oldHp, hp: u.hp, maxHp: u.maxHp });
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
          }
          if (!aliveOf(u.side === 'A' ? 'B' : 'A').length) break;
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

        // 筛选可用技能
        const usable = u.attacks.filter(a => (a.usesLeft > 0) && (a.cost?.MP || 0) <= u.mp && (a.cost?.SP || 0) <= u.sp);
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
          u.mp = Math.max(0, u.mp - (sk.cost?.MP || 0));
          u.sp = Math.max(0, u.sp - (sk.cost?.SP || 0));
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
            const effectiveHitBonus = (chosenSkill.hit || 0) + (u.rules.hitAmp || 0) + (u.buffs.hitUp > 0 ? 2 : 0) - (u.debuffs.blind > 0 ? 3 : 0) - myAura.hitSub;
            const effectiveDc = Math.max(5, t.def + (t.buffs.defUp > 0 ? 3 : 0) + (t.buffs.counter > 0 ? 2 : 0) - (t.debuffs.armorBreak > 0 ? 3 : 0) + foeAura.defAdd);
            let d20 = 20, hitTotal = 99, isHit = true, isCrit = false, isFumble = false, rerolled = false;

            if (!chosenSkill.auto) {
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
            const execBonusMult = (chosenSkill.role === 'execute' && t.hp / t.maxHp < 0.4) ? 1.75 : 1.0;
            const dmgMult = u.rankInfo.mult * execBonusMult * (1 + (myAura.dmgPct + (u.rules.selfDmgPct || 0) + berserkPct + (u.buffs.dmgPctUp > 0 ? 20 : 0) - (u.debuffs.weaken > 0 ? 20 : 0)) / 100);
            const rawDmg = Math.max(1, Math.round(rolled.total * dmgMult));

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
#arx-parchment > *{ position:relative; z-index:2; }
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

@media (max-width: 860px){
  #arx-fab{ right:12px; bottom:calc(18px + env(safe-area-inset-bottom, 0px)); width:48px; height:48px; }
  #arx-fab svg{ width:48px; height:48px; }
  #arx-scroll-wrap{ width:100vw; height:100vh; height:100dvh; max-width:none; max-height:none; }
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
}
@media (max-width: 480px){
  #arx-stage{ flex:0 0 170px; }
  .arx-ed-grid, .arx-ed-grid4{ grid-template-columns:minmax(0, 1fr); }
  .arx-ed-field[style*="grid-column:span 2"]{ grid-column:span 1 !important; }
}
`;

  const styleEl = pdoc.createElement('style');
  styleEl.id = 'arx-style-v3';
  styleEl.textContent = CSS;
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
            <button class="arx-btn primary" id="arx-run-live">▶ 破封演武（碰撞回放）</button>
            <button class="arx-btn" id="arx-run-instant">⚡ 瞬时单场</button>
            <button class="arx-btn gold" id="arx-run-mc">🎲 蒙特卡洛压测</button>
            <select id="arx-mc-runs"><option value="100">100 场</option><option value="500" selected>500 场</option><option value="1000">1000 场</option><option value="3000">3000 场</option></select>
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
            <div class="arx-ed-tab" data-edtab="rules">④ 🕊 加护 / ❖ 权能 / ⚖ 法则</div>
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
              <div><b>[${e.slot}] ${e.name}</b> <small style="color:#6b4b28;">${e.effect || ''}</small></div>
              <button class="arx-btn sm" type="button" data-rm-eq="${i}">✕ 卸下</button>
            </div>`).join('') : '<div style="color:#7a5b38;">暂无装备</div>'}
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
          <b style="color:#4a2b10;">✦ 铭刻底层规则【🕊 加护 / ❖ 权能 / ⚖ 法则】（注：主动释放的「奥义大招」请前往 ③ 技能与奥义招式 创建，此处专管被动/领域/改写规则）</b>
          <div class="arx-ed-grid4">
            <div class="arx-ed-field"><label>位格层级</label>
              <select id="rlf-tier">
                <option value="blessing">🕊 加护（本源意志赐福）</option>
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

        <div style="font-weight:800;color:#4a2b10;">◆ 已铭刻的加护 / 权能 / 法则（${(d.specialRules || []).length} 条）</div>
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
  try {
    window.__iseriaMountArenaInto = mountArenaInto;
    window.__iseriaUnmountArena = unmountArena;
    if (pwin && pwin !== window) {
      pwin.__iseriaMountArenaInto = mountArenaInto;
      pwin.__iseriaUnmountArena = unmountArena;
    }
  } catch (_e) {}
  const existingHubHost = pdoc.getElementById('arx-hub-host');
  if (existingHubHost) mountArenaInto(existingHubHost);

  if (pwin && pwin.toastr && !(window.__HUB_VER || (pwin && pwin.__HUB_VER))) {
    pwin.toastr.info(`⚔ 破损古卷演武台 v3.6 已就绪（168 实体含前传/IF线 · 22种全阶召唤 · 自由多阶段变身）`);
  }
})().catch(e => { console.error('[PVE竞技场 v3.6] 初始化失败:', e); });// @ts-nocheck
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
  if (pdoc.getElementById('arx-fab')) return;

  // ── 1. 加载全量世界书数据库 ──
  const DB_CACHE_KEY = 'iseria_pve_db_v3_7';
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
    ougi:     { label: '✧ 奥义', color: '#8c3b18', bg: 'rgba(186,92,38,.12)' },
    power:    { label: '❖ 权能', color: '#642b78', bg: 'rgba(116,52,148,.12)' },
    law:      { label: '⚖ 法则', color: '#9e1c18', bg: 'rgba(176,34,26,.13)' },
  };
  /** 16 种引擎原生可执行规则原子（加护 / 奥义 / 权能 / 法则通用积木） */
  const RULE_EFFECT_META = {
    revive:          { label: '♾ 死而复生 / 死亡回溯（多次复活）', p1: '复活次数', p2: '每次回血%', d1: 3, d2: 100, fmt: r => `${r.isRewind ? '死亡回溯复活' : '死亡时自动复活'} ${r.value || 1} 次（每次回 ${r.value2 || 50}% HP 并清减益）` },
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
    // 1. 复活 / 死亡回溯 / 不死 / 重启
    if (!out.some(a => a.effectType === 'immortal_rounds') && /复活|重生|重启|不死|归零.*恢复|死亡回溯|锁血/.test(t + name)) {
      const isRewind = /死亡回溯|时间倒流|回档/.test(t + name);
      const cntM = t.match(/(\d+)\s*次/) || (/(?:多次|反复)/.test(t) || isRewind ? [null, '3'] : [null, '1']);
      const pctM = t.match(/(\d+)\s*%/);
      const isFull = /满血|全部|100%/.test(t) || isRewind;
      out.push({
        tier, name, effectType: 'revive', isRewind,
        value: Math.min(10, Math.max(1, parseInt(cntM[1], 10) || 1)),
        value2: isFull ? 100 : (pctM ? Math.min(100, Math.max(10, parseInt(pctM[1], 10))) : 50),
        desc: t,
      });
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
    // 7. 领域每轮真伤（排除“吸收N点伤害的护盾”等防御语句）
    if (/(?:每轮|每回合).*(?:造成|降下|受到).*(?:伤害|暗蚀|灼烧|侵蚀)/.test(t) && !/吸收.*护盾|护盾.*吸收/.test(t)) {
      const dm = t.match(/(\d*[dD]\d+)/);
      const nm = t.match(/(\d+)\s*点/);
      out.push({ tier, name, effectType: 'true_dmg_aura', value: dm ? Math.round(diceAvg(dm[1])) : (nm ? parseInt(nm[1], 10) : 15), value2: 0, desc: t });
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
    pushFrom(tpl.laws, 'law', false);
    pushFrom(tpl.powers, 'power', false);
    pushFrom(tpl.abilities, 'power', false);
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
      revivesLeft: 0, reviveHpPct: 0, isRewindRevive: false,
      immortalRounds: 0, immortalHpPct: 100,
      rerollsLeft: 0,
      selfDmgPct: 0, hpPctAmp: 0, hitAmp: 0, defAmp: 0,
      dmgReducePct: 0, reflectPct: 0, trueDmgAura: 0, lifestealPct: 0, shieldRegen: 0,
      teamDefAura: 0, teamDmgPctAura: 0, enemyDefDebuff: 0, enemyHitDebuff: 0,
      controlImmune: false, critMin: 20, executePct: 0,
      burstUlts: [],
    };
    for (const r of (specialRules || [])) {
      const v1 = Number(r.value) || 0;
      const v2 = Number(r.value2) || 0;
      switch (r.effectType) {
        case 'revive':
          sum.revivesLeft += Math.max(1, v1);
          sum.reviveHpPct = Math.max(sum.reviveHpPct, v2 || 50);
          if (r.isRewind || /死亡回溯/.test(r.name || '')) sum.isRewindRevive = true;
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

  /** 死亡拦截公共函数：优先触发【复活/死亡回溯】→【多阶段变身】→【双方不死/限轮不死法则】 */
  function handleZeroHpIntercept(u, round, recordLog, events, globalImmortalRounds = 0) {
    let revived = false;
    let phaseSwitched = null;
    let immortalSaved = false;
    if (u.hp <= 0) {
      const inImmortalWindow = (globalImmortalRounds > 0 && round <= globalImmortalRounds)
        || (u.rules.immortalRounds > 0 && round <= u.rules.immortalRounds);

      if (u.rules.revivesLeft > 0) {
        u.rules.revivesLeft--;
        u.stats.revivesUsed++;
        u.hp = Math.max(1, Math.round(u.maxHp * ((u.rules.reviveHpPct || 50) / 100)));
        u.debuffs = { armorBreak: 0, blind: 0, weaken: 0, stun: 0, vulnerable: 0, dotTurns: 0, dotDmg: 0 };
        revived = true;
        if (recordLog) {
          events.push({
            type: 'revive', round, actorUid: u.uid, actorName: u.name, side: u.side,
            hp: u.hp, maxHp: u.maxHp, left: u.rules.revivesLeft, isRewind: !!u.rules.isRewindRevive,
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
    let dmg = rawDmg;
    // 1. 绝境减伤法则/权能 + 反击架势20%减伤 + 易伤标记(+25%)
    if (target.debuffs.vulnerable > 0) {
      dmg = Math.round(dmg * 1.25);
    }
    const totalReducePct = Math.min(85, target.rules.dmgReducePct + (target.buffs.counter > 0 ? 20 : 0));
    if (totalReducePct > 0) {
      dmg = Math.max(1, Math.round(dmg * (1 - totalReducePct / 100)));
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

    // 7. 受击者死亡拦截
    const { revived, phaseSwitched, immortalSaved } = handleZeroHpIntercept(target, round, recordLog, events, globalImmortalRounds);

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

      // 回合初处理存在轮数到期的召唤物自动消散
      for (const u of all) {
        if (u.isSummon && u.hp > 0 && u.ttl < 900) {
          u.ttl--;
          if (u.ttl <= 0) {
            u.hp = 0;
            if (recordLog) events.push({ type: 'summon_expire', round, actorUid: u.uid, actorName: u.name, side: u.side });
          }
        }
      }

      const roundQueue = [...initOrder];
      for (const { u } of roundQueue) {
        if (u.hp <= 0) continue;
        const allies = aliveOf(u.side);
        const foes = aliveOf(u.side === 'A' ? 'B' : 'A');
        if (!foes.length) break;

        // 递减自身 Buff/Debuff 回合（眩晕单独在行动前判定消耗）
        for (const k of ['defUp', 'hitUp', 'dmgPctUp', 'taunt', 'guard', 'counter', 'ccImmune']) if (u.buffs[k] > 0) u.buffs[k]--;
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

        // 回合初再生与护盾壁垒
        if (u.regen > 0 && u.hp < u.maxHp) {
          const oldHp = u.hp;
          u.hp = Math.min(u.maxHp, u.hp + u.regen);
          u.stats.healed += (u.hp - oldHp);
          if (recordLog) events.push({ type: 'regen', round, actorUid: u.uid, actorName: u.name, side: u.side, amount: u.hp - oldHp, hp: u.hp, maxHp: u.maxHp });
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
          }
          if (!aliveOf(u.side === 'A' ? 'B' : 'A').length) break;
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

        // 筛选可用技能
        const usable = u.attacks.filter(a => (a.usesLeft > 0) && (a.cost?.MP || 0) <= u.mp && (a.cost?.SP || 0) <= u.sp);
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
          u.mp = Math.max(0, u.mp - (sk.cost?.MP || 0));
          u.sp = Math.max(0, u.sp - (sk.cost?.SP || 0));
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
            const effectiveHitBonus = (chosenSkill.hit || 0) + (u.rules.hitAmp || 0) + (u.buffs.hitUp > 0 ? 2 : 0) - (u.debuffs.blind > 0 ? 3 : 0) - myAura.hitSub;
            const effectiveDc = Math.max(5, t.def + (t.buffs.defUp > 0 ? 3 : 0) + (t.buffs.counter > 0 ? 2 : 0) - (t.debuffs.armorBreak > 0 ? 3 : 0) + foeAura.defAdd);
            let d20 = 20, hitTotal = 99, isHit = true, isCrit = false, isFumble = false, rerolled = false;

            if (!chosenSkill.auto) {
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
            const execBonusMult = (chosenSkill.role === 'execute' && t.hp / t.maxHp < 0.4) ? 1.75 : 1.0;
            const dmgMult = u.rankInfo.mult * execBonusMult * (1 + (myAura.dmgPct + (u.rules.selfDmgPct || 0) + berserkPct + (u.buffs.dmgPctUp > 0 ? 20 : 0) - (u.debuffs.weaken > 0 ? 20 : 0)) / 100);
            const rawDmg = Math.max(1, Math.round(rolled.total * dmgMult));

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
#arx-parchment > *{ position:relative; z-index:2; }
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

@media (max-width: 860px){
  #arx-fab{ right:12px; bottom:calc(18px + env(safe-area-inset-bottom, 0px)); width:48px; height:48px; }
  #arx-fab svg{ width:48px; height:48px; }
  #arx-scroll-wrap{ width:100vw; height:100vh; height:100dvh; max-width:none; max-height:none; }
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
}
@media (max-width: 480px){
  #arx-stage{ flex:0 0 170px; }
  .arx-ed-grid, .arx-ed-grid4{ grid-template-columns:minmax(0, 1fr); }
  .arx-ed-field[style*="grid-column:span 2"]{ grid-column:span 1 !important; }
}
`;

  const styleEl = pdoc.createElement('style');
  styleEl.id = 'arx-style-v3';
  styleEl.textContent = CSS;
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
            <button class="arx-btn primary" id="arx-run-live">▶ 破封演武（碰撞回放）</button>
            <button class="arx-btn" id="arx-run-instant">⚡ 瞬时单场</button>
            <button class="arx-btn gold" id="arx-run-mc">🎲 蒙特卡洛压测</button>
            <select id="arx-mc-runs"><option value="100">100 场</option><option value="500" selected>500 场</option><option value="1000">1000 场</option><option value="3000">3000 场</option></select>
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
            <div class="arx-ed-tab" data-edtab="rules">④ 🕊 加护 / ❖ 权能 / ⚖ 法则</div>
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
              <div><b>[${e.slot}] ${e.name}</b> <small style="color:#6b4b28;">${e.effect || ''}</small></div>
              <button class="arx-btn sm" type="button" data-rm-eq="${i}">✕ 卸下</button>
            </div>`).join('') : '<div style="color:#7a5b38;">暂无装备</div>'}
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
          <b style="color:#4a2b10;">✦ 铭刻底层规则【🕊 加护 / ❖ 权能 / ⚖ 法则】（注：主动释放的「奥义大招」请前往 ③ 技能与奥义招式 创建，此处专管被动/领域/改写规则）</b>
          <div class="arx-ed-grid4">
            <div class="arx-ed-field"><label>位格层级</label>
              <select id="rlf-tier">
                <option value="blessing">🕊 加护（本源意志赐福）</option>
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

        <div style="font-weight:800;color:#4a2b10;">◆ 已铭刻的加护 / 权能 / 法则（${(d.specialRules || []).length} 条）</div>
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
  try {
    window.__iseriaMountArenaInto = mountArenaInto;
    window.__iseriaUnmountArena = unmountArena;
    if (pwin && pwin !== window) {
      pwin.__iseriaMountArenaInto = mountArenaInto;
      pwin.__iseriaUnmountArena = unmountArena;
    }
  } catch (_e) {}
  const existingHubHost = pdoc.getElementById('arx-hub-host');
  if (existingHubHost) mountArenaInto(existingHubHost);

  if (pwin && pwin.toastr && !(window.__HUB_VER || (pwin && pwin.__HUB_VER))) {
    pwin.toastr.info(`⚔ 破损古卷演武台 v3.6 已就绪（168 实体含前传/IF线 · 22种全阶召唤 · 自由多阶段变身）`);
  }
})().catch(e => { console.error('[PVE竞技场 v3.6] 初始化失败:', e); });
