'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { wipeTo } from '@/lib/nav';
import { Chars } from './Text';
const setColor = (c) => window.dispatchEvent(new CustomEvent('uplink-color', { detail: c }));
export default function Gateway() {
  const router = useRouter(), ref = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ctx;
    const run = () => {
      ctx = gsap.context(() => {
        gsap.timeline()
          .from('#gt .ch', { opacity: 0, filter: 'blur(20px)', y: 30, stagger: 0.03, duration: 1, ease: 'power3.out' })
          .from('.mid p', { opacity: 0, y: 20, duration: 0.8 }, '-=.5')

          .from('.hc', { opacity: 0, y: 40, filter: 'blur(14px)', duration: 1.1, stagger: 0.15 }, 0.6);
      }, ref);
    };
    if (sessionStorage.getItem('up-pre')) run(); else addEventListener('uplink-ready', run, { once: true });
    return () => { removeEventListener('uplink-ready', run); ctx && ctx.revert(); };
  }, []);
  const go = (href, color) => (e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); wipeTo(router, href, color, e); };
  const rings = <div className="sph"><div className="ring" /><div className="ring" /><div className="ring" /></div>;
  return (
    <div className="gate" ref={ref}>
      <div className="mid"><h1 id="gt"><Chars text="Two divisions. One uplink." /></h1><p>Choose your path. Each division is a specialist team with its own services.</p></div>
      <Link href="/it-services" className="half" style={{ '--a': 'var(--t)' }} onClick={go('/it-services', '#52d4bd')} onPointerEnter={() => setColor('#52d4bd')} aria-label="Open IT Services division">
        {rings}<div className="hc"><span className="tg">DIVISION 01</span><h2>IT Services</h2><p>Infrastructure, security, cloud and support that keep your business connected.</p>
          <ul><li>IT Consulting</li><li>Web</li><li>Mobile Apps</li><li>UI/UX</li><li>Cloud</li><li>Infrastructure</li><li>Support</li></ul><span className="btn f">Enter IT Services →</span></div></Link>
      <Link href="/software-automation" className="half" style={{ '--a': 'var(--b)' }} onClick={go('/software-automation', '#7b93ff')} onPointerEnter={() => setColor('#7b93ff')} aria-label="Open Software and Automation division">
        {rings}<div className="hc"><span className="tg">DIVISION 02</span><h2>Software &amp; Automation</h2><p>Custom software, AI and automation built around how you work.</p>
          <ul><li>Custom Software</li><li>SaaS</li><li>Automation</li><li>AI</li><li>CRM &amp; ERP</li><li>APIs</li></ul><span className="btn f">Enter Software →</span></div></Link>
      <div className="hint">CLICK A SPHERE TO ENTER</div>
    </div>
  );
}
