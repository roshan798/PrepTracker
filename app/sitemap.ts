import type { MetadataRoute } from 'next';
import { PREDEFINED_ROADMAPS } from '@/data/data';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...PREDEFINED_ROADMAPS.map((roadmap) => ({
      url: `${SITE_URL}/roadmaps/${roadmap.id}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
