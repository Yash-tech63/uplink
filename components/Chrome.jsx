'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
// Preloader (first visit per session) + the circular page-transition overlay.
export default function Chrome() {
  const path = usePathname(), pre = useRef(null), num = useRef(null), [gone, setGone] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem('up-pre') || matchMedia('(prefers-reduced-motion: reduce)').matches) { sessionStorage.setItem('up-pre', '1'); setGone(true); return; }
    const o = { v: 0 };
    const t = gsap.to(o, { v: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => { if (num.current) num.current.textContent = Math.round(o.v); },
      onComplete: () => { sessionStorage.setItem('up-pre', '1'); window.dispatchEvent(new Event('uplink-ready'));
        gsap.to(pre.current, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut', onComplete: () => setGone(true) }); } });
    return () => t.kill();
  }, []);
  useEffect(() => {
    const w = document.getElementById('wipe');
    if (!w || !w.dataset.on) return;
    window.scrollTo(0, 0);
    gsap.to(w, { opacity: 0, duration: 0.6, delay: 0.1, onComplete: () => { gsap.set(w, { opacity: 1, clipPath: 'circle(0px at 50% 50%)' }); delete w.dataset.on; } });
  }, [path]);
  return (<>
    <div id="wipe" />
    {!gone && <div id="pre" ref={pre} aria-hidden="true"><div><b ref={num}>0</b><small>UPLINK ENTERPRISES</small></div></div>}
  </>);
}
