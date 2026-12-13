import { Manrope, DM_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Chrome from '@/components/Chrome';
import AccentTheme from '@/components/AccentTheme';
import SmoothScroll from '@/components/SmoothScroll';
import InquiryModal from '@/components/InquiryModal';
import Fx from '@/components/Fx';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['400', '500', '600', '700', '800'],
});
const dm = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm',
  weight: ['400', '500', '600'],
});
const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://uplink-enterprises.vercel.app';

export const metadata = {
  metadataBase: new URL(site),
  title: {
    default: 'Uplink Enterprises – Your 360° IT Products & Services Partner',
    template: '%s | Uplink Enterprises',
  },
  description:
    'Uplink Enterprises runs two divisions: IT Services (infrastructure, security, cloud, support) and Software & Automation (custom software, AI, workflows, CRM/ERP, APIs). Jamshedpur, India.',
  openGraph: {
    title: 'Uplink Enterprises',
    description: 'IT Services and Software & Automation under one roof.',
    type: 'website',
    siteName: 'Uplink Enterprises',
  },
  alternates: { canonical: '/' },
};

export const viewport = { themeColor: '#F5F2EA', viewportFit: 'cover' };

const ld = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Uplink Enterprises',
  url: site,
  telephone: '+91 98521 11026',
  email: 'enterpriseuplink@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'B/37, Ganga Road, Baridih',
    addressLocality: 'Jamshedpur',
    postalCode: '831017',
    addressCountry: 'IN',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${dm.variable}`}>
      <body className="bg-white text-brand-charcoal font-body antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <SmoothScroll />
        <Chrome />
        <AccentTheme />
        <Header />
        <InquiryModal />
        <main className="relative z-[1]">
          {children}
          <Contact />
        </main>
        <Footer />
        <Fx />
      </body>
    </html>
  );
}
