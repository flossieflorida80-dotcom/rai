import type { Metadata } from 'next'
import { ProductCatalogue } from '@/components/products/product-catalogue'
import { PageHero } from '@/components/site/page-hero'

export const metadata: Metadata = {
  title: 'DUMU Cement Products — Order Online',
  description:
    'Browse and order DUMU 32.5N, DUMU ULTRA 42.5 and DUMU ULTRA PLUS 42.5 cement from Rai Cement, a leading cement manufacturer in Kenya.',
  alternates: { canonical: '/products' },
}

export default function ProductsPage() {
  return (
    <>
      <PageHero
        kicker="Products"
        title="The DUMU cement range."
        description="Choose a grade, enter the number of 50 kg bags, and order online in minutes. No account required."
        image="/images/packaging-line.png"
      />
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
        <ProductCatalogue />
      </section>
    </>
  )
}
