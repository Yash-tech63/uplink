'use client';
import { useEffect, useRef, useState } from 'react';
import { Eyebrow } from './Parts';

export default function Contact() {
  const [s, setS] = useState({
    state: 'idle',
    msg: 'Your details will only be used to respond to your enquiry.',
  });
  const abortRef = useRef(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function submit(e) {
    e.preventDefault();
    if (s.state === 'sending') return;

    const f = e.currentTarget;
    const d = Object.fromEntries(new FormData(f));
    const name = String(d.name || '').trim();
    const email = String(d.email || '').trim();
    if (!name) {
      setS({ state: 'err', msg: 'Please enter your full name so we know who to address.' });
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setS({ state: 'err', msg: 'Please enter a valid email address (e.g. you@company.com).' });
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setS({ state: 'sending', msg: 'Sending your enquiry…' });
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(d),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.message || j.error || 'Something went wrong.');
      f.reset();
      setS({
        state: 'ok',
        msg: j.message || 'Thank you. We have received your enquiry and will reply shortly.',
      });
    } catch (err) {
      if (err?.name === 'AbortError') return;
      setS({ state: 'err', msg: err.message });
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white border-t border-brand-border">
      <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Left Info */}
        <div className="lg:col-span-5">
          <Eyebrow>05 / START A CONVERSATION</Eyebrow>
          <h2 data-r className="mt-5 font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.1]">
            Let&apos;s build what&apos;s next.
          </h2>
          <p data-r className="mt-4 text-base sm:text-lg leading-relaxed text-brand-muted">
            Tell us what you&apos;re working on. Our specialists will help you find the right path, from first conversation to full-scale delivery.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href="tel:+919852111026"
              data-r
              className="group flex items-center gap-4 rounded-2xl border border-brand-border bg-brand-offwhite p-4 transition-all duration-200 hover:border-brand-gold"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gold-soft border border-brand-gold/30 text-brand-gold-deep">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div className="min-w-0">
                <small className="block font-display text-[11px] font-bold tracking-[0.16em] text-brand-subtle">
                  CALL US
                </small>
                <b className="mt-0.5 block font-display text-base font-bold text-brand-charcoal group-hover:text-brand-gold-deep transition-colors">
                  +91 98521 11026
                </b>
              </div>
            </a>

            <a
              href="mailto:enterpriseuplink@gmail.com"
              data-r
              className="group flex items-center gap-4 rounded-2xl border border-brand-border bg-brand-offwhite p-4 transition-all duration-200 hover:border-brand-gold"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gold-soft border border-brand-gold/30 text-brand-gold-deep">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  />
                  <path
                    d="m3 7 9 6 9-6"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div className="min-w-0">
                <small className="block font-display text-[11px] font-bold tracking-[0.16em] text-brand-subtle">
                  EMAIL US
                </small>
                <b className="mt-0.5 block font-display text-base font-bold text-brand-charcoal break-all group-hover:text-brand-gold-deep transition-colors">
                  enterpriseuplink@gmail.com
                </b>
              </div>
            </a>

            <div
              data-r
              className="flex items-start gap-4 rounded-2xl border border-brand-border bg-brand-offwhite p-4"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gold-soft border border-brand-gold/30 text-brand-gold-deep">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 21s-7-5.686-7-11a7 7 0 1 1 14 0c0 5.314-7 11-7 11Z"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  />
                  <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.75" />
                </svg>
              </span>
              <div className="min-w-0">
                <small className="block font-display text-[11px] font-bold tracking-[0.16em] text-brand-subtle">
                  REGISTERED OFFICE
                </small>
                <b className="mt-0.5 block font-display text-sm sm:text-base font-semibold text-brand-charcoal leading-snug">
                  B/37, Ganga Road, Baridih,
                  <br />
                  Jamshedpur – 831017
                </b>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={submit}
            data-r
            className="relative rounded-3xl border border-brand-border bg-brand-offwhite p-6 sm:p-10 shadow-card space-y-5"
          >
            <div>
              <span className="font-display text-[11px] font-bold tracking-[0.2em] text-brand-gold-deep">
                ENQUIRY / 01
              </span>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-brand-charcoal">
                Request a consultation
              </h3>
            </div>

            {/* Honeypot */}
            <input
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px]"
            />

            <label className="block">
              <span className="block text-sm font-medium text-brand-charcoal mb-1.5">
                Full name <span className="text-brand-gold-deep">*</span>
              </span>
              <input
                required
                name="name"
                placeholder="Your name"
                autoComplete="name"
                className="w-full rounded-xl border border-brand-border bg-white px-4 py-3 text-[15px] text-brand-charcoal placeholder:text-brand-subtle transition-colors focus:border-brand-gold focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-sm font-medium text-brand-charcoal mb-1.5">
                  Email address <span className="text-brand-gold-deep">*</span>
                </span>
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  className="w-full rounded-xl border border-brand-border bg-white px-4 py-3 text-[15px] text-brand-charcoal placeholder:text-brand-subtle transition-colors focus:border-brand-gold focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="block text-sm font-medium text-brand-charcoal mb-1.5">
                  Phone number
                </span>
                <input
                  name="phone"
                  placeholder="+91 00000 00000"
                  inputMode="tel"
                  autoComplete="tel"
                  className="w-full rounded-xl border border-brand-border bg-white px-4 py-3 text-[15px] text-brand-charcoal placeholder:text-brand-subtle transition-colors focus:border-brand-gold focus:outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="block text-sm font-medium text-brand-charcoal mb-1.5">
                How can we help?
              </span>
              <select
                name="service"
                className="w-full rounded-xl border border-brand-border bg-white px-4 py-3 text-[15px] text-brand-charcoal transition-colors focus:border-brand-gold focus:outline-none"
              >
                <option>IT Services</option>
                <option>Software &amp; Automation</option>
                <option>Not sure yet</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-sm font-medium text-brand-charcoal mb-1.5">
                Project details
              </span>
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us about your requirements..."
                className="w-full rounded-xl border border-brand-border bg-white px-4 py-3 text-[15px] text-brand-charcoal placeholder:text-brand-subtle transition-colors focus:border-brand-gold focus:outline-none resize-y"
              />
            </label>

            <button
              type="submit"
              disabled={s.state === 'sending'}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-charcoal px-6 py-3.5 text-sm font-semibold text-brand-offwhite shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-ink disabled:opacity-60 disabled:pointer-events-none"
            >
              {s.state === 'sending' ? (
                <>
                  <span
                    className="h-4 w-4 animate-spin rounded-full border-2 border-brand-gold border-t-transparent"
                    aria-hidden="true"
                  />
                  <span>Sending…</span>
                </>
              ) : (
                <>
                  <span>Send enquiry</span>
                  <span className="text-brand-gold-bright">→</span>
                </>
              )}
            </button>

            <div
              role="status"
              className={`rounded-xl px-4 py-2.5 text-center text-xs sm:text-sm font-medium ${
                s.state === 'err'
                  ? 'bg-red-50 text-red-700 border border-red-200'
                  : s.state === 'ok'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'text-brand-muted'
              }`}
            >
              {s.msg}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
