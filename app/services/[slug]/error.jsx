'use client';
import Link from 'next/link';
import { Eyebrow } from '@/components/Parts';

export default function ServiceError({ reset }) {
  return (
    <section className="bg-brand-offwhite pt-36 pb-24 border-b border-brand-border">
      <div className="container-shell max-w-xl text-center">
        <Eyebrow>SOMETHING WENT WRONG</Eyebrow>
        <h1 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold text-brand-charcoal">
          We couldn&apos;t load this service page.
        </h1>
        <p className="mt-3 text-base text-brand-muted">
          Please try refreshing the page, or return to our services overview.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset?.()}
            className="rounded-xl bg-brand-charcoal px-5 py-3 text-sm font-semibold text-brand-offwhite hover:bg-brand-ink transition-colors"
          >
            Try Again
          </button>
          <Link
            href="/#services"
            className="rounded-xl border border-brand-border bg-white px-5 py-3 text-sm font-semibold text-brand-charcoal hover:border-brand-gold transition-colors"
          >
            Back to Services
          </Link>
        </div>
      </div>
    </section>
  );
}
