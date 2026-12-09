(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var db = window.RFDB, data = window.RF_DATA;
  var rows = [];
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  $('#mode-badge').textContent = db.mode === 'database' ? 'Live database' : 'Demo mode';
  $('#mode-badge').classList.add(db.mode);
  $('#dash-note').textContent = db.mode === 'database' ? 'Live data from the RoboFiesta database. Only signed-in organizers can see this.' : '';
  $('#dash-note').hidden = db.mode !== 'database';

  $('#f-ev').insertAdjacentHTML('beforeend', data.events.map(function (e) { return '<option value="' + e.id + '">' + esc(e.name) + '</option>'; }).join(''));

  function show() {
    var authed = db.signedIn();
    $('#login').hidden = authed; $('#dash').hidden = !authed;
    $('#sign-out').hidden = !(authed && db.mode === 'database');
    if (authed) load(); else $('#l-email').focus();
  }

  $('#login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = $('#login-btn'), err = $('#login-err');
    err.textContent = '';
    if (!$('#l-email').value || !$('#l-pass').value) { err.textContent = 'Enter your email and password.'; return; }
    btn.disabled = true; btn.textContent = 'Signing in…';
    db.signIn($('#l-email').value.trim(), $('#l-pass').value).then(function (r) {
      btn.disabled = false; btn.textContent = 'Sign in';
      if (r.ok) show(); else err.textContent = r.message;
    });
  });
  $('#sign-out').addEventListener('click', function () { db.signOut(); show(); });

  function load() {
    $('#count').textContent = 'Loading…';
    db.list().then(function (r) {
      if (r.auth) { show(); return; }
      if (!r.ok) { $('#count').textContent = 'Could not load registrations. Is this account an organizer?'; rows = []; render(); return; }
      rows = r.rows; render();
    });
  }
  $('#refresh').addEventListener('click', load);

  function filtered() {
    var q = $('#q').value.trim().toLowerCase(), ev = $('#f-ev').value;
    return rows.filter(function (r) {
      if (ev && r.event_id !== ev) return false;
      if (!q) return true;
      return [r.registration_code, r.participant_name, r.email, r.phone, r.college, r.team_name, r.event_name].join(' ').toLowerCase().indexOf(q) >= 0;
    });
  }

  function render() {
    var list = filtered();
    // Stats
    var people = rows.reduce(function (n, r) { return n + (r.team_size || 1); }, 0);
    var teams = rows.filter(function (r) { return (r.team_size || 1) > 1; }).length;
    var evs = {}; rows.forEach(function (r) { evs[r.event_id] = (evs[r.event_id] || 0) + 1; });
    var today = rows.filter(function (r) { return r.created_at && new Date(r.created_at).toDateString() === new Date().toDateString(); }).length;
    $('#stats').innerHTML = [
      ['Registrations', rows.length], ['Participants', people], ['Team entries', teams], ['Today', today]
    ].map(function (s) { return '<div class="stat"><span class="stat-n">' + s[1] + '</span><span class="stat-l">' + s[0] + '</span></div>'; }).join('');
    // Bars
    var max = Math.max.apply(null, [1].concat(Object.keys(evs).map(function (k) { return evs[k]; })));
    var ranked = data.events.map(function (e) { return { e: e, n: evs[e.id] || 0 }; }).sort(function (a, b) { return b.n - a.n; });
    $('#bars').innerHTML = ranked.map(function (x) {
      var c = data.categories[x.e.category].color;
      return '<li><button type="button" data-ev="' + x.e.id + '"><span class="bar-name">' + esc(x.e.name) + '</span>' +
        '<span class="bar-track"><span class="bar-fill" style="width:' + (x.n / max * 100) + '%;background:var(' + c + ')"></span></span>' +
        '<span class="bar-n">' + x.n + '</span></button></li>';
    }).join('');
    // Table
    $('#rows').innerHTML = list.map(function (r) {
      var members = (r.team_members || []).filter(Boolean);
      return '<tr><td class="mono">' + esc(r.registration_code) + '</td>' +
        '<td><strong>' + esc(r.participant_name) + '</strong>' + (members.length ? '<small>+ ' + esc(members.join(', ')) + '</small>' : '') + '</td>' +
        '<td>' + esc(r.event_name) + '</td>' +
        '<td>' + (r.team_name ? esc(r.team_name) + ' (' + r.team_size + ')' : 'Solo') + '</td>' +
        '<td><a href="mailto:' + esc(r.email) + '">' + esc(r.email) + '</a><small>' + esc(r.phone) + '</small></td>' +
        '<td>' + esc(r.college) + '</td>' +
        '<td><label class="sr-only" for="st-' + esc(r.registration_code) + '">Status for ' + esc(r.participant_name) + '</label>' +
        '<select class="status-sel s-' + esc(r.status) + '" id="st-' + esc(r.registration_code) + '" data-code="' + esc(r.registration_code) + '">' +
        ['registered', 'checked_in', 'cancelled'].map(function (s) { return '<option value="' + s + '"' + (s === r.status ? ' selected' : '') + '>' + s.replace('_', ' ') + '</option>'; }).join('') +
        '</select></td>' +
        '<td class="mono">' + (r.created_at ? new Date(r.created_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' }) : '') + '</td></tr>';
    }).join('');
    $('#empty').hidden = list.length > 0;
    $('#count').textContent = 'Showing ' + list.length + ' of ' + rows.length + ' registrations';
  }
  $('#q').addEventListener('input', render);
  $('#f-ev').addEventListener('change', render);
  $('#bars').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-ev]'); if (!b) return;
    $('#f-ev').value = $('#f-ev').value === b.dataset.ev ? '' : b.dataset.ev; render();
  });
  $('#rows').addEventListener('change', function (e) {
    var s = e.target.closest('select[data-code]'); if (!s) return;
    s.disabled = true;
    db.setStatus(s.dataset.code, s.value).then(function (r) {
      s.disabled = false;
      if (r.ok) {
        rows.forEach(function (x) { if (x.registration_code === s.dataset.code) x.status = s.value; });
        s.className = 'status-sel s-' + s.value;
        $('#count').textContent = 'Status updated for ' + s.dataset.code + '.';
      } else { $('#count').textContent = 'Could not update status. Try again.'; load(); }
    });
  });

  // CSV export (with protection against spreadsheet formula injection)
  function cell(v) {
    v = v == null ? '' : String(v);
    if (/^[=+\-@\t\r]/.test(v)) v = "'" + v;
    return '"' + v.replace(/"/g, '""') + '"';
  }
  $('#csv').addEventListener('click', function () {
    var list = filtered();
    var head = ['Registration ID', 'Name', 'Email', 'Phone', 'College', 'Event', 'Team name', 'Team size', 'Teammates', 'Status', 'Registered at'];
    var lines = [head.map(cell).join(',')].concat(list.map(function (r) {
      return [r.registration_code, r.participant_name, r.email, r.phone, r.college, r.event_name, r.team_name, r.team_size,
        (r.team_members || []).join('; '), r.status, r.created_at].map(cell).join(',');
    }));
    var blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'robofiesta26-registrations-' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    $('#count').textContent = 'Exported ' + list.length + ' registrations to CSV.';
  });

  show();
})();
