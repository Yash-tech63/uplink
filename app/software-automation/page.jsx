import WipeLink from '@/components/WipeLink';
import { Card, Eyebrow, Hero, Orbit, PillarBand, Timeline } from '@/components/Parts';
import { SW, PR2 } from '@/lib/data';

export const metadata = {
  title: 'Software & Automation',
  description:
    'Custom software, SaaS products, business process and workflow automation, AI solutions, CRM & ERP and API integrations from Uplink Enterprises.',
  alternates: { canonical: '/software-automation' },
};

export default function SoftwareAutomation() {
  return (
    <div>
      <Hero
        eyebrow="UPLINK SOFTWARE & AUTOMATION"
        title="Build it once. Let it run."
        lead="Custom software, AI and automation that replace manual steps and connect the tools your team already uses."
        cta={
          <>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-charcoal px-5 py-3 text-sm font-semibold text-brand-offwhite shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-ink active:scale-[0.98]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
              Discuss Your Project
            </a>
            <a
              href="#solutions"
              className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-white px-5 py-3 text-sm font-semibold text-brand-charcoal shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-gold active:scale-[0.98]"
            >
              See solutions
            </a>
          </>
        }
        orbit={
          <Orbit
            items={['AI', 'CRM', 'ERP', 'API', 'Automation']}
            title="BUILD"
            sub="AUTOMATE · INTEGRATE"
          />
        }
      />

      <PillarBand label="SOFTWARE & AUTOMATION" words={['Automate.', 'Integrate.', 'Scale.']} />

      {/* Solutions Grid */}
      <section id="solutions" className="py-20 sm:py-28 bg-white">
        <div className="container-shell">
          <Eyebrow>SOLUTIONS</Eyebrow>
          <h2 data-r className="mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12] max-w-xl">
            Software shaped around how you work.
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {SW.map(([t, p], idx) => (
              <Card key={t} t={t} p={p} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* How We Build */}
      <section className="py-20 sm:py-28 bg-brand-offwhite border-t border-brand-border">
        <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Eyebrow>HOW WE BUILD</Eyebrow>
            <h2 data-r className="mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12]">
              From idea to running system.
            </h2>
            <p data-r className="mt-4 text-base sm:text-lg leading-relaxed text-brand-muted">
              Short iterations, transparent milestones, and production-grade software engineered for long-term reliability.
            </p>
            <div className="mt-8">
              <WipeLink
                href="/it-services"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-gold px-5 py-3 text-sm font-semibold text-brand-charcoal shadow-gold transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-gold-bright"
              >
                Also see IT Services →
              </WipeLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Timeline items={PR2} />
          </div>
        </div>
      </section>
    </div>
  );
}
