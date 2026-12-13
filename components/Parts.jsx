import Link from 'next/link';
import { Words } from './Text';

export const Eyebrow = ({ children, dark = false }) => (
  <span
    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-display text-[11px] font-bold tracking-[0.18em] uppercase ${
      dark
        ? 'border-white/15 bg-white/5 text-brand-gold-bright'
        : 'border-brand-border bg-brand-offwhite text-brand-charcoal'
    }`}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" aria-hidden="true" />
    {children}
  </span>
);

export const ServiceIcon = ({ name }) => {
  const props = {
    className: 'w-4 h-4 text-brand-gold-deep',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (name) {
    case 'server':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="7" rx="2" />
          <rect x="3" y="13" width="18" height="7" rx="2" />
          <circle cx="7" cy="7.5" r="0.8" fill="currentColor" />
          <circle cx="7" cy="16.5" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...props}>
          <path d="M12 3l7 3v5c0 4.5-3 8.4-7 9.8C8 19.4 5 15.5 5 11V6l7-3Z" />
          <path d="M9.5 12l1.8 1.8 3.5-3.6" />
        </svg>
      );
    case 'cloud':
      return (
        <svg {...props}>
          <path d="M7 18h10a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.2 8.7 3.8 3.8 0 0 0 7 18Z" />
        </svg>
      );
    case 'code':
      return (
        <svg {...props}>
          <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...props}>
          <path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4L12 3Z" />
          <path d="M18.5 16l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
        </svg>
      );
    case 'network':
      return (
        <svg {...props}>
          <circle cx="12" cy="5" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="18" r="2.2" />
          <path d="M12 7.2V12m0 0-4.8 4.2M12 12l4.8 4.2" />
        </svg>
      );
    default:
      return <span className="h-2 w-2 rounded-full bg-brand-gold" aria-hidden="true" />;
  }
};

export const Card = ({ t, p, index, icon, children }) => (
  <article
    data-r
    className="group relative h-full rounded-2xl border border-brand-border bg-white p-5 sm:p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-gold/60 hover:shadow-card-hover flex flex-col justify-between"
  >
    <div>
      <div className="mb-4 flex items-center justify-between">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gold-soft border border-brand-gold/25">
          {icon ? <ServiceIcon name={icon} /> : <span className="h-2 w-2 rounded-full bg-brand-gold" />}
        </span>
        {typeof index === 'number' && (
          <span className="font-display text-xs font-bold tracking-wider text-brand-subtle">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
      </div>
      <h3 className="font-display text-lg sm:text-xl font-bold text-brand-charcoal tracking-tight">
        {t}
      </h3>
      {p && <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-brand-muted">{p}</p>}
      {children}
    </div>
  </article>
);

export const Timeline = ({ items }) => (
  <div className="relative mt-10 pl-10 sm:pl-12 max-w-3xl">
    <div className="absolute left-[15px] top-2 bottom-2 w-px bg-brand-border" aria-hidden="true" />
    <div
      className="tl-line absolute left-[15px] top-2 bottom-2 w-[2px] -ml-[0.5px] bg-brand-gold origin-top"
      aria-hidden="true"
    />
    <div className="space-y-6">
      {items.map(([t, p], i) => (
        <div data-r key={t} className="relative">
          <span className="absolute -left-10 sm:-left-12 top-0.5 grid h-8 w-8 place-items-center rounded-full border border-brand-gold/60 bg-white font-display text-xs font-bold text-brand-charcoal shadow-sm">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="rounded-2xl border border-brand-border bg-white p-5 shadow-card transition-colors hover:border-brand-gold/40">
            <h3 className="font-display text-lg font-bold text-brand-charcoal">{t}</h3>
            <p className="mt-1 text-sm sm:text-[15px] leading-relaxed text-brand-muted">{p}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const PillarBand = ({ label, words }) => (
  <section className="bg-brand-charcoal text-brand-offwhite py-14 sm:py-16 border-y border-white/10">
    <div className="container-shell flex flex-col md:flex-row md:items-center md:justify-between gap-6">
      <div className="flex items-center gap-2.5">
        <span className="h-2 w-2 rounded-full bg-brand-gold" aria-hidden="true" />
        <span className="font-display text-xs font-bold tracking-[0.22em] text-brand-gold-bright uppercase">
          {label}
        </span>
      </div>
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
        {words.map((w, idx) => (
          <h2
            key={w}
            data-r
            className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight ${
              idx === words.length - 1 ? 'text-brand-gold-bright' : 'text-brand-offwhite'
            }`}
          >
            {w}
          </h2>
        ))}
      </div>
    </div>
  </section>
);

export const Pin = PillarBand;

export const Orbit = ({ items, title, sub }) => (
  <div className="relative mx-auto w-[280px] sm:w-[340px] lg:w-[380px] aspect-square select-none">
    <div className="orbit-ring absolute inset-0 rounded-full border border-dashed border-brand-border-strong">
      {items.map((t, i) => {
        const angle = (360 / items.length) * i;
        return (
          <div
            key={t}
            className="absolute left-1/2 top-1/2"
            style={{
              transform: `rotate(${angle}deg) translateY(clamp(-175px, -36vw, -125px)) rotate(${-angle}deg)`,
            }}
          >
            <div className="-translate-x-1/2 -translate-y-1/2">
              <div className="orbit-counter whitespace-nowrap rounded-xl border border-brand-border bg-white px-3.5 py-1.5 font-display text-xs font-semibold text-brand-charcoal shadow-card">
                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-brand-gold align-middle" />
                {t}
              </div>
            </div>
          </div>
        );
      })}
    </div>

    <div className="absolute inset-[16%] rounded-full border border-brand-border/80" />
    <div className="absolute inset-[28%] grid place-items-center rounded-full border border-brand-charcoal/15 bg-brand-charcoal text-center text-brand-offwhite shadow-card-hover p-4">
      <div>
        <b className="block font-display text-lg sm:text-xl font-extrabold tracking-[0.14em] text-brand-offwhite">
          {title}
        </b>
        <small className="mt-1 block font-display text-[9px] font-semibold tracking-[0.2em] text-brand-gold-bright">
          {sub}
        </small>
      </div>
    </div>
  </div>
);

export const Hero = ({ eyebrow, title, lead, cta, orbit }) => (
  <section className="relative overflow-hidden bg-brand-offwhite bg-grid-pattern pt-28 pb-14 sm:pt-32 sm:pb-20 border-b border-brand-border">
    <div className="container-shell">
      <div className="mb-7 flex items-center gap-2 text-xs font-medium text-brand-muted">
        <Link href="/" className="hover:text-brand-charcoal transition-colors">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-brand-charcoal font-semibold">{eyebrow}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.08] text-brand-charcoal max-w-2xl">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-brand-muted max-w-xl">
            {lead}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">{cta}</div>
        </div>

        <div className="lg:col-span-5 flex justify-center">{orbit}</div>
      </div>
    </div>
  </section>
);

export { Words };
