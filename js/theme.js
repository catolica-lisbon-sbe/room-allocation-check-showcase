/* Light/dark switch, as the design system's ThemeToggle: follows the computer until someone picks, then
 * remembers the choice in this browser ("studio-theme", shared with the other Studio tools). The D key does
 * the same outside text fields. The <head> script sets the theme before the page draws. */
(function () {
  'use strict';
  const KEY = 'studio-theme', root = document.documentElement;
  const ICON = {   // Lucide moon and sun (ISC licence), as in the design system
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'
  };
  const stored = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const system = () => (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const current = () => root.getAttribute('data-theme') || stored() || system();
  const btn = document.getElementById('theme-toggle');

  function paint(swap) {
    if (!btn) return;
    const next = current() === 'dark' ? 'light' : 'dark';
    const t = window.I18N ? I18N.t : s => s;   // EN / PT (js/i18n.js)
    btn.setAttribute('aria-label', t(next === 'dark' ? 'Switch to dark theme' : 'Switch to light theme'));
    btn.title = t(next === 'dark' ? 'Dark theme' : 'Light theme') + ' (D)';
    const icon = btn.querySelector('.as-theme__icon');
    icon.innerHTML = '<svg class="as-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[next === 'dark' ? 'moon' : 'sun'] + '</svg>';
    if (swap) { icon.classList.remove('is-swapping'); void icon.offsetWidth; icon.classList.add('is-swapping'); }
  }
  function set(t, remember) {
    root.setAttribute('data-theme', t);
    if (remember) { try { localStorage.setItem(KEY, t); } catch (e) { /* private mode: still switches */ } }
    paint(true);
  }
  const toggle = () => set(current() === 'dark' ? 'light' : 'dark', true);

  if (!root.getAttribute('data-theme')) root.setAttribute('data-theme', current());
  paint(false);
  if (window.I18N) I18N.on(() => paint(false));
  if (btn) btn.addEventListener('click', toggle);
  document.addEventListener('keydown', e => {
    if ((e.key !== 'd' && e.key !== 'D') || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    const el = e.target, tag = el && el.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (el && el.isContentEditable)) return;
    toggle();
  });
  if (window.matchMedia) {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const onSys = () => { if (!stored()) set(system(), false); };
    if (mq.addEventListener) mq.addEventListener('change', onSys); else if (mq.addListener) mq.addListener(onSys);
  }
})();
