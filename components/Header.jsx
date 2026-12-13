'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import WipeLink from './WipeLink';

const DIVISIONS = [
  {
    href: '/it-services',
    tag: 'DIVISION 01',
    title: 'IT Services',
    desc: 'Infrastructure, security, cloud & 24/7 enterprise support.',
  },
  {
    href: '/software-automation',
    tag: 'DIVISION 02',
    title: 'Software & Automation',
    desc: 'Custom software, AI, workflows, CRM/ERP & APIs.',
  },
];

const navLinkClass =
  'relative py-1.5 text-sm font-medium text-brand-muted transition-all duration-200 hover:-translate-y-[1px] hover:text-brand-charcoal after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:rounded-full after:bg-brand-gold after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100';

export default function Header() {
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setDropOpen(false);
  }, [path]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setDropOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onClickOutside);
    };
  }, []);

  const isDivisionActive = path === '/it-services' || path === '/software-automation';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-brand-border shadow-[0_4px_20px_-12px_rgba(23,23,23,0.1)]'
          : 'bg-white/82 backdrop-blur-md border-b border-brand-border/75'
      }`}
    >
      <div className="container-shell flex h-[72px] items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0 group"
          aria-label="Uplink Enterprises home"
        >
          <Logo className="w-9 h-9 transition-transform duration-300 group-hover:scale-[1.04]" />
          <div className="leading-none">
            <span className="block font-display text-[15px] font-extrabold tracking-[0.14em] text-brand-charcoal transition-colors group-hover:text-black">
              UPLINK
            </span>
            <span className="mt-0.5 block font-display text-[9px] font-semibold tracking-[0.26em] text-brand-gold-deep">
              ENTERPRISES
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-7">
          <Link href="/#about" className={navLinkClass}>
            About
          </Link>

          {/* Divisions Dropdown */}
          <div
            ref={dropRef}
            className="relative"
            onMouseEnter={() => setDropOpen(true)}
            onMouseLeave={() => setDropOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropOpen((v) => !v)}
              aria-expanded={dropOpen}
              className={`relative inline-flex items-center gap-1.5 py-1.5 text-sm font-medium transition-all duration-200 hover:-translate-y-[1px] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:rounded-full after:bg-brand-gold after:origin-left after:transition-transform after:duration-300 ${
                isDivisionActive
                  ? 'text-brand-charcoal font-semibold after:scale-x-100'
                  : 'text-brand-muted hover:text-brand-charcoal after:scale-x-0 hover:after:scale-x-100'
              }`}
            >
              <span>Divisions</span>
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${dropOpen ? 'rotate-180 text-brand-gold-deep' : ''}`}
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 6l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div
              className={`absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[350px] transition-all duration-250 ease-out origin-top ${
                dropOpen
                  ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 scale-95 -translate-y-1.5 pointer-events-none'
              }`}
            >
              <div className="rounded-2xl border border-brand-border bg-white p-2 shadow-card-hover">
                {DIVISIONS.map((d) => {
                  const active = path === d.href;
                  return (
                    <WipeLink
                      key={d.href}
                      href={d.href}
                      onClick={() => setDropOpen(false)}
                      className={`group/item block rounded-xl p-3.5 transition-all duration-200 ${
                        active
                          ? 'bg-brand-gold-soft/80 border border-brand-gold/40'
                          : 'hover:bg-brand-offwhite border border-transparent hover:border-brand-border'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-[10px] font-bold tracking-[0.18em] text-brand-gold-deep">
                          {d.tag}
                        </span>
                        <span className="text-xs text-brand-charcoal font-semibold transition-transform duration-200 group-hover/item:translate-x-1">
                          →
                        </span>
                      </div>
                      <div className="mt-1 font-display text-[15px] font-bold text-brand-charcoal">
                        {d.title}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">{d.desc}</p>
                    </WipeLink>
                  );
                })}
                <div className="mt-1 border-t border-brand-border pt-1.5 px-2 pb-1">
                  <Link
                    href="/"
                    onClick={() => setDropOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-2 py-1.5 text-xs font-medium transition-colors ${
                      path === '/'
                        ? 'text-brand-charcoal font-semibold bg-brand-offwhite'
                        : 'text-brand-muted hover:text-brand-charcoal hover:bg-brand-offwhite'
                    }`}
                  >
                    <span>Overview: All Divisions</span>
                    <span>↗</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Link href="/#services" className={navLinkClass}>
            Services
          </Link>
          <Link href="/#approach" className={navLinkClass}>
            Approach
          </Link>
          <a href="#contact" className={navLinkClass}>
            Contact
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="group/cta inline-flex items-center gap-2 rounded-xl bg-brand-charcoal px-4 py-2.5 text-xs sm:text-sm font-semibold text-brand-offwhite shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-ink hover:shadow-md active:scale-[0.98] whitespace-nowrap"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-brand-gold transition-transform duration-200 group-hover/cta:scale-125"
              aria-hidden="true"
            />
            <span>Start a project</span>
            <span
              className="text-brand-gold-bright transition-transform duration-200 group-hover/cta:translate-x-0.5"
              aria-hidden="true"
            >
              ↗
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-border bg-brand-offwhite text-brand-charcoal transition-all duration-200 hover:border-brand-gold active:scale-95"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 border-t border-brand-border bg-white ${
          menuOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0 border-t-0'
        }`}
      >
        <div className="container-shell py-4 flex flex-col gap-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pb-2">
            {DIVISIONS.map((d) => {
              const active = path === d.href;
              return (
                <WipeLink
                  key={d.href}
                  href={d.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl border p-3 transition-colors ${
                    active
                      ? 'border-brand-gold/50 bg-brand-gold-soft/70'
                      : 'border-brand-border bg-brand-offwhite hover:border-brand-gold/40'
                  }`}
                >
                  <span className="block font-display text-[10px] font-bold tracking-[0.18em] text-brand-gold-deep">
                    {d.tag}
                  </span>
                  <span className="mt-0.5 block font-display text-sm font-bold text-brand-charcoal">
                    {d.title}
                  </span>
                </WipeLink>
              );
            })}
          </div>
          <Link
            href="/#about"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg px-3 py-2 text-sm font-medium text-brand-charcoal hover:bg-brand-offwhite transition-colors"
          >
            About
          </Link>
          <Link
            href="/#services"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg px-3 py-2 text-sm font-medium text-brand-charcoal hover:bg-brand-offwhite transition-colors"
          >
            Services
          </Link>
          <Link
            href="/#approach"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg px-3 py-2 text-sm font-medium text-brand-charcoal hover:bg-brand-offwhite transition-colors"
          >
            Approach
          </Link>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg px-3 py-2 text-sm font-medium text-brand-charcoal hover:bg-brand-offwhite transition-colors"
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
