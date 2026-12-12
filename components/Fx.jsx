'use client';
import { useEffect, useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
const useIso = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
// Scroll + pointer animations. Re-runs on every route change.
export default function Fx() {
  const path = usePathname();
  useIso(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const q = (s) => gsap.utils.toArray(s);
    const ctx = gsap.context(() => {
      q('[data-r]').forEach((el) => {
        gsap.set(el, { opacity: 0, y: 50, filter: 'blur(10px)' });
        ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(el, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1, ease: 'power3.out' }) });
      });
      q('[data-h] .ch').length && gsap.from('[data-h] .ch', { opacity: 0, filter: 'blur(18px)', y: 30, stagger: 0.025, duration: 0.9, ease: 'power3.out', delay: 0.1 });
      q('[data-s]').forEach((p) => gsap.to(p.querySelectorAll('span'), { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: true } }));
      q('[data-c]').forEach((n) => {
        const o = { v: 0 }, m = +n.dataset.c, suf = n.dataset.suf || '';
        ScrollTrigger.create({ trigger: n, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: m, duration: 2, ease: 'power2.out', onUpdate: () => (n.textContent = Math.round(o.v).toLocaleString('en-US') + suf) }) });
      });
      q('.tl i').forEach((i) => gsap.fromTo(i, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: i.parentNode, start: 'top 70%', end: 'bottom 70%', scrub: true } }));
      q('.pin').forEach((p) => {
        const hs = q(Array.from(p.querySelectorAll('h2'))); gsap.set(hs, { opacity: 0, filter: 'blur(30px)', scale: 1.3 });
        const tm = gsap.timeline({ scrollTrigger: { trigger: p, start: 'top top', end: '+=120%', pin: true, scrub: 0.2 } });
        hs.forEach((h, i) => {
          const last = i === hs.length - 1;
          tm.to(h, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 0.5 }).to(h, { opacity: last ? 1 : 0, filter: last ? 'blur(0px)' : 'blur(30px)', scale: last ? 1 : 0.8, duration: 0.5 }, '+=.1');
        });
      });
    });
    const mv = (e) => {
      const c = e.target.closest?.('.card');
      if (c) { const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; c.style.setProperty('--mx', x + 'px'); c.style.setProperty('--my', y + 'px'); gsap.to(c, { rotateY: (x / r.width - 0.5) * 8, rotateX: -(y / r.height - 0.5) * 8, duration: 0.5 }); }
      q('.mag').forEach((b) => { const r = b.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), near = Math.hypot(dx, dy) < 90; gsap.to(b, { x: near ? dx * 0.25 : 0, y: near ? dy * 0.25 : 0, duration: 0.4 }); });

    };
    const out = (e) => { const c = e.target.closest?.('.card'); if (c) gsap.to(c, { rotateX: 0, rotateY: 0, duration: 0.6 }); };
    addEventListener('pointermove', mv); addEventListener('pointerout', out);
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => { clearTimeout(t); removeEventListener('pointermove', mv); removeEventListener('pointerout', out); ctx.revert(); };
  }, [path]);
  return null;
}
