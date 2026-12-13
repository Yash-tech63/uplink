'use client';
import { useEffect, useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const useIso = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Non-blocking scroll reveals, counters, and timeline progress.
export default function Fx() {
  const path = usePathname();

  useIso(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const q = (s) => gsap.utils.toArray(s);
    const ctx = gsap.context(() => {
      q('[data-s]').forEach((p) =>
        gsap.to(p.querySelectorAll('.scrub-word'), {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: { trigger: p, start: 'top 85%', end: 'bottom 50%', scrub: true },
        })
      );

      q('[data-c]').forEach((n) => {
        const o = { v: 0 };
        const m = +n.dataset.c;
        const suf = n.dataset.suf || '';
        ScrollTrigger.create({
          trigger: n,
          start: 'top 92%',
          once: true,
          onEnter: () =>
            gsap.to(o, {
              v: m,
              duration: 1.4,
              ease: 'power2.out',
              onUpdate: () => {
                n.textContent = Math.round(o.v).toLocaleString('en-US') + suf;
              },
            }),
        });
      });

      q('.tl-line').forEach((line) =>
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: line.parentNode, start: 'top 78%', end: 'bottom 70%', scrub: true },
          }
        )
      );
    });

    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, [path]);

  return null;
}
