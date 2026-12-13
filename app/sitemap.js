import { SERVICE_SLUGS } from '@/lib/services';

const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://uplink-enterprises.vercel.app';

export default function sitemap() {
  const routes = ['', '/it-services', '/software-automation', ...SERVICE_SLUGS.map((s) => `/services/${s}`)];
  return routes.map((p) => ({ url: base + p, lastModified: new Date() }));
}
