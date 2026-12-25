import type { MetadataRoute } from 'next';
import { absoluteUrl, allRoutes, PT_ONLY_ROUTES } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const soPt = PT_ONLY_ROUTES.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));
  const bilingues = allRoutes().flatMap(({ pt, en }) => {
    const alternates = {
      languages: { 'pt-BR': absoluteUrl(pt), en: absoluteUrl(en) },
    };
    const priority = pt === '/' ? 1 : pt === '/portfolio/' || pt === '/agentes/' ? 0.8 : 0.7;
    return [
      { url: absoluteUrl(pt), changeFrequency: 'monthly' as const, priority, alternates },
      { url: absoluteUrl(en), changeFrequency: 'monthly' as const, priority: priority * 0.9, alternates },
    ];
  });
  return [...bilingues, ...soPt];
}
