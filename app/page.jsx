import Gateway from '@/components/Gateway';
import WipeLink from '@/components/WipeLink';
import { Words, Timeline } from '@/components/Parts';
import { PR, VAL } from '@/lib/data';
const mq = 'IT Services \u00A0•\u00A0 Software & Automation \u00A0•\u00A0 Security \u00A0•\u00A0 Cloud \u00A0•\u00A0 AI \u00A0•\u00A0 Automation \u00A0•\u00A0 ';
export default function Home() {
  return (
    <div className="view on">
      <Gateway />
      <div className="mq" aria-hidden="true"><div>{mq}{mq}</div></div>
      <section id="about"><span className="eb">WHO WE ARE</span>
        <p className="scrub" data-s><Words text="Technology that works for your business. Uplink Enterprises is an IT product and services organization catering to all major market segments with a comprehensive, 360-degree portfolio." /></p>
        <p className="lead" data-r>{"Led by a dynamic and experienced team, we deliver flexible, agile and innovative solutions tailored to each client's real business needs."}</p>
        <div className="vm"><div className="card" data-r><span className="eb">OUR VISION</span><h3>Be the clear choice</h3><p>To be the clear choice of our clients for IT and Innovation.</p></div>
          <div className="card" data-r style={{ '--a': 'var(--b)' }}><span className="eb">OUR MISSION</span><h3>Build an agile ecosystem</h3><p>To build an agile ecosystem with our products and services for our clients.</p></div></div>
        <div className="stats"><div><b data-c="30" data-suf="K+">30K+</b><small>Assets managed</small></div><div><b>24/7</b><small>Service support</small></div><div><b data-c="200" data-suf="+">200+</b><small>Certified experts</small></div></div></section>
      <section id="services"><span className="eb">SERVICES</span><h2 className="h2" data-r>Everything from strategy to support.</h2>
        <div className="strip" data-r>
          <WipeLink href="/it-services">IT Infrastructure</WipeLink><WipeLink href="/it-services">Security &amp; Surveillance</WipeLink><WipeLink href="/it-services">Cloud &amp; Applications</WipeLink>
          <WipeLink href="/software-automation" color="#7b93ff">Software &amp; Automation</WipeLink><WipeLink href="/software-automation" color="#7b93ff">AI &amp; Workflows</WipeLink></div></section>
      <section id="approach"><span className="eb">APPROACH</span><h2 className="h2" data-r>A clear path from strategy to scale.</h2>
        <p className="lead" data-r>Our proven five-stage framework keeps transformation focused, controlled and outcome-driven.</p><Timeline items={PR} /></section>
      <section><span className="eb">OUR CORE VALUES</span><h2 className="h2" data-r>The principles behind every partnership.</h2>
        <div className="vals" data-r>{VAL.map((v) => <div key={v}>{v}</div>)}</div></section>
    </div>
  );
}
