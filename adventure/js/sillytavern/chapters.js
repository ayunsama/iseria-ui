/* 3.9 主线任务管理器。章节正文来自当前启用的内置书，进度只读旅途任务栏。 */
(function (ST) {
  "use strict";
  const source = "ayunsama/iseria-card@de9e3f3";
  const numbers = "零 一 二 三 四 五 六 七 八 九 十 十一 十二 十三 十四 十五 十六 十七 十八 十九 二十 二十一 二十二".split(" ");
  const keys = numbers.map((n,i) => i ? "当前主线·第" + n + "章" : "当前主线·序章");
  const validEra = v => !(v.前传DLC || v.世界?.前传开启 || v.终焉纪元IF线 || v.世界?.终焉纪元IF线);
  const enabled = v => validEra(v) && (v.世界?.历史任务开启 ?? keys.some(k => !!v.主角?.任务?.[k]));
  function catalog(book) {
    if (book?.description !== source) return [];
    return book.entries.filter(e => keys.includes(e.comment)).map(e => ({
      key:e.comment, index:keys.indexOf(e.comment), text:e.content,
      title:e.content.match(/任务名称[:：][ \t]*([^\n\r]+)/)?.[1].trim() || e.comment
    })).sort((a,b) => a.index-b.index);
  }
  function state(v, chapters) {
    const tasks = v.主角?.任务 || {};
    const done = chapters.filter(c => tasks[c.key]?.状态 === "已完成");
    const last = done.at(-1);
    const current = last ? chapters.find(c => c.index === last.index+1)
      : chapters.find(c => tasks[c.key]) || chapters.find(c => c.index === 0);
    return {done,current,finished:last?.index === keys.length-1};
  }
  function ensure(v, chapters) {
    if (!enabled(v) || !v.主角) return;
    const {current} = state(v,chapters);
    if (!current) return;
    const tasks = v.主角.任务 ||= {};
    const task = tasks[current.key];
    tasks[current.key] = Object.assign({等级:"特殊",类型:"主线",来源:"本源意志",
      内容:current.title,预估报酬:"无",状态:"进行中"},task);
  }
  function activeBook() {
    const s = ST.store?.state;
    return s?.lorebooks.find(b => b.description === source && s.settings.activeLorebookIds?.includes(b.id));
  }
  function settle(before, next, chapters) {
    if (!chapters?.length || !next.主角 || !next.世界) return;
    const old = before.主角?.任务 || {};
    const tasks = next.主角.任务 ||= {};
    const open = enabled(before);
    if (before.世界?.历史任务开启 != null) next.世界.历史任务开启 = before.世界.历史任务开启;
    else delete next.世界.历史任务开启;
    const current = open && state(before,chapters).current;
    const nextProposal = current && tasks[keys[current.index+1]];
    // 未收录的编号不能由模型自行扩写，旧档里的扩展章节原样保留。
    for (const key of Object.keys(tasks)) {
      if (/^当前主线·第[一二三四五六七八九十百零0-9]+章$/.test(key) && !keys.includes(key) && !old[key]) delete tasks[key];
    }
    // 仅允许本轮正在演出的章节被完成。整体覆盖任务栏时保住历史，普通委托仍按补丁处理。
    for (const key of keys) {
      if (current && key === current.key) {
        if (old[key]) tasks[key] = {...old[key], ...tasks[key]};
      } else if (old[key]) tasks[key] = ST.clone(old[key]);
      else delete tasks[key];
    }
    if (!open) return;
    const following = state(next,chapters).current;
    if (following && current && following.index === current.index+1) {
      if (nextProposal?.状态 === "进行中") tasks[following.key] = nextProposal;
    }
    ensure(next,chapters);
  }
  ST.chapters = {catalog,state,enabled,validEra,ensure,settle,activeBook,
    managed: e => keys.includes(e.comment) || ["[主线推进协议]","[主线任务管理器]"].includes(e.comment),
    prompt(v,chapters) {
      if (!enabled(v) || !chapters?.length) return "";
      const {current,finished} = state(v,chapters);
      if (finished) return "原卡主线已全部完成，保留已完成记录，不再新建章节。";
      if (!current) return "";
      return current.text + "\n主线推进协议：仅在剧情达成当前目标时，将 /主角/任务/" + current.key +
        "/状态 更新为已完成。系统负责建立下一章，保留已完成任务与其他委托。";
    }};
})(window.ST);
