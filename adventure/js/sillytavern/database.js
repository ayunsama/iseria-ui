/* ============================================================
   SillyTavern Web — 持久化层
   对照 tavernlike@3.0.0 templates/react/sillytavern/database.ts
   原版用 Dexie；此处改为原生 IndexedDB（无外部依赖），
   并在 IndexedDB 不可用（file:// 受限 / 测试环境）时自动降级为内存存储。
   ============================================================ */
(function (ST) {
  "use strict";

  var DB_NAME = "SillyTavernWebDB";
  var DB_VERSION = 4;                                    // v4：新增长期记忆库 memories
  var STORES = ["lorebooks", "presets", "settings", "chats", "memories"];
  var KEYPATH = { lorebooks: "id", presets: "id", settings: "key", chats: "id", memories: "id" };

  var backend = null;   // { get, put, delete, all, clear, bulkPut, count }

  /* ---------------- 内存兜底 ---------------- */
  function createMemoryBackend() {
    var mem = {};
    STORES.forEach(function (s) { mem[s] = {}; });
    function keyOf(store, rec) { return rec[KEYPATH[store]]; }
    return {
      kind: "memory",
      async get(store, key) { return mem[store][key] || undefined; },
      async put(store, rec) { mem[store][keyOf(store, rec)] = ST.clone(rec); },
      async del(store, key) { delete mem[store][key]; },
      async all(store) { return Object.keys(mem[store]).map(function (k) { return ST.clone(mem[store][k]); }); },
      async clear(store) { mem[store] = {}; },
      async bulkPut(store, recs) { (recs || []).forEach(function (r) { mem[store][keyOf(store, r)] = ST.clone(r); }); },
      async count(store) { return Object.keys(mem[store]).length; }
    };
  }

  /* ---------------- IndexedDB 后端 ---------------- */
  function createIdbBackend(db) {
    function tx(store, mode) { return db.transaction(store, mode).objectStore(store); }
    function req(r) { return new Promise(function (res, rej) { r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; }); }
    return {
      kind: "indexeddb",
      get: function (store, key) { return req(tx(store, "readonly").get(key)); },
      put: function (store, rec) { return req(tx(store, "readwrite").put(rec)); },
      del: function (store, key) { return req(tx(store, "readwrite").delete(key)); },
      all: function (store) { return req(tx(store, "readonly").getAll()); },
      clear: function (store) { return req(tx(store, "readwrite").clear()); },
      bulkPut: function (store, recs) {
        var os = tx(store, "readwrite");
        (recs || []).forEach(function (r) { os.put(r); });
        return new Promise(function (res, rej) { os.transaction.oncomplete = function () { res(); }; os.transaction.onerror = function () { rej(os.transaction.error); }; });
      },
      count: function (store) { return req(tx(store, "readonly").count()); }
    };
  }

  function openIdb() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) return reject(new Error("no indexedDB"));
      var openReq;
      try { openReq = window.indexedDB.open(DB_NAME, DB_VERSION); } catch (e) { return reject(e); }
      openReq.onupgradeneeded = function () {
        var db = openReq.result;
        STORES.forEach(function (s) {
          if (!db.objectStoreNames.contains(s)) {
            db.createObjectStore(s, { keyPath: KEYPATH[s] });
          }
        });
      };
      openReq.onsuccess = function () { resolve(openReq.result); };
      openReq.onerror = function () { reject(openReq.error || new Error("idb open failed")); };
      openReq.onblocked = function () { reject(new Error("idb blocked")); };
    });
  }

  ST.getBackendKind = function () { return backend ? backend.kind : "none"; };

  ST.initializeDatabase = async function () {
    if (!backend) {
      try {
        var db = await openIdb();
        backend = createIdbBackend(db);
      } catch (e) {
        backend = createMemoryBackend();
      }
    }
    var presetCount = await backend.count("presets");
    if (presetCount === 0) {
      var base = ST.createDefaultPreset();
      await backend.put("presets", Object.assign({}, base, { id: ST.uuid(), createdAt: Date.now(), updatedAt: Date.now() }));
    }
    var settingsCount = await backend.count("settings");
    if (settingsCount === 0) {
      await backend.put("settings", Object.assign({}, ST.DEFAULT_SETTINGS, { key: "settings" }));
    }
  };

  function ensure() { if (!backend) throw new Error("database not initialized"); }

  ST.getLorebooks = async function () { ensure(); return backend.all("lorebooks"); };
  ST.saveLorebook = async function (lb) { ensure(); await backend.put("lorebooks", lb); return lb.id; };
  ST.deleteLorebook = async function (id) { ensure(); return backend.del("lorebooks", id); };

  ST.getPresets = async function () { ensure(); return backend.all("presets"); };
  ST.savePreset = async function (p) { ensure(); await backend.put("presets", p); return p.id; };
  ST.deletePreset = async function (id) { ensure(); return backend.del("presets", id); };

  ST.getSettings = async function () { ensure(); var all = await backend.all("settings"); return all[0]; };
  ST.saveSettings = async function (s) { ensure(); return backend.put("settings", Object.assign({}, s, { key: "settings" })); };

  ST.getChats = async function () { ensure(); return backend.all("chats"); };
  ST.saveChat = async function (c) { ensure(); await backend.put("chats", c); return c.id; };
  ST.deleteChat = async function (id) { ensure(); return backend.del("chats", id); };

  /* ---- 长期记忆库（L3 RAG 冷记忆）：按 chatId 存原文块 + 检索元数据 ---- */
  ST.getMemories = async function (chatId) {
    ensure();
    var all = await backend.all("memories");
    return (all || []).filter(function (m) { return m.chatId === chatId; });
  };
  ST.getMemory = async function (id) { ensure(); return backend.get("memories", id); };
  ST.saveMemories = async function (chunks) { ensure(); await backend.bulkPut("memories", chunks || []); return (chunks || []).length; };
  ST.deleteMemoriesOfChat = async function (chatId) {
    ensure();
    var all = await backend.all("memories");
    var doomed = (all || []).filter(function (m) { return m.chatId === chatId; });
    for (var i = 0; i < doomed.length; i++) await backend.del("memories", doomed[i].id);
    return doomed.length;
  };
  ST.updateMemoryHit = async function (id, ts) {
    ensure();
    var chunk = await backend.get("memories", id);
    if (!chunk) return null;
    chunk.lastHitAt = ts || Date.now();
    chunk.hitCount = (chunk.hitCount || 0) + 1;
    await backend.put("memories", chunk);
    return chunk;
  };

  ST.clearAllData = async function () {
    ensure();
    for (var i = 0; i < STORES.length; i++) await backend.clear(STORES[i]);
  };

  ST.exportAllData = async function () {
    ensure();
    return {
      version: DB_VERSION,
      exportedAt: Date.now(),
      lorebooks: await backend.all("lorebooks"),
      presets: await backend.all("presets"),
      settings: await backend.all("settings"),
      chats: await backend.all("chats")
    };
  };

  ST.importAllData = async function (backup) {
    ensure();
    if (!backup || typeof backup !== "object") throw new Error("备份格式无效");
    for (var i = 0; i < STORES.length; i++) {
      var s = STORES[i];
      if (Array.isArray(backup[s])) { await backend.clear(s); await backend.bulkPut(s, backup[s]); }
    }
  };
})(window.ST);
