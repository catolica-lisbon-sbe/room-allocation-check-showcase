/* Tracinho · play (Automation Studio design system)
   Tracinho lives on the page: asleep under the moon (the theme switch) on the line under the cover. A poke wakes him and he falls;
   awake, the arrow keys walk him and Space jumps (again in the air to keep going up). He stands on the page's grey boxes, filters and headings,
   tilts at corners, glitches on the shuffling title, and goes back to sleep under the moon when he lands on its line (or dozes off after 14 seconds alone).
   Keys are his only while he's awake: asleep, or after Esc, the page keeps its normal keys. With keys: 'always' the arrows and Space are always his
   (the page never scrolls with them; asleep, a key wakes him like a poke), except while typing or on a control that has its own keys. Dark theme or reduced motion: always asleep, never wakes.
   Hidden on phones (under 640px). Self-contained: it adds its own markup and CSS. Same behaviour as Tracinho/playground in the Design System folder.

   Use: load this file (or paste it inline), then call
        TracinhoPlay.start({ platforms: '.card', letters: 'h1, h2', home: '.cover__top', moon: '#theme', floor: '.credit',
                             title: '.cover__name', titleReplay: '.cover__lock', keys: 'always' });   // keys: 'awake' (default) or 'always'
   On/off: pass toggle: a selector for an empty element in the header's button row.
     - An empty div (e.g. class as-lang): the engine builds an Off/On switch in it, his icon then two options, like the EN/PT switch;
       toggleOption is the class for the two options (e.g. 'as-lang__opt') and toggleActive the class of the chosen one (default 'is-on').
     - An empty button (e.g. class as-theme): the engine draws his icon in it and it toggles. Like a theme toggle, the icon shows what a click does: open eyes to bring him in, cool shades to hide him.
   He starts switched off on every visit unless defaultOn: true; switched on, he pops out of the switch, flips, lands on the box below,
   cheers and shows the keys. Off, he is hidden and the page keeps all its keys and clicks. The button lets people choose a playful page
   (Tracinho on) or a focused one (off); its tooltip says so. toggleTitle: function (on) { return '...'; } gives it in the page's language,
   and TracinhoPlay.relabel() redraws it after a language switch. TracinhoPlay.setOn(true|false) and isOn() do the same from code.
   Never write a closing script tag inside this file: pasted inline, it would end the script early. */
(function () {
  'use strict';
  if (window.TracinhoPlay) return;

  var CSS = [
    '#trc-layer { position: absolute; left: 0; top: 0; width: 0; height: 0; z-index: 40; pointer-events: none; }',
    '@media (max-width: 639px) { #trc-layer { display: none; } }',
    '.trc-toggle svg { width: 20px; height: 20px; display: block; overflow: visible; }',
    '.trc-toggle .trc-switch__icon { display: inline-flex; align-items: center; padding: 0 4px 0 6px; }',   /* the switch: his icon, then Off and On */
    '.trc-toggle.trc-launch svg { animation: trc-launch .5s cubic-bezier(.34,1.56,.64,1); }',   /* switched on: the icon squashes and springs, as if it launched him */
    '@keyframes trc-launch { 0% { transform: none; } 25% { transform: scale(1.25, .6) translateY(3px); } 60% { transform: scale(.85, 1.25) translateY(-3px); } 100% { transform: none; } }',
    '@media (prefers-reduced-motion: reduce) { .trc-toggle.trc-launch svg { animation: none; } }',   /* the on/off button: icon only; the tool gives it its own button look */
    '@media (max-width: 639px) { .trc-toggle { display: none !important; } }',   /* no Tracinho on phones, so no switch either */
    '#trc-layer [hidden] { display: none; }',
    '#trc-layer .trc-actor { position: absolute; left: 0; top: 0; width: 44px; height: 42.2px; will-change: transform; pointer-events: none; visibility: hidden; }',
    '#trc-layer .trc-actor svg { display: block; width: 44px; height: 42.2px; overflow: visible; transform-origin: 50% 99%; }',
    '#trc-layer .as-trc { --trc-body: #0061FF; --trc-ink: #131313; }',
    ':root[data-theme="dark"] #trc-layer .as-trc { --trc-ink: #ededec; }',
    '@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) #trc-layer .as-trc { --trc-ink: #ededec; } }',
    '#trc-layer .as-trc__body { fill: var(--trc-body); }',
    '#trc-layer .as-trc__ink { fill: none; stroke: var(--trc-ink); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }',
    '#trc-layer .as-trc__ink .as-trc__dot { fill: var(--trc-ink); stroke: none; }',
    '#trc-layer .as-trc__ink .as-trc__outline { stroke-width: 2.4; }',
    '#trc-layer .as-trc__pop, #trc-layer .trc-dust, #trc-layer .trc-zz { transform-box: fill-box; }',
    '#trc-layer .as-trc__pop { opacity: 0; transform-origin: bottom center; }',
    '#trc-layer .as-trc__pop.is-on { animation: trc-strokes .9s ease-out; }',
    '#trc-layer .trc-dust path { opacity: 0; }',
    '#trc-layer .trc-dust.is-on path { animation: trc-dust .8s ease-out; }',
    '#trc-layer .trc-lines path { opacity: 0; transition: opacity .12s; }',
    '#trc-layer .trc-lines.is-on path { opacity: 1; }',
    '#trc-layer .trc-zz { opacity: 0; transition: opacity .4s; }',
    '#trc-layer .trc-zz.is-on { opacity: 1; animation: trc-zz 2.4s ease-in-out infinite; }',
    '#trc-layer .trc-talk { display: none; } #trc-layer .trc-talk.is-on { display: inline; }',
    '#trc-layer .trc-talk .trc-cap { stroke-width: 1.3; } #trc-layer .trc-talk .trc-glyph { stroke-width: 1.7; }',   /* the keys he says: keycaps */
    '.trc-dragging, .trc-dragging * { user-select: none !important; cursor: grabbing !important; }',
    '@keyframes trc-strokes { 0% { opacity: 0; transform: scale(.3); } 12% { opacity: 1; transform: scale(1.15); } 30% { opacity: 1; transform: none; } 78% { opacity: 1; transform: translate(0, -2px); } 100% { opacity: 0; transform: translate(0, -3px); } }',
    '@keyframes trc-dust { 0% { opacity: 1; transform: none; } 70% { opacity: 1; transform: translateX(var(--dx)); } 100% { opacity: 0; transform: translateX(var(--dx)) scale(.7); } }',
    '@keyframes trc-zz { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(2px, -3px); } }'
  ].join('\n');

  var MARKUP =
    '<div class="trc-actor" data-trc="actor">' +
      '<svg xmlns="http://www.w3.org/2000/svg" class="as-trc" viewBox="8 -10 48 46" aria-hidden="true" focusable="false">' +
        '<defs>' +
          '<filter id="trc-f-end" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter>' +
          '<filter id="trc-f-endb" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="1" seed="5"/><feDisplacementMap in="SourceGraphic" scale="4.5"/></filter>' +
        '</defs>' +
        '<g filter="url(#trc-f-end)">' +
          '<rect class="as-trc__body" x="13.6" y="17.6" width="39.6" height="14.4" filter="url(#trc-f-endb)"/>' +
          '<g class="as-trc__ink">' +
            '<rect class="as-trc__outline" x="11" y="15" width="40" height="14.8"/>' +
            '<g data-trc="look"><g data-trc="face"></g></g>' +
            '<path class="as-trc__pop" data-trc="popR" d="M52.5 13.5l3.5-4M54.5 16.5l4.5-1.5"/>' +
            '<path class="as-trc__pop" data-trc="popL" d="M9.5 13.5l-3.5-4M7.5 16.5l-4.5-1.5"/>' +
            '<path class="as-trc__pop" data-trc="popT" d="M26 9l-1-4M36 9l1-4"/>' +
            '<g class="trc-dust" data-trc="dust"><path style="--dx:-6px" d="M14 35.6h-5"/><path style="--dx:6px" d="M48 35.6h5"/></g>' +
            '<g class="trc-lines" data-trc="linesL"><path d="M7.5 20h-5M7.5 26.5h-4"/></g>' +
            '<g class="trc-lines" data-trc="linesR"><path d="M54.5 20h5M54.5 26.5h4"/></g>' +
            '<g class="trc-lines" data-trc="linesUp"><path d="M26 10.5V6M36 10.5V6"/></g>' +
            '<g class="trc-lines" data-trc="linesDown"><path d="M26 35v4.5M36 35v4.5"/></g>' +
            '<g class="trc-talk" data-trc="talk"><path d="M43.5 14l4-4.5"/><g transform="translate(55 6) scale(1.5) translate(-50 -11)"><rect class="trc-cap" x="64" y="-14" width="11" height="11" rx="2"/><path class="trc-glyph" d="M66.7 -7.1l2.8-2.8 2.8 2.8"/><rect class="trc-cap" x="50" y="0" width="11" height="11" rx="2"/><path class="trc-glyph" d="M56.9 2.7l-2.8 2.8 2.8 2.8"/><rect class="trc-cap" x="64" y="0" width="11" height="11" rx="2"/><path class="trc-glyph" d="M66.7 4.1l2.8 2.8 2.8-2.8"/><rect class="trc-cap" x="78" y="0" width="11" height="11" rx="2"/><path class="trc-glyph" d="M82.1 2.7l2.8 2.8-2.8 2.8"/><rect class="trc-cap" x="95" y="0" width="20" height="11" rx="2"/><path class="trc-glyph" d="M100 4.2v2.6h10v-2.6"/></g></g>' +
            '<g class="trc-zz" data-trc="zz"><path d="M52 8h4l-4 4h4M58 1h3l-3 3h3"/></g>' +
          '</g>' +
        '</g>' +
      '</svg>' +
    '</div>';

  function start(cfg) {
    cfg = cfg || {};
    if (document.getElementById('trc-layer')) return;
    var st = document.createElement('style'); st.id = 'trc-play-css'; st.textContent = CSS; document.head.appendChild(st);
    var layer = document.createElement('div'); layer.id = 'trc-layer'; layer.setAttribute('aria-hidden', 'true'); layer.innerHTML = MARKUP;
    document.body.appendChild(layer);
    var q = function (n) { return layer.querySelector('[data-trc="' + n + '"]'); };
    /* On/off: a switch (cfg.toggle) hides him and gives the keys and clicks back to the page. */
    var on = !cfg.toggle || cfg.defaultOn === true;   /* with a switch he starts off on every visit and only appears once someone switches him on */
    var ICON_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6.5" width="18" height="11" rx="1.6"/><path fill="currentColor" fill-rule="evenodd" stroke="none" d="M4.6 9.2H11.4L10.8 12.9Q10.6 14.2 9.3 14.2H7Q5.6 14.2 5.3 12.9ZM12.6 9.2H19.4L18.7 12.9Q18.4 14.2 17 14.2H14.7Q13.4 14.2 13.2 12.9ZM6.6 12.2L8.6 10.4V11.3L6.6 13.1ZM14.6 12.2L16.6 10.4V11.3L14.6 13.1Z"/><path d="M4 9.3H20" stroke-width="1.4"/></svg>';   /* on: cool shades - click to hide him (like the moon, the icon shows what a click does) */
    var ICON_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6.5" width="18" height="11" rx="1.6"/><circle cx="9.3" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="14.7" cy="12" r="2" fill="currentColor" stroke="none"/></svg>';   /* off: eyes open, the action - click to wake him */
    function paintToggles() {
      if (!cfg.toggle) return;
      var act = cfg.toggleActive || 'is-on';
      Array.prototype.forEach.call(document.querySelectorAll(cfg.toggle), function (b) {
        b.classList.add('trc-toggle');
        if (b.tagName !== 'BUTTON') {   /* the Off/On switch */
          if (!b.querySelector('[data-trc-set]')) {
            var oc = cfg.toggleOption ? ' class="' + cfg.toggleOption + '"' : '';
            b.setAttribute('role', 'group'); b.setAttribute('aria-label', 'Tracinho');
            b.innerHTML = '<span class="trc-switch__icon" title="Tracinho"></span>' +
              '<button type="button"' + oc + ' data-trc-set="off" title="Tracinho off">OFF</button>' +
              '<button type="button"' + oc + ' data-trc-set="on" title="Tracinho on">ON</button>';
          }
          b.querySelector('.trc-switch__icon').innerHTML = on ? ICON_ON : ICON_OFF;
          Array.prototype.forEach.call(b.querySelectorAll('[data-trc-set]'), function (o) {
            var mine = (o.getAttribute('data-trc-set') === 'on') === on;
            o.classList.toggle(act, mine); o.setAttribute('aria-pressed', mine ? 'true' : 'false');
          });
          return;
        }
        b.innerHTML = on ? ICON_ON : ICON_OFF;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.setAttribute('aria-label', 'Tracinho');
        b.title = cfg.toggleTitle ? cfg.toggleTitle(on) : (on ? 'Hide Tracinho' : 'Bring Tracinho in');   /* the button chooses between a playful and a focused page */
      });
    }
    var sel = function (s) { return s ? document.querySelector(s) : null; };
    var hasClass = function (el, s) { return !!(s && el && el.matches && el.matches(s)); };

    var actor = q('actor'), svg = actor.querySelector('svg');
    var look = q('look'), faceEl = q('face'), hint = q('talk');
    var popR = q('popR'), popL = q('popL'), popT = q('popT'), dust = q('dust'), zz = q('zz'), linesL = q('linesL'), linesR = q('linesR'), linesUp = q('linesUp'), linesDown = q('linesDown');
    var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    var hintT = 0, hintWait = 0, hinted = false;   /* what he says after his first fall: the arrow keys (an inverted T) and the space bar, until you press one */

    /* Sizes: 48 drawing units at 44px wide; no legs, so he sits on the bottom of his body. */
    var U = 44 / 48, BODY_L = (11 - 8) * U, BODY_W = 40 * U, FEET = (32.2 + 10) * U;
    var EDGE = 2;   /* he goes right up to the page's sides, never off them */
    var T = { g: 1900, jump: 800, speed: 230 };
    var keys = {}, lastKey = 0;
    var me = { x: 0, y: 0, vx: 0, vy: 0, ground: null, face: 1, coyote: 0, buffer: 0, flips: 0, spin: 0, holdJump: false,
               squash: 0, squashV: 0, lean: 0, step: 0, fallFrom: 0, idle: 0, blinkT: 2.5, blink: 0, lookT: 0, lookX: 0, lookY: 0, asleep: false,
               temp: '', tempT: 0, backT: 0, walkT: 0, stillT: 0, walkedOff: false, scared: false, tickles: [], rot: 0, shown: '', ready: false };
    var mouse = null, spots = [], visited = new Set(), W = 0, FLOOR = 0;

    /* ---------- The page as a level ---------- */
    function measure() {
      var sx = window.scrollX, sy = window.scrollY;
      W = document.documentElement.clientWidth;
      var floor = sel(cfg.floor);
      FLOOR = floor ? floor.getBoundingClientRect().top + sy : document.documentElement.scrollHeight;
      var old = me.ground && me.ground !== 'floor' ? me.ground.el : null;
      spots = [];
      var add = function (s, letters) {
        if (!s) return;
        Array.prototype.forEach.call(document.querySelectorAll(s), function (el) {
          if (!el.offsetParent) return;
          if (letters) {   /* headings: right on top of the letters, line by line, only as wide as the words */
            var rg = document.createRange(); rg.selectNodeContents(el);
            var lines = [];
            Array.prototype.forEach.call(rg.getClientRects(), function (r) {
              if (r.width < 2) return;
              var l = lines.filter(function (o) { return Math.abs(o.t - r.top) < 4; })[0];
              if (l) { l.l = Math.min(l.l, r.left); l.r = Math.max(l.r, r.right); l.b = Math.max(l.b, r.bottom); }
              else lines.push({ t: r.top, l: r.left, r: r.right, b: r.bottom });
            });
            lines.forEach(function (o) { spots.push({ el: el, left: o.l + sx, right: o.r + sx, top: o.t + (o.b - o.t) * .24 + sy, bottom: o.b + sy }); });
            return;
          }
          var r = el.getBoundingClientRect();
          spots.push({ el: el, left: r.left + sx, right: r.right + sx, top: r.top + sy, bottom: r.bottom + sy });
        });
      };
      add(cfg.platforms, false); add(cfg.letters, true);
      spots = spots.filter(function (o) { return o.right - o.left > 40; });
      if (cfg.home) Array.prototype.forEach.call(document.querySelectorAll(cfg.home), function (el) {   /* his home line: the bottom edge of the cover */
        if (!el.offsetParent) return;
        var r = el.getBoundingClientRect();
        spots.push({ el: el, left: r.left + sx, right: r.right + sx, top: r.bottom + sy, bottom: r.bottom + sy + 1, line: true });
      });
      if (me.atMoon && me.ground && me.ground !== 'floor') { var gl = spots.filter(function (o) { return o.el === me.ground.el; })[0]; if (gl) { me.ground = gl; underMoon(); } }
      if (me.ground === 'floor') me.y = FLOOR;
      else if (old) {
        var now = spots.filter(function (o) { return o.el === old; }).sort(function (a, b) { return Math.abs(a.top - me.y) - Math.abs(b.top - me.y); })[0];
        if (now) { me.ground = now; me.y = now.top; } else { me.ground = null; me.fallFrom = me.y; }
      }
    }
    var homeLine = function () { return spots.filter(function (o) { return o.line; })[0]; };
    var moonX = function () { var m = sel(cfg.moon), r = m && m.getBoundingClientRect(); return r && r.width ? r.left + window.scrollX + r.width / 2 - BODY_W / 2 : null; };

    /* ---------- Faces: awake, asleep and the fifteen approved drafts, plus the yawn ---------- */
    var D = function (lx, ly, rx, ry, r, r2) { r = r || 2.7; r2 = r2 || r; return '<circle class="as-trc__dot" cx="' + lx + '" cy="' + ly + '" r="' + r + '"/><circle class="as-trc__dot" cx="' + rx + '" cy="' + ry + '" r="' + r2 + '"/>'; };
    var P = function (d, cls) { return '<path ' + (cls ? 'class="' + cls + '" ' : '') + 'd="' + d + '"/>'; };
    var HAPPY = P('M25.2 22.8q2.4-3.2 4.8 0M35 22.8q2.4-3.2 4.8 0');
    var FACES = {
      awake: { svg: D(27.6, 21.8, 37.4, 21.8), follow: true },
      asleep: { svg: P('M24.8 21.6q2.8 1.8 5.6 0M34.6 21.6q2.8 1.8 5.6 0'), sq: .04 },
      blink: { svg: P('M25 21.8h5.2M34.8 21.8h5.2') },
      back: { svg: D(27.6, 21.8, 37.4, 21.8), follow: true },
      up: { svg: D(28.4, 19.6, 38.2, 19.6) },
      down: { svg: D(28.6, 24, 38.4, 24) },
      surprised: { svg: D(27.6, 21.4, 37.4, 21.4, 3.5), sq: -.06 },
      happy: { svg: HAPPY },
      cheering: { svg: HAPPY, sq: -.07 },
      effort: { svg: P('M25.4 19.8l3.4 2-3.4 2M39.6 19.8l-3.4 2 3.4 2'), sq: .08 },
      wink: { svg: '<circle class="as-trc__dot" cx="27.6" cy="21.8" r="2.7"/>' + P('M34.8 22.4q2.6-2.4 5.2 0') },
      curious: { svg: D(28.2, 21.6, 38, 21.6, 2.4, 3.2), rot: -7, follow: true },
      focused: { svg: D(29.4, 22.6, 35.6, 22.6, 2.3) },
      yawn: { svg: P('M24.6 18.4l5.4 1.3M40.4 18.4l-5.4 1.3') + '<ellipse class="as-trc__dot" cx="32.5" cy="24.9" rx="2.9" ry="3.7"/>', sq: -.16 },   /* his only mouth: an open one, while he yawns */
      tired: { svg: P('M24.9 21.4a2.7 2.7 0 0 0 5.4 0ZM34.7 21.4a2.7 2.7 0 0 0 5.4 0Z', 'as-trc__dot') + P('M24.6 21.4h6M34.4 21.4h6') },
      sad: { svg: D(26.4, 23.6, 38.6, 23.6, 2.4), sq: .07 },
      dizzy: { svg: P('M27.6 21.8m-2.6 0a2.6 2.6 0 1 0 5.2 0a1.6 1.6 0 1 0-3.2 0M37.4 21.8m-2.6 0a2.6 2.6 0 1 0 5.2 0a1.6 1.6 0 1 0-3.2 0'), rot: 5 },
      shy: { svg: D(26.8, 23.4, 36.6, 23.4, 2.4) + P('M22.6 26.8l1.2-1.4M24.6 26.8l1.2-1.4M39.8 26.8l1.2-1.4M41.8 26.8l1.2-1.4') }
    };
    var DOTS = { awake: 1, back: 1, up: 1, down: 1, curious: 1, focused: 1 };
    function feel(name, secs) { me.temp = name; me.tempT = secs; }
    function flash(el) { el.classList.remove('is-on'); void el.getBoundingClientRect(); el.classList.add('is-on'); }
    function sleep() { me.asleep = true; me.idle = 14; zz.classList.add('is-on'); keys = {}; me.holdJump = false; }

    function pickFace(dir) {
      if (me.held) return 'surprised';
      if (me.asleep) return 'asleep';
      if (me.goMoon) return 'tired';
      if (me.tempT > 0) return me.temp;
      if (!me.ground) {
        if (me.vy < 0 && me.holdJump) return 'effort';
        if (me.vy > 250 && me.y - me.fallFrom > 120) { if (!me.scared) { me.scared = true; flash(popT); } return 'surprised'; }
        return 'awake';
      }
      if (dir && ((dir < 0 && me.x <= EDGE) || (dir > 0 && me.x >= W - BODY_W - EDGE))) return 'effort';
      if (me.backT > 0) return 'back';
      if (me.idle > 9) return 'tired';
      if (me.ground !== 'floor' && !me.ground.line) {
        var b = me.ground, edge = me.face > 0 ? b.right - (me.x + BODY_W) : me.x - b.left;
        if (keys.down || (edge < 12 && Math.abs(me.vx) < 40)) return 'down';
      }
      if (me.stillT > 1.2) {
        for (var i = 0; i < spots.length; i++) {
          var o = spots[i], above = me.y - FEET - o.bottom;
          if (o !== me.ground && above > 0 && above < 170 && me.x + BODY_W > o.left && me.x < o.right) return 'up';
        }
      }
      if (mouse && Math.hypot(mouse.x - (me.x + BODY_W / 2), mouse.y - (me.y - 20)) < 110 && Math.abs(me.vx) < 20) return 'curious';
      if (me.walkT > 2.5) return 'focused';
      return 'awake';
    }

    function face(dt, dir) {
      me.tempT = Math.max(0, me.tempT - dt); me.backT = Math.max(0, me.backT - dt); me.shakeT = Math.max(0, (me.shakeT || 0) - dt);
      if (me.ground && me.ground !== 'floor' && hasClass(me.ground.el, cfg.title) && Math.abs(me.vx) > 40) { me.titleWalk = (me.titleWalk || 0) + Math.abs(me.vx) * dt; if (me.titleWalk > 150) glitch(); }
      var name = pickFace(dir);
      me.blinkT -= dt;
      if (me.blinkT <= 0) { me.blink = .14; me.blinkT = 2 + Math.random() * 3.5; if (Math.random() < .2) me.blinkT = .3; }
      me.blink = Math.max(0, me.blink - dt);
      var drawn = me.blink > 0 && DOTS[name] ? 'blink' : name;
      if (drawn !== me.shown) { faceEl.innerHTML = FACES[drawn].svg; me.shown = drawn; }
      var f = FACES[name];
      me.rot += ((f.rot || 0) - me.rot) * Math.min(1, dt * 10);
      var tx = 0, ty = 0;
      if (name === 'back') tx = -me.face * 2.4;
      else if (me.lookT > 0) { me.lookT -= dt; var k = me.lookT; tx = k > 1.2 ? -3 : k > .5 ? 3 : 0; ty = -1; }
      else if (f.follow) {
        tx = me.face * 2.2;
        if (mouse) {
          var dx = mouse.x - (me.x + BODY_W / 2), dy = mouse.y - (me.y - 20), d = Math.hypot(dx, dy) || 1;
          if (d < 420) { tx = 3.4 * dx / d; ty = 1.6 * dy / d; }
        }
      }
      me.lookX += (tx - me.lookX) * Math.min(1, dt * 12); me.lookY += (ty - me.lookY) * Math.min(1, dt * 12);
      look.setAttribute('transform', 'translate(' + me.lookX.toFixed(2) + ' ' + me.lookY.toFixed(2) + ')');
      return f.sq || 0;
    }

    /* ---------- Motion ---------- */
    function jump() {
      if (me.ground || me.coyote > 0) {
        me.vy = -T.jump; me.ground = null; me.coyote = 0; me.flips = 0; me.holdJump = true; me.fallFrom = me.y; me.walkedOff = false; me.tempT = 0;
        me.squash = -.28; me.squashV = 0; wake();
      } else {   /* Space again in the air: another push up, so he can always climb back; the first one is a flip */
        me.vy = -T.jump * .85; me.holdJump = true; me.fallFrom = me.y; wake();
        if (me.flips < 1) { me.flips = 1; me.spin = 360 * me.face; flash(popT); }
      }
    }
    function land(impact, spot) {
      var flipped = me.flips > 0, drop = me.y - me.fallFrom, walkedOff = me.walkedOff;
      me.vy = 0; me.ground = spot || 'floor'; me.dropped = null; me.landT = performance.now(); me.spin = 0; me.flips = 0; me.scared = false; me.walkedOff = false;
      var hard = Math.min(1, impact / 1500);
      me.squash = .12 + .3 * hard; me.squashV = 0;
      var onTitle = spot && hasClass(spot.el, cfg.title), cheer = onTitle && !visited.has(spot.el);
      if (hard > .45 && !cheer) flash(dust);
      if (spot && !visited.has(spot.el)) {
        visited.add(spot.el);
        if (cheer) setTimeout(function () { flash(popT); feel('cheering', 2.2); }, 950); else feel('happy', 1.3);
      } else if (flipped) feel('dizzy', 1.3);
      else if (!spot && walkedOff && drop > 100) feel('sad', 1.6);
      if (me.buffer > 0) { me.buffer = 0; jump(); }
      if (!hinted && me.wokeFall) { hinted = true; hintWait = 1.8; }
      me.wokeFall = false;
      if (onTitle) glitch();
      if (me.arriving) { me.arriving = false; flash(dust); setTimeout(function () { flash(popT); feel('cheering', 1.8); }, 260); return; }   /* he has just arrived: a cheer, then he plays */
      if (spot && spot.line) { me.goMoon = true; me.tempT = 0; }   /* back on his line: he walks, tired, to the moon and goes to sleep */
    }
    /* On the shuffling title: its letters shuffle again and he glitches, cut into three strips that slide and flicker, then he shakes it off. */
    function glitch() {
      var now = performance.now();
      if (now - (me.glitchAt || 0) < 1400 || me.night) return;
      me.glitchAt = now; me.titleWalk = 0;
      var rep = sel(cfg.titleReplay); if (rep) rep.dispatchEvent(new Event('mouseenter'));
      var cuts = ['inset(0 0 33% 0)', 'inset(67% 0 24% 0)', 'inset(76% 0 0 0)'], amp = [5, 8, 5];
      svg.style.visibility = 'hidden';
      var strips = cuts.map(function (c, i) {
        var k = svg.cloneNode(true);
        k.style.position = 'absolute'; k.style.left = '0'; k.style.top = '0'; k.style.clipPath = c; k.style.visibility = 'visible';
        actor.appendChild(k);
        var frames = []; for (var j = 0; j <= 12; j++) frames.push({ translate: (j === 0 || j === 12 ? 0 : ((Math.random() - .5) * amp[i] * 2).toFixed(1)) + 'px 0' });
        k.animate(frames, { duration: 900, easing: 'steps(12)' });
        return k;
      });
      feel('surprised', .9);
      setTimeout(function () { strips.forEach(function (k) { k.remove(); }); svg.style.visibility = ''; me.shakeT = .5; }, 900);
    }
    function bounce(side) {   /* hitting a side of the page fast: he bounces back off it with two dashes at the wall */
      if (Math.abs(me.vx) > T.speed * .4) {
        me.vx = -side * Math.max(Math.abs(me.vx) * .6, 140); me.squash = -.18; me.squashV = 0; me.backT = .8;
        if (me.ground) { me.vy = -260; me.ground = null; me.fallFrom = me.y; me.walkedOff = false; }
        flash(side < 0 ? popL : popR);
      } else me.vx = 0;
    }
    function underMoon() {
      var tag = me.ground; if (!tag || !tag.line) return;
      var mx = moonX(); me.x = mx != null ? mx : tag.right - BODY_W - 24;
      me.x = Math.max(tag.left, Math.min(tag.right - BODY_W, me.x)); me.y = tag.top;
    }
    function wake() { me.atMoon = false; me.idle = 0; if (me.asleep) { me.asleep = false; zz.classList.remove('is-on'); me.squash = -.2; } }

    /* Dark theme or reduced motion: asleep under the moon, and nothing wakes him. */
    function night() {
      if (reduceMQ.matches) return true;
      var t = document.documentElement.dataset.theme; return t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    function step(dt) {
      var n = night();
      if (n !== !!me.night) { me.night = n; grab = null; me.held = false; me.goMoon = false; me.sleepIn = 0; me.tempT = 0; keys = {}; document.documentElement.classList.remove('trc-dragging'); place(); }
      var dir = me.held ? 0 : (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      if (dir) { me.face = dir; wake(); }
      if (me.goMoon) {
        if (dir || me.held || !me.ground || !me.ground.line) me.goMoon = false;
        else {
          var mx = moonX(), gx = (mx != null ? mx : me.ground.right - BODY_W - 24) - me.x;
          if (Math.abs(gx) < 3) { me.goMoon = false; me.vx = 0; underMoon(); me.atMoon = true; me.sleepIn = 1.6; feel('yawn', 1.6); }
          else { dir = gx > 0 ? 1 : -1; me.face = dir; }
        }
      }
      if (me.sleepIn > 0) {
        if (dir || me.held || !me.ground) { me.sleepIn = 0; me.tempT = 0; }
        else if ((me.sleepIn -= dt) <= 0) sleep();
      }
      if (me.held) { me.ground = null; me.vx = 0; me.vy = 0; me.fallFrom = me.y; me.coyote = 0; }
      var target = dir * T.speed * (me.goMoon ? .3 : 1), acc = me.ground ? 14 : 6;
      me.vx += (target - me.vx) * Math.min(1, dt * acc);
      if (!me.held) me.x += me.vx * dt;
      if (me.x < EDGE) { me.x = EDGE; bounce(-1); }
      if (me.x > W - BODY_W - EDGE) { me.x = W - BODY_W - EDGE; bounce(1); }

      if (me.ground && me.ground !== 'floor') {
        var b = me.ground;
        if (me.x + BODY_W < b.left + 5 || me.x > b.right - 5 || keys.down) { me.ground = null; me.coyote = keys.down ? 0 : .09; me.fallFrom = me.y; me.walkedOff = true; if (keys.down) { me.y += 2; me.dropped = b.el; } }
      }
      if (!me.ground && !me.held) {
        me.coyote = Math.max(0, me.coyote - dt); me.buffer = Math.max(0, me.buffer - dt);
        var g = T.g * (me.vy < 0 && !me.holdJump ? 2.4 : 1), prevY = me.y;
        me.vy = Math.min(me.vy + g * dt, 1800);
        me.y += me.vy * dt;
        if (me.vy > 0) {
          for (var i = 0; i < spots.length; i++) {
            var o = spots[i];
            if (o.el !== me.dropped && prevY <= o.top + 1 && me.y >= o.top && me.x + BODY_W > o.left + 5 && me.x < o.right - 5 && !keys.downHeld) { var v = me.vy; me.y = o.top; land(v, o); break; }
          }
          if (!me.ground && me.y >= FLOOR) { var v2 = me.vy; me.y = FLOOR; land(v2, null); }
        }
        if (!me.ground && me.vy > -220) {   /* just short of a ledge at the top of a jump: he scrambles up onto it */
          for (var j = 0; j < spots.length; j++) {
            var qq = spots[j];
            if (qq.el !== me.dropped && me.y > qq.top && me.y - qq.top < 22 && me.x + BODY_W > qq.left + 5 && me.x < qq.right - 5 && !keys.downHeld) { me.y = qq.top; land(0, qq); me.squash = -.15; break; }
          }
        }
        if (me.y < FEET) { me.y = FEET; me.vy = Math.max(me.vy, 0); }
      }
      if (!me.ground && me.vy < 0) me.fallFrom = me.y;
      keys.downHeld = keys.down && !me.ground;

      var pose = face(dt, dir);
      var rest = (me.ground ? 0 : Math.max(-.22, Math.min(.12, me.vy / -3200))) + pose;
      me.squashV += (-(me.squash - rest) * 380 - me.squashV * 16) * dt;
      me.squash += me.squashV * dt;
      if (me.spin) { var sp = 900 * dt * Math.sign(me.spin); me.spin = Math.abs(me.spin) <= Math.abs(sp) ? 0 : me.spin - sp; }
      me.lean += ((me.ground ? -me.vx / T.speed * 6 : me.vx / T.speed * 4) - me.lean) * Math.min(1, dt * 10);

      var moving = me.ground && Math.abs(me.vx) > 20;
      if (moving) me.step += dt * (6 + Math.abs(me.vx) / 25);
      var still = me.ground && !dir && Math.abs(me.vx) < 5;
      me.idle = still ? me.idle + dt : 0;
      me.stillT = still ? me.stillT + dt : 0;
      me.walkT = moving ? me.walkT + dt : Math.max(0, me.walkT - dt * 3);
      if (me.idle > 6 && me.idle - dt <= 6) me.lookT = 1.8;
      if (me.idle > 14 && !me.asleep) sleep();   /* left alone: he dozes off where he is, and gives the keys back */
      var breathe = me.asleep ? Math.sin(performance.now() / 700) * .05 : 0;

      var fast = Math.abs(me.vx) > T.speed * .85;
      linesL.classList.toggle('is-on', fast && me.vx > 0); linesR.classList.toggle('is-on', fast && me.vx < 0);
      linesDown.classList.toggle('is-on', !me.ground && me.vy < -450 && !me.spin);
      linesUp.classList.toggle('is-on', !me.ground && me.vy > 550 && !me.spin);

      var s = me.squash + breathe, sx = 1 + s, sy = 1 - s;
      var bob = moving ? -Math.abs(Math.sin(me.step)) * 2.5 : 0;
      /* the keys he says stay until you press one; awake for 5s with no key, he says them again, but only until you have used the keys once; never while he sleeps or is held */
      if (me.asleep || me.held) { if (hintT > 0) { hintT = 0; hint.classList.remove('is-on'); } me.noKey = 0; }
      else if (hinted && !me.usedKeys && hintT <= 0 && hintWait <= 0 && (me.noKey = (me.noKey || 0) + dt) > 5) { me.noKey = 0; hintT = 1; hint.classList.add('is-on'); }
      if (hintWait > 0 && (hintWait -= dt) <= 0) { hintT = 1; hint.classList.add('is-on'); }
      if (hintT > 0) {
        var left = me.x + BODY_W + 105 * U > W;   /* the arrow keys and space reach 50 units past his body */
        if (left !== hint.isLeft) { hint.isLeft = left; if (left) hint.setAttribute('transform', 'translate(62 0) scale(-1 1)'); else hint.removeAttribute('transform'); }
      }
      actor.style.transform = 'translate(' + (me.x - BODY_L).toFixed(1) + 'px,' + (me.y - FEET + bob).toFixed(1) + 'px)';
      var over = 0, pivot = 0;   /* hanging over a ledge's corner: he tilts over the edge and teeters */
      if (me.ground && me.ground !== 'floor' && !me.ground.line && !me.held) {
        var gb = me.ground, oR = me.x + BODY_W - gb.right, oL = gb.left - me.x;
        if (oR > 2) { over = Math.min(1, oR / (BODY_W * .5)); pivot = gb.right; }
        else if (oL > 2) { over = -Math.min(1, oL / (BODY_W * .5)); pivot = gb.left; }
      }
      var tiltTo = over * 16 * (1 + .12 * Math.sin(performance.now() / 160));
      me.tilt = (me.tilt || 0) + (tiltTo - (me.tilt || 0)) * Math.min(1, dt * 12);
      if (pivot) me.pivot = pivot;
      var shake = me.shakeT > 0 ? Math.sin(performance.now() / 26) * 5 * (me.shakeT / .5) : 0;
      svg.style.transform = 'rotate(' + (me.lean + me.spin + me.rot + shake + me.tilt).toFixed(1) + 'deg) scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')';
      svg.style.transformOrigin = me.spin ? '50% 60%' : Math.abs(me.tilt) > .3 && me.pivot ? ((me.pivot - (me.x - BODY_L)) / 44 * 100).toFixed(1) + '% 99%' : '50% 99%';

      /* While you play, the page scrolls to keep him in view (not while you drag him, nor while he sleeps). */
      if (!me.held && !me.asleep && (performance.now() - lastKey < 2500 || !me.ground)) {
        var vy = me.y - window.scrollY, top = 140, bottom = window.innerHeight - 130;
        var d = vy < top ? vy - top : vy > bottom ? vy - bottom : 0;
        if (d) window.scrollTo({ top: window.scrollY + d * Math.min(1, dt * 8), behavior: 'instant' });
      }
    }

    var last = 0;
    function frame(now) {
      var dt = Math.min(.033, (now - (last || now)) / 1000); last = now;
      if (me.ready && on) step(dt);
      requestAnimationFrame(frame);
    }

    function setOn(v) {
      on = !!v;
      layer.style.display = on ? '' : 'none';
      keys = {}; me.holdJump = false; grab = null; me.held = false;
      hintT = 0; hintWait = 0; hint.classList.remove('is-on');
      document.documentElement.classList.remove('trc-dragging');
      paintToggles();
      if (on && me.ready) { if (me.night || reduceMQ.matches) place(); else arrive(); }   /* dark or reduced motion: asleep under the moon */
    }
    /* Switched on: he pops out of the button, flips through the air, lands on the first box below, cheers and says how to play. */
    function arrive() {
      measure();
      var b = cfg.toggle && document.querySelector(cfg.toggle), r = b && (b.querySelector('[data-trc-set="on"]') || b).getBoundingClientRect();
      if (!r || !r.width) { place(); return; }
      if (b) { b.classList.remove('trc-launch'); void b.getBoundingClientRect(); b.classList.add('trc-launch'); }
      var mx = moonX();
      me.face = mx != null && mx < r.left + window.scrollX ? -1 : 1;
      me.x = Math.max(EDGE, Math.min(W - BODY_W - EDGE, r.left + window.scrollX + r.width / 2 - BODY_W / 2));
      me.y = r.top + window.scrollY + r.height / 2 + 12;
      wake(); me.ground = null; me.atMoon = false; me.goMoon = false; me.sleepIn = 0; me.idle = 0;
      me.vy = -T.jump * .72; me.vx = 150 * me.face; me.fallFrom = me.y; me.walkedOff = false;
      me.flips = 1; me.spin = 360 * me.face; me.squash = -.35; me.squashV = 0;
      me.arriving = true; me.wokeFall = true; hinted = false;
      var line = homeLine(); me.dropped = line ? line.el : null;   /* he falls past his line, onto the first box below the button */
      me.holdJump = true; setTimeout(function () { me.holdJump = false; }, 320);   /* a full arc: his jump is cut short when nothing holds it */
      feel('surprised', .7); flash(popT);
    }
    api.setOn = setOn; api.isOn = function () { return on; }; api.relabel = paintToggles;   /* relabel: after a language switch, with toggleTitle */
    if (cfg.toggle) document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest(cfg.toggle); if (!b) return;
      if (e.detail > 0) b.blur();   /* clicked with a mouse: let go of focus, or his arrow keys would light up the button's focus ring */
      if (b.tagName === 'BUTTON') { e.preventDefault(); setOn(!on); return; }
      var o = e.target.closest('[data-trc-set]'); if (!o) return;
      e.preventDefault(); var want = o.getAttribute('data-trc-set') === 'on'; if (want !== on) setOn(want);
    });

    function place() {
      measure();
      var tag = homeLine();
      visited.clear(); me.vy = 0; me.vx = 0;
      if (tag) { me.ground = tag; me.atMoon = true; underMoon(); visited.add(tag.el); }
      else { me.ground = 'floor'; me.x = Math.max(EDGE, W * .62 - BODY_W / 2); me.y = FLOOR; }   /* no cover line on this page: he sleeps on the footer line */
      me.fallFrom = me.y; wake(); me.ready = true; actor.style.visibility = 'visible';
      sleep(); me.atMoon = !!tag;
    }

    /* ---------- Input: keys only while he's awake (or always his, with keys: 'always') ---------- */
    var MAP = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowDown: 'down', KeyS: 'down' };
    function busy(e) {   /* typing, or a control that has its own arrow keys: leave the key alone (on a button or link the arrows and Space are still his) */
      var t = e.target; if (!t || !t.closest) return false;
      return !!t.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"], [role="tab"], [role="slider"], [role="listbox"], [role="menu"], dialog[open]');
    }
    function playing() { return me.ready && !me.night && !me.asleep && window.innerWidth >= 640; }
    var OURS = { ArrowLeft: 1, ArrowRight: 1, ArrowDown: 1, ArrowUp: 1, Space: 1 };
    document.addEventListener('keydown', function (e) {
      if (!on) return;   /* switched off: the page keeps all its keys */
      if (cfg.keys === 'always' && OURS[e.code] && me.ready && window.innerWidth >= 640 && !busy(e) && !e.ctrlKey && !e.metaKey && !e.altKey && (me.night || me.asleep)) {
        e.preventDefault();   /* always his: the page doesn't scroll; asleep, a key wakes him like a poke (never in the dark theme) */
        if (!me.night && !e.repeat) tickle();
        return;
      }
      if (!playing() || busy(e) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.code === 'Escape') { me.goMoon = false; me.sleepIn = 0; hintT = 0; hintWait = 0; hint.classList.remove('is-on'); sleep(); return; }   /* Esc: he dozes off on the spot and gives the keys back */
      if (MAP[e.code] || e.code === 'Space' || e.code === 'ArrowUp') { me.noKey = 0; me.usedKeys = true; }   /* once you have used the keys, the 5s reminder stops */
      if ((hintT > 0 || hintWait > 0) && (MAP[e.code] || e.code === 'Space' || e.code === 'ArrowUp')) { hintT = 0; hintWait = 0; hint.classList.remove('is-on'); }
      if (MAP[e.code]) { keys[MAP[e.code]] = true; lastKey = performance.now(); e.preventDefault(); return; }
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); lastKey = performance.now(); if (!e.repeat) jump(); return; }
    });
    document.addEventListener('keyup', function (e) {
      if (MAP[e.code]) keys[MAP[e.code]] = false;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') me.holdJump = false;
    });
    window.addEventListener('blur', function () { keys = {}; me.holdJump = false; });
    function onHim(x, y) { return x > me.x - 8 && x < me.x + BODY_W + 8 && y > me.y - 40 && y < me.y + 8; }
    function tickle() {
      if (me.asleep) {   /* woken by a poke: he starts and falls off his line */
        wake(); flash(popT); me.squash = -.25;
        if (me.ground) { me.dropped = me.ground !== 'floor' ? me.ground.el : null; me.ground = null; me.vy = -260; me.fallFrom = me.y; me.walkedOff = false; me.scared = true; me.wokeFall = true; feel('surprised', .9); }
        return;
      }
      wake(); me.squash = .3; flash(popT);
      if (hinted) { hintT = 0; hint.classList.remove('is-on'); hintWait = 1; }   /* poked again: he says how to play again */
      var now = performance.now(); me.tickles = me.tickles.filter(function (t) { return now - t < 3000; }); me.tickles.push(now);
      if (me.tickles.length >= 3) { feel('shy', 1.8); me.tickles = []; } else feel('wink', 1);
      if (me.ground) { me.vy = -T.jump * .45; me.ground = null; me.fallFrom = me.y; me.holdJump = true; setTimeout(function () { me.holdJump = false; }, 90); }
    }
    /* Drag him: a click without moving is a poke; pick him up and he dangles; let go on his line and he walks to the moon to sleep. */
    var grab = null;
    document.addEventListener('pointerdown', function (e) {
      if (!on || !me.ready || me.night || window.innerWidth < 640 || !onHim(e.pageX, e.pageY)) return;
      e.preventDefault();
      grab = { x: e.pageX, y: e.pageY, dx: me.x - e.pageX, dy: me.y - e.pageY, moved: false };
    });
    document.addEventListener('pointermove', function (e) {
      mouse = { x: e.pageX, y: e.pageY };
      if (!grab) return;
      if (!grab.moved && Math.hypot(e.pageX - grab.x, e.pageY - grab.y) < 6) return;
      if (!grab.moved) { grab.moved = true; wake(); me.held = true; me.dropped = null; document.documentElement.classList.add('trc-dragging'); }
      me.x = Math.max(EDGE, Math.min(W - BODY_W - EDGE, e.pageX + grab.dx)); me.y = Math.max(FEET, Math.min(FLOOR, e.pageY + grab.dy));
    });
    function letGo() {
      if (!grab) return;
      var g = grab; grab = null;
      if (!g.moved) { tickle(); return; }
      me.held = false; document.documentElement.classList.remove('trc-dragging');
      var tag = homeLine();
      if (tag && Math.abs(me.y - tag.top) < 90 && me.x + BODY_W > tag.left && me.x < tag.right) {
        me.ground = tag; me.y = tag.top; me.vy = 0; me.squash = .12; me.squashV = 0; me.goMoon = true;
        return;
      }
      me.vy = 0; me.fallFrom = me.y; me.scared = true; feel('surprised', .5);
    }
    document.addEventListener('pointerup', letGo);
    document.addEventListener('pointercancel', letGo);
    document.addEventListener('pointerleave', function () { mouse = null; });

    /* Measure once the page has drawn, and again whenever it shifts. */
    window.addEventListener('resize', measure);
    setInterval(function () { if (me.ready) measure(); }, 400);
    var ready = typeof cfg.ready === 'function' ? cfg.ready : function () { return !cfg.floor || sel(cfg.floor); };
    (function wait() { if (ready()) setTimeout(place, 300); else setTimeout(wait, 100); })();
    if (!on) layer.style.display = 'none';
    paintToggles();
    requestAnimationFrame(frame);
  }

  var api = { start: start, setOn: function () {}, isOn: function () { return false; } };
  window.TracinhoPlay = api;
})();
