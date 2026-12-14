export type Product = {
  slug: string
  name: string
  strengthClass: string
  cementType: string
  category: 'General Purpose' | 'High Strength' | 'Premium High Strength'
  categoryLabel: string
  shortDescription: string
  description: string
  applications: string[]
  highlights: string[]
  packaging: string
  image: string
  imageAlt: string
  /**
   * Unit price per bag in KES. Set to `null` when no confirmed price is published;
   * the site then shows "Request Current Pricing" and the sales team confirms the price.
   * This file is the single source of truth: the order API recomputes totals from it.
   */
  priceKES: number | null
}

export const products: Product[] = [
  {
    slug: 'dumu-32-5n',
    name: 'DUMU 32.5N',
    strengthClass: '32.5N',
    cementType: 'Portland Pozzolana Cement',
    category: 'General Purpose',
    categoryLabel: 'General Purpose Cement',
    shortDescription: 'Cement for general construction, plastering, masonry, and residential building applications.',
    description:
      'DUMU 32.5N is a Portland Pozzolana Cement suited to general construction, plastering and masonry work, with durability and workability that make it a dependable choice for residential building.',
    applications: ['General construction', 'Plastering', 'Masonry and block work', 'Residential building'],
    highlights: ['High durability', 'Excellent workability', 'Cost-effective', 'Eco-friendly'],
    packaging: '50 kg bag',
    image: '/images/products/dumu-32-5n.jpeg',
    imageAlt: 'Rai Cement DUMU 32.5N general purpose cement 50 kg bag',
    priceKES: null,
  },
  {
    slug: 'dumu-ultra-42-5',
    name: 'DUMU ULTRA 42.5',
    strengthClass: '42.5N',
    cementType: 'Portland Limestone Cement',
    category: 'High Strength',
    categoryLabel: 'High Strength Cement',
    shortDescription:
      'Cement designed for structural construction applications, foundations, columns, and demanding building projects.',
    description:
      'DUMU ULTRA 42.5 is a Portland Limestone Cement for structural applications — foundations, columns and load-bearing structures where superior bonding and long-lasting performance matter.',
    applications: ['Foundations', 'Columns and beams', 'Load-bearing structures', 'Demanding building projects'],
    highlights: ['High strength', 'Structural grade', 'Superior bonding', 'Long-lasting'],
    packaging: '50 kg bag',
    image: '/images/products/dumu-ultra-42-5.jpeg',
    imageAlt: 'Rai Cement DUMU ULTRA 42.5N high strength cement 50 kg bag',
    priceKES: 788.5,
  },
  {
    slug: 'dumu-ultra-plus-42-5',
    name: 'DUMU ULTRA PLUS 42.5',
    strengthClass: '42.5N',
    cementType: 'Ordinary Portland Cement (CEM I)',
    category: 'Premium High Strength',
    categoryLabel: 'Premium High Strength Cement',
    shortDescription:
      'Premium cement for demanding construction and infrastructure applications requiring high strength and early strength development.',
    description:
      'DUMU ULTRA PLUS 42.5 is a premium-grade Ordinary Portland Cement for high-strength applications such as bridges, dams and heavy infrastructure, where early strength development and weather resistance are essential.',
    applications: ['Bridges', 'Dams', 'Heavy infrastructure', 'High-strength structural concrete'],
    highlights: ['Premium quality', 'Maximum strength', 'Fast setting', 'Weather resistant'],
    packaging: '50 kg bag',
    image: '/images/products/dumu-ultra-plus-42-5.jpeg',
    imageAlt: 'Rai Cement DUMU ULTRA PLUS 42.5 premium high strength cement 50 kg bag',
    priceKES: 864.5,
  },
]

export const productCategories = ['All', 'General Purpose', 'High Strength', 'Premium High Strength'] as const

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}

/**
 * Delivery charge in KES applied to delivery orders. `null` means delivery is quoted
 * by the sales team after reviewing the location and quantity.
 */
export const DELIVERY_CHARGE_KES: number | null = null

/** Tax rate applied on top of the listed prices (e.g. 0.16). `null` = not configured. */
export const TAX_RATE: number | null = null
