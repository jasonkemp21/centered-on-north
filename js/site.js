/* Centered on North concept site. No build step, no framework.
   To change class times, class text or links, edit the DATA block below. */
(function () {
  'use strict';

  var DATA = {
    links: {
      mindbody: 'https://clients.mindbodyonline.com/ASP/su1.asp?studioid=38491&tg'
    },
    scheduleNote: 'Class times were read from the studio\'s public Mindbody schedule for the week of November 22 to 28, 2026, which was a holiday week. The live site would pull that feed, so times, instructors and cancellations stay current. This concept does not know how full a class is.',
    minutes: 50,
    classes: {
      'Align & Center': 'Slower and more precise. A good fit if you are new to the equipment or want detailed feedback on your technique.',
      'Core Centered': 'Moderately paced, for people who already have Pilates experience. Builds core activation, balance and muscle endurance with resistance work.',
      'Tower Power': 'Moderately paced resistance work on the reformer with the Tower mat conversion.',
      'Pilates Fusion': 'Reformer work mixed with bursts of jump board cardio. Modifications are provided for all fitness levels.',
      'Cardio Jump Board': 'A faster, low impact cardio workout on the reformer with the Jump Board. For seasoned practitioners.',
      'Mobility Reformer': 'Reformer technique combined with targeted mobility training for joint health and range of motion.',
      'Advanced Reformer': 'Faster paced, with advanced exercises. For experienced clients with a solid reformer foundation.'
    },
    /* day, start time, class, instructor */
    week: [
      ['Sun', '9:00 AM', 'Align & Center', 'Sarah Cohen'],
      ['Sun', '10:00 AM', 'Tower Power', 'Sarah Cohen'],
      ['Mon', '6:30 AM', 'Core Centered', 'Sarah Cohen'],
      ['Mon', '10:00 AM', 'Core Centered', 'Sarah Cohen'],
      ['Mon', '5:30 PM', 'Core Centered', 'Sarah Cohen'],
      ['Mon', '6:30 PM', 'Pilates Fusion', 'Sarah Cohen'],
      ['Tue', '8:00 AM', 'Mobility Reformer', 'Shannon Hershman'],
      ['Tue', '9:00 AM', 'Tower Power', 'Kathrine Kitzinger'],
      ['Tue', '5:30 PM', 'Tower Power', 'Marisa Sully'],
      ['Tue', '6:30 PM', 'Core Centered', 'Marisa Sully'],
      ['Wed', '9:00 AM', 'Core Centered', 'Sarah Cohen'],
      ['Wed', '5:30 PM', 'Core Centered', 'Amy Young'],
      ['Thu', '6:30 AM', 'Core Centered', 'Sarah Cohen'],
      ['Thu', '9:00 AM', 'Core Centered', 'Kathrine Kitzinger'],
      ['Fri', '8:00 AM', 'Pilates Fusion', 'Sarah Cohen'],
      ['Sat', '9:00 AM', 'Core Centered', 'Sarah Cohen'],
      ['Sat', '10:00 AM', 'Cardio Jump Board', 'Sarah Cohen'],
      ['Sat', '11:00 AM', 'Advanced Reformer', 'Monika Sala'],
      ['Sat', '12:00 PM', 'Core Centered', 'Monika Sala']
    ]
  };

  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var DAY_NAMES = { Sun: 'Sunday', Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday' };
  var SITE = 'Centered on North (concept)';
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function el(tag, attrs, kids) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') node.textContent = attrs[k];
      else if (k === 'class') node.className = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (kid) { if (kid) node.appendChild(kid); });
    return node;
  }

  /* ---------- time helpers ---------- */
  function toMinutes(label) {
    var m = /^(\d+):(\d+) (AM|PM)$/.exec(label);
    var h = Number(m[1]) % 12 + (m[3] === 'PM' ? 12 : 0);
    return h * 60 + Number(m[2]);
  }
  function fromMinutes(total) {
    var h = Math.floor(total / 60), m = total % 60;
    return ((h + 11) % 12 + 1) + ':' + (m < 10 ? '0' : '') + m + ' ' + (h >= 12 ? 'PM' : 'AM');
  }
  function endTime(start) { return fromMinutes(toMinutes(start) + DATA.minutes); }

  /* ---------- demo inbox storage (this browser only) ---------- */
  var KEY = 'con-demo-inbox-v1';
  var memory = [];
  function load() {
    try { var raw = window.localStorage.getItem(KEY); return raw ? JSON.parse(raw) : memory; }
    catch (e) { return memory; }
  }
  function save(list) {
    memory = list;
    try { window.localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* keep in memory */ }
  }
  function addEntry(kind, title, fields, example) {
    var list = load();
    list.unshift({ id: Date.now() + '-' + Math.floor(Math.random() * 1e5), kind: kind, title: title, fields: fields, at: new Date().toISOString(), done: false, example: !!example });
    save(list);
  }

  /* ---------- schedule ---------- */
  var COLORS = { 'Align & Center': '--c1', 'Core Centered': '--c2', 'Tower Power': '--c3', 'Pilates Fusion': '--c4', 'Cardio Jump Board': '--c5', 'Mobility Reformer': '--c6', 'Advanced Reformer': '--c7' };
  function colorOf(name) { return 'var(' + (COLORS[name] || '--c1') + ')'; }

  /* the next n classes from right now, wrapping around the week */
  function upcoming(n) {
    var now = new Date(), today = now.getDay(), mins = now.getHours() * 60 + now.getMinutes(), out = [];
    for (var off = 0; off < 8 && out.length < n; off++) {
      var d = DAYS[(today + off) % 7];
      DATA.week.forEach(function (s) {
        if (s[0] !== d || out.length >= n) return;
        var t = toMinutes(s[1]);
        if ((off === 0 && t <= mins) || (off === 7 && t > mins)) return;
        out.push({ slot: s, off: off });
      });
    }
    return out;
  }
  function dayWord(item) { return item.off === 0 ? 'Today' : item.off === 1 ? 'Tomorrow' : DAY_NAMES[item.slot[0]]; }

  function renderTicket() {
    var box = $('#ticket');
    if (!box) return;
    var list = upcoming(3), first = list[0];
    box.textContent = '';
    if (!first) return;
    var book = el('button', { 'class': 'btn sun', type: 'button', text: 'Book this class' });
    book.addEventListener('click', function () { openBooking(first.slot); });
    var when = el('p', { 'class': 'ticket-when' }, [el('i', { text: dayWord(first) }), document.createTextNode(' ' + first.slot[1])]);
    box.appendChild(el('div', { 'class': 'ticket-main' }, [el('p', { 'class': 'label', text: 'Next class' }), when]));
    box.appendChild(el('p', { 'class': 'ticket-what' }, [el('b', { text: first.slot[2] }), el('span', { text: 'with ' + first.slot[3] + ', ' + DATA.minutes + ' minutes' })]));
    box.appendChild(book);
    var then = el('ul', { 'class': 'ticket-then' }, [el('li', { text: 'Then' })]);
    list.slice(1).forEach(function (item) {
      var b = el('button', { type: 'button', text: item.slot[0] + ' ' + item.slot[1] + ', ' + item.slot[2] });
      b.addEventListener('click', function () { openBooking(item.slot); });
      then.appendChild(el('li', {}, [b]));
    });
    then.appendChild(el('li', { style: 'margin-left:auto' }, [el('a', { href: '#classes', text: 'See the whole week' })]));
    box.appendChild(then);
  }

  function renderWeek(box) {
    var today = DAYS[new Date().getDay()];
    var legend = el('div', { 'class': 'week-legend', role: 'group', 'aria-label': 'Highlight one class' });
    var grid = el('div', { 'class': 'week-grid' });
    box.textContent = '';
    box.className = 'week';
    Object.keys(DATA.classes).forEach(function (name) {
      var chip = el('button', { type: 'button', 'aria-pressed': 'false', style: '--c:' + colorOf(name), text: name });
      chip.addEventListener('click', function () {
        var on = chip.getAttribute('aria-pressed') !== 'true';
        $$('button', legend).forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
        chip.setAttribute('aria-pressed', String(on));
        if (on) box.setAttribute('data-filter', name); else box.removeAttribute('data-filter');
        $$('.cls', grid).forEach(function (c) { c.classList.toggle('match', on && c.getAttribute('data-class') === name); });
      });
      legend.appendChild(chip);
    });
    DAYS.forEach(function (d) {
      var head = el('h3', {}, [document.createTextNode(DAY_NAMES[d])]);
      if (d === today) head.appendChild(el('span', { text: 'Today' }));
      var col = el('div', { 'class': 'day' + (d === today ? ' today' : '') }, [head]);
      DATA.week.filter(function (s) { return s[0] === d; }).forEach(function (s) {
        var b = el('button', { 'class': 'cls', type: 'button', 'data-class': s[2], style: '--c:' + colorOf(s[2]), 'aria-label': 'Book ' + s[2] + ', ' + DAY_NAMES[d] + ' at ' + s[1] + ' with ' + s[3] }, [
          el('span', { 'class': 't', text: s[1] }), el('span', { 'class': 'n', text: s[2] }), el('span', { 'class': 'w', text: s[3] })
        ]);
        b.addEventListener('click', function () { openBooking(s); });
        col.appendChild(b);
      });
      grid.appendChild(col);
    });
    box.appendChild(legend);
    box.appendChild(grid);
  }
  /* on narrow screens the week scrolls sideways, so start it on today */
  function alignWeeks() {
    $$('.week-grid').forEach(function (grid) {
      var t = $('.day.today', grid);
      if (t && grid.scrollWidth > grid.clientWidth) grid.scrollLeft = t.offsetLeft - grid.offsetLeft;
    });
  }
  function renderClassList() {
    var box = $('#classlist');
    Object.keys(DATA.classes).forEach(function (name) {
      var days = DAYS.filter(function (d) { return DATA.week.some(function (s) { return s[0] === d && s[2] === name; }); });
      box.appendChild(el('article', { style: '--c:' + colorOf(name) }, [
        el('h3', { text: name }),
        el('p', { text: DATA.classes[name] }),
        el('p', { 'class': 'small', text: DATA.minutes + ' minutes. Listed on ' + days.join(', ') + '.' })
      ]));
    });
  }

  /* ---------- start here chooser ---------- */
  function initStarter() {
    var opts = $$('.starter-opts [role="radio"]');
    function pick(btn) {
      opts.forEach(function (o) {
        var on = o === btn;
        o.setAttribute('aria-checked', String(on));
        o.tabIndex = on ? 0 : -1;
        $('[data-panel="' + o.getAttribute('data-start') + '"]').hidden = !on;
      });
    }
    opts.forEach(function (o, i) {
      o.addEventListener('click', function () { pick(o); });
      o.addEventListener('keydown', function (e) {
        var step = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? opts.length - 1 : 0;
        if (!step) return;
        e.preventDefault();
        var next = opts[(i + step) % opts.length];
        pick(next); next.focus();
      });
    });
  }

  /* ---------- class booking dialog ---------- */
  var currentSlot = null;
  function openBooking(slot) {
    currentSlot = slot;
    var picked = $('#book-picked');
    picked.textContent = '';
    picked.style.setProperty('--c', colorOf(slot[2]));
    picked.appendChild(el('b', { text: slot[2] }));
    picked.appendChild(document.createTextNode(DAY_NAMES[slot[0]] + ', ' + slot[1] + ' to ' + endTime(slot[1]) + ' with ' + slot[3]));
    $('#book-form').hidden = false;
    $('#book-sent').hidden = true;
    $('#book').showModal();
  }
  function initBooking() {
    var form = $('#book-form');
    $('#bk-first').addEventListener('change', function (e) { $('#bk-code').hidden = !e.target.checked; });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!currentSlot) return;
      var name = form.elements.name.value.trim();
      addEntry('Class booking', name, {
        Email: form.elements.email.value.trim(),
        Class: currentSlot[2],
        When: DAY_NAMES[currentSlot[0]] + ' at ' + currentSlot[1],
        Instructor: currentSlot[3],
        'First class here': form.elements.first.checked ? 'Yes, sent code Class20' : 'No'
      });
      $('#book-sent-text').textContent = name + ', your request for ' + currentSlot[2] + ' on ' + DAY_NAMES[currentSlot[0]] + ' at ' + currentSlot[1] + ' is in the demo inbox. No spot was reserved and no one was charged.';
      form.reset();
      $('#bk-code').hidden = true;
      form.hidden = true;
      var sent = $('#book-sent');
      sent.hidden = false;
      sent.focus();
      renderInbox();
    });
  }

  /* ---------- request forms ---------- */
  function labelFor(field) {
    var lab = field.id && $('label[for="' + field.id + '"]');
    return lab ? lab.textContent.replace(/\(optional\)/, '').trim() : field.name;
  }
  function initForms() {
    $$('form[data-form]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var fields = {};
        $$('input, select, textarea', form).forEach(function (f) {
          if (f.name === 'name') return;
          if (f.type === 'checkbox') { fields[labelFor(f)] = f.checked ? 'Yes' : 'No'; return; }
          if (f.value.trim()) fields[labelFor(f)] = f.value.trim();
        });
        addEntry(form.getAttribute('data-kind'), form.elements.name.value.trim(), fields);
        form.reset();
        form.hidden = true;
        var again = el('button', { 'class': 'textbtn', type: 'button', text: 'Send another' });
        var note = el('div', { 'class': 'sent', tabindex: '-1' }, [
          el('h3', { text: 'Saved to the demo inbox.' }),
          el('p', { text: 'On the live site this goes to the studio and you get a reply by email. Here nothing was sent.' }),
          el('a', { href: '#admin', text: 'See it in the demo staff inbox' }),
          again
        ]);
        again.addEventListener('click', function () { note.remove(); form.hidden = false; });
        form.parentNode.insertBefore(note, form.nextSibling);
        note.focus();
        renderInbox();
      });
    });
  }

  /* ---------- staff inbox ---------- */
  function renderInbox() {
    var list = load(), ul = $('#inbox');
    ul.textContent = '';
    var open = list.filter(function (x) { return !x.done; }).length;
    $('#inbox-count').textContent = list.length ? list.length + (list.length === 1 ? ' request, ' : ' requests, ') + open + ' open' : '';
    $('#inbox-empty').hidden = list.length > 0;
    list.forEach(function (item) {
      var dl = el('dl');
      Object.keys(item.fields).forEach(function (k) {
        dl.appendChild(el('dt', { text: k }));
        dl.appendChild(el('dd', { text: item.fields[k] }));
      });
      dl.appendChild(el('dt', { text: 'Received' }));
      dl.appendChild(el('dd', { text: new Date(item.at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) }));
      var toggle = el('button', { 'class': 'btn ghost sm', type: 'button', text: item.done ? 'Reopen' : 'Mark handled' });
      var del = el('button', { 'class': 'btn ghost sm', type: 'button', text: 'Delete' });
      toggle.addEventListener('click', function () { item.done = !item.done; save(list); renderInbox(); });
      del.addEventListener('click', function () { save(list.filter(function (x) { return x.id !== item.id; })); renderInbox(); });
      ul.appendChild(el('li', { 'class': item.done ? 'done' : '' }, [
        el('div', {}, [
          el('p', { 'class': 'kind', text: (item.example ? 'Example, not real. ' : '') + item.kind + (item.done ? ', handled' : '') }),
          el('h3', { text: item.title }),
          dl
        ]),
        el('div', { 'class': 'acts' }, [toggle, del])
      ]));
    });
  }
  function initInbox() {
    $('#inbox-seed').addEventListener('click', function () {
      addEntry('Message', 'Example client C', { Email: 'example-c@example.com', Subject: 'Parking', Message: 'Is there a place to lock a bike out front?' }, true);
      addEntry('Private session request', 'Example client B', { Email: 'example-b@example.com', Session: 'Intro package, 3 private sessions', 'Days and times that work': 'Weekday mornings before 9' }, true);
      addEntry('Class booking', 'Example client A', { Email: 'example-a@example.com', Class: 'Core Centered', When: 'Monday at 6:30 AM', Instructor: 'Sarah Cohen', 'First class here': 'Yes, sent code Class20' }, true);
      renderInbox();
    });
    $('#inbox-clear').addEventListener('click', function () { save([]); renderInbox(); });
    renderInbox();
  }

  /* ---------- router: plain hash names, so no server rewrites ---------- */
  var views = {}, pendingJump = null, firstRoute = true;
  function currentRoute() {
    var name = window.location.hash.replace(/^#\/?/, '').split(/[/?]/)[0];
    return views[name] ? name : 'home';
  }
  function route() {
    var name = currentRoute();
    Object.keys(views).forEach(function (k) { views[k].hidden = k !== name; });
    $$('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = (name === 'home' ? '' : views[name].getAttribute('data-title') + ' | ') + SITE;
    closeMenu();
    if (name === 'home') renderTicket();
    alignWeeks();
    if (name === 'admin') renderInbox();
    if (pendingJump) { jumpTo(pendingJump); pendingJump = null; }
    else if (!firstRoute) { window.scrollTo(0, 0); $('#main').focus({ preventScroll: true }); }
    firstRoute = false;
  }
  function jumpTo(id) {
    var target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ block: 'start' });
    var first = $('input, select, textarea', target);
    if (first) first.focus({ preventScroll: true });
  }
  function closeMenu() {
    $('#nav').classList.remove('open');
    $('.menu-btn').setAttribute('aria-expanded', 'false');
  }

  /* ---------- dialogs and tabs ---------- */
  function initDialogs() {
    $$('[data-open]').forEach(function (b) {
      b.addEventListener('click', function () { document.getElementById(b.getAttribute('data-open')).showModal(); });
    });
    $$('dialog').forEach(function (d) {
      d.addEventListener('click', function (e) {
        if (e.target === d || e.target.closest('[data-close]')) d.close();
      });
    });
    var tabs = $$('#about [role="tab"]');
    function pick(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { pick(t); });
      t.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        pick(next); next.focus();
      });
    });
  }

  function init() {
    $$('.view').forEach(function (v) { views[v.getAttribute('data-view')] = v; });
    $$('[data-sched-note]').forEach(function (p) { p.textContent = DATA.scheduleNote; });
    $$('[data-week]').forEach(renderWeek);
    renderTicket(); renderClassList(); initStarter();
    initBooking(); initForms(); initInbox(); initDialogs();
    $('.menu-btn').addEventListener('click', function (e) {
      var open = $('#nav').classList.toggle('open');
      e.currentTarget.setAttribute('aria-expanded', String(open));
    });
    $$('[data-jump]').forEach(function (a) {
      a.addEventListener('click', function () {
        var id = a.getAttribute('data-jump');
        if ('#' + currentRoute() === a.getAttribute('href')) window.setTimeout(function () { jumpTo(id); }, 0);
        else pendingJump = id;
      });
    });
    $('.skip').addEventListener('click', function (e) { e.preventDefault(); $('#main').focus(); });
    window.addEventListener('hashchange', route);
    route();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
