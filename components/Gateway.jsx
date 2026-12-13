'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { wipeTo } from '@/lib/nav';
import { Eyebrow } from './Parts';

const BrandCanvas = dynamic(() => import('./BrandCanvas'), {
  ssr: false,
  loading: () => (
    <div
      className="h-[220px] sm:h-[260px] lg:h-[290px] w-full rounded-3xl border border-brand-border bg-white/75 animate-pulse"
      aria-hidden="true"
    />
  ),
});

const DIVISIONS = [
  {
    href: '/it-services',
    tag: 'DIVISION 01 · INFRASTRUCTURE & SUPPORT',
    title: 'IT Services',
    desc: 'We keep your networks, servers, security cameras, cloud systems, and workplace devices running smoothly—with 24/7 support when you need it.',
    items: ['IT Infrastructure', 'Security & CCTV', 'Cloud & Apps', 'Networking', '24/7 Support'],
    cta: 'Explore IT Services →',
    dark: false,
  },
  {
    href: '/software-automation',
    tag: 'DIVISION 02 · SOFTWARE & AI',
    title: 'Software & Automation',
    desc: 'We build custom software, connect your existing tools, and automate repetitive manual work so your team can get more done with less friction.',
    items: ['Custom Software', 'SaaS Products', 'Workflow Automation', 'AI Solutions', 'CRM, ERP & APIs'],
    cta: 'Explore Software & Automation →',
    dark: true,
  },
];

export default function Gateway() {
  const router = useRouter();

  const go = (href) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    wipeTo(router, href, '#D6A84B', e);
  };

  return (
    <section className="relative overflow-hidden bg-brand-offwhite bg-grid-pattern pt-24 pb-12 sm:pt-28 sm:pb-16 border-b border-brand-border">
      <div className="container-shell">
        {/* Compact Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <Eyebrow>UPLINK ENTERPRISES · JAMSHEDPUR, INDIA</Eyebrow>
            <h1 className="mt-3.5 font-display text-3xl sm:text-5xl lg:text-[48px] font-extrabold tracking-tight leading-[1.08] text-brand-charcoal">
              Good Ideas Deserve{' '}
              <span className="text-brand-gold-deep">Great Connections.</span>
            </h1>
            <p className="mt-2.5 font-display text-lg sm:text-xl font-bold text-brand-charcoal/85">
              Let&apos;s make things happen.
            </p>
            <p className="mt-2.5 text-base sm:text-[17px] text-brand-muted max-w-xl leading-relaxed">
              Looking for the right team, the right expertise or a better way forward? You&apos;re in the right place. Let&apos;s find the possibilities together.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/it-services"
                onClick={go('/it-services')}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-charcoal px-4 py-2.5 text-sm font-semibold text-brand-offwhite shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-ink active:scale-[0.98]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" aria-hidden="true" />
                <span>IT Services →</span>
              </Link>
              <Link
                href="/software-automation"
                onClick={go('/software-automation')}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-gold px-4 py-2.5 text-sm font-semibold text-brand-charcoal shadow-gold transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-gold-bright active:scale-[0.98]"
              >
                <span>Software &amp; Automation →</span>
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm font-semibold text-brand-charcoal shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-gold active:scale-[0.98]"
              >
                <span>Contact Us</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <BrandCanvas />
          </div>
        </div>

        {/* Two Clear Divisions */}
        <div id="divisions" className="mt-10 sm:mt-12 pt-8 border-t border-brand-border">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-brand-charcoal">
                Two focused teams under one roof
              </h2>
              <p className="mt-1 text-sm sm:text-[15px] text-brand-muted">
                Pick the division that fits what you need right now, or work with both together.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {DIVISIONS.map((d) => (
              <Link
                key={d.href}
                href={d.href}
                onClick={go(d.href)}
                aria-label={`Open ${d.title} division`}
                className={`group relative flex flex-col justify-between rounded-3xl border p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${
                  d.dark
                    ? 'border-brand-charcoal bg-brand-charcoal text-brand-offwhite shadow-card-hover hover:border-brand-gold/70'
                    : 'border-brand-border bg-white text-brand-charcoal shadow-card hover:border-brand-gold hover:shadow-card-hover'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-display text-[10px] font-bold tracking-[0.16em] ${
                        d.dark
                          ? 'bg-white/10 text-brand-gold-bright'
                          : 'bg-brand-gold-soft text-brand-gold-deep border border-brand-gold/25'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" aria-hidden="true" />
                      {d.tag}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        d.dark
                          ? 'border-white/15 text-brand-gold-bright group-hover:border-brand-gold'
                          : 'border-brand-border text-brand-charcoal group-hover:border-brand-gold'
                      }`}
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </div>

                  <h3
                    className={`mt-5 font-display text-2xl sm:text-3xl font-bold tracking-tight ${
                      d.dark ? 'text-brand-offwhite' : 'text-brand-charcoal'
                    }`}
                  >
                    {d.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-[15px] leading-relaxed max-w-lg ${
                      d.dark ? 'text-white/75' : 'text-brand-muted'
                    }`}
                  >
                    {d.desc}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {d.items.map((item) => (
                      <li
                        key={item}
                        className={`rounded-full px-3 py-1 text-xs font-medium border ${
                          d.dark
                            ? 'border-white/15 bg-white/5 text-white/85'
                            : 'border-brand-border bg-brand-offwhite text-brand-charcoal'
                        }`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-current/10 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                      d.dark
                        ? 'bg-brand-gold text-brand-charcoal group-hover:bg-brand-gold-bright shadow-gold'
                        : 'bg-brand-charcoal text-brand-offwhite group-hover:bg-brand-ink'
                    }`}
                  >
                    {d.cta}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
