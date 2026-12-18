import type { MetadataRoute } from 'next';
import { asset, site } from '@/config/site';
import { industries } from '@/content/industries';
import { products } from '@/content/products';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  // Sitemap URLs must be absolute, so it stays empty until the site URL is configured.
  if (!site.url) return [];
  return [
    '/', '/ai/', '/product/', ...products.map((p) => `/product/${p.slug}/`), ...industries.map((i) => `/for/${i.slug}/`),
    '/pricing/', '/security/', '/faq/', '/contact/',
  ].map((path) => ({ url: `${site.url}${asset(path)}` }));
}
