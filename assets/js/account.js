/* FarmConnect — demo authentication UI, profile, notifications, messaging.
   NOT real authentication: only salted hashes are stored locally; anyone can edit localStorage. */
(function (FC) {
  'use strict';
  const { esc, icon, fmtDate, fmtTime } = FC.ui; const q = FC.q;
  const ROLE_LABEL = { farmer: 'Farmer', owner: 'Machinery owner', operator: 'Operator', admin: 'Demo admin' };
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const authNote = '<p class="demo-note">' + icon('info', 16) + '<span>Demo login only. A salted password hash is kept in this browser. This is not real security.</span></p>';

  function afterLogin(user, next) { FC.setSession(user.id); FC.ui.toast('Logged in as ' + user.name + '. Demo mode.'); FC.go(next && next.startsWith('/') ? '#' + next : FC.dashHome(user)); }

  /* ---------- login (demo only: hashes live in this browser) ---------- */
  const ROLES = ['farmer', 'owner', 'operator', 'admin'], DEMO_PW = 'demo1234';
  const hex = (b) => Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, '0')).join('');
  FC.hash = async (pw, salt) => {
    salt = salt || hex(crypto.getRandomValues(new Uint8Array(16)));
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
    return { salt, hash: hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 100000 }, key, 256)) };
  };
  const demoUser = (r) => FC.db().users.find((u) => u.role === r);
  FC.route('/login', function (_p, query) {
    if (FC.currentUser()) { location.replace(FC.dashHome(FC.currentUser())); return {}; }
    const role = ROLES.includes(query.role) ? query.role : 'farmer', next = esc(query.next || ''), d = demoUser(role);
    const tabs = ROLES.map((r) => '<a class="btn btn-sm ' + (r === role ? 'btn-primary" aria-current="true' : 'btn-ghost') + '" href="#/login?role=' + r + (next ? '&next=' + encodeURIComponent(query.next) : '') + '">' + ROLE_LABEL[r] + '</a>').join('');
    return { title: 'Log in', html: '<section class="container narrow page"><h1>' + ROLE_LABEL[role] + ' login</h1>' + authNote + '<nav class="row gap wrap" aria-label="Login type">' + tabs + '</nav>' +
      '<form class="card pad auth" data-submit="login" data-next="' + next + '" novalidate><input type="hidden" name="role" value="' + role + '">' +
      FC.ui.field({ name: 'email', label: 'Email', type: 'email', required: true }) + FC.ui.field({ name: 'password', label: 'Password', type: 'password', required: true }) +
      '<button type="submit" class="btn btn-primary btn-block">Log in</button>' +
      (d ? '<button type="button" class="btn btn-ghost btn-block" data-action="demo-login" data-id="' + d.id + '" data-next="' + next + '">One-click demo ' + ROLE_LABEL[role].toLowerCase() + '</button><p class="small muted">Demo account: ' + esc(d.email) + ' / ' + DEMO_PW + '</p>' : '') +
      (role === 'admin' ? '' : '<p><a href="#/register?role=' + role + '">Create an account</a></p>') + '</form></section>' };
  });
  FC.on('demo-login', (el) => { const u = q.user(el.dataset.id); if (u) afterLogin(u, el.dataset.next); });
  FC.onSubmit('login', async (f) => {
    const v = new FormData(f), e = {}, email = (v.get('email') || '').trim().toLowerCase(), pw = v.get('password') || '';
    if (!EMAIL_RE.test(email)) e.email = 'Enter a valid email address.'; if (pw.length < 8) e.password = 'Password must be at least 8 characters.';
    if (!FC.ui.showErrors(f, e)) return;
    const u = FC.db().users.find((x) => x.email.toLowerCase() === email && x.role === v.get('role'));
    const fail = () => FC.ui.showErrors(f, { password: 'Wrong email or password for this login type.' });
    if (!u) return fail();
    if (u.hash) { if ((await FC.hash(pw, u.salt)).hash !== u.hash) return fail(); }
    else if (u.email.endsWith('@example.com') && !u.demo) { if (pw !== DEMO_PW) return fail(); }
    else { Object.assign(u, await FC.hash(pw)); FC.saveDB(); FC.ui.toast('Password set for this account.'); }
    afterLogin(u, f.dataset.next);
  });

  /* ---------- register ---------- */
  FC.route('/register', function (_p, query) {
    const role = ['farmer', 'owner', 'operator'].includes(query.role) ? query.role : 'farmer';
    return { title: 'Create demo profile', html: '<section class="container narrow page"><h1>Create a demo profile</h1>' + authNote +
      '<form class="card pad" data-submit="register" novalidate><fieldset class="field"><legend>I am a</legend><div class="roles">' + ['farmer', 'owner', 'operator'].map((r) => '<label class="role-opt"><input type="radio" name="role" value="' + r + '"' + (r === role ? ' checked' : '') + ' data-change="reg-role"><span>' + ROLE_LABEL[r] + '</span></label>').join('') + '</div></fieldset>' +
      FC.ui.field({ name: 'name', label: 'Full name', required: true, autocomplete: 'name' }) + FC.ui.field({ name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' }) + FC.ui.field({ name: 'phone', label: 'Mobile number (optional)', type: 'tel', hint: '10 digits. Stored in this browser only. No SMS is sent.' }) +
      FC.ui.field({ name: 'village', label: 'Village / town', required: true }) + FC.ui.field({ name: 'district', label: 'District', required: true }) + FC.ui.field({ name: 'state', label: 'State', required: true }) +
      '<div data-for="owner" hidden>' + FC.ui.field({ name: 'businessName', label: 'Business name (optional)' }) + '</div>' +
      '<div data-for="operator" hidden>' + FC.ui.field({ name: 'experience', label: 'Years of experience', type: 'number', min: 0, max: 60, value: 1 }) + FC.ui.field({ name: 'dailyRate', label: 'Day rate (₹)', type: 'number', min: 100, value: 600 }) + '</div>' +
      FC.ui.field({ name: 'password', label: 'Password', type: 'password', required: true, hint: 'At least 8 characters. Only a salted hash is saved in this browser. Do not reuse a real password.' }) + FC.ui.field({ name: 'confirm', label: 'Confirm password', type: 'password', required: true }) +
      '<label class="check"><input type="checkbox" name="agree"> I understand this is a demo and I accept the <a href="#/terms">demo terms</a>.</label><p class="field-err" id="f-agree-err" role="alert" hidden></p><button class="btn btn-primary btn-block" type="submit">Create demo profile</button><p>Already have one? <a href="#/login">Log in</a></p></form></section>', after: syncRole };
  });
  function syncRole() { const f = document.querySelector('form[data-submit="register"]'); if (!f) return; const r = f.querySelector('input[name=role]:checked').value; f.querySelectorAll('[data-for]').forEach((d) => { d.hidden = d.dataset.for !== r; }); }
  FC.onChange('reg-role', syncRole);
  FC.onSubmit('register', (f) => {
    const v = new FormData(f), e = {}, t = (k) => (v.get(k) || '').trim(), role = v.get('role'), email = t('email').toLowerCase(), db = FC.db();
    if (t('name').length < 2) e.name = 'Enter your full name.'; if (!EMAIL_RE.test(email)) e.email = 'Enter a valid email address.'; else if (db.users.some((u) => u.email.toLowerCase() === email)) e.email = 'A demo profile with this email already exists. Log in instead.';
    if (t('phone') && !/^\d{10}$/.test(t('phone'))) e.phone = 'Enter exactly 10 digits, or leave it empty.';
    ['village', 'district', 'state'].forEach((k) => { if (!t(k)) e[k] = 'Required.'; });
    if ((v.get('password') || '').length < 8) e.password = 'Use at least 8 characters.'; if (v.get('confirm') !== v.get('password')) e.confirm = 'Passwords do not match.';
    if (role === 'operator') { if (!(Number(v.get('experience')) >= 0)) e.experience = 'Enter 0 or more.'; if (!(Number(v.get('dailyRate')) >= 100)) e.dailyRate = 'Enter at least ₹100.'; }
    const ok = FC.ui.showErrors(f, e); const ag = document.getElementById('f-agree-err');
    if (!v.get('agree')) { ag.textContent = 'Please accept the demo terms.'; ag.hidden = false; if (ok) return; } else ag.hidden = true;
    if (!ok) return;
    const u = { id: FC.nextId('user', role.charAt(0) + 'u'), role, name: t('name'), email, phone: t('phone'), location: { village: t('village'), district: t('district'), state: t('state') }, demo: true };
    if (role === 'owner') u.businessName = t('businessName'); if (role === 'farmer') { u.farmSize = 0; u.crops = ''; }
    if (role === 'operator') Object.assign(u, { experience: Number(v.get('experience')), dailyRate: Number(v.get('dailyRate')), skills: [], radius: 25, available: true, bio: '' });
    FC.hash(v.get('password')).then((h) => { if (db.users.some((x) => x.email.toLowerCase() === email)) return; Object.assign(u, h); db.users.push(u); FC.notify(u.id, 'Welcome to the FarmConnect demo', 'Your demo profile lives only in this browser.', '#/help'); FC.saveDB(); afterLogin(u, ''); });
  });

  /* ---------- profile & settings ---------- */
  FC.route('/profile', function () {
    const u = FC.currentUser(), L = u.location || {};
    const roleFields = u.role === 'farmer' ? FC.ui.field({ name: 'farmSize', label: 'Farm size (acres)', type: 'number', min: 0, max: 5000, step: '0.5', value: u.farmSize || 0 }) + FC.ui.field({ name: 'crops', label: 'Main crops', value: u.crops || '' })
      : u.role === 'owner' ? FC.ui.field({ name: 'businessName', label: 'Business name', value: u.businessName || '' })
      : u.role === 'operator' ? FC.ui.field({ name: 'experience', label: 'Years of experience', type: 'number', min: 0, max: 60, value: u.experience || 0 }) + FC.ui.field({ name: 'dailyRate', label: 'Day rate (₹)', type: 'number', min: 100, value: u.dailyRate || 600 }) + FC.ui.field({ name: 'radius', label: 'Service radius (km)', type: 'number', min: 1, max: 200, value: u.radius || 25 }) + '<fieldset class="field"><legend>Equipment skills</legend>' + FC.CATEGORIES.map((c) => '<label class="check inline"><input type="checkbox" name="skills" value="' + esc(c.name) + '"' + ((u.skills || []).includes(c.name) ? ' checked' : '') + '> ' + esc(c.name) + '</label>').join('') + '</fieldset>' + FC.ui.field({ name: 'bio', label: 'About you', type: 'textarea', max: 300, value: u.bio || '' }) + '<label class="check"><input type="checkbox" name="available"' + (u.available ? ' checked' : '') + '> Available for jobs</label>' : '';
    const switchers = FC.db().users.filter((x) => x.id !== u.id).slice(0, 12).map((x) => '<button class="btn btn-ghost btn-sm" data-action="demo-login" data-id="' + x.id + '">' + esc(ROLE_LABEL[x.role]) + ': ' + esc(x.name) + '</button>').join('');
    return { title: 'Profile & settings', html: '<section class="container narrow page"><h1>Profile &amp; settings</h1><p class="muted">' + esc(ROLE_LABEL[u.role]) + ' · demo profile stored in this browser</p>' +
      '<form class="card pad" data-submit="profile-save" novalidate>' + FC.ui.field({ name: 'name', label: 'Full name', value: u.name, required: true }) + FC.ui.field({ name: 'email', label: 'Email', type: 'email', value: u.email, required: true }) + FC.ui.field({ name: 'phone', label: 'Mobile number', type: 'tel', value: u.phone || '', hint: '10 digits or empty.' }) + FC.ui.field({ name: 'village', label: 'Village / town', value: L.village || '', required: true }) + FC.ui.field({ name: 'district', label: 'District', value: L.district || '', required: true }) + FC.ui.field({ name: 'state', label: 'State', value: L.state || '', required: true }) + roleFields + '<button class="btn btn-primary" type="submit">Save changes</button></form>' +
      '<div class="card pad"><h2>Appearance</h2><div class="seg" role="group" aria-label="Theme"><button data-action="set-theme" data-v="light" aria-pressed="' + (FC.prefs.theme === 'light') + '">Light</button><button data-action="set-theme" data-v="dark" aria-pressed="' + (FC.prefs.theme === 'dark') + '">Dark</button></div></div>' +
      '<div class="card pad"><h2>Switch demo role</h2><p class="muted small">For testing only. This simply logs you in as another sample profile.</p><div class="row gap wrap">' + switchers + '</div></div><p><button class="btn btn-danger-ghost" data-action="logout">Log out</button></p></section>' };
  }, { roles: ['farmer', 'owner', 'operator', 'admin'] });
  FC.on('set-theme', (el) => { FC.prefs.theme = el.dataset.v; FC.savePrefs(); document.documentElement.setAttribute('data-theme', FC.prefs.theme); FC.render(); });
  FC.onSubmit('profile-save', (f) => {
    const u = FC.currentUser(), v = new FormData(f), e = {}, t = (k) => (v.get(k) || '').trim(), email = t('email').toLowerCase();
    if (t('name').length < 2) e.name = 'Enter your name.'; if (!EMAIL_RE.test(email)) e.email = 'Enter a valid email address.'; else if (FC.db().users.some((x) => x.id !== u.id && x.email.toLowerCase() === email)) e.email = 'Another demo profile already uses this email.';
    if (t('phone') && !/^\d{10}$/.test(t('phone'))) e.phone = 'Enter exactly 10 digits, or leave it empty.'; ['village', 'district', 'state'].forEach((k) => { if (!t(k)) e[k] = 'Required.'; });
    if (u.role === 'farmer' && !(Number(v.get('farmSize')) >= 0)) e.farmSize = 'Cannot be negative.'; if (u.role === 'operator') { if (!(Number(v.get('experience')) >= 0)) e.experience = 'Cannot be negative.'; if (!(Number(v.get('dailyRate')) >= 100)) e.dailyRate = 'Enter at least ₹100.'; if (!(Number(v.get('radius')) >= 1)) e.radius = 'Enter at least 1 km.'; }
    if (!FC.ui.showErrors(f, e)) return;
    Object.assign(u, { name: t('name'), email, phone: t('phone'), location: { village: t('village'), district: t('district'), state: t('state') } });
    if (u.role === 'farmer') Object.assign(u, { farmSize: Number(v.get('farmSize')), crops: t('crops') }); if (u.role === 'owner') u.businessName = t('businessName');
    if (u.role === 'operator') Object.assign(u, { experience: Number(v.get('experience')), dailyRate: Number(v.get('dailyRate')), radius: Number(v.get('radius')), skills: v.getAll('skills'), bio: t('bio'), available: !!v.get('available') });
    FC.saveDB(); FC.ui.toast('Profile saved.'); FC.render();
  });

  /* ---------- notifications ---------- */
  FC.route('/notifications', function () {
    const u = FC.currentUser(), list = q.notifs(u.id), unread = list.filter((n) => !n.read).length;
    return { title: 'Notifications', html: '<section class="container narrow page"><div class="row between wrap gap"><h1>Notifications</h1>' + (unread ? '<button class="btn btn-ghost btn-sm" data-action="notif-all">Mark all read</button>' : '') + '</div><p class="demo-note">' + icon('info', 16) + '<span>In-app demo notifications only. No SMS, email or push messages are sent.</span></p>' + (list.length ? '<ul class="notifs">' + list.map((n) => '<li class="notif' + (n.read ? '' : ' unread') + '"><div class="grow"><b>' + esc(n.title) + '</b><p>' + esc(n.body) + '</p><p class="small muted">' + fmtDate(n.at) + '</p>' + (n.link ? '<a class="small" href="' + esc(n.link) + '" data-action="notif-read" data-id="' + n.id + '">Open</a>' : '') + '</div><button class="btn btn-ghost btn-sm" data-action="notif-toggle" data-id="' + n.id + '">' + (n.read ? 'Mark unread' : 'Mark read') + '</button></li>').join('') + '</ul>' : FC.ui.empty('You are all caught up', 'Booking updates and messages will appear here.')) + '</section>' };
  }, { roles: ['farmer', 'owner', 'operator', 'admin'] });
  FC.on('notif-toggle', (el) => { const n = FC.db().notifications.find((x) => x.id === el.dataset.id); n.read = !n.read; FC.saveDB(); FC.render(); });
  FC.on('notif-read', (el) => { const n = FC.db().notifications.find((x) => x.id === el.dataset.id); if (n) { n.read = true; FC.saveDB(); } });
  FC.on('notif-all', () => { const u = FC.currentUser(); FC.db().notifications.forEach((n) => { if (n.userId === u.id) n.read = true; }); FC.saveDB(); FC.render(); });

  /* ---------- messaging (demo conversations; nothing is delivered to a real person) ---------- */
  function convsFor(uid) { return FC.db().conversations.filter((c) => c.participants.includes(uid)); }
  const msgsOf = (cid) => FC.db().messages.filter((m) => m.convId === cid);
  function renderMessages(active) {
    const u = FC.currentUser(), cs = convsFor(u.id).sort((a, b) => ((msgsOf(b.id).slice(-1)[0] || {}).at || '').localeCompare((msgsOf(a.id).slice(-1)[0] || {}).at || ''));
    const cur = cs.find((c) => c.id === active) || null;
    const list = cs.map((c) => { const other = q.user(c.participants.find((x) => x !== u.id)), last = msgsOf(c.id).slice(-1)[0], m = q.machine(c.machineId); return '<a class="conv' + (cur && cur.id === c.id ? ' on' : '') + '" href="#/messages/' + c.id + '"><span class="avatar">' + esc(other ? other.name.charAt(0) : '?') + '</span><span><b>' + esc(other ? other.name : 'Unknown') + '</b><span class="small muted block">' + esc(m ? m.name : 'General') + '</span><span class="small block">' + esc(last ? last.text.slice(0, 48) : 'No messages yet') + '</span></span></a>'; }).join('');
    let pane;
    if (cur) {
      const other = q.user(cur.participants.find((x) => x !== u.id));
      pane = '<div class="chat"><div class="chat-head"><a class="icon-btn only-sm" href="#/messages" aria-label="Back to conversations">' + icon('arrowLeft') + '</a><b>' + esc(other ? other.name : '') + '</b><span class="chip">Demo conversation</span></div><div class="chat-log" id="chat-log" aria-live="polite">' + (msgsOf(cur.id).map((m) => '<div class="bubble ' + (m.from === u.id ? 'me' : 'them') + '"><p>' + esc(m.text) + '</p><span class="small muted">' + fmtDate(m.at) + ' ' + fmtTime(m.at) + '</span></div>').join('') || '<p class="muted">No messages yet. Say hello.</p>') + '</div><form class="chat-form" data-submit="chat-send" data-id="' + cur.id + '" novalidate><label class="sr" for="f-text">Message</label><input id="f-text" name="text" maxlength="500" autocomplete="off" placeholder="Type a demo message"><button class="btn btn-primary" type="submit" aria-label="Send message">' + icon('send', 18) + '</button><p class="field-err" id="f-text-err" role="alert" hidden></p></form><p class="small muted">Demo messages stay in this browser. No real person receives them.</p></div>';
    } else pane = '<div class="chat chat-empty">' + FC.ui.empty(cs.length ? 'Choose a conversation' : 'No conversations yet', cs.length ? 'Select one from the list.' : 'Open a machine and tap "Message owner (demo)" to start one.', '<a class="btn btn-primary" href="#/machinery">Find machinery</a>') + '</div>';
    return { title: 'Messages', html: '<section class="container page"><h1>Messages</h1><p class="demo-note">' + icon('info', 16) + '<span>Demo messaging. Nothing is sent to real people.</span></p><div class="msg-layout' + (cur ? ' has-cur' : '') + '"><nav class="convs" aria-label="Conversations">' + (list || '<p class="muted pad">No conversations.</p>') + '</nav>' + pane + '</div></section>', after: () => { const l = document.getElementById('chat-log'); if (l) l.scrollTop = l.scrollHeight; } };
  }
  FC.route('/messages', () => renderMessages(null), { roles: ['farmer', 'owner', 'operator', 'admin'] });
  FC.route('/messages/:id', (p) => renderMessages(p.id), { roles: ['farmer', 'owner', 'operator', 'admin'] });
  FC.onSubmit('chat-send', (f) => {
    const text = (new FormData(f).get('text') || '').trim(), err = document.getElementById('f-text-err'); if (!text) { err.textContent = 'Type a message first.'; err.hidden = false; return; }
    const u = FC.currentUser(), c = FC.db().conversations.find((x) => x.id === f.dataset.id); if (!c || !c.participants.includes(u.id)) return;
    FC.db().messages.push({ id: FC.nextId('msg', 'g'), convId: c.id, from: u.id, text, at: new Date().toISOString() });
    const other = c.participants.find((x) => x !== u.id); FC.notify(other, 'New demo message', u.name + ': ' + text.slice(0, 60), '#/messages/' + c.id); FC.saveDB(); FC.render();
  });
  FC.on('chat-owner', (el) => {
    const u = FC.currentUser(), m = q.machine(el.dataset.id); if (!u) { FC.ui.toast('Log in to message (demo).', 'warn'); FC.go('#/login?next=' + encodeURIComponent('/machinery/' + m.id)); return; }
    if (u.id === m.ownerId) { FC.ui.toast('This is your own listing.', 'warn'); return; }
    const db = FC.db(); let c = db.conversations.find((x) => x.machineId === m.id && x.participants.includes(u.id) && x.participants.includes(m.ownerId));
    if (!c) { c = { id: 'c' + (db.conversations.length + 1) + '_' + db.seq.msg, machineId: m.id, participants: [u.id, m.ownerId] }; db.conversations.push(c); FC.saveDB(); }
    FC.go('#/messages/' + c.id);
  });
})(window.FC);
