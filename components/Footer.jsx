import Link from 'next/link';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-brand-offwhite border-t border-white/10">
      <div className="container-shell py-12 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <Link href="/" className="flex items-center gap-3 w-fit">
              <Logo className="w-9 h-9" />
              <div className="leading-none">
                <span className="block font-display text-[15px] font-extrabold tracking-[0.14em] text-brand-offwhite">
                  UPLINK
                </span>
                <span className="mt-0.5 block font-display text-[9px] font-semibold tracking-[0.26em] text-brand-gold-bright">
                  ENTERPRISES
                </span>
              </div>
            </Link>
            <p className="mt-3 text-xs sm:text-sm text-white/65 max-w-md leading-relaxed">
              B/37, Ganga Road, Baridih, Jamshedpur – 831017 ·{' '}
              <a href="tel:+919852111026" className="hover:text-brand-gold-bright transition-colors">
                +91 98521 11026
              </a>{' '}
              ·{' '}
              <a
                href="mailto:enterpriseuplink@gmail.com"
                className="hover:text-brand-gold-bright transition-colors"
              >
                enterpriseuplink@gmail.com
              </a>
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-white/75">
            <Link href="/" className="hover:text-brand-gold-bright transition-colors">
              Home
            </Link>
            <Link href="/it-services" className="hover:text-brand-gold-bright transition-colors">
              IT Services
            </Link>
            <Link href="/software-automation" className="hover:text-brand-gold-bright transition-colors">
              Software &amp; Automation
            </Link>
            <Link href="/#about" className="hover:text-brand-gold-bright transition-colors">
              About
            </Link>
            <a href="#contact" className="hover:text-brand-gold-bright transition-colors">
              Contact
            </a>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/55">
          <span>© 2026 Uplink Enterprises. All rights reserved.</span>
          <span>Privacy: Enquiry details are used solely to respond to your request and are never shared.</span>
          <span className="text-brand-gold-bright/90">Built for a connected future.</span>
        </div>
      </div>
    </footer>
  );
}
