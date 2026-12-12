import gsap from 'gsap';
// Circular colour wipe, then client-side route change. Chrome.jsx fades it out on arrival.
export function wipeTo(router, href, color, e) {
  const w = document.getElementById('wipe');
  if (!w || matchMedia('(prefers-reduced-motion: reduce)').matches) return router.push(href);
  const x = e?.clientX ?? innerWidth / 2, y = e?.clientY ?? innerHeight / 2;
  w.style.background = color; w.dataset.on = '1';
  gsap.set(w, { clipPath: `circle(0px at ${x}px ${y}px)`, opacity: 1 });
  const R = Math.hypot(innerWidth, innerHeight) + 40; // px, so GSAP can interpolate
  gsap.to(w, { clipPath: `circle(${R}px at ${x}px ${y}px)`, duration: 0.9, ease: 'power3.in', onComplete: () => router.push(href) });
}
