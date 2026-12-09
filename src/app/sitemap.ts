import type { MetadataRoute } from 'next';
import { ARTICLES } from '@/lib/articles';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${SITE.url}${p}`;
  return [
    { url: u('/'), changeFrequency: 'monthly', priority: 1 },
    { url: u('/journal/'), changeFrequency: 'weekly', priority: 0.6 },
    { url: u('/support/'), changeFrequency: 'yearly', priority: 0.4 },
    { url: u('/privacy/'), changeFrequency: 'yearly', priority: 0.3 },
    { url: u('/terms/'), changeFrequency: 'yearly', priority: 0.3 },
    ...ARTICLES.map((a) => ({ url: u(`/journal/${a.slug}/`), lastModified: a.date, priority: 0.5 })),
  ];
}
