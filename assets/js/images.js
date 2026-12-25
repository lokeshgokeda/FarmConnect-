/* Real photos: lead image of each Wikipedia article, hosted by Wikimedia. SVGs stay as fallback. */
(function (FC) {
  'use strict';
  const API = 'https://en.wikipedia.org/w/api.php?origin=*&format=json&formatversion=2&action=query&';
  const KEY = 'farmconnect.photos.v1';
  const PAGES = { tractor: 'Tractor', harvester: 'Combine harvester', rotavator: 'Rotary tiller', cultivator: 'Cultivator',
    'seed-drill': 'Seed drill', plough: 'Plough', sprayer: 'Sprayer', thresher: 'Threshing machine', trailer: 'Trailer (vehicle)',
    tiller: 'Two-wheel tractor', baler: 'Baler', drone: 'Agricultural drone' };
  /* To replace a poor photo, set its Commons file name here, e.g. tractor: 'Example.jpg' */
  const OVERRIDE = {};
  const RE = /^(?:\.\/)?assets\/images\/([a-z-]+)-a\.svg$/;
  let photos = {};
  try { const c = JSON.parse(localStorage.getItem(KEY)); if (c && Date.now() - c.at < 7 * 864e5) photos = c.photos; } catch (e) { /* no cache */ }

  const get = (q) => fetch(API + q).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const plain = (h) => new DOMParser().parseFromString(h || '', 'text/html').body.textContent.trim();

  async function load() {
    if (Object.keys(photos).length === Object.keys(PAGES).length) return;
    const a = (await get('redirects=1&prop=pageimages&piprop=name&pilicense=free&pilimit=50&titles=' + encodeURIComponent(Object.values(PAGES).join('|')))).query;
    const moved = {}; [].concat(a.normalized || [], a.redirects || []).forEach((x) => { moved[x.from] = x.to; });
    const files = {};
    Object.keys(PAGES).forEach((cat) => {
      let t = PAGES[cat]; while (moved[t]) t = moved[t];
      const p = a.pages.find((x) => x.title === t);
      const f = OVERRIDE[cat] || (p && p.pageimage);
      if (f) files[cat] = 'File:' + f.replace(/_/g, ' ');
    });
    const b = (await get('prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=' + (innerWidth < 600 || /2g|3g/.test((navigator.connection || {}).effectiveType) || (navigator.connection || {}).saveData ? 500 : 960) + '&titles=' + encodeURIComponent(Object.values(files).join('|')))).query;
    const same = (s) => s.replace(/^File:/, '').replace(/_/g, ' ');
    Object.keys(files).forEach((cat) => {
      const p = b.pages.find((x) => same(x.title) === same(files[cat]));
      const i = p && p.imageinfo && p.imageinfo[0]; if (!i) return;
      const m = i.extmetadata || {};
      photos[cat] = { src: i.thumburl || i.url, page: i.descriptionurl, by: plain(m.Artist && m.Artist.value) || 'Unknown author', lic: plain(m.LicenseShortName && m.LicenseShortName.value) || 'See source' };
    });
    try { localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), photos })); } catch (e) { /* storage full */ }
  }

  function link(p, text) {
    const a = document.createElement('a'); a.href = p.page; a.target = '_blank'; a.rel = 'noopener'; a.textContent = text; return a;
  }
  function swap(img) {
    const m = (img.getAttribute('src') || '').match(RE); const p = m && photos[m[1]];
    if (!p) return;
    img.dataset.svg = img.getAttribute('src'); img.dataset.cat = m[1];
    img.classList.add('photo', 'loading'); if (img.id !== 'g-main') img.loading = 'lazy';
    img.onload = () => img.classList.remove('loading');
    img.src = p.src;
    const box = img.closest('.mcard-img, .gallery');
    if (box) {
      const old = box.querySelector('.credit'); if (old) old.remove();
      const c = document.createElement('p'); c.className = 'credit';
      c.append('Representative image · ', link(p, p.by + ' (' + p.lic + ')'));
      box.append(c);
    }
  }
  function footerCredits() {
    const f = document.getElementById('site-footer');
    if (!f || !f.firstChild || f.querySelector('.photo-credits') || !Object.keys(photos).length) return;
    const d = document.createElement('details'); d.className = 'container photo-credits small';
    d.innerHTML = '<summary>Photo credits (representative images)</summary>';
    Object.keys(photos).forEach((cat) => { const l = document.createElement('p'); l.append(cat + ': ', link(photos[cat], photos[cat].by + ' (' + photos[cat].lic + ')')); d.append(l); });
    f.append(d);
  }
  /* home banner: real photos under the app logo, changing every 4 seconds */
  const SLIDES = ['tractor', 'harvester', 'sprayer', 'drone', 'baler'];
  let slide = 0;
  function hero(next) {
    const img = document.querySelector('.hero-photo');
    const list = SLIDES.filter((c) => photos[c]);
    if (!img || !list.length || (!next && img.dataset.cat)) return;
    if (next) slide += 1;
    const cat = list[slide % list.length], p = photos[cat];
    const pre = new Image();
    pre.onload = () => {
      img.dataset.svg = img.dataset.svg || 'assets/images/hero.svg'; img.dataset.cat = cat;
      img.src = p.src; img.alt = cat + ' (representative photo)';
      const c = img.parentNode.querySelector('.hero-credit');
      c.textContent = ''; c.append(link(p, 'Photo: ' + p.by + ' (' + p.lic + ')'));
    };
    pre.src = p.src;
  }
  setInterval(() => { if (!document.hidden && !matchMedia('(prefers-reduced-motion: reduce)').matches) hero(true); }, 4000);
  const apply = () => { document.querySelectorAll('img').forEach(swap); hero(false); footerCredits(); };

  window.addEventListener('error', (e) => {
    const t = e.target;
    if (t && t.tagName === 'IMG' && t.dataset.svg) {
      t.dataset.fb = '1'; t.classList.remove('photo', 'loading'); t.src = t.dataset.svg; delete t.dataset.svg;
      delete photos[t.dataset.cat];
      const box = t.closest('.mcard-img, .gallery'); const c = box && box.querySelector('.credit'); if (c) c.remove();
    }
  }, true);
  new MutationObserver(apply).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  load().then(apply).catch((e) => console.warn('Photos unavailable, using illustrations', e));
  apply();
})(window.FC);
