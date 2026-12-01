/* StudioCredit (design system), plain-JS port: when the credit scrolls into view, the ">_" rises in again
   and "Automation Studio" scrambles in like a terminal (1200ms, slow enough to read), once. Hovering the name scrambles it again.
   The same "Automation Studio" in the header breadcrumb scrambles in when the page opens (ToolHeader).
   Reduced motion: the line simply appears. */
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
(function () {
  var credit = document.querySelector('.as-credit');
  var mark = document.getElementById('credit-mark');
  var name = credit && credit.querySelector('.as-credit__name');
  if (!credit || !mark || !name) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TEXT = name.textContent, DUR = 1200, GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ>_/#*', raf = 0;
  name.setAttribute('aria-label', TEXT);

  function frame(k) {
    var out = '';
    for (var i = 0; i < TEXT.length; i++) {
      var c = TEXT.charAt(i);
      out += (c === ' ' || i < k * TEXT.length) ? c : GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length));
    }
    return out;
  }
  function scramble() {
    if (reduce) return;
    cancelAnimationFrame(raf);
    var start = 0, last = 0;
    function tick(now) {
      if (!start) start = now;
      var k = Math.min(1, (now - start) / DUR);
      if (now - last > 65 || k === 1) { name.textContent = k === 1 ? TEXT : frame(k); last = now; }
      if (k < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
  }
  function replayMark() {
    var fresh = mark.cloneNode(true);   // a new node restarts the CSS rise
    mark.parentNode.replaceChild(fresh, mark);
    mark = fresh;
  }

  name.addEventListener('mouseenter', scramble);
  if (reduce || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    io.disconnect();
    replayMark();
    scramble();
  }, { threshold: 0.6 });
  io.observe(credit);
})();
