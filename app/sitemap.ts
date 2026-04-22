import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://garageguys.repair',
      lastModified: new Date('2026-04-21'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
