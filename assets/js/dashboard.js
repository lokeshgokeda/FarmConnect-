/* FarmConnect — farmer, owner and operator dashboards. All numbers are derived from the central demo DB. */
(function (FC) {
  'use strict';
  const { esc, money, icon, fmtDate, todayISO, plural } = FC.ui; const q = FC.q;
  const DF = { status: 'all', rq: 'all' }; // dashboard filters

  const TABS = {
    farmer: [['overview', 'Overview', 'dashboard'], ['bookings', 'My bookings', 'calendar'], ['favorites', 'Saved', 'heart'], ['recent', 'Recently viewed', 'clock']],
    owner: [['overview', 'Overview', 'dashboard'], ['listings', 'My listings', 'tractor'], ['requests', 'Booking requests', 'calendar'], ['availability', 'Availability', 'clock'], ['earnings', 'Earnings (simulated)', 'rupee'], ['reviews', 'Reviews', 'star']],
    operator: [['overview', 'Overview', 'dashboard'], ['jobs', 'Job requests', 'calendar'], ['machinery', 'Machinery', 'tractor']]
  };
  function shell(role, tab, title, inner) {
    const side = TABS[role].map((t) => '<a href="#/' + role + '/' + t[0] + '"' + (t[0] === tab ? ' aria-current="page"' : '') + '>' + icon(t[2], 18) + '<span>' + t[1] + '</span></a>').join('') + '<a href="#/messages">' + icon('chat', 18) + '<span>Messages</span></a><a href="#/notifications">' + icon('bell', 18) + '<span>Notifications</span></a><a href="#/profile">' + icon('settings', 18) + '<span>Profile & settings</span></a>';
    return { title, html: '<section class="container page dash"><nav class="side" aria-label="' + role + ' dashboard">' + side + '</nav><div class="dash-main"><h1>' + esc(title) + '</h1>' + inner + '</div></section>' };
  }
  const stat = (label, value, note) => '<div class="card stat"><p class="muted small">' + esc(label) + '</p><p class="num">' + value + '</p>' + (note ? '<p class="small muted">' + esc(note) + '</p>' : '') + '</div>';
  const isUpcoming = (b) => (b.status === 'pending' || b.status === 'confirmed') && b.date >= todayISO();
  const myBookings = (u) => FC.db().bookings.filter((b) => (u.role === 'farmer' ? b.farmerId : u.role === 'owner' ? b.ownerId : b.operatorId) === u.id).sort((a, b) => b.date.localeCompare(a.date));

  /* ---------- booking card (buttons depend on role and status) ---------- */
  function bcard(b, role) {
    const m = q.machine(b.machineId), f = q.user(b.farmerId); const done = FC.db().reviews.some((r) => r.bookingId === b.id); let btns = '<button class="btn btn-ghost btn-sm" data-action="booking-view" data-id="' + b.id + '">Details</button>';
    if (role === 'farmer') {
      if (b.status === 'pending' || b.status === 'confirmed') btns += '<button class="btn btn-danger-ghost btn-sm" data-action="booking-cancel" data-id="' + b.id + '">Cancel</button>';
      if (b.status === 'completed' && !done) btns += '<button class="btn btn-primary btn-sm" data-action="review-open" data-id="' + b.id + '">Leave review</button>';
      if (m && (b.status === 'completed' || b.status === 'cancelled' || b.status === 'rejected')) btns += '<a class="btn btn-ghost btn-sm" href="#/book/' + m.id + '">Book again</a>';
    }
    if (role === 'owner') {
      if (b.status === 'pending') btns += '<button class="btn btn-primary btn-sm" data-action="booking-accept" data-id="' + b.id + '">Accept</button><button class="btn btn-danger-ghost btn-sm" data-action="booking-reject" data-id="' + b.id + '">Reject</button>';
      if (b.status === 'confirmed') btns += '<button class="btn btn-primary btn-sm" data-action="booking-complete" data-id="' + b.id + '">Mark completed</button>';
    }
    if (role === 'operator' && (b.status === 'pending' || b.status === 'confirmed')) {
      if (b.operatorStatus !== 'accepted') btns += '<button class="btn btn-primary btn-sm" data-action="job-respond" data-v="accepted" data-id="' + b.id + '">Accept job</button>';
      if (b.operatorStatus !== 'declined') btns += '<button class="btn btn-danger-ghost btn-sm" data-action="job-respond" data-v="declined" data-id="' + b.id + '">Decline</button>';
    }
    const counterpart = role === 'farmer' ? q.user(b.ownerId) : f;
    return '<article class="card bcard"><div class="row between wrap gap-s"><h3>' + esc(m ? m.name : 'Removed listing') + '</h3>' + FC.ui.badge(b.status) + '</div><p class="small muted">' + esc(b.reference) + ' · ' + fmtDate(b.date) + ', ' + esc(b.time || '') + '</p><p class="small">' + icon('pin', 14) + ' ' + esc(b.farmLocation) + ' · ' + esc(b.quantity) + ' ' + esc(m ? m.unit : '') + '(s)</p><p class="small">' + (role === 'farmer' ? 'Owner: ' : 'Farmer: ') + esc(counterpart ? counterpart.name : '—') + (role === 'operator' ? ' · Your response: <b>' + esc(b.operatorStatus || 'none') + '</b>' : '') + '</p><p><b>' + money(b.pricing.total) + '</b> <span class="muted small">estimated, simulated</span></p><div class="row gap wrap">' + btns + '</div></article>';
  }
  const statusFilter = (name, value, opts) => '<div class="field inline"><label for="flt-' + name + '">Show</label><select id="flt-' + name + '" data-change="dash-filter" data-name="' + name + '">' + opts.map((o) => '<option value="' + o[0] + '"' + (o[0] === value ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></div>';
  const STATUS_OPTS = [['all', 'All statuses'], ['pending', 'Awaiting owner'], ['confirmed', 'Confirmed'], ['completed', 'Completed'], ['cancelled', 'Cancelled'], ['rejected', 'Rejected']];
  FC.onChange('dash-filter', (el) => { DF[el.dataset.name] = el.value; FC.render(); });

  /* ---------- FARMER ---------- */
  FC.route('/farmer/:tab', function (p) {
    const u = FC.currentUser(), all = myBookings(u), tab = p.tab; let inner = '';
    if (tab === 'overview') {
      const up = all.filter(isUpcoming), spent = all.filter((b) => b.status === 'completed').reduce((s, b) => s + b.pricing.total, 0);
      const recent = (FC.db().recent[u.id] || []).map(q.machine).filter(Boolean).slice(0, 3);
      inner = '<p class="muted">Welcome, ' + esc(u.name) + '. Everything below is demo data stored in this browser.</p><div class="stats">' + stat('Upcoming', up.length, 'pending or confirmed') + stat('Completed', all.filter((b) => b.status === 'completed').length) + stat('Cancelled / rejected', all.filter((b) => b.status === 'cancelled' || b.status === 'rejected').length) + stat('Estimated spend', money(spent), 'completed jobs, simulated') + '</div>' +
        '<div class="sec-head"><h2>Next bookings</h2><a href="#/farmer/bookings">All bookings</a></div>' + (up.length ? '<div class="stack">' + up.slice(0, 3).map((b) => bcard(b, 'farmer')).join('') + '</div>' : FC.ui.empty('No upcoming bookings', 'Find a machine and send your first simulated request.', '<a class="btn btn-primary" href="#/machinery">Find machinery</a>')) +
        (recent.length ? '<div class="sec-head"><h2>Recently viewed</h2><a href="#/farmer/recent">See all</a></div><div class="grid">' + recent.map((m) => FC.machineCard(m)).join('') + '</div>' : '') + FC.ui.demoNote();
    } else if (tab === 'bookings') {
      const list = all.filter((b) => DF.status === 'all' || b.status === DF.status);
      inner = statusFilter('status', DF.status, STATUS_OPTS) + (list.length ? '<div class="stack">' + list.map((b) => bcard(b, 'farmer')).join('') + '</div>' : FC.ui.empty(all.length ? 'No bookings with this status' : 'No bookings yet', all.length ? 'Choose a different status filter.' : 'Your simulated requests will appear here.', '<a class="btn btn-primary" href="#/machinery">Find machinery</a>'));
    } else if (tab === 'favorites') { return favoritesPage(); }
    else if (tab === 'recent') {
      const rec = (FC.db().recent[u.id] || []).map(q.machine).filter(Boolean);
      inner = rec.length ? '<div class="grid">' + rec.map((m) => FC.machineCard(m)).join('') + '</div>' : FC.ui.empty('Nothing viewed yet', 'Machines you open will show up here.', '<a class="btn btn-primary" href="#/machinery">Browse machinery</a>');
    } else return { title: 'Not found', html: '<section class="container narrow page"><h1>Page not found</h1><a class="btn btn-primary" href="#/farmer/overview">Farmer dashboard</a></section>' };
    return shell('farmer', tab, TABS.farmer.find((t) => t[0] === tab)[1], inner);
  }, { roles: ['farmer'] });

  function favoritesPage() {
    const list = q.favs().map(q.machine).filter(Boolean); const u = FC.currentUser();
    const inner = list.length ? '<div class="grid">' + list.map((m) => FC.machineCard(m)).join('') + '</div>' : FC.ui.empty('No saved machinery', 'Tap the heart on any machine to save it here.', '<a class="btn btn-primary" href="#/machinery">Browse machinery</a>');
    if (u && u.role === 'farmer') return shell('farmer', 'favorites', 'Saved machinery', inner);
    return { title: 'Favourites', html: '<section class="container page"><h1>Favourite machinery</h1>' + inner + '</section>' };
  }
  FC.route('/favorites', favoritesPage);

  /* ---------- OWNER ---------- */
  const ownerEarn = (u) => { const mine = myBookings(u); const sum = (st) => mine.filter((b) => b.status === st).reduce((s, b) => s + b.pricing.subtotal + b.pricing.operator + b.pricing.transport, 0); return { done: sum('completed'), pending: sum('confirmed') }; };
  FC.route('/owner/:tab', function (p) {
    const u = FC.currentUser(), mine = q.owned(u.id), bks = myBookings(u), tab = p.tab; let inner = '';
    if (tab === 'overview') {
      const e = ownerEarn(u), pend = bks.filter((b) => b.status === 'pending');
      inner = '<p class="muted">' + esc(u.businessName || u.name) + ' · demo profile</p><div class="stats">' + stat('Listings', mine.length) + stat('Requests to answer', pend.length) + stat('Confirmed upcoming', bks.filter((b) => b.status === 'confirmed' && b.date >= todayISO()).length) + stat('Estimated earnings', money(e.done), 'simulated, from completed demo jobs') + '</div><div class="sec-head"><h2>Waiting for your answer</h2><a href="#/owner/requests">All requests</a></div>' +
        (pend.length ? '<div class="stack">' + pend.map((b) => bcard(b, 'owner')).join('') + '</div>' : FC.ui.empty('No pending requests', 'New simulated requests will show up here.')) + FC.ui.demoNote('Earnings are simulated from demo bookings. They are not real income.');
    } else if (tab === 'listings') {
      inner = '<div class="row between wrap gap"><p class="muted">Listings you add appear in the marketplace for this browser.</p><a class="btn btn-primary" href="#/owner-listing/new">' + icon('plus', 18) + ' Add machine</a></div>' + (mine.length ? '<div class="stack">' + mine.map((m) => '<article class="card lcard"><img src="' + esc(FC.imgs(m)[0]) + '" alt="" width="120" height="78"><div class="grow"><h3>' + esc(m.name) + '</h3><p class="small muted">' + esc(q.catName(m.category)) + ' · ' + esc(q.locText(m.location)) + '</p><p><b>' + q.unitPrice(m) + '</b> · <span class="avail ' + (q.isAvailable(m) ? 'ok' : 'no') + '">' + (q.isAvailable(m) ? 'Available' : 'Unavailable') + '</span></p><div class="row gap wrap"><a class="btn btn-ghost btn-sm" href="#/machinery/' + m.id + '">Preview</a><a class="btn btn-ghost btn-sm" href="#/owner-listing/' + m.id + '">Edit</a><button class="btn btn-danger-ghost btn-sm" data-action="listing-remove" data-id="' + m.id + '">Remove</button></div></div></article>').join('') + '</div>' : FC.ui.empty('No listings yet', 'Add your first machine to start receiving demo requests.', '<a class="btn btn-primary" href="#/owner-listing/new">Add machine</a>'));
    } else if (tab === 'requests') {
      const list = bks.filter((b) => DF.rq === 'all' || b.status === DF.rq);
      inner = statusFilter('rq', DF.rq, STATUS_OPTS) + (list.length ? '<div class="stack">' + list.map((b) => bcard(b, 'owner')).join('') + '</div>' : FC.ui.empty('No requests', 'Nothing matches this filter.'));
    } else if (tab === 'availability') {
      inner = availabilityHTML(mine);
    } else if (tab === 'earnings') {
      const e = ownerEarn(u), done = bks.filter((b) => b.status === 'completed');
      inner = FC.ui.demoNote('Simulated earnings. They come only from demo bookings and are not real income or payouts.') + '<div class="stats">' + stat('Completed jobs', done.length) + stat('Simulated earnings', money(e.done), 'machine + operator + transport') + stat('Confirmed, not completed', money(e.pending)) + '</div><div class="table-wrap"><table><thead><tr><th>Reference</th><th>Machine</th><th>Date</th><th>Amount</th></tr></thead><tbody>' + (done.length ? done.map((b) => '<tr><td>' + esc(b.reference) + '</td><td>' + esc((q.machine(b.machineId) || {}).name || '—') + '</td><td>' + fmtDate(b.date) + '</td><td>' + money(b.pricing.subtotal + b.pricing.operator + b.pricing.transport) + '</td></tr>').join('') : '<tr><td colspan="4">No completed jobs yet.</td></tr>') + '</tbody></table></div>';
    } else if (tab === 'reviews') {
      const ids = mine.map((m) => m.id), rv = FC.db().reviews.filter((r) => ids.includes(r.machineId));
      inner = rv.length ? '<div class="stack">' + rv.map((r) => '<div class="card pad"><div class="row between"><b>' + esc((q.machine(r.machineId) || {}).name) + '</b>' + stars(r.rating) + '</div><p>' + esc(r.comment) + '</p><p class="muted small">' + esc((q.user(r.farmerId) || {}).name) + ' · ' + fmtDate(r.date) + '</p></div>').join('') + '</div>' : FC.ui.empty('No reviews yet', 'Reviews appear after farmers rate completed jobs.');
    } else return { title: 'Not found', html: '<section class="container narrow page"><h1>Page not found</h1><a class="btn btn-primary" href="#/owner/overview">Owner dashboard</a></section>' };
    return shell('owner', tab, TABS.owner.find((t) => t[0] === tab)[1], inner);
  }, { roles: ['owner'] });
  function stars(n) { return '<span class="stars">' + '★'.repeat(n) + '<span class="muted">' + '★'.repeat(5 - n) + '</span><span class="sr"> ' + n + ' of 5</span></span>'; }

  /* availability management */
  let availSel = '';
  function availabilityHTML(mine) {
    if (!mine.length) return FC.ui.empty('No machines to manage', 'Add a listing first.', '<a class="btn btn-primary" href="#/owner-listing/new">Add machine</a>');
    const m = q.machine(availSel) && q.machine(availSel).ownerId === FC.currentUser().id ? q.machine(availSel) : mine[0]; availSel = m.id;
    return '<div class="field inline"><label for="av-m">Machine</label><select id="av-m" data-change="av-select">' + mine.map((x) => '<option data-noi18n value="' + x.id + '"' + (x.id === m.id ? ' selected' : '') + '>' + esc(x.name) + '</option>').join('') + '</select></div>' +
      '<div class="card pad"><h3>Status</h3><p>Currently: <b>' + (q.isAvailable(m) ? 'Available for requests' : 'Unavailable') + '</b></p><button class="btn btn-ghost" data-action="av-toggle" data-id="' + m.id + '">' + (q.isAvailable(m) ? 'Pause bookings' : 'Resume bookings') + '</button></div>' +
      '<div class="card pad"><h3>Blocked dates</h3><form class="row gap wrap end-items" data-submit="av-add" data-id="' + m.id + '" novalidate>' + FC.ui.field({ name: 'day', label: 'Block a date', type: 'date', min: todayISO() }) + '<button class="btn btn-primary" type="submit">Block date</button></form>' +
      (m.unavailableDates.length ? '<ul class="plain chips">' + m.unavailableDates.slice().sort().map((d) => '<li><span>' + fmtDate(d) + '</span><button class="icon-btn" data-action="av-remove" data-id="' + m.id + '" data-day="' + d + '" aria-label="Unblock ' + fmtDate(d) + '">' + icon('x', 16) + '</button></li>').join('') + '</ul>' : '<p class="muted">No blocked dates.</p>') + '</div>';
  }
  FC.onChange('av-select', (el) => { availSel = el.value; FC.render(); });
  FC.on('av-toggle', (el) => { const m = q.machine(el.dataset.id); m.status = q.isAvailable(m) ? 'unavailable' : 'available'; m.statusNote = m.status === 'unavailable' ? 'Paused by owner' : ''; FC.saveDB(); FC.ui.toast('Availability updated.'); FC.render(); });
  FC.onSubmit('av-add', (f) => { const m = q.machine(f.dataset.id), day = new FormData(f).get('day'), e = {}; if (!day) e.day = 'Choose a date to block.'; else if (day < todayISO()) e.day = 'That date is in the past.'; else if (m.unavailableDates.includes(day)) e.day = 'That date is already blocked.'; else if (FC.db().bookings.some((b) => b.machineId === m.id && b.date === day && b.status === 'confirmed')) e.day = 'A confirmed booking exists on that date.'; if (!FC.ui.showErrors(f, e)) return; m.unavailableDates.push(day); FC.saveDB(); FC.ui.toast('Date blocked.'); FC.render(); });
  FC.on('av-remove', (el) => { const m = q.machine(el.dataset.id); m.unavailableDates = m.unavailableDates.filter((d) => d !== el.dataset.day); FC.saveDB(); FC.ui.toast('Date unblocked.'); FC.render(); });

  /* listing create / edit */
  let pendingImage = null;
  FC.route('/owner-listing/:id', function (p) {
    const u = FC.currentUser(), isNew = p.id === 'new', m = isNew ? null : q.machine(p.id);
    if (!isNew && (!m || m.ownerId !== u.id)) return { title: 'Not found', html: '<section class="container narrow page"><h1>Listing not found</h1><a class="btn btn-primary" href="#/owner/listings">My listings</a></section>' };
    pendingImage = null; const v = m || { name: '', category: 'tractor', brand: '', year: new Date().getFullYear(), condition: 'Good', fuel: 'Diesel', location: u.location, price: '', unit: 'hour', operatorAvailable: false, operatorFee: 0, transportFee: 0, serviceTypes: [], description: '', specs: {}, hp: 0 };
    const specText = Object.keys(v.specs || {}).map((k) => k + ': ' + v.specs[k]).join('\n'), opt = (a) => a.map((x) => ({ v: x, t: x }));
    return { title: isNew ? 'Add machine' : 'Edit machine', html: '<section class="container narrow page"><p><a href="#/owner/listings">' + icon('arrowLeft', 16) + ' My listings</a></p><h1>' + (isNew ? 'Add a machine' : 'Edit listing') + '</h1><p class="demo-note">' + icon('info', 16) + '<span>This listing is saved in this browser only and is labelled as demo content.</span></p>' +
      '<form class="card pad form-grid" data-submit="listing-save" data-id="' + p.id + '" novalidate>' + FC.ui.field({ name: 'name', label: 'Machine name', value: v.name, required: true, max: 80 }) + FC.ui.field({ name: 'category', label: 'Category', type: 'select', value: v.category, options: FC.CATEGORIES.map((c) => ({ v: c.id, t: c.name })) }) + FC.ui.field({ name: 'brand', label: 'Brand', value: v.brand, required: true }) + FC.ui.field({ name: 'year', label: 'Year', type: 'number', min: 1980, max: new Date().getFullYear() + 1, value: v.year, required: true }) +
      FC.ui.field({ name: 'condition', label: 'Condition', type: 'select', value: v.condition, options: opt(['Excellent', 'Good', 'Fair']) }) + FC.ui.field({ name: 'fuel', label: 'Fuel / power', value: v.fuel, required: true }) + FC.ui.field({ name: 'hp', label: 'Engine power (HP, 0 if none)', type: 'number', min: 0, max: 500, value: v.hp }) +
      FC.ui.field({ name: 'village', label: 'Village / town', value: v.location.village, required: true }) + FC.ui.field({ name: 'district', label: 'District', value: v.location.district, required: true }) + FC.ui.field({ name: 'state', label: 'State', value: v.location.state, required: true }) +
      FC.ui.field({ name: 'price', label: 'Price (₹)', type: 'number', min: 1, step: 10, value: v.price, required: true }) + FC.ui.field({ name: 'unit', label: 'Priced per', type: 'select', value: v.unit, options: opt(['acre', 'hour', 'day']) }) +
      '<div class="field full"><label class="check"><input type="checkbox" name="operatorAvailable"' + (v.operatorAvailable ? ' checked' : '') + '> Operator available</label></div>' + FC.ui.field({ name: 'operatorFee', label: 'Operator charge (₹ per unit)', type: 'number', min: 0, value: v.operatorFee }) + FC.ui.field({ name: 'transportFee', label: 'Transport charge (₹ flat, 0 = none)', type: 'number', min: 0, value: v.transportFee }) +
      '<fieldset class="field full"><legend>Service types</legend>' + FC.SERVICE_TYPES.map((s) => '<label class="check inline"><input type="checkbox" name="svc" value="' + esc(s) + '"' + (v.serviceTypes.includes(s) ? ' checked' : '') + '> ' + esc(s) + '</label>').join('') + '<p class="field-err" id="f-svc-err" role="alert" hidden></p></fieldset>' +
      '<div class="full">' + FC.ui.field({ name: 'description', label: 'Description', type: 'textarea', rows: 4, max: 500, value: v.description, required: true }) + '</div><div class="full">' + FC.ui.field({ name: 'specs', label: 'Specifications (one per line, "Name: value")', type: 'textarea', rows: 4, value: specText }) + '</div>' +
      '<div class="field full"><label for="f-image">Photo (optional, local preview only)</label><input id="f-image" type="file" accept="image/png,image/jpeg,image/webp" data-change="listing-image"><p class="hint">Resized in your browser and stored locally. Max 5 MB.</p><p class="field-err" id="f-image-err" role="alert" hidden></p><img id="img-prev" class="img-prev" src="' + esc(FC.imgs(v.id ? v : { category: v.category, customImage: v.customImage })[0]) + '" alt="Listing image preview" width="240" height="156"></div>' +
      '<div class="full row between gap wrap"><a class="btn btn-ghost" href="#/owner/listings">Cancel</a><button class="btn btn-primary" type="submit">' + (isNew ? 'Add listing' : 'Save changes') + '</button></div></form></section>' };
  }, { roles: ['owner'] });
  FC.onChange('listing-image', (el) => {
    const f = el.files[0], err = document.getElementById('f-image-err'); err.hidden = true; if (!f) return;
    if (!/^image\/(png|jpeg|webp)$/.test(f.type)) { err.textContent = 'Choose a PNG, JPG or WebP image.'; err.hidden = false; el.value = ''; return; }
    if (f.size > 5 * 1024 * 1024) { err.textContent = 'Image is larger than 5 MB.'; err.hidden = false; el.value = ''; return; }
    const rd = new FileReader(); rd.onerror = () => { err.textContent = 'Could not read that file.'; err.hidden = false; };
    rd.onload = () => { const im = new Image(); im.onload = () => { const s = Math.min(1, 800 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); pendingImage = c.toDataURL('image/jpeg', 0.8); document.getElementById('img-prev').src = pendingImage; }; im.onerror = () => { err.textContent = 'That file is not a valid image.'; err.hidden = false; }; im.src = rd.result; };
    rd.readAsDataURL(f);
  });
  FC.onSubmit('listing-save', (f) => {
    const v = new FormData(f), u = FC.currentUser(), id = f.dataset.id, isNew = id === 'new', e = {}, num = (k) => Number(v.get(k)), txt = (k) => (v.get(k) || '').trim();
    if (txt('name').length < 3) e.name = 'Enter a name of at least 3 characters.'; if (!txt('brand')) e.brand = 'Enter the brand.'; if (!txt('fuel')) e.fuel = 'Enter fuel or power type.';
    if (!(num('year') >= 1980 && num('year') <= new Date().getFullYear() + 1)) e.year = 'Enter a valid year.'; if (!(num('price') > 0)) e.price = 'Price must be greater than 0.'; if (num('operatorFee') < 0) e.operatorFee = 'Cannot be negative.'; if (num('transportFee') < 0) e.transportFee = 'Cannot be negative.'; if (num('hp') < 0) e.hp = 'Cannot be negative.';
    ['village', 'district', 'state'].forEach((k) => { if (!txt(k)) e[k] = 'Required.'; }); if (txt('description').length < 10) e.description = 'Describe the machine in at least 10 characters.';
    const svc = v.getAll('svc'); if (!svc.length) { const p = document.getElementById('f-svc-err'); p.textContent = 'Choose at least one service type.'; p.hidden = false; if (!Object.keys(e).length) return; } else document.getElementById('f-svc-err').hidden = true;
    if (!FC.ui.showErrors(f, e)) return;
    const specs = {}; txt('specs').split('\n').forEach((l) => { const i = l.indexOf(':'); if (i > 0 && l.slice(i + 1).trim()) specs[l.slice(0, i).trim()] = l.slice(i + 1).trim(); });
    const data = { name: txt('name'), category: v.get('category'), brand: txt('brand'), year: num('year'), condition: v.get('condition'), fuel: txt('fuel'), hp: num('hp') || 0, location: { village: txt('village'), district: txt('district'), state: txt('state') }, price: num('price'), unit: v.get('unit'), operatorAvailable: !!v.get('operatorAvailable'), operatorFee: num('operatorFee') || 0, transportFee: num('transportFee') || 0, serviceTypes: svc, description: txt('description'), specs };
    if (!data.operatorAvailable) data.operatorFee = 0;
    const db = FC.db(); let m;
    if (isNew) { m = Object.assign({ id: FC.nextId('machine', 'm'), ownerId: u.id, status: 'available', unavailableDates: [], images: [], customImage: '', demo: true, createdAt: todayISO() }, data); db.machines.push(m); }
    else { m = q.machine(id); Object.assign(m, data); }
    if (pendingImage) m.customImage = pendingImage;
    if (!FC.saveDB()) { FC.ui.toast('Saved for this session only. Browser storage is full or blocked.', 'warn'); }
    else FC.ui.toast(isNew ? 'Listing added. It is now in the marketplace.' : 'Listing updated.');
    FC.go('#/owner/listings');
  });
  FC.on('listing-remove', (el) => {
    const m = q.machine(el.dataset.id), active = FC.db().bookings.filter((b) => b.machineId === m.id && (b.status === 'pending' || b.status === 'confirmed'));
    if (active.length) { FC.ui.toast('Cannot remove: ' + plural(active.length, 'active booking') + ' still open. Answer or complete them first.', 'warn'); return; }
    FC.ui.confirmDialog('Remove this listing?', m.name + ' will disappear from the marketplace. Past bookings keep their record.', 'Remove listing', () => { const db = FC.db(); db.machines = db.machines.filter((x) => x.id !== m.id); Object.keys(db.favorites).forEach((k) => { db.favorites[k] = db.favorites[k].filter((i) => i !== m.id); }); FC.prefs.compare = FC.prefs.compare.filter((i) => i !== m.id); FC.savePrefs(); FC.saveDB(); FC.ui.toast('Listing removed.'); FC.render(); });
  });

  /* ---------- OPERATOR ---------- */
  FC.route('/operator/:tab', function (p) {
    const u = FC.currentUser(), jobs = myBookings(u), tab = p.tab; let inner = '';
    if (tab === 'overview') {
      inner = '<div class="card pad op-profile"><span class="avatar lg">' + esc(u.name.charAt(0)) + '</span><div><h2>' + esc(u.name) + '</h2><p class="muted">Operator · ' + esc(q.locText(u.location)) + ' · demo profile</p><p>' + esc(u.bio || '') + '</p><p class="small"><b>Experience:</b> ' + esc(u.experience || 0) + ' years · <b>Service radius:</b> ' + esc(u.radius || 0) + ' km · <b>Day rate:</b> ' + money(u.dailyRate || 0) + '</p><p class="small"><b>Skills:</b> ' + (u.skills || []).map(esc).join(', ') + '</p><p>' + (u.available ? '<span class="avail ok">Available for work</span>' : '<span class="avail no">Not taking jobs</span>') + '</p><div class="row gap wrap"><a class="btn btn-ghost btn-sm" href="#/profile">Edit profile</a><button class="btn btn-ghost btn-sm" data-action="op-availability">' + (u.available ? 'Mark unavailable' : 'Mark available') + '</button><a class="btn btn-ghost btn-sm" href="#/messages">Messages</a></div></div></div><div class="stats">' + stat('Job requests', jobs.filter((b) => b.operatorStatus === 'requested').length) + stat('Accepted', jobs.filter((b) => b.operatorStatus === 'accepted').length) + stat('Completed', jobs.filter((b) => b.status === 'completed').length) + '</div>' + FC.ui.demoNote();
    } else if (tab === 'jobs') {
      inner = jobs.length ? '<div class="stack">' + jobs.map((b) => bcard(b, 'operator')).join('') + '</div>' : FC.ui.empty('No job requests', 'When a farmer adds an operator, requests appear here.');
    } else if (tab === 'machinery') {
      const ids = [...new Set(jobs.map((b) => b.machineId))].map(q.machine).filter(Boolean), skills = u.skills || [], rel = FC.db().machines.filter((m) => skills.includes(q.catName(m.category)) && !ids.includes(m) && m.operatorAvailable).slice(0, 6);
      inner = '<h2>Machines from your jobs</h2>' + (ids.length ? '<div class="grid">' + ids.map((m) => FC.machineCard(m)).join('') + '</div>' : FC.ui.empty('None yet', 'Machines you are assigned to show here.')) + '<h2>Machines that match your skills</h2>' + (rel.length ? '<div class="grid">' + rel.map((m) => FC.machineCard(m)).join('') + '</div>' : '<p class="muted">No matches.</p>');
    } else return { title: 'Not found', html: '<section class="container narrow page"><h1>Page not found</h1><a class="btn btn-primary" href="#/operator/overview">Operator dashboard</a></section>' };
    return shell('operator', tab, TABS.operator.find((t) => t[0] === tab)[1], inner);
  }, { roles: ['operator'] });
  FC.on('op-availability', () => { const u = FC.currentUser(); u.available = !u.available; FC.saveDB(); FC.ui.toast('Availability updated.'); FC.render(); });
})(window.FC);
