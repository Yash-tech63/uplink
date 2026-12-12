'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
export default function Background() {
  const ref = useRef(null), path = usePathname(), col = useRef('#52d4bd');
  useEffect(() => {
    col.current = path.startsWith('/software') ? '#7b93ff' : '#52d4bd';
    document.documentElement.style.setProperty('--a', col.current);
  }, [path]);
  useEffect(() => {
    const cv = ref.current, cx = cv.getContext('2d'); let W, H, P = [], mx = -999, my = -999, raf;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rs = () => { W = cv.width = innerWidth; H = cv.height = innerHeight;
      P = Array.from({ length: Math.min(110, (W / 12) | 0) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: Math.random() * 2 + 0.6 })); };
    const tick = () => {
      cx.clearRect(0, 0, W, H); cx.fillStyle = col.current;
      for (const p of P) { p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
        const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy); if (d < 160) { p.x += (dx / d) * 2; p.y += (dy / d) * 2; }
        cx.globalAlpha = 0.5; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill(); }
      cx.strokeStyle = col.current;
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const d = Math.hypot(P[i].x - P[j].x, P[i].y - P[j].y);
        if (d < 110) { cx.globalAlpha = 0.14 * (1 - d / 110); cx.beginPath(); cx.moveTo(P[i].x, P[i].y); cx.lineTo(P[j].x, P[j].y); cx.stroke(); } }
      if (!still) raf = requestAnimationFrame(tick);
    };
    const mv = (e) => { mx = e.clientX; my = e.clientY; };
    const cc = (e) => { col.current = e.detail; };
    rs(); tick();
    addEventListener('resize', rs); addEventListener('pointermove', mv); addEventListener('uplink-color', cc);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', rs); removeEventListener('pointermove', mv); removeEventListener('uplink-color', cc); };
  }, []);
  return <canvas id="bg" ref={ref} aria-hidden="true" />;
}
