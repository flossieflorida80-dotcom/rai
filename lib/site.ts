export const company = {
  name: 'Rai Cement Limited',
  shortName: 'Rai Cement',
  tagline: 'Quality Assured',
  established: 'January 2017',
  phoneDisplay: '+254 746 392 602',
  phoneLocal: '0746 392 602',
  phoneE164: '+254746392602',
  whatsapp: '254746392602',
  email: 'raicement33@gmail.com',
  address: 'Awasi, Kericho–Kisumu Highway, Nyanza Region, Kenya',
  hours: 'Mon – Sat: 8:00 AM – 6:00 PM',
  standard: 'EAS 18-1',
  regions: ['North Rift', 'South Rift', 'Nyanza', 'Western', 'Regional border economies'],
} as const

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.rai-cement.com').replace(/\/$/, '')

export const mainNav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/products', label: 'Products' },
  { href: '/quality', label: 'Quality' },
  { href: '/bulk-orders', label: 'Bulk Orders' },
  { href: '/contact', label: 'Contact' },
] as const

export const secondaryNav = [
  { href: '/industries', label: 'Industries We Serve' },
  { href: '/technical', label: 'Technical Information' },
  { href: '/cart', label: 'Cart' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms & Conditions' },
] as const

export const whatsappLink = (message = 'Hello Rai Cement, I would like to enquire about cement.') =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`
