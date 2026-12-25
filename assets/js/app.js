/* FarmConnect — app shell: hash router, header/footer, theme, shared data queries. */
(function (FC) {
  'use strict';
  const { esc, icon } = FC.ui;

  /* ---------- preferences (theme, compare list, view mode) ---------- */
  let prefs = FC.storage.read(FC.PREF_KEY, null) || {};
  prefs = Object.assign({ theme: 'light', compare: [], view: 'grid' }, prefs);
  if (!Array.isArray(prefs.compare)) prefs.compare = [];
  FC.prefs = prefs; FC.savePrefs = () => FC.storage.write(FC.PREF_KEY, prefs);

  function applyTheme() { document.documentElement.setAttribute('data-theme', prefs.theme); const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = prefs.theme === 'dark' ? '#0f1d14' : '#17321f'; }

  /* ---------- shared queries over the central demo DB ---------- */
  const q = FC.q = {
    machine: (id) => FC.db().machines.find((m) => m.id === id),
    user: (id) => FC.db().users.find((u) => u.id === id),
    booking: (id) => FC.db().bookings.find((b) => b.id === id),
    reviewsFor: (mid) => FC.db().reviews.filter((r) => r.machineId === mid),
    /** Rating is always derived from stored reviews — never random or hardcoded. */
    rating(m) { const r = q.reviewsFor(m.id); return { count: r.length, avg: r.length ? r.reduce((s, x) => s + x.rating, 0) / r.length : 0 }; },
    catName: (id) => (FC.CATEGORIES.find((c) => c.id === id) || { name: id }).name,
    locText: (l) => l ? l.village + ', ' + l.district + ', ' + l.state : '',
    unitPrice: (m) => FC.ui.money(m.price) + ' / ' + m.unit,
    owned: (uid) => FC.db().machines.filter((m) => m.ownerId === uid),
    favKey: () => { const u = FC.currentUser(); return u ? u.id : 'guest'; },
    favs() { const d = FC.db(); return d.favorites[q.favKey()] || []; },
    isFav: (id) => q.favs().includes(id),
    /** Is machine free on a date? Only confirmed bookings block a date. */
    dateBlocked(m, date) {
      if (m.unavailableDates.includes(date)) return 'The owner marked this date unavailable.';
      if (FC.db().bookings.some((b) => b.machineId === m.id && b.date === date && b.status === 'confirmed')) return 'This machine is already booked on that date.';
      return '';
    },
    isAvailable: (m) => m.status === 'available',
    notifs(uid) { return FC.db().notifications.filter((n) => n.userId === uid).sort((a, b) => String(b.at).localeCompare(String(a.at))); }
  };
  FC.notify = function (userId, title, body, link) {
    const d = FC.db(); d.notifications.unshift({ id: FC.nextId('notif', 'n'), userId, title, body, read: false, at: FC.ui.todayISO(), link: link || '' });
  };
  FC.dashHome = (u) => '#/' + u.role + (u.role === 'admin' ? '' : '/overview');

  /* ---------- router ---------- */
  const routes = [];
  FC.route = function (pattern, handler, opts) {
    const keys = []; const re = new RegExp('^' + pattern.replace(/:[a-z]+/g, (m) => { keys.push(m.slice(1)); return '([^/]+)'; }) + '/?$');
    routes.push({ re, keys, handler, opts: opts || {} });
  };
  function parse() {
    const raw = location.hash.replace(/^#/, '') || '/'; const [path, qs] = raw.split('?');
    const dec = (s) => { try { return decodeURIComponent(s); } catch (e) { return s; } };
    const query = {}; (qs || '').split('&').filter(Boolean).forEach((p) => { const [k, v] = p.split('='); query[dec(k)] = dec(v || ''); });
    return { path: path || '/', query };
  }
  FC.go = (hash) => { if (location.hash === hash) render(); else location.hash = hash; };

  function render() {
    const { path, query } = parse(); const view = document.getElementById('view'); let hit = null, params = {};
    for (const r of routes) { const m = path.match(r.re); if (m) { hit = r; r.keys.forEach((k, i) => { try { params[k] = decodeURIComponent(m[i + 1]); } catch (e) { params[k] = m[i + 1]; } }); break; } }
    if (!hit) { hit = routes.find((r) => r.opts.notFound); }
    const user = FC.currentUser();
    // Demo-only access guard. This is NOT security: anyone can edit localStorage.
    if (hit.opts.roles && (!user || !hit.opts.roles.includes(user.role))) {
      if (!user) { FC.ui.toast('Please log in to continue (demo login).', 'warn'); location.replace('#/login?next=' + encodeURIComponent(path)); return; }
      FC.ui.toast('That area is for a different demo role. Switch role from the menu.', 'warn'); location.replace(FC.dashHome(user)); return;
    }
    let out;
    try { out = hit.handler(params, query) || {}; }
    catch (err) { console.error(err); out = { title: 'Something went wrong', html: '<section class="container narrow page"><h1>Something went wrong</h1><p>This screen failed to load. Your demo data is safe.</p><a class="btn btn-primary" href="#/">Back to home</a></section>' }; }
    view.innerHTML = out.html || '';
    document.title = (out.title ? out.title + ' — ' : '') + 'FarmConnect (demo)';
    renderHeader(); renderFooter(); closeNav();
    window.scrollTo(0, 0);
    const h1 = view.querySelector('h1'); if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    if (out.after) out.after(view);
    FC.viewChanged();
  }
  FC.render = render;
  const viewHooks = [];
  /** Page code registers here and is called after the view (or part of it) is redrawn. */
  FC.onView = (fn) => viewHooks.push(fn);
  FC.viewChanged = () => viewHooks.forEach((fn) => { try { fn(); } catch (e) { console.error(e); } });

  /* ---------- header / footer ---------- */
  const NAV = [['#/', 'Home'], ['#/machinery', 'Find machinery'], ['#/how-it-works', 'How it works'], ['#/list-your-machine', 'List your machine'], ['#/about', 'About']];
  function activeNav(href) { const p = parse().path; if (href === '#/') return p === '/'; return p.startsWith(href.slice(1)); }
  function renderHeader() {
    const u = FC.currentUser(); const unread = u ? q.notifs(u.id).filter((n) => !n.read).length : 0;
    const links = NAV.map(([h, t]) => '<a href="' + h + '"' + (activeNav(h) ? ' aria-current="page"' : '') + '>' + t + '</a>').join('');
    const acct = u
      ? '<a class="icon-btn has-badge" href="#/notifications" aria-label="Notifications' + (unread ? ', ' + unread + ' unread' : '') + '">' + icon('bell') + (unread ? '<span class="dot">' + unread + '</span>' : '') + '</a>' +
        '<a class="btn btn-ghost btn-sm hide-sm" href="' + FC.dashHome(u) + '">' + icon('dashboard', 18) + ' Dashboard</a>'
      : '<a class="btn btn-ghost btn-sm hide-sm" href="#/login">Log in</a><a class="btn btn-primary btn-sm hide-sm" href="#/register">Register</a>';
    const cmp = prefs.compare.length ? '<a class="icon-btn has-badge" href="#/compare" aria-label="Compare machinery, ' + prefs.compare.length + ' selected">' + icon('compare') + '<span class="dot">' + prefs.compare.length + '</span></a>' : '';
    document.getElementById('site-header').innerHTML =
      '<div class="container bar"><a class="brand" href="#/" aria-label="FarmConnect home"><img src="assets/images/logo.svg" alt="" width="34" height="34"><span>FarmConnect</span></a>' +
      '<nav class="nav" id="main-nav" aria-label="Main">' + links +
      '<div class="nav-extra">' + (u ? '<a href="' + FC.dashHome(u) + '">Dashboard</a><a href="#/messages">Messages</a><a href="#/profile">Profile &amp; settings</a><button class="linklike" data-action="logout">Log out</button>' : '<a href="#/login">Log in</a><a href="#/register">Register</a>') + '</div></nav>' +
      '<div class="bar-actions">' + cmp + '<button class="icon-btn" data-action="toggle-theme" aria-label="Switch to ' + (prefs.theme === 'dark' ? 'light' : 'dark') + ' theme">' + icon(prefs.theme === 'dark' ? 'sun' : 'moon') + '</button>' + acct +
      (u ? '<a class="avatar" href="#/profile" aria-label="Your profile">' + esc(u.name.charAt(0)) + '</a>' : '') +
      '<button class="icon-btn menu-btn" data-action="toggle-nav" aria-expanded="false" aria-controls="main-nav" aria-label="Open menu">' + icon('menu') + '</button></div></div>';
    document.getElementById('demo-banner').innerHTML = FC.storage.isDegraded() ? 'Browser storage is blocked, so demo data will reset when you close this tab.' : 'Demo mode: all machines, people, prices and bookings are fictional and simulated.';
  }
  function closeNav() { const n = document.getElementById('main-nav'); if (n) { n.classList.remove('open'); const b = document.querySelector('.menu-btn'); if (b) { b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Open menu'); } } }
  FC.closeNav = closeNav;
  function renderFooter() {
    document.getElementById('site-footer').innerHTML =
      '<div class="container foot"><div><a class="brand" href="#/"><img src="assets/images/logo.svg" alt="" width="30" height="30"><span>FarmConnect</span></a><p>Rent the right machine, at the right time, from owners near your farm.</p><p class="muted small">Demonstration build. Not a real marketplace.</p></div>' +
      '<div><h4>Marketplace</h4><a href="#/machinery">Find machinery</a><a href="#/compare">Compare</a><a href="#/how-it-works">How it works</a><a href="#/list-your-machine">List your machine</a></div>' +
      '<div><h4>Support</h4><a href="#/help">Help centre</a><a href="#/contact">Contact</a><a href="#/about">About</a><a href="#/admin">Demo data tools</a></div>' +
      '<div><h4>Policies</h4><a href="#/terms">Terms</a><a href="#/privacy">Privacy</a><a href="#/cancellation-policy">Cancellation policy</a></div></div>' +
      '<div class="container foot-base small muted">© FarmConnect demo. Prices, people and reviews are fictional. No payments are processed.</div>';
  }

  FC.on('toggle-nav', (el) => { const n = document.getElementById('main-nav'); const open = n.classList.toggle('open'); el.setAttribute('aria-expanded', String(open)); el.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); });
  FC.on('toggle-theme', () => { prefs.theme = prefs.theme === 'dark' ? 'light' : 'dark'; FC.savePrefs(); applyTheme(); renderHeader(); });
  FC.on('logout', () => { FC.setSession(null); FC.ui.toast('Logged out of the demo.'); FC.go('#/'); });

  /* ---------- favourites / recently viewed / compare (shared by every screen) ---------- */
  FC.on('fav', (el) => {
    const d = FC.db(), k = q.favKey(), id = el.dataset.id; d.favorites[k] = d.favorites[k] || [];
    const i = d.favorites[k].indexOf(id); if (i >= 0) d.favorites[k].splice(i, 1); else d.favorites[k].push(id);
    FC.saveDB(); const on = i < 0;
    document.querySelectorAll('[data-action="fav"][data-id="' + id + '"]').forEach((b) => { b.setAttribute('aria-pressed', String(on)); b.classList.toggle('on', on); b.setAttribute('aria-label', (on ? 'Remove from' : 'Save to') + ' favourites'); });
    FC.ui.toast(on ? 'Saved to favourites.' : 'Removed from favourites.');
    if (parse().path === '/favorites') render();
  });
  FC.on('compare', (el) => {
    const id = el.dataset.id, i = prefs.compare.indexOf(id);
    if (i >= 0) prefs.compare.splice(i, 1); else if (prefs.compare.length >= 3) { FC.ui.toast('You can compare up to 3 machines. Remove one first.', 'warn'); el.checked = false; return; } else prefs.compare.push(id);
    FC.savePrefs(); renderHeader();
    document.querySelectorAll('[data-action="compare"][data-id="' + id + '"]').forEach((b) => { if (b.type === 'checkbox') b.checked = i < 0; });
    if (parse().path === '/compare') render();
  });
  FC.trackView = function (id) { const d = FC.db(), k = q.favKey(); const r = (d.recent[k] || []).filter((x) => x !== id); r.unshift(id); d.recent[k] = r.slice(0, 6); FC.saveDB(); };

  FC.start = function () {
    FC.loadDB(); applyTheme(); FC.ui.initEvents();
    window.addEventListener('hashchange', render);
    if (!location.hash) location.replace('#/'); else render();
  };
})(window.FC);

/* Mobile bottom navigation, sticky Book bar, filter sheet keys. */
(function (FC) {
  'use strict';
  const nav = document.createElement('nav'); nav.className = 'bottom-nav'; nav.setAttribute('aria-label', 'Quick navigation');
  const bar = document.createElement('a'); bar.className = 'btn btn-primary book-bar'; bar.textContent = 'Book now'; bar.hidden = true;
  document.body.append(bar, nav);
  const ICON = { Home: 'M3 11l9-8 9 8M5 10v10h14V10', Search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4', 'How it works': 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v6M12 7v.5',
    'Log in': 'M14 4h5v16h-5M4 12h11M11 8l4 4-4 4', Bookings: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5', Dashboard: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    Messages: 'M4 5h16v11H9l-5 4z', Profile: 'M12 4a4 4 0 100 8 4 4 0 000-8zM4 21c0-4 4-6 8-6s8 2 8 6' };
  const svg = (t) => '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + ICON[t] + '"/></svg>';
  const header = document.getElementById('site-header');
  const onScroll = () => { const on = header.classList.contains('shrink'); if (!on && scrollY > 80) header.classList.add('shrink'); else if (on && scrollY < 8) header.classList.remove('shrink'); };
  addEventListener('scroll', onScroll, { passive: true });
  function paint() {
    const u = FC.db() && FC.currentUser();
    const items = [['#/', 'Home'], ['#/machinery', 'Search']];
    if (!u) items.push(['#/how-it-works', 'How it works'], ['#/login', 'Log in']);
    else {
      items.push(u.role === 'farmer' ? ['#/farmer/bookings', 'Bookings'] : [FC.dashHome(u), 'Dashboard']);
      items.push(['#/messages', 'Messages'], ['#/profile', 'Profile']);
    }
    const here = location.hash.split('?')[0] || '#/';
    const html = items.map(([h, t]) => '<a href="' + h + '"' + ((h === '#/' ? here === h : here.startsWith(h)) ? ' aria-current="page"' : '') + '>' + svg(t) + '<span>' + t + '</span></a>').join('');
    if (nav.dataset.html !== html) { nav.dataset.html = html; nav.innerHTML = html; }
    const book = document.querySelector('#view .book-card a[href^="#/book/"]');
    bar.hidden = !book; if (book && bar.getAttribute('href') !== book.getAttribute('href')) bar.setAttribute('href', book.getAttribute('href'));
    document.body.classList.toggle('has-book', !!book);
  }
  FC.onView(paint);
  window.addEventListener('hashchange', paint);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.querySelector('.filters.open')) { const b = document.querySelector('.filters-btn'); b.click(); b.focus(); }
  });
})(window.FC);
/* Page transitions and scroll reveal. Skipped for reduced motion and on login/register. */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const view = document.getElementById('view');
  const io = new IntersectionObserver((list) => list.forEach((x) => {
    if (!x.isIntersecting) return;
    x.target.classList.replace('rv', 'rv-in'); io.unobserve(x.target);
  }), { rootMargin: '0px 0px -20px 0px' });
  const scan = () => {
    if (view.querySelector('[data-submit="login"],[data-submit="register"]')) return;
    view.querySelectorAll('.mcard,.stat,.cat,.section .card').forEach((n) => { if (!n.dataset.rv) { n.dataset.rv = '1'; n.classList.add('rv'); io.observe(n); } });
  };
  window.FC.onView(scan);
  addEventListener('hashchange', () => { view.classList.remove('page-in'); void view.offsetWidth; view.classList.add('page-in'); });
  view.addEventListener('animationend', (e) => { if (e.target === view) view.classList.remove('page-in'); else e.target.classList.remove('rv-in'); });
})();

/* page enter animation, undo for removed favourites */
(function (FC) {
  'use strict';
  const q = FC.q, money = FC.ui.money, $ = (s, r) => (r || document).querySelector(s);
  const el = (tag, props) => Object.assign(document.createElement(tag), props);
  const view = document.getElementById('view');

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-action="fav"]'); if (!b || b.classList.contains('undo')) return;
    const id = b.dataset.id;
    setTimeout(() => {
      if ((FC.db().favorites[q.favKey()] || []).includes(id)) return;
      const u = el('button', { className: 'btn btn-primary undo', textContent: 'Undo remove', style: 'pointer-events:auto' });
      u.dataset.action = 'fav'; u.dataset.id = id; u.addEventListener('click', () => setTimeout(() => u.remove(), 0));
      document.getElementById('toasts').append(u); setTimeout(() => u.remove(), 6000);
    }, 0);
  });
  window.addEventListener('hashchange', () => { view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter'); });
})(window.FC);
