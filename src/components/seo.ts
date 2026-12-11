import type { Metadata } from 'next';
import { asset, site } from '@/config/site';

/** Per-page title, description, canonical and social tags. URL-based tags appear only when the site URL is known. */
export function meta({ title, description, path, index = true }: { title: string; description: string; path: string; index?: boolean }): Metadata {
  const url = site.url ? `${site.url}${asset(path)}` : undefined;
  const full = path === '/' ? title : `${title} · ${site.name}`;
  const image = site.url ? `${site.url}${asset('/og.png')}` : undefined;
  return {
    title: { absolute: full },
    description,
    alternates: url ? { canonical: url } : undefined,
    robots: index ? undefined : { index: false, follow: true },
    openGraph: { type: 'website', siteName: site.name, title: full, description, url, images: image ? [image] : undefined },
    twitter: { card: image ? 'summary_large_image' : 'summary', title: full, description, images: image ? [image] : undefined },
  };
}
