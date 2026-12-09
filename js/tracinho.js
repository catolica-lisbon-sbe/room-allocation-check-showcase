/* Tracinho, the design system's mascot, on the front page (js/tracinho-play.js is the design system's engine,
   copied by tools/sync_design_system.py; never edit it here). He is off on every visit: the button before the
   theme switch lets people choose a playful page (Tracinho on) or a focused one (off). */
(function () {
  'use strict';
  var t = function (en) { return window.I18N ? I18N.t(en) : en; };
  TracinhoPlay.start({
    platforms: '.as-front__need, .as-demo__screen, .as-wf__node, .as-wf__proc, .as-cta, .as-front__end, .as-tool__tag'
                 + ', .as-panel, .as-drop, .as-gobar, .as-trust, .tile, .as-done',   /* the front page's boxes, the header's tags, and the boxes of the tool's own pages (owner, 09/12/2026) */
    letters: 'h1.as-tool__title, h2.as-front__lead, h2.as-front__end-t, h3.as-front__h, .as-front__tab'
               + ', .as-panel__title, .as-done__t, .tab',   /* headings and tab names, on every page: he stands on the words only */
    home: '.as-tool',          /* his line: the bottom edge of the blue tool header */
    moon: '#theme-toggle',     /* he sleeps under the theme switch */
    floor: '.as-credit',       /* the footer credit line */
    toggle: '#trc-btn',        /* the Tracinho button, before the theme switch */
    toggleTitle: function (on) { return t(on ? 'Hide Tracinho' : 'Bring Tracinho in'); },
    keys: 'always',
    ready: function () { return document.querySelector('.as-credit') && [].some.call(document.querySelectorAll('.as-front__demo, .as-panel'), function (n) { return n.offsetParent; }); }   /* any page drawn: the front page or a tool page opened directly */
  });
  if (window.I18N) I18N.on(function () { TracinhoPlay.relabel(); });
})();
