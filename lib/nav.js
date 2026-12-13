import gsap from 'gsap';

// Smooth editorial curtain transition before client-side route change.
export function wipeTo(router, href, _color, _e) {
  const w = document.getElementById('wipe');
  if (!w || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return router.push(href);
  }
  w.dataset.on = '1';
  gsap.set(w, { yPercent: 100, opacity: 1 });
  gsap.to(w, {
    yPercent: 0,
    duration: 0.4,
    ease: 'power3.inOut',
    onComplete: () => router.push(href),
  });
}
