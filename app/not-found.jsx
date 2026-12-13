import Link from 'next/link';
import { Eyebrow } from '@/components/Parts';

export default function NotFound() {
  return (
    <section className="bg-brand-offwhite bg-grid-pattern pt-36 pb-24 border-b border-brand-border">
      <div className="container-shell max-w-2xl text-center">
        <Eyebrow>404 · PAGE NOT FOUND</Eyebrow>
        <h1 className="mt-5 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-charcoal">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-brand-muted">
          The page may have moved or the link might be incorrect. Return to our home gateway or explore one of our specialist divisions.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-charcoal px-5 py-3 text-sm font-semibold text-brand-offwhite transition-all hover:-translate-y-0.5 hover:bg-brand-ink"
          >
            Back to Home
          </Link>
          <Link
            href="/it-services"
            className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-white px-5 py-3 text-sm font-semibold text-brand-charcoal transition-all hover:border-brand-gold"
          >
            IT Services
          </Link>
          <Link
            href="/software-automation"
            className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-white px-5 py-3 text-sm font-semibold text-brand-charcoal transition-all hover:border-brand-gold"
          >
            Software &amp; Automation
          </Link>
        </div>
      </div>
    </section>
  );
}
