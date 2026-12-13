import WipeLink from '@/components/WipeLink';
import { Card, Eyebrow, Hero, Orbit, PillarBand } from '@/components/Parts';
import { IT, SEC, TECH, SI, NET } from '@/lib/data';

export const metadata = {
  title: 'IT Services',
  description:
    'IT infrastructure, security and surveillance, application and mobile development, UX/UI, cloud management, network solutions and 24×7×365 support from Uplink Enterprises.',
  alternates: { canonical: '/it-services' },
};

const CERTS = ['CCNA', 'CCNP', 'CCIE', 'ITIL', 'PRINCE2', 'Palo Alto'];

export default function ITServices() {
  return (
    <div>
      <Hero
        eyebrow="UPLINK IT SERVICES"
        title="Your 360° IT Products & Services Partner"
        lead="Future-ready infrastructure, security and digital solutions that keep your business connected, protected and moving forward."
        cta={
          <>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-charcoal px-5 py-3 text-sm font-semibold text-brand-offwhite shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-ink active:scale-[0.98]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
              Book a Consultation
            </a>
            <a
              href="#infrastructure"
              className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-white px-5 py-3 text-sm font-semibold text-brand-charcoal shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-gold active:scale-[0.98]"
            >
              Explore Services
            </a>
          </>
        }
        orbit={
          <Orbit
            items={['Cloud', 'Security', 'Data', 'Network', 'Support']}
            title="UPLINK"
            sub="CONNECTED CORE"
          />
        }
      />

      <PillarBand label="IT INFRASTRUCTURE" words={['Connected.', 'Secure.', 'Scalable.']} />

      {/* IT Infrastructure */}
      <section id="infrastructure" className="py-20 sm:py-28 bg-white">
        <div className="container-shell">
          <div className="max-w-2xl">
            <Eyebrow>IT INFRASTRUCTURE</Eyebrow>
            <h2 data-r className="mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12]">
              The backbone of a smarter enterprise.
            </h2>
            <p data-r className="mt-4 text-base sm:text-lg leading-relaxed text-brand-muted">
              A resilient, scalable technology foundation designed around how your teams work today, and where your business is going next.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {IT.map(([t, p], i) => (
              <Card key={t} t={t} p={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Security & Surveillance */}
      <section id="security" className="py-20 sm:py-24 bg-brand-offwhite border-y border-brand-border">
        <div className="container-shell">
          <div className="max-w-2xl">
            <Eyebrow>SECURITY &amp; SURVEILLANCE</Eyebrow>
            <h2 data-r className="mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12]">
              Protection across every layer.
            </h2>
            <p data-r className="mt-4 text-base sm:text-lg leading-relaxed text-brand-muted">
              Integrated systems that protect people, property and business continuity.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SEC.map(([t, p], i) => (
              <Card key={t} t={t} p={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Technology Solutions */}
      <section id="technology" className="py-20 sm:py-28 bg-white">
        <div className="container-shell">
          <Eyebrow>TECHNOLOGY SOLUTIONS</Eyebrow>
          <h2 data-r className="mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12] max-w-xl">
            From concept to continuous value.
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(TECH).map(([t, { desc, items }], idx) => (
              <Card key={t} t={t} p={desc} index={idx}>
                <ul className="mt-5 flex flex-wrap gap-2 border-t border-brand-border pt-4">
                  {items.map((x) => (
                    <li
                      key={x}
                      className="rounded-full border border-brand-border bg-brand-offwhite px-3 py-1 text-xs font-medium text-brand-charcoal"
                    >
                      {x}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* System Integration */}
      <section className="py-20 sm:py-28 bg-brand-offwhite border-y border-brand-border">
        <div className="container-shell">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <Eyebrow>SYSTEM INTEGRATION</Eyebrow>
              <h2 data-r className="mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12]">
                One accountable partner. End-to-end.
              </h2>
              <p data-r className="mt-4 text-base sm:text-lg leading-relaxed text-brand-muted">
                We simplify complex technology estates through expert integration, responsive support and a nationwide delivery footprint.
              </p>
            </div>
            <div
              data-r
              className="rounded-2xl border border-brand-charcoal bg-brand-charcoal px-7 py-5 text-brand-offwhite shrink-0"
            >
              <b
                data-c="30000"
                data-suf="+"
                className="block font-display text-3xl sm:text-4xl font-extrabold text-brand-gold-bright"
              >
                30,000+
              </b>
              <small className="mt-1 block text-xs font-medium text-white/75">
                network assets managed across India
              </small>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SI.map(([t, p], idx) => (
              <Card key={t} t={t} p={p} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Network Solutions */}
      <section id="network" className="py-20 sm:py-28 bg-white">
        <div className="container-shell">
          <Eyebrow>NETWORK SOLUTIONS</Eyebrow>
          <h2 data-r className="mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12]">
            Always on. Always connected.
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {NET.map(([t, p], idx) => (
              <Card key={t} t={t} p={p} index={idx} />
            ))}
          </div>

          <div
            data-r
            className="mt-12 flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-2xl border border-brand-border bg-brand-offwhite p-6 sm:p-8"
          >
            <div>
              <p className="text-sm font-semibold text-brand-charcoal">
                Certified expertise across industry-leading platforms
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {CERTS.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-brand-border bg-white px-3 py-1 font-display text-xs font-semibold text-brand-charcoal"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <WipeLink
              href="/software-automation"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gold px-5 py-3 text-sm font-semibold text-brand-charcoal shadow-gold transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-gold-bright whitespace-nowrap"
            >
              Also see Software &amp; Automation →
            </WipeLink>
          </div>
        </div>
      </section>
    </div>
  );
}
