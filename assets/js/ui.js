/* FarmConnect — shared UI helpers: escaping, formatting, icons, toast, modal, events. */
(function (FC) {
  'use strict';

  /** Escape user-entered text so it can never become HTML. Use for EVERY dynamic string in templates. */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN');
  const pad = (n) => String(n).padStart(2, '0');
  const todayISO = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  const fmtDate = (iso) => { if (!iso) return '—'; const d = new Date(String(iso).slice(0, 10) + 'T12:00:00'); return isNaN(d) ? '—' : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };
  const fmtTime = (iso) => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }); };
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

  const ICONS = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', pin: '<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M8 3v4M16 3v4M3.5 10h17"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7.4a4.3 4.3 0 017.5 2.4C19.5 15.4 12 20 12 20z"/>',
    star: '<path d="M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.6L12 16.7 6.9 19.4l1-5.6-4.1-4 5.7-.8z"/>',
    user: '<circle cx="12" cy="8.5" r="3.7"/><path d="M4.5 20c.8-4 3.8-5.8 7.5-5.8s6.7 1.8 7.5 5.8"/>', users: '<circle cx="9" cy="9" r="3.2"/><path d="M3 19c.7-3.3 3.1-4.8 6-4.8s5.3 1.5 6 4.8M16 6.3a3.2 3.2 0 010 6.2M18 14.5c1.7.6 2.8 2 3.2 4.5"/>',
    bell: '<path d="M6 16.5V11a6 6 0 1112 0v5.5l1.5 2H4.5z"/><path d="M10 21h4"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', alert: '<path d="M12 4l9 16H3z"/><path d="M12 10v4.5M12 17.2v.1"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8v.1"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>', moon: '<path d="M20 14.5A8.5 8.5 0 019.5 4 8.5 8.5 0 1020 14.5z"/>',
    filter: '<path d="M4 5h16l-6 7.5V19l-4-2v-4.5z"/>', grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>', compare: '<path d="M7 4v16M17 4v16M4 8l3-4 3 4M14 16l3 4 3-4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', edit: '<path d="M4 20l4.2-1 10-10a2 2 0 00-2.8-2.8l-10 10z"/>', trash: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>', eyeOff: '<path d="M3 3l18 18M10.6 5.7A9 9 0 0112 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 01-3 3.7M6.5 7.4A15.600 15.600 0 002.5 12S6 18.500 12 18.500a9 9 0 003.400-.700"/>',
    phone: '<path d="M6 3.5h3l1.5 4-2 1.300a11 11 0 006.700 6.700l1.300-2 4 1.500v3a2 2 0 01-2 2A15.500 15.500 0 014 5.500a2 2 0 012-2z"/>', mail: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.500 7l8.500 6 8.500-6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>', arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>', chevronDown: '<path d="M6 9l6 6 6-6"/>',
    shield: '<path d="M12 3l7.500 3v5.500c0 4.500-3 8-7.500 9.500C7.500 19.500 4.500 16 4.500 11.500V6z"/><path d="M9 12l2.200 2.200L15.500 10"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19c2-4 5-7 9-9"/>', truck: '<path d="M2.500 6.500h11v9h-11zM13.500 9.500h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.800"/><circle cx="17" cy="17" r="1.800"/>',
    wrench: '<path d="M14.500 5.500a4 4 0 005 5l-9.500 9.500a2.100 2.100 0 01-3-3z"/><path d="M14.500 5.500l3 3"/>', settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M5.600 18.400l1.800-1.800M16.600 7.400l1.800-1.800"/>',
    logout: '<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>', dashboard: '<rect x="3.500" y="3.500" width="7" height="9" rx="1.500"/><rect x="13.500" y="3.500" width="7" height="5" rx="1.500"/><rect x="13.500" y="11.500" width="7" height="9" rx="1.500"/><rect x="3.500" y="15.500" width="7" height="5" rx="1.500"/>',
    rupee: '<path d="M7 5h10M7 9.500h10M7 5c5 0 6.500 1.700 6.500 4.500S11 14 7 14l7 6"/>', upload: '<path d="M12 16V5M7.500 9.500L12 5l4.500 4.500M5 19h14"/>',
    send: '<path d="M20.500 3.500L10 14M20.500 3.500l-6.500 17-4-6.500-6.500-4z"/>', home: '<path d="M4 11l8-7 8 7M6 10v10h12V10"/>', tractor: '<circle cx="7" cy="16" r="3.800"/><circle cx="18" cy="17.500" r="2.300"/><path d="M10.500 16H16M9 12.500V8h5l2 4.500h4v3.500M11 8V5h3"/>',
    refresh: '<path d="M20 11a8 8 0 00-14-4.500L4 9M4 4v5h5M4 13a8 8 0 0014 4.500L20 15M20 20v-5h-5"/>', download: '<path d="M12 5v11M7.500 11.500L12 16l4.500-4.500M5 19h14"/>'
  };
  const icon = (name, size) => '<svg class="ic" width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || '') + '</svg>';

  const stars = (rating, count) => {
    if (!count) return '<span class="stars muted" aria-label="No ratings yet">No ratings yet</span>';
    return '<span class="stars" aria-label="Rated ' + rating.toFixed(1) + ' out of 5 from ' + plural(count, 'review') + '"><span class="star-fill">' + icon('star', 16) + '</span><b>' + rating.toFixed(1) + '</b><span class="muted"> (' + count + ')</span></span>';
  };

  const STATUS = { pending: 'Awaiting owner', confirmed: 'Confirmed', rejected: 'Rejected', cancelled: 'Cancelled', completed: 'Completed' };
  const badge = (s) => '<span class="badge badge-' + esc(s) + '">' + esc(STATUS[s] || s) + '</span>';

  const empty = (title, text, actionHtml) => '<div class="empty"><div class="empty-ic">' + icon('leaf', 36) + '</div><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' + (actionHtml || '') + '</div>';
  const demoNote = (text) => '<p class="demo-note">' + icon('info', 16) + '<span>' + esc(text || 'Demo data — simulated. No real payment, SMS or owner contact happens.') + '</span></p>';

  /* ---- toast (aria-live region lives in index.html) ---- */
  function toast(msg, type) {
    const wrap = document.getElementById('toasts'); if (!wrap) return;
    const el = document.createElement('div'); el.className = 'toast toast-' + (type || 'ok'); el.textContent = msg; wrap.appendChild(el);
    setTimeout(() => el.remove(), 3800);
  }

  /* ---- modal ---- */
  let lastFocus = null;
  function modal(opts) {
    closeModal(true);
    lastFocus = document.activeElement;
    const root = document.getElementById('modal-root');
    root.innerHTML = '<div class="modal-backdrop" data-action="modal-close"></div><div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><h2 id="modal-title">' + esc(opts.title) + '</h2><button class="icon-btn" data-action="modal-close" aria-label="Close dialog">' + icon('x') + '</button></div><div class="modal-body">' + opts.body + '</div></div>';
    root.hidden = false; document.body.classList.add('modal-open');
    const f = root.querySelector('input,select,textarea,button.btn,.modal-body button'); (f || root.querySelector('.icon-btn')).focus();
  }
  function closeModal(silent) {
    const root = document.getElementById('modal-root'); if (!root || root.hidden) return;
    root.hidden = true; root.innerHTML = ''; document.body.classList.remove('modal-open');
    if (!silent && lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  /** Confirmation dialog. onYes runs only if the user presses the confirm button. */
  function confirmDialog(title, text, yesLabel, onYes) {
    modal({ title, body: '<p>' + esc(text) + '</p><div class="row end gap"><button class="btn btn-ghost" data-action="modal-close">Keep it</button><button class="btn btn-danger" data-action="modal-yes">' + esc(yesLabel) + '</button></div>' });
    FC._modalYes = onYes;
  }

  /* ---- delegated events: one listener per type, handlers registered by name ---- */
  const actions = {}, changers = {}, inputs = {}, submits = {};
  FC.on = (n, fn) => { actions[n] = fn; }; FC.onChange = (n, fn) => { changers[n] = fn; };
  FC.onInput = (n, fn) => { inputs[n] = fn; }; FC.onSubmit = (n, fn) => { submits[n] = fn; };
  function initEvents() {
    document.addEventListener('click', (e) => {
      const el = e.target.closest('[data-action]'); if (!el) return;
      const fn = actions[el.dataset.action]; if (!fn) { console.warn('No handler for', el.dataset.action); return; }
      if (el.tagName === 'A' && !el.getAttribute('href')) e.preventDefault();
      fn(el, e);
    });
    document.addEventListener('change', (e) => { const el = e.target.closest('[data-change]'); if (el && changers[el.dataset.change]) changers[el.dataset.change](el, e); });
    document.addEventListener('input', (e) => { const el = e.target.closest('[data-input]'); if (el && inputs[el.dataset.input]) inputs[el.dataset.input](el, e); });
    document.addEventListener('submit', (e) => { const f = e.target.closest('form[data-submit]'); if (!f) return; e.preventDefault(); const fn = submits[f.dataset.submit]; if (fn) fn(f, e); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeModal(); FC.closeNav && FC.closeNav(); } });
    document.addEventListener('keydown', (e) => {
      const d = e.key === 'Tab' && document.querySelector('[aria-modal="true"], dialog[open], [role="dialog"], [role="alertdialog"]');
      if (!d) return;
      const f = [...d.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,[tabindex]:not([tabindex="-1"])')].filter((x) => !x.disabled && x.offsetParent !== null);
      if (!f.length) return;
      const i = f.indexOf(document.activeElement), last = f.length - 1;
      if (i < 0 || (e.shiftKey ? i === 0 : i === last)) { e.preventDefault(); f[e.shiftKey ? last : 0].focus(); }
    });
    // images that fail to load fall back to a local placeholder (error events don't bubble, so capture)
    document.addEventListener('error', (e) => { const t = e.target; if (t && t.tagName === 'IMG' && !t.dataset.fb) { t.dataset.fb = '1'; t.src = FC.asset('assets/images/logo.svg'); t.classList.add('img-fallback'); } }, true);
    FC.on('modal-close', () => closeModal());
    FC.on('modal-yes', () => { const fn = FC._modalYes; FC._modalYes = null; closeModal(true); if (fn) fn(); });
  }

  /** Relative asset path (works under /REPOSITORY/ because it never starts with "/"). */
  FC.asset = (p) => p;
  FC.imgs = function (m) {
    if (m.customImage) return [m.customImage];
    return ['assets/images/' + m.category + '-a.svg', 'assets/images/' + m.category + '-b.svg'];
  };

  /* ---- form helpers ---- */
  const field = (o) => {
    const id = 'f-' + o.name, err = '<p class="field-err" id="' + id + '-err" role="alert" hidden></p>';
    let ctl;
    if (o.type === 'select') ctl = '<select id="' + id + '" name="' + o.name + '"' + (o.required ? ' required' : '') + '>' + o.options.map((x) => '<option value="' + esc(x.v) + '"' + (String(x.v) === String(o.value) ? ' selected' : '') + '>' + esc(x.t) + '</option>').join('') + '</select>';
    else if (o.type === 'textarea') ctl = '<textarea id="' + id + '" name="' + o.name + '" rows="' + (o.rows || 3) + '"' + (o.max ? ' maxlength="' + o.max + '"' : '') + (o.required ? ' required' : '') + '>' + esc(o.value || '') + '</textarea>';
    else if (o.type === 'password') ctl = '<div class="pw"><input id="' + id + '" name="' + o.name + '" type="password" autocomplete="off"' + (o.required ? ' required' : '') + '><button type="button" class="icon-btn" data-action="toggle-pw" aria-label="Show password">' + icon('eye') + '</button></div>';
    else ctl = '<input id="' + id + '" name="' + o.name + '" type="' + (o.type || 'text') + '" value="' + esc(o.value == null ? '' : o.value) + '"' + (o.min != null ? ' min="' + o.min + '"' : '') + (o.max != null ? ' max="' + o.max + '"' : '') + (o.step ? ' step="' + o.step + '"' : '') + (o.placeholder ? ' placeholder="' + esc(o.placeholder) + '"' : '') + (o.required ? ' required' : '') + (o.autocomplete ? ' autocomplete="' + o.autocomplete + '"' : '') + (o.data ? ' ' + o.data : '') + '>';
    return '<div class="field"><label for="' + id + '">' + esc(o.label) + (o.required ? ' <span class="req" aria-hidden="true">*</span>' : '') + '</label>' + ctl + (o.hint ? '<p class="hint">' + esc(o.hint) + '</p>' : '') + err + '</div>';
  };
  /** Show validation errors on a form. errs = {fieldName: message}. Returns true when there are none. */
  function showErrors(form, errs) {
    form.querySelectorAll('.field-err').forEach((p) => { p.hidden = true; p.textContent = ''; });
    form.querySelectorAll('[aria-invalid]').forEach((i) => i.removeAttribute('aria-invalid'));
    const keys = Object.keys(errs); if (!keys.length) return true;
    keys.forEach((k) => { const p = form.querySelector('#f-' + k + '-err'), i = form.querySelector('#f-' + k); if (p) { p.textContent = errs[k]; p.hidden = false; } if (i) { i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', 'f-' + k + '-err'); } });
    const first = form.querySelector('#f-' + keys[0]); if (first) first.focus();
    return false;
  }
  FC.on('toggle-pw', (el) => { const i = el.parentElement.querySelector('input'); const show = i.type === 'password'; i.type = show ? 'text' : 'password'; el.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); el.innerHTML = icon(show ? 'eyeOff' : 'eye'); });

  FC.ui = { esc, money, todayISO, fmtDate, fmtTime, plural, icon, stars, badge, empty, demoNote, toast, modal, closeModal, confirmDialog, field, showErrors, initEvents, STATUS };
})(window.FC);
