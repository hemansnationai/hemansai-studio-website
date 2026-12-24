import type { MetadataRoute } from 'next';
import { legal, menu } from '@/data/site';
import { site } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', ...menu.map((p) => p.href), '/contact-us', ...legal.map((p) => p.href)].map((path) => ({ url: site + path }));
}
