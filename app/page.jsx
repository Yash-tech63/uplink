import Gateway from '@/components/Gateway';
import WipeLink from '@/components/WipeLink';
import { Eyebrow, ServiceIcon, Words, Timeline } from '@/components/Parts';
import { HOME_SERVICES, PR, VAL } from '@/lib/data';

const MARQUEE_ITEMS = [
  'IT Infrastructure',
  'Software & Automation',
  'Security & Surveillance',
  'Cloud & Applications',
  'AI & Workflows',
  '24×7 Support',
];

export default function Home() {
  return (
    <div>
      <Gateway />

      {/* Subtle Capabilities Marquee */}
      <div
        className="overflow-hidden border-b border-brand-border bg-white py-3.5 select-none"
        aria-hidden="true"
      >
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-8 font-display text-sm font-semibold tracking-wide text-brand-muted whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Who We Are */}
      <section id="about" className="py-16 sm:py-22 bg-white">
        <div className="container-shell">
          <Eyebrow>WHO WE ARE</Eyebrow>
          <p
            data-s
            className="mt-5 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold leading-[1.22] tracking-tight text-brand-charcoal max-w-4xl"
          >
            <Words text="Technology should make your workday easier, not harder. Uplink Enterprises helps businesses build, connect, and maintain the systems they rely on every day." />
          </p>
          <p data-r className="mt-4 text-base sm:text-lg leading-relaxed text-brand-muted max-w-2xl">
            Based in Jamshedpur, India, our team combines practical IT infrastructure experience with modern software engineering—so you only need one dependable partner.
          </p>

          {/* Vision & Mission */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            <article
              data-r
              className="rounded-2xl border border-brand-border bg-brand-offwhite p-6 sm:p-7 transition-colors hover:border-brand-gold/60"
            >
              <span className="inline-flex items-center gap-2 font-display text-[11px] font-bold tracking-[0.2em] text-brand-gold-deep">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
                OUR VISION
              </span>
              <h2 className="mt-3 font-display text-xl sm:text-2xl font-bold text-brand-charcoal">
                Be the clear choice
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">
                To be the clear, trusted choice of our clients for reliable IT and practical innovation.
              </p>
            </article>

            <article
              data-r
              className="rounded-2xl border border-brand-charcoal bg-brand-charcoal p-6 sm:p-7 text-brand-offwhite"
            >
              <span className="inline-flex items-center gap-2 font-display text-[11px] font-bold tracking-[0.2em] text-brand-gold-bright">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
                OUR MISSION
              </span>
              <h2 className="mt-3 font-display text-xl sm:text-2xl font-bold text-brand-offwhite">
                Build an agile ecosystem
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-white/75">
                To build an agile, connected ecosystem with our products and services that grows with your business.
              </p>
            </article>
          </div>

          {/* Real Operational Highlights */}
          <div
            data-r
            className="mt-7 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-brand-border rounded-2xl border border-brand-border bg-brand-offwhite"
          >
            <div className="p-6">
              <b
                data-c="30"
                data-suf="K+"
                className="block font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-charcoal"
              >
                30K+
              </b>
              <small className="mt-1 block text-sm font-medium text-brand-muted">
                Network assets managed across India
              </small>
            </div>
            <div className="p-6">
              <b className="block font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-charcoal">
                24×7×365
              </b>
              <small className="mt-1 block text-sm font-medium text-brand-muted">
                On-the-call &amp; network support
              </small>
            </div>
            <div className="p-6">
              <b className="block font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-charcoal">
                2 Divisions
              </b>
              <small className="mt-1 block text-sm font-medium text-brand-muted">
                IT Services &amp; Software Automation
              </small>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Services Overview */}
      <section id="services" className="py-16 sm:py-22 bg-brand-offwhite border-y border-brand-border">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <Eyebrow>SERVICES</Eyebrow>
              <h2 data-r className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12] max-w-xl">
                Core services built around your business.
              </h2>
            </div>
            <p data-r className="text-sm sm:text-[15px] text-brand-muted max-w-sm">
              Explore our key offerings below, or open a division page for full details.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HOME_SERVICES.map((s) => (
              <WipeLink
                key={s.title}
                href={s.href}
                data-r
                className="group flex h-full flex-col justify-between rounded-2xl border border-brand-border bg-white p-5 sm:p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-gold hover:shadow-card-hover"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gold-soft border border-brand-gold/25">
                      <ServiceIcon name={s.icon} />
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-display text-[10px] font-bold tracking-wider uppercase ${
                        s.division === 'Software & Automation'
                          ? 'bg-brand-charcoal text-brand-gold-bright'
                          : 'bg-brand-offwhite text-brand-charcoal border border-brand-border'
                      }`}
                    >
                      {s.division}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-brand-charcoal group-hover:text-brand-gold-deep transition-colors">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">{s.desc}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-brand-border flex items-center gap-1.5 text-xs font-semibold text-brand-charcoal">
                  <span>Learn More</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </WipeLink>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="py-16 sm:py-22 bg-white">
        <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Eyebrow>HOW WE WORK</Eyebrow>
            <h2 data-r className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12]">
              A simple, transparent path from idea to scale.
            </h2>
            <p data-r className="mt-4 text-base sm:text-lg leading-relaxed text-brand-muted">
              No guesswork or hidden surprises. We follow a clear five-step process so you always know what comes next.
            </p>
            <div className="mt-7">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-charcoal px-5 py-3 text-sm font-semibold text-brand-offwhite transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-ink"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
                <span>Talk to our team</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Timeline items={PR} />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-22 bg-brand-offwhite border-t border-brand-border">
        <div className="container-shell">
          <Eyebrow>OUR CORE VALUES</Eyebrow>
          <h2 data-r className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12] max-w-xl">
            The principles behind every partnership.
          </h2>

          <div
            data-r
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-brand-border rounded-2xl overflow-hidden bg-white shadow-card"
          >
            {VAL.map((v, i) => (
              <div
                key={v}
                className="group flex items-center justify-between border-b border-r border-brand-border p-5 sm:p-6 transition-colors duration-200 hover:bg-brand-gold-soft/45"
              >
                <span className="font-display text-lg font-bold text-brand-charcoal">{v}</span>
                <span className="font-display text-xs font-bold text-brand-gold-deep opacity-70 group-hover:opacity-100">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
