// Scroll motion is an enhancement. GSAP is fetched on the visitor's first interaction (scroll, touch,
// pointer or key), so it costs nothing during page load, and never when reduced motion is requested.
// Every page is complete without it. Append ?motion=off to any URL for the static page on demand
// (useful for full-page screenshots).
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const off = new URLSearchParams(window.location.search).get('motion') === 'off';

if (!reduce && !off) {
  const events = ['scroll', 'pointerdown', 'pointermove', 'touchstart', 'keydown'];
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    events.forEach((name) => window.removeEventListener(name, start));
    import('./motion-gsap.js').then((m) => m.init()).catch(() => {});
  };
  events.forEach((name) => window.addEventListener(name, start, { passive: true }));
}
