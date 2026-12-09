/*
 * RoboFiesta data layer.
 * Supabase (REST, no SDK) when js/config.js is filled in, otherwise demo mode (this browser).
 */
(function () {
  'use strict';
  var cfg = window.RF_CONFIG || {};
  var url = (cfg.supabaseUrl || '').replace(/\/+$/, '');
  var key = cfg.supabaseAnonKey || '';
  var remote = !!(url && key);
  var LOCAL = 'rf-registrations';

  function local() { try { return JSON.parse(localStorage.getItem(LOCAL) || '[]'); } catch (e) { return []; } }
  function saveLocal(all) { localStorage.setItem(LOCAL, JSON.stringify(all)); }

  function toRow(rec) {
    return {
      registration_code: rec.code, event_id: rec.event, event_name: rec.eventName,
      participant_name: rec.name, email: rec.email, phone: rec.phone, college: rec.college,
      team_name: rec.team || null, team_size: rec.size, team_members: rec.members || []
    };
  }
  function fromLocal(r) {
    return {
      registration_code: r.code, event_id: r.event, event_name: r.eventName, participant_name: r.name,
      email: r.email, phone: r.phone, college: r.college, team_name: r.team || null, team_size: r.size,
      team_members: r.members || [], status: r.status || 'registered', created_at: r.createdAt
    };
  }
  function timeout(ms) { return new Promise(function (_, rej) { setTimeout(function () { rej(new Error('timeout')); }, ms); }); }

  window.RFDB = {
    mode: remote ? 'database' : 'demo',

    // Resolves { ok: true } or { ok: false, reason: 'duplicate' | 'invalid' | 'network' | 'storage' }.
    register: function (rec) {
      if (!remote) {
        try {
          var all = local();
          if (all.some(function (r) { return r.email === rec.email && r.event === rec.event; })) return Promise.resolve({ ok: false, reason: 'duplicate' });
          all.push(rec); saveLocal(all);
          return Promise.resolve({ ok: true });
        } catch (e) { return Promise.resolve({ ok: false, reason: 'storage' }); }
      }
      return Promise.race([
        fetch(url + '/rest/v1/registrations', {
          method: 'POST',
          headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
          body: JSON.stringify(toRow(rec))
        }), timeout(12000)
      ]).then(function (res) {
        if (res.ok) {
          try { var all = local(); all.push(rec); saveLocal(all); } catch (e) {}   // remember on this device too
          return { ok: true };
        }
        return res.json().catch(function () { return {}; }).then(function (body) {
          if (res.status === 409 || body.code === '23505') return { ok: false, reason: 'duplicate' };
          if (body.code === '23514' || res.status === 400) return { ok: false, reason: 'invalid' };
          return { ok: false, reason: 'network' };
        });
      }, function () { return { ok: false, reason: 'network' }; });
    },

    signIn: function (email, password) {
      if (!remote) return Promise.resolve({ ok: true, demo: true });
      return fetch(url + '/auth/v1/token?grant_type=password', {
        method: 'POST', headers: { apikey: key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, password: password })
      }).then(function (res) {
        return res.json().then(function (j) {
          if (!res.ok || !j.access_token) return { ok: false, message: j.error_description || j.msg || 'Sign-in failed.' };
          sessionStorage.setItem('rf-org-token', j.access_token);
          return { ok: true };
        });
      }, function () { return { ok: false, message: 'Network error. Check your connection.' }; });
    },
    signedIn: function () { return !remote || !!sessionStorage.getItem('rf-org-token'); },
    signOut: function () { sessionStorage.removeItem('rf-org-token'); },

    list: function () {
      if (!remote) return Promise.resolve({ ok: true, rows: local().map(fromLocal).reverse() });
      var token = sessionStorage.getItem('rf-org-token');
      return fetch(url + '/rest/v1/registrations?select=*&order=created_at.desc', {
        headers: { apikey: key, Authorization: 'Bearer ' + token }
      }).then(function (res) {
        if (res.status === 401) { sessionStorage.removeItem('rf-org-token'); return { ok: false, auth: true }; }
        return res.json().then(function (rows) { return { ok: res.ok, rows: res.ok ? rows : [] }; });
      }, function () { return { ok: false }; });
    },

    setStatus: function (code, status) {
      if (!remote) {
        var all = local(); all.forEach(function (r) { if (r.code === code) r.status = status; }); saveLocal(all);
        return Promise.resolve({ ok: true });
      }
      var token = sessionStorage.getItem('rf-org-token');
      return fetch(url + '/rest/v1/registrations?registration_code=eq.' + encodeURIComponent(code), {
        method: 'PATCH',
        headers: { apikey: key, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ status: status })
      }).then(function (res) { return { ok: res.ok }; }, function () { return { ok: false }; });
    }
  };
})();
