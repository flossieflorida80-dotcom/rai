import type { MetadataRoute } from 'next'
import { products } from '@/lib/products'
import { siteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/about', '/products', '/bulk-orders', '/industries', '/quality', '/technical', '/contact', '/privacy', '/terms']
  return [
    ...pages.map((p) => ({
      url: `${siteUrl}${p}`,
      changeFrequency: 'monthly' as const,
      priority: p === '' ? 1 : p === '/products' ? 0.9 : 0.6,
    })),
    ...products.map((p) => ({
      url: `${siteUrl}/products/${p.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
