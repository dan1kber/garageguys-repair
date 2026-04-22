import type { MetadataRoute } from 'next'

// Force dynamic rendering — ensures VERCEL_ENV is read at request time, not build time.
// Without this, Next.js may cache the robots response and the env gate would not work
// on preview vs. production deployments.
// Per RESEARCH.md Open Question 2 recommendation.
export const dynamic = 'force-dynamic'

export default function robots(): MetadataRoute.Robots {
  // CRITICAL: Read VERCEL_ENV inside the function body, not at module scope.
  // Module-scope reads may be evaluated at build time and cached.
  // Per D-15: production allows crawling; all other environments block indexing.
  const isProduction = process.env.VERCEL_ENV === 'production'

  return {
    rules: {
      userAgent: '*',
      allow: isProduction ? '/' : undefined,
      disallow: isProduction ? undefined : '/',
    },
    sitemap: 'https://garageguys.repair/sitemap.xml',
  }
}
