import { MetadataRoute } from 'next'

const SITE_URL = 'https://meek-torrone-bbdcae.netlify.app'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
  ]
}
