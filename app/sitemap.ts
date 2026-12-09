import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://caiodcamargo.com';
  const locales = ['en', 'pt', 'es'] as const;
  const now = new Date();

  const localeAlternates = (suffix = '') => ({
    languages: {
      en: `${baseUrl}/en${suffix}`,
      pt: `${baseUrl}/pt${suffix}`,
      es: `${baseUrl}/es${suffix}`,
    },
  });

  const entries: MetadataRoute.Sitemap = [
    // Primary multilingual landing pages
    ...locales.map((locale) => ({
      url: `${baseUrl}/${locale}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 1.0,
      alternates: localeAlternates(''),
    })),

    // Bio link hubs
    ...locales.map((locale) => ({
      url: `${baseUrl}/${locale}/bio`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: localeAlternates('/bio'),
    })),

    // GEO AI discovery documents
    {
      url: `${baseUrl}/llms.txt`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/llms-full.txt`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
  ];

  return entries;
}
