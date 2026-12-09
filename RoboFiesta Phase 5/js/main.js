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
  function artHTML(ev) {
    return ev.image ? '<img class="ec-img" src="' + ev.image + '" alt="" loading="lazy" width="640" height="360">' : art.events[ev.art];
  }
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
    robot.classList.remove('wave', 'dance', 'point', 'point-right', 'celebrate', 'sleep', 'm-backflip', 'm-frontflip', 'm-spin', 'm-moonwalk', 'm-shuffle', 'm-disco', 'm-pump', 'm-mech');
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
      clicks = []; say('Combo time! Watch this.', 2500); combo(5);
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
      ['celebrate', 'Check Mission Control for what\u2019s on right now!', 'SCHEDULE', 'Times are tentative.'],
      ['m-backflip', 'And now\u2026 my signature back flip!', 'RF-01', 'Show mode.']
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
      '<span class="ec-art" aria-hidden="true">' + artHTML(ev) + '</span>' +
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
    $('#ed-art').innerHTML = artHTML(ev);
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

  /* ---------- Registration ---------- */
  var form = $('#reg-form'), fEvent = $('#f-event'), fSize = $('#f-size'), membersBox = $('#members');
  var teamField = $('#team-name-field'), submitBtn = $('#reg-submit'), summary = $('#reg-summary');
  var done = $('#reg-done'), touched = {};
  $('#reg-note').textContent = data.registration.note +
    (window.RFDB.mode === 'database' ? ' Your registration is stored securely in the RoboFiesta database.' : ' Demo mode: registrations are saved on this device.');

  fEvent.innerHTML = '<option value="">Choose an event</option>' + Object.keys(cats).map(function (k) {
    return '<optgroup label="' + cats[k].label + '">' + data.events.filter(function (e) { return e.category === k; })
      .map(function (e) { return '<option value="' + e.id + '">' + esc(e.name) + '</option>'; }).join('') + '</optgroup>';
  }).join('');

  function teamRange(ev) {
    if (!ev || !ev.teamSize) return { min: 1, max: 4, known: false };
    if (/solo/i.test(ev.teamSize)) return { min: 1, max: 1, known: true };
    var m = ev.teamSize.match(/(\d+)\s*[–-]\s*(\d+)/);
    return m ? { min: +m[1], max: +m[2], known: true } : { min: 1, max: 4, known: false };
  }
  function currentEvent() { return data.events.find(function (e) { return e.id === fEvent.value; }); }

  function renderMembers() {
    var n = +fSize.value || 1, old = $$('input', membersBox).map(function (i) { return i.value; });
    var html = '';
    for (var i = 2; i <= n; i++) {
      html += '<div class="field"><label for="f-m' + i + '">Member ' + i + ' name <span>(teammate)</span></label>' +
        '<input id="f-m' + i + '" name="m' + i + '" type="text" autocomplete="off" required aria-describedby="e-m' + i + '" value="' + esc(old[i - 2] || '') + '">' +
        '<p class="err" id="e-m' + i + '"></p></div>';
    }
    membersBox.innerHTML = html;
    teamField.hidden = n < 2;
  }

  function onEventChange() {
    var ev = currentEvent(), r = teamRange(ev), info = $('#f-event-info');
    var prev = +fSize.value || r.min;
    fSize.innerHTML = '';
    for (var i = r.min; i <= r.max; i++) {
      fSize.insertAdjacentHTML('beforeend', '<option value="' + i + '">' + (i === 1 ? 'Solo (1)' : i + ' members') + '</option>');
    }
    fSize.value = String(Math.min(Math.max(prev, r.min), r.max));
    fSize.disabled = r.min === r.max;
    if (ev) {
      info.textContent = [
        cats[ev.category].label,
        'Team ' + (r.known ? ev.teamSize : '1–4 (size not published)'),
        'Fee ' + (ev.fee ? ev.fee + ' (not collected online)' : 'TBA'),
        'Prize ' + (ev.prize || 'TBA'),
        whenOf(ev) || 'Day TBA'
      ].join(' · ');
      setHighlight(catColor[ev.category]);
      holoShow('REGISTERING: ' + ev.name.toUpperCase(), 'Team ' + (ev.teamSize || 'TBA') + (ev.fee ? ' · Fee ' + ev.fee : ''));
    } else { info.textContent = ''; setHighlight(null); }
    renderMembers();
    if (touched.event) validateField('event');
  }
  fEvent.addEventListener('change', function () { touched.event = true; onEventChange(); });
  fSize.addEventListener('change', renderMembers);
  onEventChange();

  // Preselect an event when someone registers from its detail dialog.
  function preselect(id) {
    if (!id) return;
    fEvent.value = id; onEventChange();
    setTimeout(function () { $('#f-name').focus({ preventScroll: true }); }, 600);
  }
  $('#ed-register').addEventListener('click', function () { preselect(this.dataset.event); });

  function store() { try { return JSON.parse(localStorage.getItem('rf-registrations') || '[]'); } catch (e) { return []; } }
  function digits(v) { return v.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''); }

  var rules = {
    name: function (v) { v = v.trim(); if (!v) return 'Enter your full name.'; if (v.length < 2) return 'Name looks too short.'; if (!/^[\p{L} .'\-]+$/u.test(v)) return 'Use letters only in your name.'; },
    email: function (v) {
      v = v.trim().toLowerCase();
      if (!v) return 'Enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v)) return 'Enter a valid email, like name@college.edu.';
      var ev = currentEvent();
      if (ev && store().some(function (r) { return r.email === v && r.event === ev.id; })) return 'This email is already registered for ' + ev.name + '.';
    },
    phone: function (v) { var d = digits(v); if (!d) return 'Enter your mobile number.'; if (!/^[6-9]\d{9}$/.test(d)) return 'Enter a valid 10-digit Indian mobile number.'; },
    college: function (v) { v = v.trim(); if (!v) return 'Enter your college or institution.'; if (v.length < 2) return 'College name looks too short.'; },
    event: function (v) { if (!v) return 'Choose the event you want to join.'; },
    size: function (v) { var r = teamRange(currentEvent()); if (+v < r.min || +v > r.max) return 'This event allows ' + r.min + '–' + r.max + ' members.'; },
    team: function (v) { if (+fSize.value > 1 && !v.trim()) return 'Give your team a name.'; },
    consent: function (v, el) { if (!el.checked) return 'Please tick the box to agree before registering.'; }
  };
  var labels = { name: 'Full name', email: 'Email', phone: 'Phone', college: 'College', event: 'Event', size: 'Team size', team: 'Team name', consent: 'Agreement' };

  function fieldEl(key) { return form.elements[key]; }
  function setError(el, errId, msg) {
    var err = $('#' + errId);
    err.textContent = msg || '';
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    el.classList.toggle('ok', !msg && el.value !== '' && el.type !== 'checkbox');
  }
  function validateField(key) {
    var el = fieldEl(key); if (!el) return null;
    var msg = rules[key](el.value, el) || '';
    setError(el, 'e-' + key, msg);
    return msg;
  }
  function validateMembers() {
    var errs = [];
    $$('input', membersBox).forEach(function (el, i) {
      var msg = el.value.trim() ? (/^[\p{L} .'\-]+$/u.test(el.value.trim()) ? '' : 'Use letters only.') : 'Enter member ' + (i + 2) + '’s name.';
      setError(el, 'e-' + el.name, msg);
      if (msg) errs.push({ el: el, label: 'Member ' + (i + 2), msg: msg });
    });
    return errs;
  }
  ['name', 'email', 'phone', 'college', 'team'].forEach(function (k) {
    var el = fieldEl(k);
    el.addEventListener('blur', function () { if (el.value) touched[k] = true; if (touched[k]) validateField(k); });
    el.addEventListener('input', function () { if (touched[k]) validateField(k); });
  });
  fieldEl('consent').addEventListener('change', function () { validateField('consent'); });

  function makeCode(ev) {
    var a = new Uint32Array(1); (window.crypto || window.msCrypto).getRandomValues(a);
    var tag = ev.name.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase();
    return data.registration.idPrefix + '-' + tag + '-' + a[0].toString(36).toUpperCase().slice(-5).padStart(5, '0');
  }

  var busy = false;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;                       // guard against double submits
    Object.keys(rules).forEach(function (k) { touched[k] = true; });
    var errors = [];
    Object.keys(rules).forEach(function (k) {
      if (k === 'team' && teamField.hidden) { setError(fieldEl('team'), 'e-team', ''); return; }
      var msg = validateField(k);
      if (msg) errors.push({ el: fieldEl(k), label: labels[k], msg: msg });
    });
    errors = errors.concat(validateMembers());

    if (errors.length) {
      summary.hidden = false;
      summary.innerHTML = '<p>Please fix ' + errors.length + (errors.length === 1 ? ' thing' : ' things') + ' to continue:</p><ul>' +
        errors.map(function (er) { return '<li><a href="#' + er.el.id + '">' + er.label + ': ' + esc(er.msg) + '</a></li>'; }).join('') + '</ul>';
      summary.focus();
      setState('sleep'); setTimeout(function () { setState(null); }, 900);
      say('Almost! ' + errors.length + ' field' + (errors.length === 1 ? '' : 's') + ' need a fix.', 2600);
      return;
    }
    summary.hidden = true;

    busy = true;
    submitBtn.setAttribute('aria-busy', 'true');
    submitBtn.disabled = true;
    $('.label', submitBtn).textContent = 'Registering…';

    var ev = currentEvent();
    var rec = {
      code: makeCode(ev), event: ev.id, eventName: ev.name,
      name: form.elements.name.value.trim(), email: form.elements.email.value.trim().toLowerCase(),
      phone: digits(form.elements.phone.value), college: form.elements.college.value.trim(),
      size: +fSize.value, team: +fSize.value > 1 ? form.elements.team.value.trim() : '',
      members: $$('input', membersBox).map(function (i) { return i.value.trim(); }),
      createdAt: new Date().toISOString()
    };

    // Save, then confirm. The success screen only appears if saving worked.
    var started = Date.now();
    window.RFDB.register(rec).then(function (res) {
      var wait = Math.max(0, 600 - (Date.now() - started));   // keep the loading state visible briefly
      setTimeout(function () {
        busy = false;
        submitBtn.removeAttribute('aria-busy'); submitBtn.disabled = false;
        $('.label', submitBtn).textContent = 'Complete registration';
        if (res.ok) { showDone(rec, ev); return; }
        var msg = {
          duplicate: 'This email is already registered for ' + ev.name + '.',
          invalid: 'The server rejected some details. Please check them and try again.',
          network: 'We couldn\u2019t reach the registration server, so nothing was saved. Please try again.',
          storage: 'We couldn\u2019t save your registration on this device, so nothing was saved. Please try again or use another browser.'
        }[res.reason] || 'Something went wrong, so nothing was saved. Please try again.';
        if (res.reason === 'duplicate') setError(fieldEl('email'), 'e-email', msg);
        summary.hidden = false;
        summary.innerHTML = '<p>' + esc(msg) + '</p>';
        summary.focus();
        say('Hmm, that didn\u2019t go through.', 2400);
      }, wait);
    });
  });

  function showDone(rec, ev) {
    $('#done-code').textContent = rec.code;
    var row = function (l, v, w) { return '<div' + (w ? ' class="wide"' : '') + '><dt>' + l + '</dt><dd>' + esc(v) + '</dd></div>'; };
    $('#done-facts').innerHTML =
      row('Participant', rec.name) + row('Event', rec.eventName) +
      row('Team', rec.team ? rec.team + ' (' + rec.size + ')' : 'Solo') + row('When', whenOf(ev) || 'Day TBA') +
      row('Email', rec.email, true) + (rec.members.length ? row('Teammates', rec.members.join(', '), true) : '');
    $('#done-note').textContent = (ev.fee ? 'Registration fee ' + ev.fee + ' is not collected online. ' : '') +
      (window.RFDB.mode === 'database' ? 'Saved to the RoboFiesta database. ' : 'Saved on this device (demo mode). ') + 'Keep your Registration ID handy at the venue.';
    form.hidden = true; done.hidden = false; done.focus();
    makePass(rec, ev);
    setHighlight('--cat-workshop');
    setState('celebrate', 2400);
    say('Woohoo! See you at ' + ev.name + ', ' + rec.name.split(' ')[0] + '!', 3500);
    holoShow('REGISTERED: ' + rec.code, rec.eventName + ' · ' + rec.name);
    setTimeout(function () { setHighlight(null); }, 3000);
  }

  $('#reg-again').addEventListener('click', function () {
    form.reset(); touched = {};
    $$('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); el.classList.remove('ok'); });
    $$('.err', form).forEach(function (el) { el.textContent = ''; });
    onEventChange(); done.hidden = true; form.hidden = false; $('#f-name').focus();
  });

  /* ---------- Digital RoboPass (canvas -> PNG, QR holds only the registration ID) ---------- */
  function roundRect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function chamfer(c, x, y, w, h, k) { c.beginPath(); c.moveTo(x + k, y); c.lineTo(x + w, y); c.lineTo(x + w, y + h - k); c.lineTo(x + w - k, y + h); c.lineTo(x, y + h); c.lineTo(x, y + k); c.closePath(); }
  function fitText(c, text, maxW, size, weight, family) {
    do { c.font = weight + ' ' + size + 'px ' + family; size -= 2; } while (c.measureText(text).width > maxW && size > 14);
  }
  function drawPass(rec, ev) {
    var W = 1200, H = 640, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'), disp = "'Exo 2', 'Segoe UI', sans-serif", mono = "'JetBrains Mono', monospace";
    // Border glow + metal body
    var bord = c.createLinearGradient(0, 0, W, H); bord.addColorStop(0, '#FFB000'); bord.addColorStop(.45, '#FF6B00'); bord.addColorStop(1, '#FF2438');
    chamfer(c, 0, 0, W, H, 46); c.fillStyle = bord; c.fill();
    var bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#1C1C1F'); bg.addColorStop(.5, '#0B0B0C'); bg.addColorStop(1, '#17120F');
    chamfer(c, 8, 8, W - 16, H - 16, 42); c.fillStyle = bg; c.fill();
    c.save(); chamfer(c, 8, 8, W - 16, H - 16, 42); c.clip();
    // brushed metal lines + grid
    c.globalAlpha = .05; c.strokeStyle = '#FFFFFF';
    for (var y = 20; y < H; y += 6) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y + 20); c.stroke(); }
    c.globalAlpha = .08; c.strokeStyle = '#FF6B00';
    for (var gx = 0; gx < W; gx += 40) { c.beginPath(); c.moveTo(gx, H - 140); c.lineTo(gx, H); c.stroke(); }
    // holographic sheen
    c.globalAlpha = .22;
    var holo = c.createLinearGradient(560, 0, 900, H); holo.addColorStop(0, 'rgba(0,217,255,0)'); holo.addColorStop(.35, '#00D9FF'); holo.addColorStop(.55, '#8B5CF6'); holo.addColorStop(.75, '#FF2DAA'); holo.addColorStop(1, 'rgba(255,45,170,0)');
    c.fillStyle = holo; c.beginPath(); c.moveTo(640, 0); c.lineTo(760, 0); c.lineTo(560, H); c.lineTo(440, H); c.fill();
    // orange glow
    c.globalAlpha = 1;
    var glow = c.createRadialGradient(140, 120, 10, 140, 120, 320); glow.addColorStop(0, 'rgba(255,107,0,.35)'); glow.addColorStop(1, 'rgba(255,107,0,0)');
    c.fillStyle = glow; c.fillRect(0, 0, W, H);
    c.restore();

    // Header: robot head + brand
    c.save(); c.translate(64, 52);
    roundRect(c, 0, 0, 76, 70, 28); c.fillStyle = '#E6E7EA'; c.fill();
    roundRect(c, 9, 20, 58, 30, 13); c.fillStyle = '#07070A'; c.fill();
    c.fillStyle = '#FF6B00'; c.shadowColor = '#FF6B00'; c.shadowBlur = 12;
    roundRect(c, 18, 30, 15, 8, 4); c.fill(); roundRect(c, 43, 30, 15, 8, 4); c.fill(); c.restore();
    c.textBaseline = 'alphabetic'; c.fillStyle = '#F5F5F5'; c.font = 'italic 800 46px ' + disp; c.fillText('Robo', 160, 98);
    var rw = c.measureText('Robo').width; var fg = c.createLinearGradient(0, 60, 0, 100); fg.addColorStop(0, '#FFC24A'); fg.addColorStop(1, '#FF2E1F');
    c.fillStyle = fg; c.fillText("Fiesta'26", 160 + rw, 98);
    c.fillStyle = '#BDBDBD'; c.font = '600 15px ' + disp; c.fillText('RVITM  ·  WHERE CIRCUITS COME ALIVE', 162, 124);
    // Pass label
    c.fillStyle = '#FF6B00'; chamfer(c, 836, 56, 300, 50, 14); c.fill();
    c.fillStyle = '#0A0A0A'; c.font = 'italic 800 26px ' + disp; c.textAlign = 'center'; c.fillText('ROBOPASS', 986, 91); c.textAlign = 'left';

    // Participant
    c.fillStyle = '#9A9A9A'; c.font = '500 15px ' + mono; c.fillText('PARTICIPANT', 64, 200);
    c.fillStyle = '#FFFFFF'; fitText(c, rec.name, 700, 56, 'italic 800', disp); c.fillText(rec.name, 64, 258);
    c.fillStyle = '#9A9A9A'; c.font = '500 15px ' + mono; c.fillText('EVENT', 64, 312);
    c.fillStyle = '#FF8A3D'; fitText(c, rec.eventName, 700, 38, 'italic 800', disp); c.fillText(rec.eventName, 64, 354);
    // Detail chips
    var chips = [
      ['TEAM', rec.team ? rec.team + ' (' + rec.size + ')' : 'Solo'],
      ['WHEN', ev.day ? data.days[ev.day - 1].label + ' · ' + data.days[ev.day - 1].dateLabel + (ev.start ? ', ' + fmt12(ev.start) : '') : '9–10 Dec 2026'],
      ['VENUE', 'RVITM, JP Nagar, Bengaluru']
    ];
    var cx = 64, cy = 396;
    chips.forEach(function (ch, i) {
      var y0 = cy + i * 62;
      roundRect(c, cx, y0, 700, 50, 10); c.fillStyle = 'rgba(255,255,255,.05)'; c.fill();
      c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1; c.stroke();
      c.fillStyle = '#9A9A9A'; c.font = '500 13px ' + mono; c.fillText(ch[0], cx + 18, y0 + 31);
      c.fillStyle = '#F5F5F5'; fitText(c, ch[1], 560, 20, '600', "'Inter', sans-serif"); c.fillText(ch[1], cx + 110, y0 + 32);
    });

    // QR (registration ID only)
    var qx = 858, qy = 168, qs = 270;
    roundRect(c, qx - 14, qy - 14, qs + 28, qs + 28, 16); c.fillStyle = '#FFFFFF'; c.fill();
    if (window.RFQRCode) {
      var m = window.RFQRCode.matrix(rec.code, 'M'), n = m.length, cell = qs / (n + 2);
      c.fillStyle = '#0A0A0A';
      for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (m[r][k]) c.fillRect(qx + (k + 1) * cell, qy + (r + 1) * cell, Math.ceil(cell), Math.ceil(cell));
    }
    c.fillStyle = '#9A9A9A'; c.font = '500 13px ' + mono; c.textAlign = 'center'; c.fillText('REGISTRATION ID', qx + qs / 2, qy + qs + 50);
    c.fillStyle = '#FFB000'; c.font = '700 26px ' + mono; c.fillText(rec.code, qx + qs / 2, qy + qs + 84);
    c.fillStyle = '#7A7A7A'; c.font = '500 12px ' + mono; c.fillText('Show at the venue · QR holds the ID only', qx + qs / 2, qy + qs + 110);
    c.textAlign = 'left';
    return cv;
  }
  var passURL = '';
  function makePass(rec, ev) {
    var go = function () {
      var url = drawPass(rec, ev).toDataURL('image/png');
      passURL = url;
      $('#pass-img').src = url;
      $('#pass-img').alt = 'RoboPass for ' + rec.name + ', ' + rec.eventName + ', registration ID ' + rec.code;
      $('#pass-download').href = url;
      $('#pass-download').download = 'RoboPass-' + rec.code + '.png';
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go, go); else go();
  }
  $('#pass-print').addEventListener('click', function () {
    if (!passURL) return;
    document.body.classList.add('printing-pass');
    window.print();
    setTimeout(function () { document.body.classList.remove('printing-pass'); }, 500);
  });
  window.addEventListener('afterprint', function () { document.body.classList.remove('printing-pass'); });

  /* ---------- RF-01 chat assistant (tap-to-ask FAQ, answers from robofiesta.in) ---------- */
  var chat = $('#chat'), fab = $('#chat-fab'), log = $('#chat-log'), chipsBox = $('#chat-chips');
  var asked = {}, chatBusy = false, greeted = false;
  var extraQs = [
    { chip: 'What’s happening now?', q: 'What’s happening right now?', live: true },
    { chip: 'Show me the events', q: 'Show me the events', go: '#events', a: 'There are ' + data.events.length + ' arena challenges across Robotics, Coding, Auxiliary and E-Games. I’ll take you there. Tap any card for prizes and team size.' }
  ];
  var allQs = data.faq.concat(extraQs);

  function liveAnswer() {
    var now = data.events.filter(function (e) { return liveState(e) === 'live'; });
    var next = data.events.filter(function (e) { return liveState(e) === 'soon'; })
      .sort(function (a, b) { return evTime(a, 'start') - evTime(b, 'start'); })[0];
    var t = Date.now(), open = new Date(fest.openingAt).getTime(), close = new Date(fest.closingAt).getTime();
    if (t < open) return 'RoboFiesta’26 hasn’t started yet. It opens on 9 Dec 2026 at RVITM.';
    if (t > close) return 'RoboFiesta’26 has wrapped up. Thanks for being part of it!';
    var txt = now.length ? 'Live right now: ' + now.map(function (e) { return e.name; }).join(', ') + '.' : 'Nothing is live this minute.';
    if (next) txt += ' Up next: ' + next.name + ' at ' + fmt12(next.start) + (next.day === 2 ? ' on Day 2' : '') + '.';
    return txt + ' Timings are tentative.';
  }

  function addBubble(cls, html) {
    var el = document.createElement('div');
    el.className = 'bubble ' + cls;
    el.innerHTML = html;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }
  function renderChips() {
    var left = allQs.filter(function (f) { return !asked[f.q]; });
    if (!left.length) left = allQs;   // everything asked: offer all again
    chipsBox.innerHTML = left.map(function (f) {
      return '<button type="button" data-q="' + esc(f.q) + '">' + esc(f.chip || f.q) + '</button>';
    }).join('');
  }
  function answer(f) {
    if (chatBusy) return;
    chatBusy = true; asked[f.q] = true;
    chipsBox.setAttribute('aria-busy', 'true');
    addBubble('user', esc(f.q));
    var typing = addBubble('bot typing', '<i></i><i></i><i></i><span class="sr-only">RF-01 is typing</span>');
    setState('wave', 1200);
    setTimeout(function () {
      typing.remove();
      var text = f.live ? liveAnswer() : f.a;
      var html = esc(text) + (f.tba ? ' <span class="tba">Awaiting confirmation</span>' : '');
      if (f.links) html += '<span class="bubble-links">' + f.links.map(function (l) {
        return '<a href="' + l.href + '"' + (l.ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l.label) + '</a>';
      }).join('') + '</span>';
      addBubble('bot', html);
      holoShow('ANSWERED', f.chip || f.q);
      chatBusy = false; chipsBox.removeAttribute('aria-busy');
      var keepFocus = chat.contains(document.activeElement) || document.activeElement === document.body;
      renderChips();
      if (f.go) setTimeout(function () { location.hash = f.go; }, 900);
      var first = $('button', chipsBox); if (first && keepFocus) first.focus({ preventScroll: true });
    }, motionOff ? 200 : 650 + Math.min(900, (f.a || '').length * 4));
  }
  chipsBox.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-q]'); if (!b) return;
    answer(allQs.find(function (f) { return f.q === b.dataset.q; }));
  });
  log.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (a) closeChat(false);
  });

  function openChat() {
    chat.hidden = false; fab.setAttribute('aria-expanded', 'true'); fab.classList.add('open');
    if (!greeted) {
      greeted = true;
      addBubble('bot', 'Hi! I’m RF-01, your RoboFiesta’26 guide. \u{1F916} Tap a question below and I’ll answer.');
      renderChips();
    }
    setTimeout(function () { var b = $('button', chipsBox); (b || $('#chat-close')).focus(); }, 50);
    say('Ask me anything!', 1800);
  }
  function closeChat(refocus) {
    chat.hidden = true; fab.setAttribute('aria-expanded', 'false'); fab.classList.remove('open');
    if (refocus !== false) fab.focus();
  }
  fab.addEventListener('click', function () { chat.hidden ? openChat() : closeChat(); });
  $('#chat-close').addEventListener('click', function () { closeChat(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !chat.hidden && !(dlg && dlg.open)) closeChat();
  });
  $$('[data-open-chat]').forEach(function (b) { b.addEventListener('click', openChat); });
  // The nav "FAQ" link also opens the chat.
  $$('a[href="#faq"]').forEach(function (a) { a.addEventListener('click', function () { setTimeout(openChat, 500); }); });

  /* ---------- RF-01 idle animation: flips + dance moves, performed automatically ---------- */
  var MOVES = [
    { id: 'm-backflip', ms: 1700 }, { id: 'm-frontflip', ms: 1700 }, { id: 'm-moonwalk', ms: 2400 },
    { id: 'm-disco', ms: 2400 }, { id: 'm-pump', ms: 2300 }, { id: 'm-shuffle', ms: 2000 },
    { id: 'm-mech', ms: 2400 }, { id: 'm-spin', ms: 1600 }
  ];
  var lastMove = null, moving = false;
  function performMove(m) {
    if (motionOff) return Promise.resolve();
    moving = true;
    setState(m.id, m.ms);
    lastMove = m.id;
    return new Promise(function (res) { setTimeout(function () { moving = false; res(); }, m.ms + 150); });
  }
  function randomMove() {
    var pool = MOVES.filter(function (m) { return m.id !== lastMove; });
    return pool[Math.floor(Math.random() * pool.length)];
  }
  function combo(n) {
    if (motionOff) return Promise.resolve();
    var chain = Promise.resolve();
    for (var i = 0; i < n; i++) chain = chain.then(function () { return performMove(randomMove()); });
    return chain;
  }
  // Every ~7 s while the hero is visible and RF-01 is idle, it performs a random move.
  setInterval(function () {
    if (motionOff || moving || !heroVisible || document.hidden) return;
    var cls = ' ' + robot.getAttribute('class') + ' ';
    if (!/ idle /.test(cls) || / (wave|dance|point|point-right|celebrate|sleep|walking|powering|off) /.test(cls)) return;
    performMove(randomMove());
  }, 7000);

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
