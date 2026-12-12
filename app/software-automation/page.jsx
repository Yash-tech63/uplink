import WipeLink from '@/components/WipeLink';
import { Card, Hero, Orbit, Pin, Timeline } from '@/components/Parts';
import { SW, PR2 } from '@/lib/data';
export const metadata = { title: 'Software & Automation', description: 'Custom software, SaaS products, business process and workflow automation, AI solutions, CRM & ERP and API integrations from Uplink Enterprises.', alternates: { canonical: '/software-automation' } };
export default function SoftwareAutomation() {
  return (
    <div className="view on sw">
      <Hero eyebrow="UPLINK SOFTWARE & AUTOMATION" title="Build it once. Let it run." lead="Custom software, AI and automation that replace manual steps and connect the tools your team already uses."
        cta={<><a className="btn f mag" href="#contact">Discuss Your Project</a><a className="btn mag" href="#solutions">See solutions</a></>}
        orbit={<Orbit items={['AI', 'CRM', 'ERP', 'API', 'Automation']} title="BUILD" sub="AUTOMATE · INTEGRATE" />} />
      <Pin label="SOFTWARE & AUTOMATION" words={['Automate.', 'Integrate.', 'Scale.']} />
      <section id="solutions"><span className="eb">SOLUTIONS</span><h2 className="h2" data-r>Software shaped around how you work.</h2>
        <div className="grid">{SW.map(([t, p]) => <Card key={t} t={t} p={p} />)}</div></section>
      <section><span className="eb">HOW WE BUILD</span><h2 className="h2" data-r>From idea to running system.</h2><Timeline items={PR2} />
        <WipeLink href="/it-services" className="btn f mag back">Also see IT Services →</WipeLink></section>
    </div>
  );
}
