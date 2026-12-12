import WipeLink from '@/components/WipeLink';
import { Card, Hero, Orbit, Pin } from '@/components/Parts';
import { IT, SEC, TECH, SI, NET } from '@/lib/data';
export const metadata = { title: 'IT Services', description: 'IT infrastructure, security and surveillance, application and mobile development, UX/UI, cloud management, network solutions and 24×7×365 support from Uplink Enterprises.', alternates: { canonical: '/it-services' } };
export default function ITServices() {
  return (
    <div className="view on" style={{ '--a': 'var(--t)' }}>
      <Hero eyebrow="UPLINK IT SERVICES" title="Your 360° IT Products & Services Partner" lead="Future-ready infrastructure, security and digital solutions that keep your business connected, protected and moving forward."
        cta={<><a className="btn f mag" href="#contact">Book a Consultation</a><a className="btn mag" href="#infrastructure">Explore Services</a></>}
        orbit={<Orbit items={['Cloud', 'Security', 'Data', 'Network', 'Support']} title="UPLINK" sub="CONNECTED CORE" />} />
      <Pin label="IT INFRASTRUCTURE" words={['Connected.', 'Secure.', 'Scalable.']} />
      <section id="infrastructure"><span className="eb">IT INFRASTRUCTURE</span><h2 className="h2" data-r>The backbone of a smarter enterprise.</h2>
        <p className="lead" data-r>A resilient, scalable technology foundation designed around how your teams work today, and where your business is going next.</p>
        <div className="list">{IT.map((t, i) => <button key={t} data-r><em>0{i + 1}</em>{t}</button>)}</div></section>
      <section><span className="eb">SECURITY &amp; SURVEILLANCE</span><h2 className="h2" data-r>Protection across every layer.</h2>
        <p className="lead" data-r>Integrated systems that protect people, property and business continuity.</p><div className="strip" data-r>{SEC.map((t) => <div key={t}>{t}</div>)}</div></section>
      <section><span className="eb">TECHNOLOGY SOLUTIONS</span><h2 className="h2" data-r>From concept to continuous value.</h2>
        <div className="grid">{Object.entries(TECH).map(([t, a]) => <Card key={t} t={t}><ul>{a.map((x) => <li key={x}>{x}</li>)}</ul></Card>)}</div></section>
      <section><span className="eb">SYSTEM INTEGRATION</span><h2 className="h2" data-r>One accountable partner. End-to-end.</h2>
        <p className="lead" data-r>We simplify complex technology estates through expert integration, responsive support and a nationwide delivery footprint.</p>
        <div className="stats"><div><b data-c="30000" data-suf="+">30,000+</b><small>network assets managed across India</small></div></div>
        <div className="grid">{SI.map(([t, p]) => <Card key={t} t={t} p={p} />)}</div></section>
      <section><span className="eb">NETWORK SOLUTIONS</span><h2 className="h2" data-r>Always on. Always connected.</h2>
        <div className="grid">{NET.map(([t, p]) => <Card key={t} t={t} p={p} />)}</div>
        <p className="lead" data-r>Expertise across CCNA, CCNP, CCIE, ITIL, PRINCE2 and Palo Alto technologies.</p>
        <WipeLink href="/software-automation" color="#7b93ff" className="btn f mag back" style={{ '--a': 'var(--t)' }}>Also see Software &amp; Automation →</WipeLink></section>
    </div>
  );
}
