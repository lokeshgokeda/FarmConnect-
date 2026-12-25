/* FarmConnect — storage layer. localStorage only; falls back to memory if blocked.
   Never stores passwords, tokens or payment details. */
(function (FC) {
  'use strict';
  let memory = {}; let degraded = false;
  function ls() { try { const k = '__fc_t'; window.localStorage.setItem(k, '1'); window.localStorage.removeItem(k); return window.localStorage; } catch (e) { return null; } }
  const store = ls(); if (!store) degraded = true;

  FC.storage = {
    isDegraded: () => degraded,
    read(key, fallback) {
      try {
        const raw = store ? store.getItem(key) : memory[key];
        if (raw == null) return fallback;
        return JSON.parse(raw);
      } catch (e) { console.warn('FarmConnect: bad JSON for', key, '- using defaults'); return fallback; }
    },
    write(key, value) {
      const raw = JSON.stringify(value);
      try { if (store) store.setItem(key, raw); else memory[key] = raw; return true; }
      catch (e) { degraded = true; memory[key] = raw; return false; }
    },
    remove(key) { try { if (store) store.removeItem(key); } catch (e) { /* ignore */ } delete memory[key]; }
  };

  /* ---- central demo database ---- */
  let DB = null;
  FC.db = () => DB;
  /* ---------- listing photos: IndexedDB, with localStorage kept until the copy is verified ---------- */
  const stored = new Map(); let chain = Promise.resolve(), dbp = null;
  const openPhotos = () => dbp || (dbp = new Promise((res, rej) => {
    const r = indexedDB.open('farmconnect-photos', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('photos');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  const idb = (mode, fn) => openPhotos().then((db) => new Promise((res, rej) => {
    const t = db.transaction('photos', mode), r = fn(t.objectStore('photos'));
    t.oncomplete = () => res(r.result); t.onerror = t.onabort = () => rej(t.error);
  }));
  const persist = () => FC.storage.write(FC.STORE_KEY, Object.assign({}, DB, { machines: DB.machines.map((m) =>
    m.customImage && stored.get(m.id) === m.customImage ? Object.assign({}, m, { customImage: '', photoRef: true }) : m) }));
  function syncPhotos() {
    chain = chain.then(async () => {
      let moved = false, loaded = false;
      for (const m of DB.machines) {
        if (!m.customImage && m.photoRef) {
          const v = await idb('readonly', (s) => s.get(m.id));
          if (v) { m.customImage = v; stored.set(m.id, v); loaded = true; }
        } else if (m.customImage && stored.get(m.id) !== m.customImage) {
          const img = m.customImage;
          await idb('readwrite', (s) => s.put(img, m.id));
          if (await idb('readonly', (s) => s.get(m.id)) === img) { stored.set(m.id, img); moved = true; }
        }
      }
      for (const id of Array.from(stored.keys())) {
        if (!DB.machines.some((m) => m.id === id)) { await idb('readwrite', (s) => s.delete(id)); stored.delete(id); }
      }
      if (moved) persist();
      if (loaded && FC.render) FC.render();
    }).catch((e) => console.warn('Photo storage unavailable, keeping photos in localStorage', e));
    return chain;
  }
  function clearPhotos() {
    chain = chain.then(() => { stored.clear(); return idb('readwrite', (s) => s.clear()); }).catch((e) => console.warn(e));
  }
  FC.loadDB = function () {
    const saved = FC.storage.read(FC.STORE_KEY, null);
    if (saved && saved.version === 2 && Array.isArray(saved.machines) && Array.isArray(saved.bookings) && Array.isArray(saved.users)) DB = saved;
    else { DB = FC.buildSeed(); FC.saveDB(); }
    syncPhotos();
    return DB;
  };
  FC.saveDB = function () { const ok = persist(); syncPhotos(); return ok; };
  FC.resetDB = function () { FC.storage.remove(FC.STORE_KEY); FC.storage.remove(FC.SESSION_KEY); DB = FC.buildSeed(); clearPhotos(); FC.saveDB(); };
  FC.nextId = function (kind, prefix) { DB.seq[kind] = (DB.seq[kind] || 0) + 1; return prefix + DB.seq[kind]; };

  /* ---- session (demo only, NOT secure auth) ---- */
  FC.getSession = () => FC.storage.read(FC.SESSION_KEY, null);
  FC.setSession = (userId) => FC.storage.write(FC.SESSION_KEY, userId ? { userId } : null);
  FC.currentUser = function () { const s = FC.getSession(); return s ? DB.users.find(u => u.id === s.userId) || null : null; };
})(window.FC);
