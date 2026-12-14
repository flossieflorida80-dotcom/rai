import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { ProductCard } from '@/components/products/product-card'
import { SectionHeading } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { products } from '@/lib/products'

export function ProductRange() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              kicker="The DUMU range"
              title="Three grades. One standard of strength."
              description="From plastering and block work to bridges and dams — choose the DUMU cement engineered for your application, then order by the bag."
            />
          </Reveal>
          <Reveal delay={100}>
            <Link href="/products" className="flex items-center gap-2 font-semibold text-primary hover:underline">
              View full catalogue
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100} className="h-full">
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
