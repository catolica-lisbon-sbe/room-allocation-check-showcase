/* Tracinho, the design system's mascot, on the front page (js/tracinho-play.js is the design system's engine,
   copied by tools/sync_design_system.py; never edit it here). He is off on every visit: the button before the
   theme switch lets people choose a playful page (Tracinho on) or a focused one (off). */
(function () {
  'use strict';
  var t = function (en) { return window.I18N ? I18N.t(en) : en; };
  TracinhoPlay.start({
    platforms: '.as-front__need, .as-demo__screen, .as-wf__node, .as-wf__proc, .as-cta, .as-front__end, .as-tool__tag',   /* the front page's boxes and the header's tags */
    letters: 'h1.as-tool__title, h2.as-front__lead, h2.as-front__end-t, h3.as-front__h, .as-front__tab',   /* headings and tab names: he stands on the words only */
    home: '.as-tool',          /* his line: the bottom edge of the blue tool header */
    moon: '#theme-toggle',     /* he sleeps under the theme switch */
    floor: '.as-credit',       /* the footer credit line */
    toggle: '#trc-btn',        /* the Tracinho button, before the theme switch */
    toggleTitle: function (on) { return t(on ? 'Focused mode: hide Tracinho' : 'Playful mode: bring Tracinho in'); },
    keys: 'always',
    ready: function () { var n = document.querySelector('.as-front__demo'); return document.querySelector('.as-credit') && n && n.offsetParent; }
  });
  if (window.I18N) I18N.on(function () { TracinhoPlay.relabel(); });
})();
