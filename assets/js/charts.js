/* Dashboard charts: inline SVG from the saved demo data. */
(function () {
  'use strict';
  const view = document.getElementById('view'), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const COL = ['#2e7d32', '#d99a1c', '#2980b9', '#c0503a', '#7e57c2', '#00897b', '#8d6e63', '#c2185b', '#5c6bc0', '#7cb342'];
  const money = (v) => '₹' + Math.round(v).toLocaleString('en-IN');
  const sum = (list, key, val) => { const m = new Map(); list.forEach((x) => { const k = key(x); m.set(k, (m.get(k) || 0) + (val ? val(x) : 1)); }); return [...m]; };
  const months = (list, val) => sum([...list].sort((a, b) => a.date.localeCompare(b.date)), (b) => b.date.slice(0, 7), val);
  const hours = (b) => { const m = Object.values(b).join(' ').match(/(\d\d):(\d\d)\s*[–-]\s*(\d\d):(\d\d)/); return m ? +m[3] - +m[1] + (+m[4] - +m[2]) / 60 : 0; };
  const hit = (label, i, shape) => shape.replace('/>', ' fill="' + COL[i % COL.length] + '" tabindex="0" data-tip="' + esc(label) + '"><title>' + esc(label) + '</title></' + shape.slice(1).split(' ')[0] + '>');

  function chart(title, type, data, fmt) {
    fmt = fmt || String;
    const total = data.reduce((s, d) => s + d[1], 0), head = '<figure class="card pad chart"><h3>' + esc(title) + '</h3>';
    if (!total) return head + '<p class="muted">No data yet.</p></figure>';
    const max = Math.max(...data.map((d) => d[1])), label = (d) => d[0] + ': ' + fmt(d[1]), n = data.length;
    let svg = '';
    if (type === 'donut') {
      let at = 0;
      svg = data.map((d, i) => { const pct = d[1] / total * 100, c = '<circle cx="60" cy="60" r="45" stroke="' + COL[i % COL.length] + '" stroke-width="22" pathLength="100" stroke-dasharray="' + pct + ' ' + (100 - pct) + '" stroke-dashoffset="' + -at + '" style="fill:none" transform="rotate(-90 60 60)" tabindex="0" data-tip="' + esc(label(d)) + '"><title>' + esc(label(d)) + '</title></circle>'; at += pct; return c; }).join('');
      svg = '<svg viewBox="0 0 120 120" class="donut">' + svg + '</svg>';
    } else {
      const step = 300 / n, y = (v) => 130 - v / max * 120;
      if (type === 'line') svg = '<polyline fill="none" stroke="' + COL[0] + '" stroke-width="3" points="' + data.map((d, i) => (i + .5) * step + ',' + y(d[1])).join(' ') + '"/>' + data.map((d, i) => hit(label(d), 0, '<circle cx="' + (i + .5) * step + '" cy="' + y(d[1]) + '" r="7"/>')).join('');
      else svg = data.map((d, i) => hit(label(d), i, '<rect x="' + (i * step + step * .15) + '" y="' + y(d[1]) + '" width="' + Math.min(step * .7, 60) + '" height="' + (130 - y(d[1])) + '" rx="4"/>')).join('');
      svg = '<svg viewBox="0 0 300 134">' + svg + '<line x1="0" x2="300" y1="131" y2="131" stroke="currentColor" opacity=".3"/></svg>';
    }
    return head + svg + '<p class="chart-tip small" aria-live="polite">Tap a chart value for details.</p><ul class="legend">' + data.map((d, i) => '<li><i style="background:' + COL[type === 'line' ? 0 : i % COL.length] + '"></i>' + esc(label(d)) + '</li>').join('') +
      '</ul><details><summary>Show as table</summary><table><tbody>' + data.map((d) => '<tr><th scope="row">' + esc(d[0]) + '</th><td>' + esc(fmt(d[1])) + '</td></tr>').join('') + '</tbody></table></details></figure>';
  }

  const stat = (t, v) => '<div class="stat card pad"><span class="muted">' + t + '</span><br><b>' + v + '</b></div>';
  function build() {
    const u = FC.db() && FC.currentUser(), path = location.hash.split('?')[0];
    if (!u || view.querySelector('.charts') || !(path === FC.dashHome(u))) return;
    const host = view.querySelector('.dash-main') || view.querySelector('.container'); if (!host) return;
    const db = FC.db(), mine = db.bookings.filter((b) => (u.role === 'farmer' ? b.farmerId : u.role === 'owner' ? b.ownerId : b.operatorId) === u.id);
    const done = mine.filter((b) => b.status === 'completed'), total = (b) => b.pricing.total;
    const name = (id) => (db.machines.find((m) => m.id === id) || { name: 'Removed' }).name;
    let out = '';
    if (u.role === 'farmer') out = chart('Spending by month (completed)', 'bar', months(done, total), money) + chart('Bookings by status', 'donut', sum(mine, (b) => b.status));
    if (u.role === 'owner') out = stat('Pending requests', mine.filter((b) => b.status === 'pending').length) + chart('Earnings by month (completed)', 'line', months(done, total), money) + chart('Earnings by machine', 'bar', sum(done, (b) => name(b.machineId), total), money);
    if (u.role === 'operator') out = stat('Assigned jobs', mine.length) + stat('Completed jobs', done.length) + chart('Jobs by status', 'donut', sum(mine, (b) => b.status)) + chart('Hours worked by month (from time slots)', 'line', months(done, hours));
    if (u.role === 'admin') out = stat('Total bookings', db.bookings.length) + chart('Users by role', 'donut', sum(db.users, (x) => x.role)) + chart('Machines by category', 'bar', sum(db.machines, (m) => m.category));
    host.insertAdjacentHTML('beforeend', '<section class="charts" aria-label="Charts">' + out + '</section>');
  }
  view.addEventListener('click', (e) => { const t = e.target.closest('[data-tip]'); if (t) t.closest('.chart').querySelector('.chart-tip').textContent = t.dataset.tip; });
  view.addEventListener('focusin', (e) => { if (e.target.dataset.tip) e.target.closest('.chart').querySelector('.chart-tip').textContent = e.target.dataset.tip; });
  FC.onView(build);
  build();
})();
