'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Logo from './Logo';

const STORAGE_KEY = 'uplink-inquiry-dismissed';

export default function InquiryModal() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState({ state: 'idle', msg: '' });
  const overlayRef = useRef(null);
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const abortRef = useRef(null);

  const closeModal = useCallback(() => {
    abortRef.current?.abort();
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {}

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !overlayRef.current || !dialogRef.current) {
      setOpen(false);
      return;
    }

    gsap.to(dialogRef.current, {
      opacity: 0,
      scale: 0.96,
      y: 10,
      duration: 0.22,
      ease: 'power2.in',
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.24,
      ease: 'power2.in',
      onComplete: () => setOpen(false),
    });
  }, []);

  // Auto-open once per session shortly after the site loads for the first time.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {}

    let opened = false;
    let timer;
    let fallbackTimer;

    const triggerOpen = () => {
      if (opened) return;
      try {
        if (sessionStorage.getItem(STORAGE_KEY)) return;
      } catch {}
      opened = true;
      setOpen(true);
    };

    const scheduleOpen = (delay = 700) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(triggerOpen, delay);
    };

    if (sessionStorage.getItem('up-pre')) {
      scheduleOpen(700);
    } else {
      window.addEventListener('uplink-ready', () => scheduleOpen(650), { once: true });
      fallbackTimer = window.setTimeout(triggerOpen, 1800);
    }

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  // Also allow manual trigger via custom event.
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener('uplink-open-inquiry', onOpen);
    return () => {
      abortRef.current?.abort();
      window.removeEventListener('uplink-open-inquiry', onOpen);
    };
  }, []);

  // Entrance animation, scroll lock, and Escape key handling.
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && overlayRef.current && dialogRef.current) {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.32, ease: 'power2.out' }
      );
      gsap.fromTo(
        dialogRef.current,
        { opacity: 0, scale: 0.95, y: 16 },
        { opacity: 1, scale: 1, y: 0, duration: 0.38, ease: 'power3.out', clearProps: 'transform' }
      );
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
    };
  }, [open, closeModal]);

  const handleOpenFullContact = () => {
    closeModal();
    window.setTimeout(() => {
      const el = document.getElementById('contact');
      if (!el) return;
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -84, duration: 1.0 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 280);
  };

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    const name = String(data.name || '').trim();
    const email = String(data.email || '').trim();
    if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setStatus({ state: 'err', msg: 'Please enter your full name and a valid email address.' });
      return;
    }

    if (status.state === 'sending') return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus({ state: 'sending', msg: 'Sending your inquiry…' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.message || json.error || 'Could not send inquiry. Please try again.');
      form.reset();
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {}
      setStatus({
        state: 'ok',
        msg: 'Inquiry received. Our team will respond within 1 business day.',
      });
    } catch (err) {
      if (err?.name === 'AbortError') return;
      setStatus({ state: 'err', msg: err.message });
    }
  }

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={(e) => {
        if (e.target === overlayRef.current) closeModal();
      }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/65 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      data-lenis-prevent
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-[1180px] max-h-[92svh] overflow-y-auto rounded-3xl border border-white/15 bg-brand-offwhite shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        data-lenis-prevent
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close inquiry modal"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border-strong bg-white/95 text-brand-charcoal shadow-sm transition-all duration-200 hover:scale-105 hover:border-brand-gold hover:bg-white active:scale-95"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* LEFT SECTION: Dark Charcoal with Subtle Grid */}
        <div
          className="lg:col-span-5 relative overflow-hidden bg-brand-charcoal text-brand-offwhite p-7 sm:p-10 flex flex-col justify-between gap-8"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        >
          <div>
            <div className="flex items-center gap-3">
              <Logo className="w-9 h-9" />
              <div className="leading-none">
                <span className="block font-display text-[15px] font-extrabold tracking-[0.14em] text-brand-offwhite">
                  UPLINK
                </span>
                <span className="mt-0.5 block font-display text-[9px] font-semibold tracking-[0.26em] text-brand-gold">
                  ENTERPRISES
                </span>
              </div>
            </div>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" aria-hidden="true" />
              <span className="font-display text-[10px] font-bold tracking-[0.22em] text-brand-gold-bright">
                UPLINK TECHNOLOGIES
              </span>
            </div>

            <h2
              id="inquiry-modal-title"
              className="mt-5 font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.1] text-brand-offwhite"
            >
              Tell us what you&apos;re building.
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-white/70 max-w-sm">
              Whether you need resilient IT infrastructure or custom software and AI automation, our specialists will help you scope the fastest path forward.
            </p>
          </div>

          <div className="space-y-3.5 border-t border-white/10 pt-6">
            <a
              href="mailto:enterpriseuplink@gmail.com"
              className="group flex items-center gap-3.5 text-sm text-white/85 hover:text-brand-gold-bright transition-colors"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 text-brand-gold">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
                  <path d="m3 7 9 6 9-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="truncate font-medium">enterpriseuplink@gmail.com</span>
            </a>

            <a
              href="tel:+919852111026"
              className="group flex items-center gap-3.5 text-sm text-white/85 hover:text-brand-gold-bright transition-colors"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 text-brand-gold">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="font-medium">+91 98521 11026</span>
            </a>

            <div className="flex items-start gap-3.5 text-sm text-white/75">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 text-brand-gold">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 21s-7-5.686-7-11a7 7 0 1 1 14 0c0 5.314-7 11-7 11Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.7" />
                </svg>
              </span>
              <span className="leading-snug">
                B/37, Ganga Road, Baridih, Jamshedpur – 831017
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION: Warm White Inquiry Form */}
        <div className="lg:col-span-7 bg-brand-offwhite p-6 sm:p-10 flex flex-col justify-center">
          <div className="pr-10">
            <span className="font-display text-[11px] font-bold tracking-[0.2em] text-brand-gold-deep uppercase">
              QUICK PROJECT INQUIRY
            </span>
            <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-charcoal">
              Get a response within 1 business day
            </h3>
          </div>

          {status.state === 'ok' ? (
            <div className="mt-8 rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-card">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 13l4 4L19 7"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h4 className="mt-4 font-display text-xl font-bold text-brand-charcoal">
                Thank you for reaching out
              </h4>
              <p className="mt-2 text-sm sm:text-[15px] text-brand-muted leading-relaxed">
                {status.msg}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-charcoal px-5 py-2.5 text-sm font-semibold text-brand-offwhite transition-all hover:bg-brand-ink"
                >
                  Continue exploring
                </button>
              </div>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Honeypot */}
              <input
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px]"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-brand-charcoal mb-1.5">
                    Full Name <span className="text-brand-gold-deep">*</span>
                  </span>
                  <input
                    required
                    name="name"
                    placeholder="Your full name"
                    autoComplete="name"
                    className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-brand-subtle transition-colors focus:border-brand-gold focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-brand-charcoal mb-1.5">
                    Email Address <span className="text-brand-gold-deep">*</span>
                  </span>
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-brand-subtle transition-colors focus:border-brand-gold focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-brand-charcoal mb-1.5">
                    Phone / WhatsApp
                  </span>
                  <input
                    name="phone"
                    placeholder="+91 00000 00000"
                    inputMode="tel"
                    autoComplete="tel"
                    className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-brand-subtle transition-colors focus:border-brand-gold focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-brand-charcoal mb-1.5">
                    Service Interested
                  </span>
                  <select
                    name="service"
                    className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-charcoal transition-colors focus:border-brand-gold focus:outline-none"
                  >
                    <option>IT Services</option>
                    <option>Software &amp; Automation</option>
                    <option>Not sure yet</option>
                  </select>
                </label>

                <label className="block sm:col-span-2">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-brand-charcoal mb-1.5">
                    Project Details
                  </span>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Briefly describe your goals, timeline, or challenges..."
                    className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-brand-subtle transition-colors focus:border-brand-gold focus:outline-none resize-y"
                  />
                </label>
              </div>

              {status.state === 'err' && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                >
                  {status.msg}
                </div>
              )}

              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleOpenFullContact}
                    className="text-xs font-semibold text-brand-charcoal underline underline-offset-4 decoration-brand-gold hover:text-brand-gold-deep transition-colors"
                  >
                    Open Full Contact Page
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="text-xs font-medium text-brand-muted hover:text-brand-charcoal transition-colors"
                  >
                    Skip for Now
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={status.state === 'sending'}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-charcoal px-6 py-3 text-sm font-semibold text-brand-offwhite shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-ink active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none"
                >
                  {status.state === 'sending' ? (
                    <>
                      <span
                        className="h-4 w-4 animate-spin rounded-full border-2 border-brand-gold border-t-transparent"
                        aria-hidden="true"
                      />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <span>Send Inquiry</span>
                      <span className="text-brand-gold-bright">→</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
