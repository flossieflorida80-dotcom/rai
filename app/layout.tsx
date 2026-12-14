import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Manrope } from 'next/font/google'
import { Toaster } from 'sonner'
import { FloatingActions } from '@/components/site/floating-actions'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { company, siteUrl } from '@/lib/site'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Rai Cement Kenya — DUMU Cement Manufacturer & Supplier',
    template: '%s | Rai Cement Limited',
  },
  description:
    'Rai Cement Limited manufactures DUMU cement in Awasi, Kenya. Order DUMU 32.5N, DUMU ULTRA 42.5 and DUMU ULTRA PLUS 42.5 online, or request bulk cement supply for construction projects.',
  keywords: [
    'Rai Cement Kenya',
    'DUMU Cement',
    'Cement Supplier Kenya',
    'Cement Manufacturer Kenya',
    'Cement for Construction',
    'Bulk Cement Orders Kenya',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: siteUrl,
    siteName: company.name,
    title: 'Rai Cement Limited — Strength That Builds Tomorrow',
    description: 'Premium DUMU cement engineered for stronger homes, stronger infrastructure and a stronger future.',
    images: [{ url: '/images/hero-plant.png', width: 1536, height: 864, alt: 'Rai Cement manufacturing plant' }],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/images/logo.jpeg', apple: '/images/logo.jpeg' },
}

export const viewport: Viewport = {
  themeColor: '#13304f',
  width: 'device-width',
  initialScale: 1,
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.name,
  url: siteUrl,
  logo: `${siteUrl}/images/logo.jpeg`,
  foundingDate: '2017-01',
  email: company.email,
  telephone: company.phoneE164,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kericho–Kisumu Highway',
    addressLocality: 'Awasi',
    addressRegion: 'Nyanza',
    addressCountry: 'KE',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${jetbrains.variable} bg-background`}>
      <body className="min-h-dvh font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:bg-gold focus:px-4 focus:py-2 focus:text-gold-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <FloatingActions />
        <Toaster position="top-center" richColors closeButton />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
