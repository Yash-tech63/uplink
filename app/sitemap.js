const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://uplink-enterprises.vercel.app';
export default function sitemap() {
  return ['', '/it-services', '/software-automation'].map((p) => ({ url: base + p, lastModified: new Date() }));
}
