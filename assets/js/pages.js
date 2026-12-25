/* FarmConnect — compare, help, contact, about, legal placeholders, admin demo tools, 404. */
(function (FC) {
  'use strict';
  const { esc, money, icon, stars, fmtDate } = FC.ui; const q = FC.q;
  const page = (title, body, narrow) => ({ title, html: '<section class="container ' + (narrow ? 'narrow ' : '') + 'page prose"><h1>' + esc(title) + '</h1>' + body + '</section>' });

  /* ---------- compare ---------- */
  FC.route('/compare', function () {
    const list = FC.prefs.compare.map(q.machine).filter(Boolean);
    if (list.length !== FC.prefs.compare.length) { FC.prefs.compare = list.map((m) => m.id); FC.savePrefs(); }
    if (!list.length) return page('Compare machinery', FC.ui.empty('Nothing to compare yet', 'Tick "Compare" on up to 3 machines in the marketplace.', '<a class="btn btn-primary" href="#/machinery">Browse machinery</a>'));
    const rows = [['Category', (m) => q.catName(m.category)], ['Price', (m) => '<b>' + money(m.price) + '</b> per ' + esc(m.unit)], ['Rating', (m) => { const r = q.rating(m); return stars(r.avg, r.count); }], ['Location', (m) => esc(q.locText(m.location))], ['Brand / year', (m) => esc(m.brand + ' · ' + m.year)], ['Condition', (m) => esc(m.condition)], ['Power', (m) => m.hp ? m.hp + ' HP' : '—'], ['Fuel / power', (m) => esc(m.fuel)], ['Operator', (m) => m.operatorAvailable ? money(m.operatorFee) + ' per ' + esc(m.unit) : 'Not offered'], ['Transport', (m) => m.transportFee ? money(m.transportFee) + ' flat' : 'Not charged'], ['Availability', (m) => q.isAvailable(m) ? '<span class="avail ok">Available</span>' : '<span class="avail no">Unavailable</span>']];
    return { title: 'Compare machinery', html: '<section class="container page"><h1>Compare machinery</h1><div class="table-wrap"><table class="cmp-table"><thead><tr><th scope="col">Feature</th>' + list.map((m) => '<th scope="col"><a href="#/machinery/' + m.id + '">' + esc(m.name) + '</a><br><button class="btn btn-danger-ghost btn-sm" data-action="compare" data-id="' + m.id + '">Remove</button></th>').join('') + '</tr></thead><tbody>' + rows.map((r) => '<tr><th scope="row">' + r[0] + '</th>' + list.map((m) => '<td>' + r[1](m) + '</td>').join('') + '</tr>').join('') + '<tr><th scope="row">Book</th>' + list.map((m) => '<td>' + (q.isAvailable(m) ? '<a class="btn btn-primary btn-sm" href="#/book/' + m.id + '">Request booking</a>' : '—') + '</td>').join('') + '</tr></tbody></table></div><p><button class="btn btn-ghost" data-action="compare-clear">Clear comparison</button> <a class="btn btn-ghost" href="#/machinery">Add more machines</a></p></section>' };
  });
  FC.on('compare-clear', () => { FC.prefs.compare = []; FC.savePrefs(); FC.render(); });

  /* ---------- help ---------- */
  const FAQ = [
    ['Getting started', [['What is FarmConnect?', 'A demonstration of a marketplace where farmers rent tractors, harvesters, sprayers and other machines from nearby owners.'], ['Is anything real here?', 'No. People, machines, reviews, prices and bookings are fictional demo data. No real payment, SMS or owner contact happens.'], ['Where is my data kept?', 'In your browser only (localStorage). Clear it from Demo data tools at any time.']]],
    ['Booking', [['How do I book a machine?', 'Open a machine, choose Request booking, pick a date, enter your farm and amount, choose extras, review and submit.'], ['Why can\'t I pick a date?', 'Past dates, dates the owner blocked, and dates with a confirmed booking are rejected.'], ['How do I cancel?', 'Farmer dashboard, My bookings, Cancel. Both sides see the new status.']]],
    ['Owners and operators', [['How do I list a machine?', 'Log in as an owner, open My listings, then Add machine. It appears in the marketplace immediately for this browser.'], ['What are simulated earnings?', 'A sum of completed demo jobs. They are not real income.'], ['What do operators do?', 'They accept or decline job requests that farmers attach to a booking.']]]
  ];
  FC.route('/help', function () {
    return page('Help centre', FAQ.map((g) => '<h2>' + esc(g[0]) + '</h2><div class="faq">' + g[1].map((f) => '<details><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>').join('') + '</div>').join('') + '<p>Still stuck? <a href="#/contact">Contact us</a> (demo form).</p>', true);
  });

  /* ---------- contact (simulated) ---------- */
  FC.route('/contact', function () {
    const u = FC.currentUser();
    return page('Contact us', '<p class="demo-note">' + icon('info', 16) + '<span>Simulated form. Your message is saved in this browser only and is not sent to anyone.</span></p><form class="card pad" data-submit="contact" novalidate>' + FC.ui.field({ name: 'name', label: 'Your name', required: true, value: u ? u.name : '' }) + FC.ui.field({ name: 'email', label: 'Email', type: 'email', required: true, value: u ? u.email : '' }) + FC.ui.field({ name: 'topic', label: 'Topic', type: 'select', value: 'general', options: [['general', 'General question'], ['booking', 'Booking help'], ['listing', 'Listing a machine'], ['feedback', 'Feedback on the demo']].map((x) => ({ v: x[0], t: x[1] })) }) + FC.ui.field({ name: 'message', label: 'Message', type: 'textarea', rows: 5, max: 1000, required: true, hint: 'At least 10 characters.' }) + '<button class="btn btn-primary" type="submit">Save message (demo)</button></form>', true);
  });
  FC.onSubmit('contact', (f) => {
    const v = new FormData(f), e = {}, t = (k) => (v.get(k) || '').trim();
    if (t('name').length < 2) e.name = 'Enter your name.'; if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t('email'))) e.email = 'Enter a valid email address.'; if (t('message').length < 10) e.message = 'Write at least 10 characters.';
    if (!FC.ui.showErrors(f, e)) return;
    FC.db().contacts.push({ id: 'ct' + (FC.db().contacts.length + 1), name: t('name'), email: t('email'), topic: v.get('topic'), message: t('message'), at: new Date().toISOString() }); FC.saveDB();
    document.getElementById('view').querySelector('form').outerHTML = '<div class="card pad center-x"><div class="ok-ic">' + icon('check', 36) + '</div><h2>Saved in this browser</h2><p>Nobody has received your message because this is a demo. In the live product it would reach our team.</p><a class="btn btn-primary" href="#/">Back to home</a></div>';
  });

  /* ---------- how it works / list your machine / about ---------- */
  FC.route('/how-it-works', function () {
    const col = (t, items) => '<div class="card pad"><h3>' + t + '</h3><ol class="steps">' + items.map((i) => '<li>' + i + '</li>').join('') + '</ol></div>';
    return page('How it works', '<div class="two-col">' + col('Farmers', ['Search by location, machine and date.', 'Compare prices and ratings, then open a machine.', 'Choose a date, enter farm location and amount, add operator or transport.', 'Review the estimated cost and send a simulated request.', 'Track the status, cancel if plans change, and review after the job.']) + col('Machinery owners', ['Create a listing with price, details and a photo.', 'Block dates when the machine is unavailable.', 'Accept or reject incoming requests.', 'Mark jobs completed on or after the service date.', 'See simulated earnings and farmer reviews.']) + '</div>' + col('Operators', ['Keep your skills and service area up to date.', 'Receive job requests attached to bookings.', 'Accept or decline each job.']) + '<h2>What is simulated?</h2><p>Payments, SMS, owner contact, verification, earnings and login are all simulated in this frontend demo. See the <a href="#/about">About page</a>.</p><p><a class="btn btn-primary" href="#/machinery">Find machinery</a></p>');
  });
  FC.route('/list-your-machine', function () {
    const u = FC.currentUser();
    const cta = u && u.role === 'owner' ? '<a class="btn btn-primary" href="#/owner-listing/new">Add a machine</a>' : '<a class="btn btn-primary" href="#/register?role=owner">Create demo owner profile</a> <button class="btn btn-ghost" data-action="demo-login" data-id="o1" data-next="/owner/listings">Try as demo owner</button>';
    return page('List your machine', '<p class="lead">Put idle machinery to work during the season. Set your own price and block the dates you need it yourself.</p><div class="grid3">' + [['rupee', 'Set your rate', 'Charge per acre, hour or day, with optional operator and transport charges.'], ['calendar', 'Control your calendar', 'Pause bookings or block individual dates at any time.'], ['check', 'Approve every request', 'Accept or reject each request. Nothing is booked without you.']].map((b) => '<div class="card pad benefit">' + icon(b[0], 28) + '<h3>' + b[1] + '</h3><p>' + b[2] + '</p></div>').join('') + '</div><p>' + cta + '</p>' + FC.ui.demoNote('In this demo a listing is stored in your browser only.'));
  });
  FC.route('/about', function () {
    return page('About FarmConnect', '<p class="lead">FarmConnect is a prototype for renting farm machinery from owners nearby.</p><p>Small farmers often cannot afford a tractor or harvester, while owners\' machines sit idle between seasons. This demo explores a simple, transparent way to match them.</p><h2>Honest status</h2><p>This is a frontend-only demonstration for early user feedback. There is no server, real payment, SMS, identity check or real owner behind it. Backend features come later.</p><h2>What we want to learn</h2><ul><li>Is the booking flow clear for farmers?</li><li>Do owners get the controls they need?</li><li>Which machines and services matter most in your area?</li></ul><p><a class="btn btn-primary" href="#/contact">Share feedback</a></p>');
  });

  /* ---------- legal placeholders ---------- */
  const note = '<p class="demo-note">' + icon('info', 16) + '<span>Placeholder text for the demo. Not legal advice. Replace with reviewed policies before launch.</span></p>';
  FC.route('/terms', () => page('Terms of use', note + '<p>This demonstration site is provided as is for testing. Listings, people, prices and reviews are fictional. No contract is formed with any owner, operator or farmer by using this demo.</p><h2>Demo data</h2><p>Information you enter is kept in your browser and can be removed by resetting the demo.</p>', true));
  FC.route('/privacy', () => page('Privacy', note + '<p>This demo has no server. Everything you enter stays in your browser storage on this device. We do not collect, sell or share it.</p><h2>What is stored</h2><p>Demo profiles, bookings, listings, favourites, messages and preferences. Passwords are kept only as salted hashes in this browser. Payment details and government IDs are never stored.</p><h2>Removing data</h2><p>Use <a href="#/admin">Demo data tools</a> to reset everything.</p>', true));
  FC.route('/cancellation-policy', () => page('Cancellation policy', note + '<p>In the demo, a farmer can cancel a pending or confirmed booking at any time before completion. No fees apply because no payment is made.</p><h2>Planned for the live product</h2><p>Free cancellation window, partial charges for late cancellation, and owner-side cancellation rules will be defined with real owners.</p>', true));

  /* ---------- admin demo tools (NOT a secure admin system) ---------- */
  FC.route('/admin', function () {
    const d = FC.db(), cols = ['users', 'machines', 'bookings', 'reviews', 'notifications', 'conversations', 'messages', 'contacts'];
    const sizeKB = Math.round((JSON.stringify(d).length / 1024) * 10) / 10;
    return { title: 'Demo data tools', html: '<section class="container page"><h1>Demo data tools</h1><p class="demo-note warn">' + icon('alert', 16) + '<span>This is not a secure admin system. Anyone using this browser can open it. It exists only to inspect and reset demo data.</span></p><div class="stats">' + cols.map((c) => '<div class="card stat"><p class="muted small">' + c + '</p><p class="num">' + d[c].length + '</p></div>').join('') + '<div class="card stat"><p class="muted small">Stored size</p><p class="num">' + sizeKB + ' KB</p></div></div>' +
      '<p class="small">Storage: ' + (FC.storage.isDegraded() ? '<b>blocked, using memory only</b>' : 'localStorage OK') + '</p><div class="card pad"><h2>Inspect data</h2><div class="field inline"><label for="adm-col">Collection</label><select id="adm-col" data-change="admin-view">' + cols.map((c) => '<option>' + c + '</option>').join('') + '</select></div><pre id="adm-pre" class="json" tabindex="0" aria-label="Collection JSON"></pre></div>' +
      '<div class="card pad"><h2>Actions</h2><div class="row gap wrap"><button class="btn btn-ghost" data-action="admin-export">' + icon('download', 18) + ' Download JSON</button><input type="file" accept="application/json,.json" data-import hidden><button type="button" class="btn btn-ghost" data-action="admin-pick">Import JSON</button><button class="btn btn-danger" data-action="admin-reset">' + icon('refresh', 18) + ' Reset demo data</button></div><p class="small muted">Reset restores the original sample data and logs you out.</p></div></section>', after: () => adminView(document.getElementById('adm-col')) };
  }, { roles: ['admin'] });
  function adminView(sel) { const pre = document.getElementById('adm-pre'); if (!pre) return; const txt = JSON.stringify(FC.db()[sel.value], null, 2); pre.textContent = txt.length > 12000 ? txt.slice(0, 12000) + '\n… truncated (use Download JSON for everything)' : txt; }
  FC.onChange('admin-view', adminView);
  FC.on('admin-export', () => { try { const blob = new Blob([JSON.stringify(FC.db(), null, 2)], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'farmconnect-demo-data.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); } catch (e) { FC.ui.toast('Download is not available in this browser.', 'warn'); } });
  /* Import: only an admin can open this page. Reject markup and unsafe ids before anything is saved. */
  function safe(v, k) {
    if (typeof v === 'string') return /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/.test(v) || (!v.includes('<') && (!/(^id|Id|Image|role|status|unit|category)$/.test(k) || /^[\w .-]*$/.test(v)));
    return !v || typeof v !== 'object' || Object.entries(v).every(([key, x]) => /^[\w .:@|-]*$/.test(key) && safe(x, Array.isArray(v) ? k : key));
  }
  /* Photos go to IndexedDB first (localStorage is too small); if saving the data then fails, the old photos are put back. */
  function photoTx(entries) {
    return new Promise((res, rej) => {
      const open = indexedDB.open('farmconnect-photos', 1);
      open.onupgradeneeded = () => open.result.createObjectStore('photos');
      open.onerror = () => rej(open.error);
      open.onsuccess = () => {
        const t = open.result.transaction('photos', 'readwrite'), st = t.objectStore('photos'), before = [];
        entries.forEach(([id, img]) => { const r = st.get(id); r.onsuccess = () => { before.push([id, r.result]); if (img) st.put(img, id); else st.delete(id); }; });
        t.oncomplete = () => { open.result.close(); res(before); }; t.onerror = t.onabort = () => rej(t.error);
      };
    });
  }
  async function restore(d) {
    const photos = d.machines.filter((m) => m.customImage).map((m) => [m.id, m.customImage]);
    const before = await photoTx(photos);
    const slim = Object.assign({}, d, { machines: d.machines.map((m) => m.customImage ? Object.assign({}, m, { customImage: '', photoRef: true }) : m) });
    if (FC.storage.write(FC.STORE_KEY, slim) === false) { await photoTx(before); throw new Error('full'); }
  }
  FC.on('admin-pick', () => document.querySelector('[data-import]').click());
  document.addEventListener('change', async (e) => {
    if (!e.target.matches('[data-import]') || !e.target.files[0]) return;
    try {
      const d = JSON.parse(await e.target.files[0].text()), now = FC.db();
      if (!Object.keys(now).every((k) => k in d && Array.isArray(d[k]) === Array.isArray(now[k])) || !safe(d, '')) throw new Error('bad');
      FC.ui.confirmDialog('Import demo data?', 'This replaces all demo data in this browser.', 'Import', () => {
        restore(d).then(() => location.reload()).catch(() => FC.ui.toast('Not enough browser storage for this file.', 'warn'));
      });
    } catch (err) { FC.ui.toast('That file is not a valid FarmConnect backup.', 'warn'); }
    e.target.value = '';
  });
  FC.on('admin-reset', () => FC.ui.confirmDialog('Reset all demo data?', 'Bookings, listings, messages, favourites and profiles you created will be erased and the sample data restored.', 'Reset demo', () => { FC.resetDB(); FC.prefs.compare = []; FC.savePrefs(); FC.ui.toast('Demo data reset.'); FC.go('#/'); FC.render(); }));

  /* ---------- 404 (must be registered last) ---------- */
  FC.route('/.*', () => ({ title: 'Page not found', html: '<section class="container narrow page center-x"><h1>Page not found</h1><p>That page does not exist in the demo.</p><div class="row gap wrap center-x"><a class="btn btn-primary" href="#/">Back to home</a><a class="btn btn-ghost" href="#/machinery">Find machinery</a></div></section>' }), { notFound: true });
})(window.FC);

/* compare table labels for narrow screens */
(function (FC) {
  'use strict';
  const q = FC.q, money = FC.ui.money, $ = (s, r) => (r || document).querySelector(s);
  const el = (tag, props) => Object.assign(document.createElement(tag), props);
  const view = document.getElementById('view');

  function compareCards() {
    const t = $('.cmp-table', view); if (!t || t.dataset.done) return; t.dataset.done = '1';
    const names = [...t.querySelectorAll('thead th a')].map((a) => a.textContent);
    t.querySelectorAll('tbody tr').forEach((r) => r.querySelectorAll('td').forEach((td, i) => { td.dataset.label = names[i]; }));
  }

  FC.onView(compareCards);
})(window.FC);
