/* FarmConnect — booking flow, booking status changes, cancellation, reviews.
   All bookings are SIMULATED requests stored in localStorage. */
(function (FC) {
  'use strict';
  const { esc, money, icon, fmtDate, todayISO } = FC.ui; const q = FC.q;
  const LIMITS = { acre: 500, hour: 200, day: 60 };
  const QTY_LABEL = { acre: 'Area to service (acres)', hour: 'Hours needed', day: 'Days needed' };

  /* ---------- status changes (single place, so every screen stays consistent) ---------- */
  FC.setStatus = function (b, status, actorId, note) {
    b.status = status; b.history = b.history || []; b.history.push({ s: status, at: todayISO(), by: actorId, note: note || '' });
    const m = q.machine(b.machineId), farmer = q.user(b.farmerId); const label = FC.ui.STATUS[status].toLowerCase();
    if (actorId === b.farmerId) FC.notify(b.ownerId, 'Booking ' + label + ' (demo)', (farmer ? farmer.name : 'Farmer') + ' ' + label + ' the request for ' + (m ? m.name : 'a machine') + '.', '#/owner/requests');
    else FC.notify(b.farmerId, 'Booking ' + label + ' (demo)', 'Your request for ' + (m ? m.name : 'a machine') + ' is now ' + label + '.', '#/farmer/bookings');
    FC.saveDB();
  };

  /* ---------- booking flow state ---------- */
  let BK = null;
  function operatorsFor(m) { const cat = q.catName(m.category); return FC.db().users.filter((u) => u.role === 'operator' && u.available && u.skills.includes(cat)); }
  function start(m, date) { BK = { id: m.id, step: 1, d: { date: date || '', time: FC.TIME_SLOTS[0], farm: '', qty: '', op: false, opId: '', tr: false, notes: '', ack: false } }; }

  function stepBar() { const names = ['Date & time', 'Farm & amount', 'Options', 'Review']; return '<ol class="stepper" aria-label="Booking steps">' + names.map((n, i) => '<li class="' + (i + 1 === BK.step ? 'cur' : i + 1 < BK.step ? 'done' : '') + '"' + (i + 1 === BK.step ? ' aria-current="step"' : '') + '><span>' + (i + 1 < BK.step ? icon('check', 14) : i + 1) + '</span>' + n + '</li>').join('') + '</ol>'; }
  function summary(m) {
    const d = BK.d, qty = Number(d.qty) || 0, c = FC.calcPricing(m, qty, d.op, d.tr);
    return '<aside class="card pad sticky"><h3>Cost estimate <span class="chip">Simulated</span></h3><p class="small muted">' + esc(m.name) + '</p><dl class="costs"><div><dt>Machine (' + (qty || 0) + ' × ' + money(m.price) + ')</dt><dd>' + money(c.subtotal) + '</dd></div>' + (d.op ? '<div><dt>Operator</dt><dd>' + money(c.operator) + '</dd></div>' : '') + (d.tr ? '<div><dt>Transport</dt><dd>' + money(c.transport) + '</dd></div>' : '') + '<div><dt>Demo service fee (2%)</dt><dd>' + money(c.fee) + '</dd></div><div class="tot"><dt>Estimated total</dt><dd>' + money(c.total) + '</dd></div></dl><p class="small muted">No payment is taken. The final amount would be agreed with a real owner in the live product.</p></aside>';
  }
  const monthsAhead = (iso) => { const a = todayISO(); return (Number(iso.slice(0, 4)) - Number(a.slice(0, 4))) * 12 + Number(iso.slice(5, 7)) - Number(a.slice(5, 7)); };
  function dateHTML(m) {
    const d = BK.d, last = monthsAhead(FC.dayOffset(180));
    if (BK.mo == null) BK.mo = d.date ? Math.min(last, Math.max(0, monthsAhead(d.date))) : 0;
    const nav = (step, label, sign) => '<button type="button" class="btn btn-ghost" data-action="bk-month" data-step="' + step + '" aria-label="' + label + '"' + (BK.mo + step < 0 || BK.mo + step > last ? ' disabled' : '') + '>' + sign + '</button>';
    return '<fieldset class="field bk-cal"><legend>Service date</legend><div class="row between gap">' + nav(-1, 'Previous month', '‹') + nav(1, 'Next month', '›') + '</div>' + FC.calendarHTML(m, BK.mo, d.date || 'none') +
      '<p class="small muted">Up to 180 days ahead. Unavailable dates are rejected.</p><input type="hidden" name="date" value="' + FC.ui.esc(d.date || '') + '"><p class="field-err" id="f-date-err" role="alert" hidden></p></fieldset>';
  }
  function repick(selector) {
    readStep(document.getElementById('bk-form')); paintStep();
    const el = document.querySelector(selector + ':not([disabled])') || document.querySelector('[data-action="bk-month"]:not([disabled])'); if (el) el.focus();
  }
  FC.on('bk-day', (el) => { document.querySelector('#bk-form [name="date"]').value = el.dataset.date; repick('[data-date="' + el.dataset.date + '"]'); });
  FC.on('bk-month', (el) => { BK.mo += Number(el.dataset.step); repick('[data-action="bk-month"][data-step="' + el.dataset.step + '"]'); });
  function stepHTML(m) {
    const d = BK.d;
    if (BK.step === 1) return '<h2>When do you need it?</h2>' + dateHTML(m) + FC.ui.field({ name: 'time', label: 'Preferred time', type: 'select', value: d.time, options: FC.TIME_SLOTS.map((t) => ({ v: t, t })) });
    if (BK.step === 2) return '<h2>Where and how much?</h2>' + FC.ui.field({ name: 'farm', label: 'Farm location', value: d.farm, required: true, placeholder: 'Village, plot or landmark', hint: 'Owners serve around ' + m.location.village + '. Enter where the machine should work.' }) + FC.ui.field({ name: 'qty', label: QTY_LABEL[m.unit], type: 'number', min: 1, max: LIMITS[m.unit], step: m.unit === 'acre' ? '0.5' : '1', value: d.qty, required: true, hint: 'Between 1 and ' + LIMITS[m.unit] + '.' });
    const ops = operatorsFor(m);
    return '<h2>Extras</h2>' + (m.operatorAvailable ? '<label class="check big"><input type="checkbox" name="op"' + (d.op ? ' checked' : '') + ' data-change="bk-live"> Add an operator <span class="muted">(' + money(m.operatorFee) + ' per ' + esc(m.unit) + ')</span></label>' + (d.op ? (ops.length ? FC.ui.field({ name: 'opId', label: 'Choose operator (demo profiles)', type: 'select', value: d.opId, options: [{ v: '', t: 'Any available operator' }].concat(ops.map((o) => ({ v: o.id, t: o.name + ' — ' + o.experience + ' yrs' }))) }) : '<p class="demo-note">' + icon('info', 16) + '<span>No demo operator with matching skills is free. The owner would arrange one.</span></p>') : '') : '<p class="muted">This owner does not offer an operator for this machine.</p>') +
      (m.transportFee ? '<label class="check big"><input type="checkbox" name="tr"' + (d.tr ? ' checked' : '') + ' data-change="bk-live"> Add transport to your farm <span class="muted">(' + money(m.transportFee) + ' flat)</span></label>' : '<p class="muted">Transport is not charged for this machine.</p>') + FC.ui.field({ name: 'notes', label: 'Notes for the owner (optional)', type: 'textarea', max: 300, value: d.notes, hint: 'Max 300 characters.' });
  }
  function reviewHTML(m) {
    const d = BK.d;
    return '<h2>Review your request</h2><dl class="review-list"><div><dt>Machine</dt><dd>' + esc(m.name) + '</dd></div><div><dt>Date</dt><dd>' + fmtDate(d.date) + ', ' + esc(d.time) + '</dd></div><div><dt>Farm</dt><dd>' + esc(d.farm) + '</dd></div><div><dt>Amount</dt><dd>' + esc(d.qty) + ' ' + esc(m.unit) + '(s)</dd></div><div><dt>Operator</dt><dd>' + (d.op ? 'Yes' : 'No') + '</dd></div><div><dt>Transport</dt><dd>' + (d.tr ? 'Yes' : 'No') + '</dd></div>' + (d.notes ? '<div><dt>Notes</dt><dd>' + esc(d.notes) + '</dd></div>' : '') + '</dl>' +
      '<label class="check big"><input type="checkbox" name="ack"' + (d.ack ? ' checked' : '') + '> I understand this is a simulated request. No owner is contacted and no payment is made.</label><p class="field-err" id="f-ack-err" role="alert" hidden></p>';
  }
  function paintStep() {
    const m = q.machine(BK.id);
    document.getElementById('bk-main').innerHTML = stepBar() + '<div class="bk-grid"><form class="card pad" id="bk-form" data-submit="bk-next" novalidate>' + (BK.step === 4 ? reviewHTML(m) : stepHTML(m)) +
      '<div class="row between gap wrap">' + (BK.step > 1 ? '<button type="button" class="btn btn-ghost" data-action="bk-back">Back</button>' : '<a class="btn btn-ghost" href="#/machinery/' + m.id + '">Cancel</a>') + '<button type="submit" class="btn btn-primary">' + (BK.step === 4 ? 'Submit simulated request' : 'Continue') + '</button></div></form>' + summary(m) + '</div>';
    const h = document.getElementById('bk-title'); if (h) h.focus({ preventScroll: true });
    FC.viewChanged();
  }
  function readStep(form) {
    const v = new FormData(form), d = BK.d;
    if (BK.step === 1) { d.date = v.get('date') || ''; d.time = v.get('time') || d.time; }
    if (BK.step === 2) { d.farm = (v.get('farm') || '').trim(); d.qty = (v.get('qty') || '').trim(); }
    if (BK.step === 3) { d.op = !!v.get('op'); d.opId = v.get('opId') || ''; d.tr = !!v.get('tr'); d.notes = (v.get('notes') || '').trim(); }
    if (BK.step === 4) d.ack = !!v.get('ack');
  }
  /** Returns {field: message}. Used for both step validation and the final re-check at submit. */
  function validate(m, step) {
    const d = BK.d, e = {};
    if (step === 1) {
      if (!d.date) e.date = 'Choose a service date.';
      else if (d.date < todayISO()) e.date = 'That date is in the past. Pick today or later.';
      else if (d.date > FC.dayOffset(180)) e.date = 'Bookings open up to 180 days ahead.';
      else { const why = q.dateBlocked(m, d.date); if (why) e.date = why + ' Choose another date.'; }
      if (!FC.TIME_SLOTS.includes(d.time)) e.time = 'Choose a time slot.';
    }
    if (step === 2) {
      if (d.farm.length < 3) e.farm = 'Enter the farm location (at least 3 characters).';
      const n = Number(d.qty);
      if (d.qty === '' || !Number.isFinite(n)) e.qty = 'Enter a number.';
      else if (n < 1) e.qty = 'Amount must be at least 1.';
      else if (n > LIMITS[m.unit]) e.qty = 'Maximum is ' + LIMITS[m.unit] + ' ' + m.unit + 's per request.';
      else if (m.unit !== 'acre' && !Number.isInteger(n)) e.qty = 'Use a whole number.';
      else if (Math.round(n * 2) !== n * 2) e.qty = 'Use whole or half acres only.';
    }
    if (step === 3 && d.notes.length > 300) e.notes = 'Notes must be 300 characters or fewer.';
    if (step === 4 && !d.ack) e.ack = 'Please confirm you understand this is a simulation.';
    if (step === 4) { const dup = FC.db().bookings.some((b) => b.farmerId === FC.currentUser().id && b.machineId === m.id && b.date === d.date && (b.status === 'pending' || b.status === 'confirmed')); if (dup) e.ack = 'You already have an active request for this machine on that date.'; }
    return e;
  }

  FC.route('/book/:id', function (p, query) {
    const m = q.machine(p.id);
    if (!m) return { title: 'Machine not found', html: '<section class="container narrow page"><h1>Machine not found</h1><a class="btn btn-primary" href="#/machinery">Back to marketplace</a></section>' };
    if (!q.isAvailable(m)) return { title: 'Unavailable', html: '<section class="container narrow page"><h1>This machine is unavailable</h1><p>' + esc(m.statusNote || 'The owner has paused bookings.') + '</p><a class="btn btn-primary" href="#/machinery/' + m.id + '">Back to machine</a></section>' };
    if (!BK || BK.id !== m.id || query.date) start(m, query.date && query.date >= todayISO() ? query.date : '');
    return { title: 'Book ' + m.name, html: '<section class="container page"><p><a href="#/machinery/' + m.id + '">' + icon('arrowLeft', 16) + ' Back to ' + esc(m.name) + '</a></p><h1 id="bk-title">Request a booking</h1><p class="demo-note">' + icon('info', 16) + '<span>Simulated booking. No real payment, SMS or owner contact.</span></p><div id="bk-main"></div></section>', after: paintStep };
  }, { roles: ['farmer'] });

  FC.onSubmit('bk-next', (f) => {
    const m = q.machine(BK.id); readStep(f); const errs = validate(m, BK.step);
    if (!FC.ui.showErrors(f, errs)) { if (errs.ack) { const p = document.getElementById('f-ack-err'); p.textContent = errs.ack; p.hidden = false; } return; }
    if (BK.step < 4) { BK.step++; paintStep(); return; }
    // Final submit: re-validate every step so a stale tab can never create an invalid booking.
    for (let s = 1; s <= 3; s++) { const e = validate(m, s); if (Object.keys(e).length) { BK.step = s; paintStep(); FC.ui.toast('Please fix the highlighted field and try again.', 'warn'); FC.ui.showErrors(document.getElementById('bk-form'), e); return; } }
    const d = BK.d, user = FC.currentUser(), db = FC.db(), seq = db.seq.booking++, id = 'b' + seq;
    const operatorId = d.op && m.operatorAvailable ? (d.opId || (operatorsFor(m)[0] || {}).id || null) : null;
    const b = { id, reference: 'FC-DEMO-' + String(seq).padStart(4, '0'), machineId: m.id, farmerId: user.id, ownerId: m.ownerId, operatorId, operatorStatus: operatorId ? 'requested' : '', date: d.date, time: d.time, farmLocation: d.farm, quantity: Number(d.qty), withOperator: !!(d.op && m.operatorAvailable), withTransport: !!(d.tr && m.transportFee), notes: d.notes, status: 'pending', createdAt: todayISO(), history: [{ s: 'pending', at: todayISO(), by: user.id }], demo: true };
    b.pricing = FC.calcPricing(m, b.quantity, b.withOperator, b.withTransport);
    db.bookings.unshift(b); FC.notify(m.ownerId, 'New booking request (demo)', user.name + ' requested ' + m.name + ' on ' + fmtDate(b.date) + '.', '#/owner/requests');
    if (operatorId) FC.notify(operatorId, 'New job request (demo)', m.name + ' on ' + fmtDate(b.date) + ' in ' + b.farmLocation + '.', '#/operator/jobs');
    if (!FC.saveDB()) FC.ui.toast('Browser storage is blocked, so this booking will vanish on refresh.', 'warn');
    BK = null; FC.go('#/booking-confirmation/' + id);
  });
  FC.on('bk-back', () => { readStep(document.getElementById('bk-form')); BK.step = Math.max(1, BK.step - 1); paintStep(); });
  FC.onChange('bk-live', (el) => { const f = el.closest('form'); readStep(f); paintStep(); });

  FC.route('/booking-confirmation/:id', function (p) {
    const b = q.booking(p.id), u = FC.currentUser();
    if (!b || b.farmerId !== u.id) return { title: 'Booking not found', html: '<section class="container narrow page"><h1>Booking not found</h1><a class="btn btn-primary" href="#/farmer/bookings">Go to my bookings</a></section>' };
    const m = q.machine(b.machineId);
    return { title: 'Request submitted', html: '<section class="container narrow page center-x"><div class="ok-ic">' + icon('check', 40) + '</div><h1>Simulated request submitted</h1><p class="lead">Your demo reference is</p><p class="ref">' + esc(b.reference) + '</p><p class="muted">The owner has not been contacted and no payment was taken. Status: ' + FC.ui.badge(b.status) + '</p><div class="card pad left">' + bookingSummary(b, m) + '</div><div class="row gap wrap center-x"><a class="btn btn-primary" href="#/farmer/bookings">View in my dashboard</a><a class="btn btn-ghost" href="#/machinery">Find more machinery</a></div></section>' };
  }, { roles: ['farmer'] });

  /* ---------- shared booking views ---------- */
  function bookingSummary(b, m) {
    const f = q.user(b.farmerId), o = q.user(b.ownerId), op = b.operatorId ? q.user(b.operatorId) : null, c = b.pricing;
    return '<div class="receipt"><p><b>FarmConnect demo receipt</b> · simulated, no payment taken</p><dl class="review-list"><div><dt>Reference</dt><dd>' + esc(b.reference) + '</dd></div><div><dt>Machine</dt><dd>' + esc(m ? m.name : 'Removed listing') + '</dd></div><div><dt>Status</dt><dd>' + FC.ui.badge(b.status) + '</dd></div><div><dt>Date</dt><dd>' + fmtDate(b.date) + ', ' + esc(b.time || '') + '</dd></div><div><dt>Farm</dt><dd>' + esc(b.farmLocation) + '</dd></div><div><dt>Amount</dt><dd>' + esc(b.quantity) + ' ' + esc(m ? m.unit : 'unit') + '(s)</dd></div><div><dt>Farmer</dt><dd>' + esc(f ? f.name : '—') + '</dd></div><div><dt>Owner</dt><dd>' + esc(o ? o.name : '—') + '</dd></div>' + (op ? '<div><dt>Operator</dt><dd>' + esc(op.name) + '</dd></div>' : '') + (b.notes ? '<div><dt>Notes</dt><dd>' + esc(b.notes) + '</dd></div>' : '') + '</dl>' +
      '<dl class="costs"><div><dt>Machine</dt><dd>' + money(c.subtotal) + '</dd></div>' + (c.operator ? '<div><dt>Operator</dt><dd>' + money(c.operator) + '</dd></div>' : '') + (c.transport ? '<div><dt>Transport</dt><dd>' + money(c.transport) + '</dd></div>' : '') + '<div><dt>Demo service fee</dt><dd>' + money(c.fee) + '</dd></div><div class="tot"><dt>Estimated total (simulated)</dt><dd>' + money(c.total) + '</dd></div></dl>' +
      '<p class="small"><b>Next step:</b> <span>' + ({ pending: 'The owner accepts or rejects the request.', confirmed: 'The job is carried out, then marked completed.', completed: 'The farmer can leave a review or book again.', cancelled: 'No further action. The farmer can book again.', rejected: 'No further action. The farmer can book again.' }[b.status] || '') + '</span></p><h4>Status history</h4><ul class="plain small">' + (b.history || []).map((h) => '<li>' + fmtDate(h.at) + ': ' + esc(FC.ui.STATUS[h.s] || h.s) + (h.note ? ' — ' + esc(h.note) : '') + '</li>').join('') + '</ul></div><button type="button" class="btn btn-ghost no-print" data-action="print-receipt">Print receipt</button>';
  }
  FC.bookingSummary = bookingSummary;
  FC.on('print-receipt', (el) => {
    const box = document.createElement('div'); box.id = 'print-area'; box.append(el.previousElementSibling.cloneNode(true));
    document.body.append(box); window.addEventListener('afterprint', () => box.remove(), { once: true }); window.print();
  });
  FC.on('booking-view', (el) => { const b = q.booking(el.dataset.id); if (!b) return; FC.ui.modal({ title: 'Booking ' + b.reference, body: bookingSummary(b, q.machine(b.machineId)) }); });

  FC.on('booking-cancel', (el) => {
    const b = q.booking(el.dataset.id); if (!b) return;
    if (b.status !== 'pending' && b.status !== 'confirmed') { FC.ui.toast('This booking can no longer be cancelled.', 'warn'); return; }
    FC.ui.confirmDialog('Cancel this booking?', 'This simulated request (' + b.reference + ') will be marked cancelled for you and the owner.', 'Cancel booking', () => { FC.setStatus(b, 'cancelled', FC.currentUser().id); FC.ui.toast('Booking cancelled.'); FC.render(); });
  });

  /* ---------- owner actions ---------- */
  FC.on('booking-accept', (el) => {
    const b = q.booking(el.dataset.id); if (!b || b.status !== 'pending') return;
    const m = q.machine(b.machineId);
    const why = m ? q.dateBlocked(m, b.date) : ''; if (why) { FC.ui.toast('Cannot accept: ' + why, 'warn'); return; }
    FC.setStatus(b, 'confirmed', FC.currentUser().id); FC.ui.toast('Request accepted (demo).'); FC.render();
  });
  FC.on('booking-reject', (el) => { const b = q.booking(el.dataset.id); if (!b || b.status !== 'pending') return; FC.ui.confirmDialog('Reject this request?', 'The farmer will see it as rejected (demo).', 'Reject request', () => { FC.setStatus(b, 'rejected', FC.currentUser().id); FC.ui.toast('Request rejected.'); FC.render(); }); });
  FC.on('booking-complete', (el) => {
    const b = q.booking(el.dataset.id); if (!b || b.status !== 'confirmed') return;
    if (b.date > todayISO()) { FC.ui.toast('A job can be marked complete on or after its service date (' + fmtDate(b.date) + ').', 'warn'); return; }
    FC.setStatus(b, 'completed', FC.currentUser().id); FC.ui.toast('Job marked completed.'); FC.render();
  });
  FC.on('job-respond', (el) => { const b = q.booking(el.dataset.id); if (!b || (b.status !== 'pending' && b.status !== 'confirmed')) return;
    if (el.dataset.v === 'accepted' && FC.db().bookings.some((x) => x.id !== b.id && x.operatorId === b.operatorId && x.date === b.date && x.operatorStatus === 'accepted' && (x.status === 'pending' || x.status === 'confirmed'))) { FC.ui.toast('You already accepted another job on that date.', 'warn'); return; }
    b.operatorStatus = el.dataset.v; FC.notify(b.ownerId, 'Operator ' + el.dataset.v + ' (demo)', 'Booking ' + b.reference + ': operator ' + el.dataset.v + ' the job.', '#/owner/requests'); FC.saveDB(); FC.ui.toast('Job ' + el.dataset.v + '.'); FC.render(); });

  /* ---------- reviews (only after completed bookings) ---------- */
  FC.on('review-open', (el) => {
    const b = q.booking(el.dataset.id); if (!b || b.status !== 'completed' || FC.db().reviews.some((r) => r.bookingId === b.id)) { FC.ui.toast('This booking cannot be reviewed.', 'warn'); return; }
    FC.ui.modal({ title: 'Review ' + (q.machine(b.machineId) || { name: 'machine' }).name, body: '<form data-submit="review-save" data-id="' + b.id + '" novalidate>' + FC.ui.field({ name: 'rating', label: 'Rating', type: 'select', value: '5', options: [5, 4, 3, 2, 1].map((n) => ({ v: n, t: n + ' star' + (n > 1 ? 's' : '') })) }) + FC.ui.field({ name: 'comment', label: 'Comment', type: 'textarea', max: 300, required: true, hint: 'At least 5 characters. Saved as a demo review on this browser only.' }) + '<div class="row end gap"><button type="button" class="btn btn-ghost" data-action="modal-close">Cancel</button><button class="btn btn-primary" type="submit">Save review</button></div></form>' });
  });
  FC.onSubmit('review-save', (f) => {
    const v = new FormData(f), rating = Number(v.get('rating')), comment = (v.get('comment') || '').trim(), errs = {};
    if (!(rating >= 1 && rating <= 5)) errs.rating = 'Choose a rating from 1 to 5.'; if (comment.length < 5) errs.comment = 'Write at least 5 characters.';
    if (!FC.ui.showErrors(f, errs)) return;
    const b = q.booking(f.dataset.id), db = FC.db(); db.reviews.push({ id: FC.nextId('review', 'r'), machineId: b.machineId, bookingId: b.id, farmerId: b.farmerId, rating, comment: comment + ' (Demo review)', date: todayISO(), demo: true });
    FC.notify(b.ownerId, 'New review (demo)', 'A farmer rated ' + (q.machine(b.machineId) || { name: 'your machine' }).name + ' ' + rating + '/5.', '#/owner/reviews'); FC.saveDB(); FC.ui.closeModal(true); FC.ui.toast('Review saved.'); FC.render();
  });
})(window.FC);

/* running machine cost while typing the amount */
(function (FC) {
  'use strict';
  const q = FC.q, money = FC.ui.money, $ = (s, r) => (r || document).querySelector(s);
  const el = (tag, props) => Object.assign(document.createElement(tag), props);
  const view = document.getElementById('view');

  function bookingTotal(e) {
    const i = e.target; if (i.name !== 'qty' || !i.closest('#bk-form')) return;
    const id = (location.hash.match(/^#\/book\/([^?]+)/) || [])[1], m = id && q.machine(id); if (!m) return;
    let p = $('#bk-live-total'); if (!p) { p = el('p', { id: 'bk-live-total' }); p.setAttribute('aria-live', 'polite'); i.closest('form').lastElementChild.before(p); }
    p.textContent = 'Machine cost so far: ' + money(FC.calcPricing(m, Math.max(0, Number(i.value) || 0), false, false).subtotal);
  }
  document.addEventListener('input', bookingTotal);
})(window.FC);
