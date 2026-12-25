/* FarmConnect — home page, marketplace (search/filter/sort/pagination) and machinery details. */
(function (FC) {
  'use strict';
  const { esc, money, icon, stars, fmtDate, plural } = FC.ui; const q = FC.q;

  /* ---------- reusable machine card ---------- */
  FC.machineCard = function (m, o) {
    o = o || {}; const r = q.rating(m), avail = q.isAvailable(m), fav = q.isFav(m.id), cmp = FC.prefs.compare.includes(m.id);
    return '<article class="card mcard' + (o.list ? ' mcard-list' : '') + '"><div class="mcard-img"><a href="#/machinery/' + m.id + '" tabindex="-1" aria-hidden="true"><img src="' + esc(FC.imgs(m)[0]) + '" alt="" loading="lazy" width="400" height="260"></a>' +
      '<button class="fav-btn' + (fav ? ' on' : '') + '" data-action="fav" data-id="' + m.id + '" aria-pressed="' + fav + '" aria-label="' + (fav ? 'Remove from' : 'Save to') + ' favourites">' + icon('heart', 20) + '</button>' +
      (m.operatorAvailable ? '<span class="chip chip-op">Operator available</span>' : '') + '</div>' +
      '<div class="mcard-body"><p class="eyebrowless muted small">' + esc(q.catName(m.category)) + '</p><h3><a href="#/machinery/' + m.id + '">' + esc(m.name) + '</a></h3>' + (km(m) == null ? '' : '<p class="small muted">About ' + km(m) + ' km away</p>') +
      '<p class="loc">' + icon('pin', 16) + '<span>' + esc(m.location.village + ', ' + m.location.district) + '</span></p>' +
      '<div class="row between wrap gap-s">' + stars(r.avg, r.count) + '<span class="avail ' + (avail ? 'ok' : 'no') + '">' + (avail ? 'Available' : esc(m.statusNote || 'Unavailable')) + '</span></div>' +
      '<div class="row between center gap-s mcard-foot"><p class="price"><b>' + money(m.price) + '</b><span class="muted"> / ' + esc(m.unit) + '</span></p>' +
      '<label class="cmp"><input type="checkbox" data-action="compare" data-id="' + m.id + '"' + (cmp ? ' checked' : '') + '> Compare</label></div>' +
      '<a class="btn btn-primary btn-block" href="#/machinery/' + m.id + '">View &amp; book</a></div></article>';
  };

  /* ---------- home ---------- */
  FC.route('/', function () {
    const d = FC.db();
    const cats = FC.CATEGORIES.map((c) => { const n = d.machines.filter((m) => m.category === c.id).length; return '<a class="cat" href="#/machinery?cat=' + c.id + '"><img src="assets/images/' + c.id + '-a.svg" alt="" loading="lazy" width="120" height="78"><b>' + esc(c.name) + '</b><span class="muted small">' + plural(n, 'listing') + '</span></a>'; }).join('');
    const featured = d.machines.filter((m) => q.isAvailable(m) && q.rating(m).count).sort((a, b) => q.rating(b).avg - q.rating(a).avg || a.id.localeCompare(b.id)).slice(0, 6).map((m) => FC.machineCard(m)).join('');
    const faq = [
      ['Is this a real booking site?', 'No. This is a demonstration build. Every owner, machine, review and price is fictional, and no real money, SMS or owner contact is involved.'],
      ['How is the price calculated?', 'Price = machine rate × acres, hours or days, plus optional operator and transport charges, plus a small demo service fee. You see the full breakdown before you submit.'],
      ['Can I cancel a booking?', 'Yes. Open the booking in your farmer dashboard and choose Cancel. The status updates everywhere in the demo.'],
      ['Where is my data stored?', 'Only in this browser (localStorage). Nothing is sent to a server. You can wipe it any time from Demo data tools.'],
      ['Do I need a password?', 'No. Demo login lets you pick a sample profile or create a local one. Frontend-only login is not secure authentication.']
    ].map((f) => '<details><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>').join('');
    const catOpts = '<option value="">All categories</option>' + FC.CATEGORIES.map((c) => '<option value="' + c.id + '">' + esc(c.name) + '</option>').join('');
    return { title: 'Rent farm machinery near you', html:
      '<section class="hero"><div class="container hero-grid"><div><h1>Rent the right farm machine, from an owner nearby.</h1><p class="lead">Tractors, harvesters, sprayers and drones by the acre, hour or day. Compare prices, check availability and send a booking request in minutes.</p>' +
      '<form class="search-bar" data-submit="home-search" role="search" aria-label="Search machinery"><div class="field"><label for="hs-loc">Location</label><input id="hs-loc" name="loc" placeholder="Village or district" autocomplete="off"></div><div class="field"><label for="hs-cat">Machine</label><select id="hs-cat" name="cat">' + catOpts + '</select></div><div class="field"><label for="hs-date">Service date</label><input id="hs-date" name="date" type="date" min="' + FC.ui.todayISO() + '"></div><button class="btn btn-primary" type="submit">' + icon('search', 18) + ' Search</button></form>' +
      '<p class="small muted">Demo marketplace: ' + d.machines.length + ' sample listings from ' + d.users.filter((u) => u.role === 'owner').length + ' sample owners.</p>' +
      '<div class="row gap wrap"><a class="btn btn-ghost" href="#/machinery">Browse all machinery</a><a class="btn btn-ghost" href="#/list-your-machine">I own machinery</a></div></div>' +
      '<div class="hero-art"><img class="hero-photo" src="assets/images/hero.svg" alt="Farm machinery in a field" width="640" height="420"><div class="hero-brand"><img src="assets/images/logo.svg" alt="" width="44" height="44"><b>FarmConnect</b></div><p class="hero-credit"></p></div></div></section>' +
      '<section class="section container"><div class="sec-head"><h2>Popular machinery</h2><a href="#/machinery">See all</a></div><div class="cat-grid">' + cats + '</div></section>' +
      '<section class="section container"><div class="sec-head"><h2>Top-rated this season</h2><a href="#/machinery?sort=rating">See more</a></div><div class="grid">' + featured + '</div></section>' +
      '<section class="section band"><div class="container"><h2>How it works</h2><div class="two-col"><div class="card pad"><h3>For farmers</h3><ol class="steps"><li><b>Search</b> by location, machine and date.</li><li><b>Compare</b> price, ratings and availability.</li><li><b>Request</b> a booking with your acreage and farm location.</li><li><b>Track</b> the owner\'s response in your dashboard.</li></ol><a class="btn btn-primary" href="#/register">Create a demo farmer account</a></div><div class="card pad"><h3>For machinery owners</h3><ol class="steps"><li><b>List</b> your machine with price and photo.</li><li><b>Set</b> the dates it is unavailable.</li><li><b>Accept or reject</b> booking requests.</li><li><b>Mark jobs complete</b> and see estimated earnings.</li></ol><a class="btn btn-primary" href="#/list-your-machine">List a machine</a></div></div></div></section>' +
      '<section class="section container"><h2>Why farmers and owners use it</h2><div class="grid3">' +
      [['rupee', 'Clear pricing', 'Every cost line is shown before you submit, with no hidden charges in the demo.'], ['calendar', 'Real availability rules', 'Dates the owner blocks or has confirmed cannot be booked again.'], ['users', 'Operators when you need them', 'Add a skilled operator and transport to the same request.'], ['shield', 'Honest by design', 'Demo content is always labelled, so early testers know what is simulated.']].map((b) => '<div class="card pad benefit">' + icon(b[0], 28) + '<h3>' + b[1] + '</h3><p>' + b[2] + '</p></div>').join('') + '</div></section>' +
      '<section class="section container narrow"><h2>Frequently asked questions</h2><div class="faq">' + faq + '</div><p><a href="#/help">More in the help centre</a></p></section>' +
      '<section class="section container"><div class="cta"><div><h2>Ready to try the demo?</h2><p>Log in as a sample farmer, owner or operator and walk through a full booking.</p></div><div class="row gap wrap"><a class="btn btn-gold" href="#/login">Demo login</a><a class="btn btn-ghost-light" href="#/machinery">Find machinery</a></div></div></section>' };
  });
  FC.onSubmit('home-search', (f) => { const v = new FormData(f); const p = []; ['loc', 'cat', 'date'].forEach((k) => { if (v.get(k)) p.push(k + '=' + encodeURIComponent(v.get(k))); }); FC.go('#/machinery' + (p.length ? '?' + p.join('&') : '')); });

  /* ---------- marketplace ---------- */
  /* Approximate village centres; distances are straight-line. */
  const GEO = { Anakapalle: [17.69, 83.00], Gudivada: [16.44, 80.99], Karimnagar: [18.44, 79.13], Mancherial: [18.87, 79.46], Erode: [11.34, 77.72], Sangli: [16.85, 74.58], Ludhiana: [30.90, 75.86] };
  let here = null;
  function km(m) {
    const o = (F && GEO[F.from]) || here, g = o && m.location && GEO[m.location.village]; if (!g) return null;
    const r = Math.PI / 180, x = (g[1] - o[1]) * r * Math.cos((g[0] + o[0]) * r / 2), y = (g[0] - o[0]) * r;
    return Math.round(Math.hypot(x, y) * 6371);
  }
  const far = (m) => { const d = km(m); return d == null ? 1e9 : d; };
  FC.on('near-me', () => {
    if (!navigator.geolocation) { FC.ui.toast('Location is not available on this device.', 'warn'); return; }
    navigator.geolocation.getCurrentPosition((p) => { here = [p.coords.latitude, p.coords.longitude]; F.sort = 'near'; shown = PAGE; FC.render(); },
      () => FC.ui.toast('Could not get your location. Search by village or district instead.', 'warn'), { timeout: 10000 });
  });
  const PAGE = 9; let F = null, shown = PAGE, token = 0;
  const blank = () => ({ q: '', loc: '', cat: '', service: '', unit: '', max: '', from: '', dist: '', date: '', avail: false, op: false, sort: 'relevance' });
  F = blank();

  function filtered() {
    let list = FC.db().machines.slice(); const t = F.q.trim().toLowerCase(), l = F.loc.trim().toLowerCase();
    list = list.filter((m) => {
      if (t && !(m.name + ' ' + m.brand + ' ' + q.catName(m.category)).toLowerCase().includes(t)) return false;
      if (l && !(m.location.village + ' ' + m.location.district + ' ' + m.location.state).toLowerCase().includes(l)) return false;
      if (F.cat && m.category !== F.cat) return false;
      if (F.service && !m.serviceTypes.includes(F.service)) return false;
      if (F.unit && m.unit !== F.unit) return false;
      if (F.max !== '' && m.price > Number(F.max)) return false;
      if (F.avail && !q.isAvailable(m)) return false;
      if (F.date && (!q.isAvailable(m) || q.dateBlocked(m, F.date))) return false;
      if (F.op && !m.operatorAvailable) return false;
      if (F.dist && (GEO[F.from] || here) && !(far(m) <= Number(F.dist))) return false;
      return true;
    });
    const score = (m) => { const r = q.rating(m); let s = r.avg + (q.isAvailable(m) ? 2 : 0); if (t && m.name.toLowerCase().includes(t)) s += 3; if (l && m.location.village.toLowerCase().includes(l)) s += 2; return s; };
    list.sort((a, b) => F.sort === 'near' ? far(a) - far(b) || a.id.localeCompare(b.id) : F.sort === 'price-asc' ? a.price - b.price : F.sort === 'price-desc' ? b.price - a.price : F.sort === 'rating' ? q.rating(b).avg - q.rating(a).avg || b.id.localeCompare(a.id) : score(b) - score(a) || a.id.localeCompare(b.id));
    return list;
  }
  function resultsHTML() {
    const list = filtered(); const part = list.slice(0, shown);
    if (!list.length) return FC.ui.empty('No machines match these filters', 'Try a wider location, another category, or clear the filters.', '<button class="btn btn-primary" data-action="mkt-clear">Clear all filters</button>');
    return '<p class="muted small" aria-live="polite">Showing ' + part.length + ' of ' + plural(list.length, 'machine') + '</p><div class="' + (FC.prefs.view === 'list' ? 'list' : 'grid') + '">' + part.map((m) => FC.machineCard(m, { list: FC.prefs.view === 'list' })).join('') + '</div>' +
      (list.length > part.length ? '<div class="center-x"><button class="btn btn-ghost" data-action="mkt-more">Load more (' + (list.length - part.length) + ' left)</button></div>' : '');
  }
  const skeleton = () => '<div class="grid">' + '<div class="card skel"></div>'.repeat(6) + '</div>';
  /** Simulated loading: shows skeletons briefly, then results. The token stops stale renders from overwriting newer ones. */
  function paint(delay) {
    const box = document.getElementById('results'); if (!box) return; const my = ++token;
    box.setAttribute('aria-busy', 'true'); box.innerHTML = skeleton();
    setTimeout(() => {
      if (my !== token) return; box.removeAttribute('aria-busy');
      try { box.innerHTML = resultsHTML(); }
      catch (e) { console.error(e); box.innerHTML = FC.ui.empty('Could not load listings', 'Something went wrong while reading the demo data.', '<button class="btn btn-primary" data-action="mkt-retry">Try again</button>'); }
      FC.viewChanged();
    }, delay == null ? 250 : delay);
  }
  function readForm(form) { const v = new FormData(form); F.q = v.get('q') || ''; F.loc = v.get('loc') || ''; F.cat = v.get('cat') || ''; F.service = v.get('service') || ''; F.unit = v.get('unit') || ''; F.max = v.get('max') || ''; F.date = v.get('date') || ''; F.from = v.get('from') || ''; F.dist = v.get('dist') || ''; F.avail = !!v.get('avail'); F.op = !!v.get('op'); F.sort = v.get('sort') || 'relevance'; shown = PAGE; }
  let deb = null;
  /* Repaint only when a filter value really changed; otherwise a blur-triggered change would replace the results under a tapped button. */
  FC.onChange('mkt-filter', (el) => { const f = el.closest('form'); if (el.name === 'max' && el.value !== '' && Number(el.value) < 0) { el.value = ''; } const before = JSON.stringify(F); readForm(f); if (JSON.stringify(F) !== before) paint(); });
  FC.onInput('mkt-filter', (el) => { if (el.type === 'checkbox' || el.tagName === 'SELECT') return; clearTimeout(deb); deb = setTimeout(() => { const before = JSON.stringify(F); readForm(el.closest('form')); if (JSON.stringify(F) !== before) paint(120); }, 300); });
  FC.onSubmit('mkt-filter', (f) => { readForm(f); paint(); });
  /* Deferred one tick so a pending blur/change from the focused input cannot re-apply the old filters. */
  FC.on('mkt-clear', () => { clearTimeout(deb); setTimeout(() => { F = blank(); shown = PAGE; FC.render(); }, 0); });
  FC.on('mkt-more', () => { shown += PAGE; paint(80); });
  FC.on('mkt-retry', () => paint());
  FC.on('mkt-filters-toggle', (el) => { const p = document.getElementById('filters'); const o = p.classList.toggle('open'); el.setAttribute('aria-expanded', String(o)); });
  FC.on('mkt-view', (el) => { FC.prefs.view = el.dataset.v; FC.savePrefs(); document.querySelectorAll('[data-action="mkt-view"]').forEach((b) => b.setAttribute('aria-pressed', String(b === el))); paint(0); });

  FC.route('/machinery', function (_p, query) {
    if (Object.keys(query).length) { F = blank(); ['q', 'loc', 'cat', 'service', 'unit', 'max', 'date', 'sort'].forEach((k) => { if (query[k]) F[k] = query[k]; }); shown = PAGE; }
    const sel = (name, label, opts, val) => FC.ui.field({ name, label, type: 'select', value: val, options: opts });
    const filters = '<form id="filters" class="filters card pad" data-change="mkt-filter" data-input="mkt-filter" data-submit="mkt-filter" aria-label="Filter machinery">' +
      FC.ui.field({ name: 'q', label: 'Machine name', value: F.q, placeholder: 'e.g. Mahindra, sprayer' }) + FC.ui.field({ name: 'loc', label: 'Location', value: F.loc, placeholder: 'Village, district or state' }) +
      sel('cat', 'Category', [{ v: '', t: 'All categories' }].concat(FC.CATEGORIES.map((c) => ({ v: c.id, t: c.name }))), F.cat) +
      sel('service', 'Service type', [{ v: '', t: 'Any service' }].concat(FC.SERVICE_TYPES.map((s) => ({ v: s, t: s }))), F.service) +
      sel('unit', 'Priced per', [{ v: '', t: 'Any unit' }, { v: 'acre', t: 'Acre' }, { v: 'hour', t: 'Hour' }, { v: 'day', t: 'Day' }], F.unit) +
      FC.ui.field({ name: 'max', label: 'Max price (₹)', type: 'number', min: 0, step: 50, value: F.max, placeholder: 'No limit', hint: 'Compared with the listed rate for each unit.' }) +
      FC.ui.field({ name: 'date', label: 'Available on', type: 'date', min: FC.ui.todayISO(), value: F.date }) +
      '<div class="field"><label for="mf-from">Distance from</label><select id="mf-from" name="from"><option value="">My location</option>' + Object.keys(GEO).map((v) => '<option' + (F.from === v ? ' selected' : '') + '>' + v + '</option>').join('') + '</select></div><div class="field"><label for="mf-dist">Maximum distance</label><select id="mf-dist" name="dist"><option value="">Any distance</option>' + [25, 100, 300, 1000].map((n) => '<option value="' + n + '"' + (F.dist === String(n) ? ' selected' : '') + '>' + n + ' km</option>').join('') + '</select><p class="small muted">For My location, tap Use my location first.</p></div>' +
      '<label class="check"><input type="checkbox" name="avail"' + (F.avail ? ' checked' : '') + '> Available machines only</label><label class="check"><input type="checkbox" name="op"' + (F.op ? ' checked' : '') + '> Operator available</label>' +
      '<button type="button" class="btn btn-primary btn-block filters-apply" data-action="mkt-filters-toggle">Apply</button>' +
      '<button type="button" class="btn btn-ghost btn-block" data-action="mkt-clear">Clear filters</button></form>';
    return { title: 'Find machinery', html: '<section class="container page"><h1>Find machinery</h1><p class="muted">Search the demo marketplace. All listings are fictional.</p>' +
      '<div class="toolbar"><button class="btn btn-ghost btn-sm filters-btn" data-action="mkt-filters-toggle" aria-expanded="false" aria-controls="filters">' + icon('filter', 18) + ' Filters</button>' +
      '<div class="field inline"><button type="button" class="btn btn-ghost btn-sm" data-action="near-me">Use my location</button> <label for="sort-sel">Sort by</label><select id="sort-sel" form="filters" name="sort" data-change="mkt-sort"><option value="relevance">Relevance</option><option value="near">Nearest (needs location)</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="rating">Rating</option></select></div>' +
      '<div class="seg" role="group" aria-label="View"><button data-action="mkt-view" data-v="grid" aria-pressed="' + (FC.prefs.view !== 'list') + '" aria-label="Grid view">' + icon('grid', 18) + '</button><button data-action="mkt-view" data-v="list" aria-pressed="' + (FC.prefs.view === 'list') + '" aria-label="List view">' + icon('list', 18) + '</button></div></div>' +
      '<div class="layout-filters">' + filters + '<div id="results" aria-live="polite"></div></div></section>',
      after: function () { const s = document.getElementById('sort-sel'); s.value = F.sort; paint(350); } };
  });
  FC.onChange('mkt-sort', (el) => { F.sort = el.value; shown = PAGE; paint(120); });

  /* ---------- machinery details ---------- */
  function calendarHTML(m, monthOffset, pick) {
    let code = 'en'; try { code = localStorage.getItem('farmconnect.lang') || 'en'; } catch (e) { /* storage blocked */ }
    const loc = code + '-IN', max = FC.dayOffset(180);
    const base = new Date(); base.setDate(1); base.setMonth(base.getMonth() + monthOffset);
    const y = base.getFullYear(), mo = base.getMonth(), first = new Date(y, mo, 1).getDay(), days = new Date(y, mo + 1, 0).getDate(), today = FC.ui.todayISO();
    let cells = ''; for (let i = 0; i < first; i++) cells += '<span></span>';
    for (let d = 1; d <= days; d++) {
      const iso = y + '-' + String(mo + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0'); const past = iso < today, why = q.dateBlocked(m, iso);
      if (pick) {
        const off = past || iso > max || !!why || !q.isAvailable(m);
        const label = new Date(y, mo, d).toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' });
        cells += '<button type="button" class="cal-d ' + (past || iso > max ? 'past' : off ? 'busy' : 'free') + '" data-action="bk-day" data-date="' + iso + '" aria-label="' + esc(label) + '" aria-pressed="' + (iso === pick) + '"' + (off ? ' disabled' : '') + '>' + d + '</button>';
      }
      else if (past) cells += '<span class="cal-d past">' + d + '</span>';
      else if (why || !q.isAvailable(m)) cells += '<span class="cal-d busy" title="' + esc(why || 'Machine unavailable') + '">' + d + '<span class="sr">, unavailable</span></span>';
      else cells += '<a class="cal-d free" href="#/book/' + m.id + '?date=' + iso + '">' + d + '<span class="sr">, available, book this date</span></a>';
    }
    return '<div class="cal"><h4>' + base.toLocaleDateString(loc, { month: 'long', year: 'numeric' }) + '</h4><div class="cal-grid">' + [0, 1, 2, 3, 4, 5, 6].map((i) => '<b>' + new Date(2023, 0, 1 + i).toLocaleDateString(loc, { weekday: 'narrow' }) + '</b>').join('') + cells + '</div></div>';
  }
  FC.calendarHTML = calendarHTML;
  FC.route('/machinery/:id', function (p) {
    const m = q.machine(p.id);
    if (!m) return { title: 'Machine not found', html: '<section class="container narrow page"><h1>Machine not found</h1><p>This listing does not exist or was removed.</p><a class="btn btn-primary" href="#/machinery">Back to marketplace</a></section>' };
    FC.trackView(m.id);
    const owner = q.user(m.ownerId), r = q.rating(m), reviews = q.reviewsFor(m.id), imgs = FC.imgs(m), avail = q.isAvailable(m);
    const specs = Object.assign({ 'Brand': m.brand, 'Year': m.year, 'Condition': m.condition, 'Fuel / power': m.fuel }, m.hp ? { 'Power': m.hp + ' HP' } : {}, m.specs || {});
    const related = FC.db().machines.filter((x) => x.category === m.category && x.id !== m.id).slice(0, 3);
    const cost = FC.calcPricing(m, 1, false, false);
    return { title: m.name, html: '<section class="container page"><p><a href="#/machinery">' + icon('arrowLeft', 16) + ' Back to marketplace</a></p><div class="detail-grid"><div>' +
      '<div class="gallery"><img id="g-main" src="' + esc(imgs[0]) + '" alt="' + esc(m.name) + '" width="800" height="520"><div class="thumbs">' + imgs.map((s, i) => '<button data-action="gallery" data-src="' + esc(s) + '" aria-label="Show image ' + (i + 1) + '"><img src="' + esc(s) + '" alt="" width="90" height="58"></button>').join('') + '</div><p class="small muted">Images are illustrative and may not show the exact machine.</p></div>' +
      '<h2>About this machine</h2><p>' + esc(m.description) + '</p><h2>Specifications</h2><dl class="specs">' + Object.keys(specs).map((k) => '<div><dt>' + esc(k) + '</dt><dd>' + esc(specs[k]) + '</dd></div>').join('') + '</dl>' +
      '<p><b>Service types:</b> ' + m.serviceTypes.map(esc).join(', ') + '</p>' +
      '<h2>Availability</h2><p class="muted small">Pick a green date to start a booking. Grey dates are unavailable.</p><div class="cals">' + calendarHTML(m, 0) + calendarHTML(m, 1) + '</div>' +
      '<h2>Reviews <span class="muted">(' + reviews.length + ', demo)</span></h2>' + (reviews.length ? reviews.map((v) => { const u = q.user(v.farmerId); return '<div class="review"><div class="row between"><b>' + esc(u ? u.name : 'Farmer') + '</b>' + stars(v.rating, 1).replace(/\(1\)/, '') + '</div><p>' + esc(v.comment) + '</p><p class="muted small">' + fmtDate(v.date) + '</p></div>'; }).join('') : FC.ui.empty('No reviews yet', 'Completed bookings can be reviewed from the farmer dashboard.')) +
      '</div><aside class="book-card card pad"><p class="muted small">' + esc(q.catName(m.category)) + ' · ' + esc(q.locText(m.location)) + '</p><h1>' + esc(m.name) + '</h1>' + stars(r.avg, r.count) +
      '<p class="big-price"><b>' + money(m.price) + '</b> <span class="muted">per ' + esc(m.unit) + '</span></p><p class="avail ' + (avail ? 'ok' : 'no') + '">' + (avail ? 'Available for requests' : esc(m.statusNote || 'Currently unavailable')) + '</p>' +
      '<ul class="plain small"><li>Operator: ' + (m.operatorAvailable ? money(m.operatorFee) + ' per ' + esc(m.unit) : 'not offered') + '</li><li>Transport: ' + (m.transportFee ? money(m.transportFee) + ' flat' : 'not charged') + '</li><li>Demo service fee: 2%</li></ul>' +
      '<div class="quick"><label for="q-qty">Quick estimate: how many ' + esc(m.unit) + 's?</label><input id="q-qty" type="number" min="1" step="1" value="1" data-input="quick-est" data-id="' + m.id + '"><p id="q-out" class="small">Estimated: <b>' + money(cost.total) + '</b> (machine only, simulated)</p></div>' +
      (avail ? '<a class="btn btn-primary btn-block" href="#/book/' + m.id + '">Request booking</a>' : '<button class="btn btn-primary btn-block" disabled>Unavailable</button>') +
      '<div class="row gap"><button class="btn btn-ghost grow fav-btn-lg' + (q.isFav(m.id) ? ' on' : '') + '" data-action="fav" data-id="' + m.id + '" aria-pressed="' + q.isFav(m.id) + '">' + icon('heart', 18) + ' Save</button><button class="btn btn-ghost grow" data-action="compare-btn" data-id="' + m.id + '">' + icon('compare', 18) + ' Compare</button></div>' +
      '<hr><h3>Owner</h3><div class="owner"><span class="avatar lg">' + esc(owner ? owner.name.charAt(0) : '?') + '</span><div><b>' + esc(owner ? owner.name : 'Owner') + '</b><p class="small muted">' + esc(owner && owner.businessName || '') + '</p><p class="small">Demo profile, not a real person</p></div></div>' +
      '<button class="btn btn-ghost btn-block" data-action="chat-owner" data-id="' + m.id + '">' + icon('chat', 18) + ' Message owner (demo)</button></aside></div>' +
      (related.length ? '<h2>Related machinery</h2><div class="grid">' + related.map((x) => FC.machineCard(x)).join('') + '</div>' : '') + '</section>' };
  });
  FC.on('gallery', (el) => { document.getElementById('g-main').src = el.dataset.src; });
  FC.on('compare-btn', (el) => { const id = el.dataset.id; if (!FC.prefs.compare.includes(id)) { if (FC.prefs.compare.length >= 3) { FC.ui.toast('You can compare up to 3 machines.', 'warn'); return; } FC.prefs.compare.push(id); FC.savePrefs(); FC.ui.toast('Added to compare.'); } FC.go('#/compare'); });
  FC.onInput('quick-est', (el) => { const m = q.machine(el.dataset.id), out = document.getElementById('q-out'); const n = Number(el.value); if (!el.value || !Number.isFinite(n) || n < 1) { out.textContent = 'Enter a quantity of 1 or more.'; return; } out.innerHTML = 'Estimated: <b>' + money(FC.calcPricing(m, n, false, false).total) + '</b> (machine only, simulated)'; });
})(window.FC);

/* search suggestions, filter chips, live estimate, gallery */
(function (FC) {
  'use strict';
  const q = FC.q, money = FC.ui.money, $ = (s, r) => (r || document).querySelector(s);
  const el = (tag, props) => Object.assign(document.createElement(tag), props);
  const view = document.getElementById('view');

  function suggestions(form) {
    [['q', FC.db().machines.map((m) => m.name).concat(FC.CATEGORIES.map((c) => c.name))],
      ['loc', FC.db().machines.flatMap((m) => [m.location.village, m.location.district, m.location.state])]].forEach(([name, list]) => {
      const input = form.elements[name]; if (!input || input.getAttribute('list')) return;
      const dl = el('datalist', { id: 'dl-' + name });
      [...new Set(list)].forEach((v) => dl.append(el('option', { value: v })));
      input.setAttribute('list', dl.id); form.append(dl);
    });
  }
  function chips() {
    const form = $('#filters', view), results = $('#results', view); if (!form || !results) return;
    suggestions(form);
    let box = $('.filter-chips', view);
    if (!box) { box = el('div', { className: 'filter-chips' }); results.parentNode.before(box); }
    const on = ['q', 'loc', 'cat', 'service', 'unit', 'max', 'date', 'avail', 'op'].map((n) => form.elements[n]).filter((i) => i && (i.type === 'checkbox' ? i.checked : i.value));
    const text = (i) => i.type === 'checkbox' ? (i.name === 'op' ? 'With operator' : 'Available only') : i.tagName === 'SELECT' ? i.options[i.selectedIndex].text : (i.name === 'max' ? 'Up to ' + money(Number(i.value)) : i.value);
    const key = on.map(text).join('|'); if (box.dataset.key === key) return; box.dataset.key = key;
    box.replaceChildren(...on.map((i) => {
      const b = el('button', { type: 'button', className: 'btn btn-ghost btn-sm', textContent: text(i) + ' ✕' });
      b.setAttribute('aria-label', 'Remove filter ' + text(i));
      b.onclick = () => { if (i.type === 'checkbox') i.checked = false; else i.value = ''; i.dispatchEvent(new Event('change', { bubbles: true })); chips(); };
      return b;
    }));
  }

  function estimator() {
    const card = $('.book-card', view), id = (location.hash.match(/^#\/machinery\/([^?]+)/) || [])[1];
    const m = id && q.machine(id); if (!card || !m || $('.estimator', card) || !q.isAvailable(m)) return;
    const f = el('form', { className: 'estimator' });
    f.innerHTML = '<h3>Quick estimate</h3><label>Date <input type="date" name="date" min="' + FC.ui.todayISO() + '"></label><label>Quantity (' + FC.ui.esc(m.unit) + 's) <input type="number" name="qty" min="1" step="' + (m.unit === 'acre' ? '0.5' : '1') + '" value="1"></label>' +
      (m.operatorAvailable ? '<label><input type="checkbox" name="op"> Operator</label>' : '') + (m.transportFee ? '<label><input type="checkbox" name="tr"> Transport</label>' : '') + '<p aria-live="polite"></p><a class="btn btn-ghost btn-block" hidden>Book this date</a>';
    const update = () => {
      const d = f.elements.date.value, why = d && (d < FC.ui.todayISO() ? 'That date is in the past.' : q.dateBlocked(m, d));
      const c = FC.calcPricing(m, Math.max(0, Number(f.elements.qty.value) || 0), !!(f.elements.op && f.elements.op.checked), !!(f.elements.tr && f.elements.tr.checked));
      $('p', f).textContent = 'Estimated total: ' + money(c.total) + (why ? ' · ' + why : d ? ' · Date is open' : '');
      const a = $('a', f); a.hidden = !d || !!why; a.href = '#/book/' + m.id + '?date=' + d;
    };
    f.oninput = update; f.onsubmit = (e) => e.preventDefault(); card.append(f); update();
  }

  function gallery() {
    const main = $('#g-main', view); if (!main || main.dataset.zoom) return; main.dataset.zoom = '1';
    main.tabIndex = 0; main.setAttribute('role', 'button'); main.title = 'Open full screen';
    const step = (n) => {
      const t = [...view.querySelectorAll('.thumbs button')]; if (!t.length) return;
      main.dataset.i = (Number(main.dataset.i || 0) + n + t.length) % t.length; t[main.dataset.i].click();
    };
    const open = () => {
      const d = el('dialog', { className: 'lightbox' }), img = el('img', { src: main.src, alt: main.alt }), close = el('button', { className: 'btn btn-primary', textContent: 'Close' });
      const credit = $('.gallery .credit', view);
      close.onclick = () => d.close(); d.onclose = () => d.remove(); d.append(img, ...(credit ? [credit.cloneNode(true)] : []), close); document.body.append(d); d.showModal();
    };
    let x = 0, swiped = false;
    main.addEventListener('touchstart', (e) => { x = e.touches[0].clientX; swiped = false; }, { passive: true });
    main.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - x; if (Math.abs(dx) > 40) { swiped = true; step(dx < 0 ? 1 : -1); } });
    main.onclick = () => { if (!swiped) open(); swiped = false; };
    main.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
  }

  document.addEventListener('input', () => setTimeout(chips, 400));
  document.addEventListener('change', () => setTimeout(chips, 0));
  FC.onView(() => { chips(); estimator(); gallery(); });
})(window.FC);
