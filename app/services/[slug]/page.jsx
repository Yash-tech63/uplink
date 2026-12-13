import { notFound } from 'next/navigation';
import ServiceDetailView from '@/components/ServiceDetailView';
import { SERVICES_DETAIL, SERVICE_SLUGS } from '@/lib/services';

const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://uplink-enterprises.vercel.app';

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = SERVICES_DETAIL[slug];
  if (!service) {
    return { title: 'Service Not Found' };
  }

  return {
    title: service.seo.title,
    description: service.seo.description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: `${service.seo.title} | Uplink Enterprises`,
      description: service.seo.description,
      url: `${site}/services/${slug}`,
      type: 'website',
      siteName: 'Uplink Enterprises',
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = SERVICES_DETAIL[slug];
  if (!service) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.seo.description,
    serviceType: service.title,
    url: `${site}/services/${slug}`,
    provider: {
      '@type': 'Organization',
      name: 'Uplink Enterprises',
      url: site,
    },
    areaServed: 'IN',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceDetailView service={service} />
    </>
  );
}
