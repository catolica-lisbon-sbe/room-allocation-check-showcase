/* ToolHeader breadcrumb: "Automation Studio" scrambles in when the page opens (1200ms, slow enough to read), and again on hover.
   The footer (StudioCredit) has no motion (owner, 06/12/2026). Reduced motion: the name simply appears. */
(function () {
  var reduceH = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var crumb = document.getElementById('crumb-name');
  if (crumb && !reduceH) {
    var T = crumb.textContent, G = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ>_/#*', r = 0;
    crumb.setAttribute('aria-label', T);
    var run = function () {
      cancelAnimationFrame(r);
      var start = 0, last = 0;
      (function tick(now) {
        if (!start) start = now;
        var k = Math.min(1, (now - start) / 1200); // slower than the footer, so the breadcrumb stays readable
        if (now - last > 65 || k === 1) {
          var out = '';
          for (var i = 0; i < T.length; i++) { var c = T.charAt(i); out += (c === ' ' || i < k * T.length) ? c : G.charAt(Math.floor(Math.random() * G.length)); }
          crumb.textContent = k === 1 ? T : out; last = now;
        }
        if (k < 1) r = requestAnimationFrame(tick);
      })(performance.now());
    };
    crumb.addEventListener('mouseenter', run);
    run();
  }
})();
