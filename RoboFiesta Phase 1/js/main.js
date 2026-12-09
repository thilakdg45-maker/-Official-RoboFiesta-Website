(function () {
  'use strict';

  var data = window.RF_DATA;
  var art = window.RF_ART;
  var fest = data.festival;
  var root = document.documentElement;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  var reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var motionOff = reduceQuery.matches;
  try { if (localStorage.getItem('rf-motion') === 'off') motionOff = true; } catch (e) {}

  /* ---------- Festival facts (TBA placeholders) ---------- */
  function tba(label) {
    var s = document.createElement('span');
    s.className = 'tba'; s.textContent = label || 'TBA'; s.title = data.placeholderText;
    return s;
  }
  function fill(key, value, placeholder) {
    $$('[data-fest="' + key + '"]').forEach(function (el) {
      el.textContent = '';
      if (value) el.textContent = value;
      else if (placeholder) el.appendChild(tba(placeholder));
    });
  }
  fill('presenter', fest.presenter, 'Organizer TBA');
  fill('edition', fest.edition);
  fill('subtitle', fest.subtitle);
  fill('description', fest.description);
  fill('dates', fest.datesLabel, 'Dates TBA');
  fill('venue', fest.venue, 'Venue TBA');

  /* ---------- Highlights ---------- */
  $('#highlights').innerHTML = data.highlights.map(function (h) {
    return '<li class="hl reveal" style="--c:' + h.color + '">' + art.icons[h.icon] +
      '<span>' + h.label + '<br>' + h.sub + '</span></li>';
  }).join('');

  /* ---------- Event helpers ---------- */
  var cats = data.categories;
  var catColor = {};
  Object.keys(cats).forEach(function (k) { catColor[k] = cats[k].color; });
  var grid = $('#event-grid');
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function blurbOf(ev) { var d = ev.description; var i = d.indexOf('. '); return i > 0 ? d.slice(0, i + 1) : d; }
  function fmt12(t) {
    var h = +t.slice(0, 2), m = t.slice(3);
    return (h % 12 || 12) + (m === '00' ? '' : ':' + m) + (h < 12 ? ' AM' : ' PM');
  }
  function whenOf(ev) {
    if (!ev.day) return null;
    var d = data.days[ev.day - 1];
    return d.label + ' · ' + d.dateLabel + (ev.start ? ', ' + fmt12(ev.start) + ' – ' + fmt12(ev.end) : '');
  }
  function evTime(ev, which) {
    return new Date(data.days[ev.day - 1].date + 'T' + ev[which] + ':00+05:30').getTime();
  }
  function liveState(ev) {
    if (!ev.day || !ev.start) return null;
    var now = Date.now();
    if (now >= evTime(ev, 'end')) return 'done';
    if (now >= evTime(ev, 'start')) return 'live';
    return 'soon';
  }

  function cssVar(name) { return getComputedStyle(root).getPropertyValue(name).trim(); }

  /* ---------- Robot ---------- */
  var robot = $('#robot'), stage = $('#robot-stage'), head = $('#rf-head'), eyes = $('#rf-eyes');
  var bubble = $('#robot-bubble'), robotBtn = $('#robot-btn'), motionBtn = $('#motion-toggle');
  var holoTitle = $('#holo-title'), holoText = $('#holo-text'), holo = $('#holo');
  var bubbleTimer, stateTimer, sleepTimer;

  function say(text, ms) {
    bubble.textContent = text;
    bubble.classList.add('show');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(function () { bubble.classList.remove('show'); }, ms || 3500);
  }
  function setState(cls, ms) {
    robot.classList.remove('wave', 'dance', 'point', 'point-right', 'celebrate', 'sleep');
    void robot.getBoundingClientRect();
    if (cls) robot.classList.add(cls);
    clearTimeout(stateTimer);
    if (cls && ms) stateTimer = setTimeout(function () { robot.classList.remove(cls); }, ms);
  }
  function setHighlight(colorVar) {
    root.style.setProperty('--hl', colorVar ? cssVar(colorVar) : '');
  }
  function holoShow(title, text) {
    holoTitle.textContent = title;
    holoText.textContent = text;
    holo.classList.remove('flash'); void holo.offsetWidth; holo.classList.add('flash');
  }

  // Goes to "sleep" after 25 s without interaction; wakes on any input.
  function nap() {
    clearTimeout(sleepTimer);
    if (robot.classList.contains('sleep')) { robot.classList.remove('sleep'); say('Oh! I’m awake. Beep boop.', 2200); }
    sleepTimer = setTimeout(function () { if (!motionOff) setState('sleep'); }, 25000);
  }
  ['pointermove', 'keydown', 'scroll', 'touchstart'].forEach(function (t) {
    window.addEventListener(t, nap, { passive: true });
  });

  function intro() {
    var hello = 'Hi, I’m RF-01! RoboFiesta’26 is live at RVITM. Hover an event and I’ll scan it.';
    if (motionOff) {
      robot.classList.remove('off'); robot.classList.add('idle'); say(hello, 5000); return;
    }
    setTimeout(function () { robot.classList.remove('off'); robot.classList.add('powering'); holoShow('POWERING ON', 'Joints online. Optics calibrated.'); }, 500);
    setTimeout(function () {
      robot.classList.remove('powering');
      stage.classList.add('walk-in'); robot.classList.add('walking');
    }, 1500);
    setTimeout(function () {
      robot.classList.remove('walking'); stage.classList.remove('walk-in');
      robot.classList.add('idle'); setState('wave', 1600); say(hello, 5000);
      holoShow('SYSTEMS ONLINE', 'Hover an event to scan it.');
    }, 4100);
  }

  // Head and eyes track the pointer.
  var raf = null, px = 0, py = 0;
  function track() {
    raf = null;
    if (motionOff || robot.classList.contains('sleep')) return;
    var r = head.getBoundingClientRect();
    var dx = Math.max(-1, Math.min(1, (px - (r.left + r.width / 2)) / (window.innerWidth / 2)));
    var dy = Math.max(-1, Math.min(1, (py - (r.top + r.height / 2)) / (window.innerHeight / 2)));
    head.style.transform = 'rotate(' + (dx * 9).toFixed(2) + 'deg)';
    eyes.style.transform = 'translate(' + (dx * 7).toFixed(1) + 'px,' + (dy * 4).toFixed(1) + 'px)';
    parallax(px / window.innerWidth - 0.5, py / window.innerHeight - 0.5);
  }
  window.addEventListener('pointermove', function (e) {
    px = e.clientX; py = e.clientY;
    if (!raf) raf = requestAnimationFrame(track);
  }, { passive: true });

  // Parallax scene layers
  var layers = $$('[data-depth]');
  function parallax(x, y) {
    if (window.innerWidth < 760) return;
    layers.forEach(function (l) {
      var d = +l.dataset.depth;
      l.style.transform = (l.classList.contains('holo') ? 'perspective(700px) rotateY(' + (-14 + x * 10) + 'deg) ' : '') +
        'translate(' + (-x * d).toFixed(1) + 'px,' + (-y * d).toFixed(1) + 'px)';
    });
  }

  robotBtn.addEventListener('pointerenter', function () {
    if (!robot.classList.contains('wave') && !robot.classList.contains('dance')) say('Beep! Want to explore the events?', 2400);
  });

  var clicks = [];
  robotBtn.addEventListener('click', function () {
    var now = Date.now();
    clicks = clicks.filter(function (t) { return now - t < 2500; }); clicks.push(now);
    if (clicks.length >= 5) {
      clicks = []; setState('dance', 2600); say('Dance mode activated! ♪', 2600);
      holoShow('DANCE.EXE', 'Running groove subroutine…');
    } else {
      setState('wave', 1600);
      say(['Hello, human!', '19 arena challenges, ₹1 Lakh+ in prizes!', 'Click me 5 times fast… I dare you.'][clicks.length % 3], 2600);
    }
  });

  // "Meet RF-01" gives a short guided tour.
  $('#meet-btn').addEventListener('click', function () {
    var steps = [
      ['wave', 'I’m RF-01, the official RoboFiesta guide.', 'GUIDE MODE', 'Tour started.'],
      ['point-right', 'RoboFiesta\u201926 runs 9\u201310 Dec at RVITM, Bengaluru.', 'STATUS', 'Live fest clock on the right.'],
      ['point', 'Below are all ' + data.events.length + ' events. Click a card for prizes and team size.', 'EVENTS', data.events.length + ' arena challenges loaded.'],
      ['celebrate', 'Check Mission Control for what\u2019s on right now!', 'SCHEDULE', 'Times are tentative.']
    ];
    steps.forEach(function (s, i) {
      setTimeout(function () { setState(s[0], 2600); say(s[1], 2900); holoShow(s[2], s[3]); }, i * 3000);
    });
  });

  // Point at the form when someone heads to Register.
  $$('a[href="#register"]').forEach(function (a) {
    a.addEventListener('click', function () { setState('point', 1800); say('Right this way!', 2000); });
  });

  /* ---------- Event cards: render, filter, 3D tilt + robot scan ---------- */
  var filt = { q: '', cat: 'all', day: 'all' };
  var catBox = $('#ev-cats');
  catBox.innerHTML = '<button type="button" data-cat="all" aria-pressed="true">All</button>' +
    Object.keys(cats).map(function (k) {
      var n = data.events.filter(function (e) { return e.category === k; }).length;
      return '<button type="button" data-cat="' + k + '" aria-pressed="false" style="--c:var(' + cats[k].color + ')">' + cats[k].label + ' <span>' + n + '</span></button>';
    }).join('');

  function cardHTML(ev) {
    var c = cats[ev.category];
    var st = liveState(ev);
    var badge = st === 'live' ? '<span class="ec-badge live">Live now</span>' : '<span class="ec-badge">Sold out</span>';
    return '<button class="event-card" type="button" data-id="' + ev.id + '" data-cat="' + ev.category + '"' +
      ' aria-label="' + esc(ev.name) + ', ' + c.label + '. ' + esc(blurbOf(ev)) + ' Open details">' +
      badge +
      '<span class="ec-art" aria-hidden="true">' + art.events[ev.art] + '</span>' +
      '<span class="ec-body">' +
      '<span class="ec-cat">' + art.icons[c.icon] + c.label + '</span>' +
      '<span class="ec-name">' + esc(ev.name) + '</span>' +
      '<span class="ec-blurb">' + esc(blurbOf(ev)) + '</span>' +
      '<span class="ec-meta"><span>' + (ev.teamSize ? esc(ev.teamSize) : 'Team TBA') + '</span><span>' +
      (ev.prize ? 'Prize ' + esc(ev.prize.split(' ')[0]) : 'Prize TBA') + '</span><span>' +
      (ev.day ? 'Day ' + ev.day : 'Day TBA') + '</span></span>' +
      '<span class="ec-go" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M8 5l5 5-5 5"/></svg></span>' +
      '</span></button>';
  }

  function bindCard(card) {
    var ev = data.events.find(function (e) { return e.id === card.dataset.id; });
    card.addEventListener('pointermove', function (e) {
      if (motionOff) return;
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--ry', ((x - 0.5) * 14).toFixed(2) + 'deg');
      card.style.setProperty('--rx', ((0.5 - y) * 12).toFixed(2) + 'deg');
      card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    });
    function enter() {
      setHighlight(catColor[ev.category]);
      setState('point', 0);
      holoShow('SCANNING: ' + ev.name.toUpperCase(), cats[ev.category].label + (ev.prize ? ' \u00B7 Prize ' + ev.prize.split(' ')[0] : '') + (ev.teamSize ? ' \u00B7 ' + ev.teamSize : ''));
    }
    function leave() {
      card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg');
      setHighlight(null); setState(null);
    }
    card.addEventListener('pointerenter', enter);
    card.addEventListener('focus', enter);
    card.addEventListener('pointerleave', leave);
    card.addEventListener('blur', leave);
    card.addEventListener('click', function () { openEvent(ev); });
  }

  function renderEvents() {
    var q = filt.q.trim().toLowerCase();
    var list = data.events.filter(function (ev) {
      if (filt.cat !== 'all' && ev.category !== filt.cat) return false;
      if (filt.day !== 'all' && String(ev.day) !== filt.day) return false;
      if (q && (ev.name + ' ' + (ev.alias || '') + ' ' + ev.description + ' ' + cats[ev.category].label).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    grid.innerHTML = list.map(cardHTML).join('');
    $$('.event-card', grid).forEach(function (c, i) {
      bindCard(c);
      if (!motionOff) { c.style.animationDelay = (i * 40) + 'ms'; c.classList.add('pop-in'); }
    });
    $('#ev-empty').hidden = list.length > 0;
    $('#ev-count').textContent = list.length === data.events.length
      ? 'Showing all ' + list.length + ' events'
      : 'Showing ' + list.length + ' of ' + data.events.length + ' events';
    if (!list.length) { setState('sleep'); say('Nothing here\u2026 try another search?', 2400); }
  }
  function pressGroup(box, attr, val) {
    $$('button', box).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset[attr] === val)); });
  }
  $('#ev-q').addEventListener('input', function () { filt.q = this.value; renderEvents(); });
  catBox.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    filt.cat = b.dataset.cat; pressGroup(catBox, 'cat', filt.cat); renderEvents();
    if (filt.cat !== 'all') { setHighlight(catColor[filt.cat]); holoShow('FILTER: ' + cats[filt.cat].label.toUpperCase(), 'Showing ' + cats[filt.cat].label + ' events.'); }
    else setHighlight(null);
  });
  $('#ev-days').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    filt.day = b.dataset.day; pressGroup($('#ev-days'), 'day', filt.day); renderEvents();
  });
  function resetFilters() {
    filt = { q: '', cat: 'all', day: 'all' };
    $('#ev-q').value = ''; pressGroup(catBox, 'cat', 'all'); pressGroup($('#ev-days'), 'day', 'all');
    setHighlight(null); renderEvents();
  }
  $('#ev-reset').addEventListener('click', resetFilters);
  $('#ev-empty-reset').addEventListener('click', resetFilters);
  renderEvents();

  /* ---------- Event detail dialog (shareable via #event/<id>) ---------- */
  var dlg = $('#event-dialog'), lastFocus = null;
  function factRow(label, value, wide) {
    return '<div' + (wide ? ' class="wide"' : '') + '><dt>' + label + '</dt><dd>' +
      (value ? value : '<span class="tba">TBA</span>') + '</dd></div>';
  }
  function openEvent(ev, fromHash) {
    lastFocus = document.activeElement;
    dlg.style.setProperty('--c', cssVar(catColor[ev.category]));
    $('#ed-art').innerHTML = art.events[ev.art];
    $('#ed-art').style.color = cssVar(catColor[ev.category]);
    $('#ed-cat').textContent = cats[ev.category].label + (ev.alias ? ' \u00B7 also called ' + ev.alias : '');
    $('#ed-title').textContent = ev.name;
    $('#ed-desc').textContent = ev.description;
    var st = liveState(ev);
    $('#ed-facts').innerHTML =
      factRow('Team size', ev.teamSize) + factRow('Prize pool', ev.prize) +
      factRow('Registration fee', ev.fee) +
      factRow('Status', st === 'live' ? 'Live now' : st === 'done' ? 'Completed' : 'Sold out \u00B7 registration closed') +
      factRow('Date & time (tentative)', whenOf(ev), true) +
      factRow('Venue', 'RVITM campus, JP Nagar, Bengaluru', true) +
      factRow('Coordinator', ev.coordinator || ('Fest coordinator \u00B7 ' + data.contact.coordinatorPhone), true) +
      factRow('Rules', ev.rules, true);
    $('#ed-register').href = '#register';
    $('#ed-register').dataset.event = ev.id;
    $('#ed-note').textContent = '';
    if (!fromHash) history.replaceState(null, '', '#event/' + ev.id);
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    say(ev.name + '? Great pick!', 2200);
  }
  function closeEvent() { if (dlg.open) dlg.close(); }
  dlg.addEventListener('close', function () {
    if (location.hash.indexOf('#event/') === 0) history.replaceState(null, '', '#events');
    if (lastFocus) lastFocus.focus();
  });
  $('#ed-close').addEventListener('click', closeEvent);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeEvent(); });
  $('#ed-register').addEventListener('click', function () {
    try { sessionStorage.setItem('rf-preselect', this.dataset.event); } catch (e) {}
    closeEvent();
  });
  $('#ed-share').addEventListener('click', function () {
    var url = location.origin + location.pathname + '#event/' + $('#ed-register').dataset.event;
    var note = $('#ed-note');
    if (navigator.share) {
      navigator.share({ title: $('#ed-title').textContent + ' · RoboFiesta', url: url }).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function () { note.textContent = 'Link copied to clipboard.'; },
        function () { note.textContent = url; });
    } else { note.textContent = url; }
  });
  function routeHash() {
    var m = location.hash.match(/^#event\/([\w-]+)/);
    if (!m) return;
    var ev = data.events.find(function (e) { return e.id === m[1]; });
    if (ev) openEvent(ev, true);
  }
  window.addEventListener('hashchange', routeHash);

  /* ---------- Navigation ---------- */
  var nav = $('#main-nav'), toggle = $('.menu-toggle');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
  });
  var links = $$('a[data-nav]');
  if ('IntersectionObserver' in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + en.target.id;
          a.classList.toggle('active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var t = $(a.getAttribute('href')); if (t) navIO.observe(t); });
  }

  /* ---------- Theme ---------- */
  var themeBtns = $$('[data-theme-btn]');
  function setTheme(name) {
    root.dataset.theme = name;
    themeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.themeBtn === name)); });
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.content = name === 'light' ? '#F7F2EA' : '#080808';
    try { localStorage.setItem('rf-theme', name); } catch (e) {}
  }
  themeBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      setTheme(b.dataset.themeBtn);
      setState('wave', 1600);
      say({ light: 'Lights on!', inferno: 'Inferno mode. Hot!', spectrum: 'Spectrum mode engaged.' }[b.dataset.themeBtn], 1800);
    });
  });
  setTheme(root.dataset.theme || 'inferno');

  /* ---------- Countdown ---------- */
  var cdTitle = $('#cd-title'), cdStatus = $('#cd-status'), cdTimer;
  var cdEls = { d: $('[data-cd="d"]'), h: $('[data-cd="h"]'), m: $('[data-cd="m"]'), s: $('[data-cd="s"]') };
  function pad(n) { return String(n).padStart(2, '0'); }
  function setNum(k, v) {
    if (cdEls[k].textContent === v) return;
    cdEls[k].textContent = v;
    cdEls[k].classList.remove('tick'); void cdEls[k].offsetWidth; cdEls[k].classList.add('tick');
  }
  function tick() {
    var open = new Date(fest.openingAt).getTime(), now = Date.now();
    var close = fest.closingAt ? new Date(fest.closingAt).getTime() : null;
    if (now >= open) {
      clearInterval(cdTimer);
      ['d', 'h', 'm', 's'].forEach(function (k) { cdEls[k].textContent = '00'; });
      var ended = close && now > close;
      var dayN = now >= new Date(data.days[1].date + 'T00:00:00+05:30').getTime() ? 2 : 1;
      cdTitle.textContent = ended ? 'Fest has ended' : 'We are live!';
      cdStatus.textContent = ended ? 'Thanks for coming to RoboFiesta\u201926.' : 'Day ' + dayN + ' is happening now at RVITM. See Mission Control below.';
      $('#countdown').classList.toggle('is-live', !ended);
      return;
    }
    var s = Math.floor((open - now) / 1000);
    setNum('d', pad(Math.floor(s / 86400))); setNum('h', pad(Math.floor(s % 86400 / 3600)));
    setNum('m', pad(Math.floor(s % 3600 / 60))); setNum('s', pad(s % 60));
  }
  if (fest.openingAt && !isNaN(new Date(fest.openingAt))) {
    $('#cd-grid').setAttribute('role', 'timer');
    $('#cd-grid').setAttribute('aria-label', 'Time until RoboFiesta opens');
    tick(); cdTimer = setInterval(tick, 1000);
  } else {
    cdStatus.textContent = 'Opening date to be announced';
  }

  /* ---------- Schedule (Mission Control) ---------- */
  $('#sched-note').textContent = data.festival.timingsNote + ' Status updates live (IST).';
  var tabs = $('#sched-tabs'), panels = $('#sched-panels');
  var todayIdx = Math.max(0, data.days.findIndex(function (d) {
    return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }) === d.date;
  }));
  tabs.innerHTML = data.days.map(function (d, i) {
    return '<button type="button" role="tab" id="tab-d' + d.n + '" aria-controls="panel-d' + d.n + '" aria-selected="' + (i === todayIdx) + '" tabindex="' + (i === todayIdx ? 0 : -1) + '">' +
      '<strong>' + d.label + '</strong><span>' + d.dateLabel + '</span></button>';
  }).join('');
  function renderSchedule() {
    panels.innerHTML = data.days.map(function (d, i) {
      var list = data.events.filter(function (e) { return e.day === d.n && e.start; })
        .sort(function (a, b) { return a.start < b.start ? -1 : 1; });
      return '<div class="sched-panel" role="tabpanel" id="panel-d' + d.n + '" aria-labelledby="tab-d' + d.n + '"' + (i === todayIdx ? '' : ' hidden') + '><ol class="timeline">' +
        list.map(function (ev) {
          var st = liveState(ev);
          var tag = st === 'live' ? '<span class="tl-state live">Live now</span>' : st === 'done' ? '<span class="tl-state done">Done</span>' : '<span class="tl-state">Upcoming</span>';
          return '<li class="tl-item ' + (st || '') + '" style="--c:var(' + cats[ev.category].color + ')">' +
            '<span class="tl-time">' + fmt12(ev.start) + '<small>to ' + fmt12(ev.end) + '</small></span>' +
            '<span class="tl-dot" aria-hidden="true"></span>' +
            '<span class="tl-card"><button type="button" class="tl-name" data-open="' + ev.id + '">' + esc(ev.name) + '</button>' +
            '<span class="tl-meta">' + cats[ev.category].label + ' \u00B7 RVITM campus</span>' + tag + '</span></li>';
        }).join('') + '</ol></div>';
    }).join('');
    var unsched = data.events.filter(function (e) { return !e.start; });
    panels.insertAdjacentHTML('beforeend', '<div class="sched-tba"><p class="mono">Day/time not yet published</p><div>' +
      unsched.map(function (e) { return '<button type="button" class="tba-chip" data-open="' + e.id + '">' + esc(e.name) + '</button>'; }).join('') + '</div></div>');
  }
  renderSchedule();
  setInterval(renderSchedule, 60000);
  function selectTab(btn) {
    $$('[role="tab"]', tabs).forEach(function (t) {
      var on = t === btn;
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.addEventListener('click', function (e) { var b = e.target.closest('[role="tab"]'); if (b) selectTab(b); });
  tabs.addEventListener('keydown', function (e) {
    var all = $$('[role="tab"]', tabs), i = all.indexOf(document.activeElement);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      var n = all[(i + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
      selectTab(n); n.focus(); e.preventDefault();
    }
  });
  panels.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]'); if (!b) return;
    openEvent(data.events.find(function (x) { return x.id === b.dataset.open; }));
  });

  /* ---------- Contact ---------- */
  var ct = data.contact;
  var ic = {
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.4 7-12a7 7 0 0 0-14 0c0 5.6 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    office: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-5h6v5M9 10h.01M15 10h.01"/></svg>',
    social: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 11l7.6-3.8M8.2 13l7.6 3.8"/></svg>'
  };
  $('#contact-grid').innerHTML =
    '<div class="ct-card">' + ic.mail + '<h3>Fest email</h3><a href="mailto:' + ct.festEmail + '">' + ct.festEmail + '</a></div>' +
    '<div class="ct-card">' + ic.phone + '<h3>Call the coordinator</h3><a href="tel:+91' + ct.coordinatorPhone + '">+91 ' + ct.coordinatorPhone.replace(/(\d{5})(\d{5})/, '$1 $2') + '</a></div>' +
    '<div class="ct-card">' + ic.office + '<h3>RVITM office</h3><a href="tel:' + ct.collegePhone.replace(/-/g, '') + '">' + ct.collegePhone + '</a><a href="mailto:' + ct.collegeEmail + '">' + ct.collegeEmail + '</a><p>' + ct.officeHours + '</p></div>' +
    '<div class="ct-card wide">' + ic.pin + '<h3>Venue</h3><p>' + data.festival.address + '</p><a class="btn btn-fire btn-dir" href="' + ct.mapUrl + '" target="_blank" rel="noopener">Get directions</a></div>' +
    '<div class="ct-card">' + ic.social + '<h3>Follow</h3><a href="' + ct.instagram + '" target="_blank" rel="noopener">Instagram @robofiesta.rvitm</a><a href="' + ct.linkedin + '" target="_blank" rel="noopener">LinkedIn · ' + ct.organizer + '</a></div>';

  /* ---------- Ember particles ---------- */
  var canvas = $('#embers'), ctx = canvas.getContext('2d'), embers = [], heroVisible = true, emberRaf;
  function sizeCanvas() {
    var r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = r.width * dpr; canvas.height = r.height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(70, r.width / 18));
    embers = [];
    for (var i = 0; i < n; i++) embers.push(spawn(r, true));
  }
  function spawn(r, anywhere) {
    return {
      x: Math.random() * r.width, y: anywhere ? Math.random() * r.height : r.height + 10,
      v: 0.25 + Math.random() * 0.8, s: 0.6 + Math.random() * 2.2, w: Math.random() * Math.PI * 2,
      h: Math.random() < 0.75 ? '255,' + (90 + Math.random() * 90 | 0) + ',0' : '255,36,56'
    };
  }
  function drawEmbers() {
    emberRaf = null;
    if (motionOff || !heroVisible) return;
    var r = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, r.width, r.height);
    embers.forEach(function (p, i) {
      p.y -= p.v; p.w += 0.02; p.x += Math.sin(p.w) * 0.35;
      if (p.y < -10) embers[i] = spawn(r);
      var a = Math.max(0, Math.min(1, p.y / r.height)) * 0.9;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + p.h + ',' + a.toFixed(2) + ')';
      ctx.shadowColor = 'rgba(' + p.h + ',1)'; ctx.shadowBlur = 8;
      ctx.fill();
    });
    emberRaf = requestAnimationFrame(drawEmbers);
  }
  function startEmbers() { if (!emberRaf && !motionOff) emberRaf = requestAnimationFrame(drawEmbers); }
  sizeCanvas();
  window.addEventListener('resize', function () { sizeCanvas(); });

  /* ---------- Visibility: pause work off screen, reveal on scroll ---------- */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      heroVisible = en[0].isIntersecting;
      robot.classList.toggle('offscreen', !heroVisible);
      if (heroVisible) startEmbers();
    }).observe($('#home'));

    var revIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en, i) {
        if (en.isIntersecting) {
          en.target.style.transitionDelay = (i * 80) + 'ms';
          en.target.classList.add('in'); revIO.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    $$('.reveal').forEach(function (el) { revIO.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Motion toggle ---------- */
  function applyMotion() {
    root.classList.toggle('no-motion', motionOff);
    motionBtn.setAttribute('aria-pressed', String(motionOff));
    motionBtn.textContent = motionOff ? 'Play animations' : 'Pause animations';
    if (motionOff) {
      head.style.transform = ''; eyes.style.transform = '';
      layers.forEach(function (l) { l.style.transform = ''; });
      var r = canvas.getBoundingClientRect(); ctx.clearRect(0, 0, r.width, r.height);
    } else startEmbers();
  }
  motionBtn.addEventListener('click', function () {
    motionOff = !motionOff;
    try { localStorage.setItem('rf-motion', motionOff ? 'off' : 'on'); } catch (e) {}
    applyMotion();
  });
  if (reduceQuery.addEventListener) reduceQuery.addEventListener('change', function (e) { if (e.matches) { motionOff = true; applyMotion(); } });

  applyMotion();
  intro();
  nap();
  routeHash();
})();
