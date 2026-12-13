'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';

// Preloader (first visit per session) + editorial page-transition curtain.
export default function Chrome() {
  const path = usePathname();
  const pre = useRef(null);
  const bar = useRef(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('up-pre') || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sessionStorage.setItem('up-pre', '1');
      setGone(true);
      return;
    }
    const o = { v: 0 };
    const t = gsap.to(o, {
      v: 100,
      duration: 0.95,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (bar.current) bar.current.style.width = `${Math.round(o.v)}%`;
      },
      onComplete: () => {
        sessionStorage.setItem('up-pre', '1');
        window.dispatchEvent(new Event('uplink-ready'));
        gsap.to(pre.current, {
          yPercent: -100,
          duration: 0.65,
          ease: 'power3.inOut',
          onComplete: () => setGone(true),
        });
      },
    });
    return () => t.kill();
  }, []);

  useEffect(() => {
    const w = document.getElementById('wipe');
    if (!w || !w.dataset.on) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    gsap.to(w, {
      yPercent: -100,
      duration: 0.45,
      delay: 0.05,
      ease: 'power3.out',
      onComplete: () => {
        gsap.set(w, { yPercent: 100, opacity: 0 });
        delete w.dataset.on;
      },
    });
  }, [path]);

  return (
    <>
      <div id="wipe" aria-hidden="true">
        <div className="h-1 w-full bg-brand-gold" />
      </div>
      {!gone && (
        <div id="pre" ref={pre} aria-hidden="true">
          <div className="flex flex-col items-center gap-4 px-6">
            <div className="flex items-center gap-3">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-brand-gold" />
              <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-[0.18em] text-brand-offwhite">
                UPLINK
              </span>
            </div>
            <div className="h-[2px] w-44 overflow-hidden rounded-full bg-white/15">
              <div ref={bar} className="h-full w-0 bg-brand-gold transition-none" />
            </div>
            <span className="font-display text-[11px] font-semibold tracking-[0.28em] text-white/50">
              ENTERPRISES
            </span>
          </div>
        </div>
      )}
    </>
  );
}
