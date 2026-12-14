import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { getProduct } from '@/lib/products'
import { cta, eyebrow } from '@/lib/ui'

export const metadata: Metadata = {
  title: 'Industries We Serve — Cement for Construction',
  description:
    'Rai Cement supplies DUMU cement for residential, commercial, structural and heavy infrastructure construction, and for hardware retailers across Kenya.',
  alternates: { canonical: '/industries' },
}

const industries = [
  {
    title: 'Residential construction',
    body: 'Homeowners, fundis and small builders rely on dependable cement for block work, plastering, screeds and general construction.',
    products: ['dumu-32-5n', 'dumu-ultra-42-5'],
    image: '/images/construction-site.png',
  },
  {
    title: 'Commercial & structural building',
    body: 'Foundations, columns, beams and load-bearing frames for apartments, offices and commercial developments.',
    products: ['dumu-ultra-42-5', 'dumu-ultra-plus-42-5'],
    image: '/images/packaging-line.png',
  },
  {
    title: 'Roads, bridges & dams',
    body: 'Heavy infrastructure needing high strength, early strength development and weather resistance.',
    products: ['dumu-ultra-plus-42-5'],
    image: '/images/infrastructure.png',
  },
  {
    title: 'Hardware & distribution',
    body: 'Hardware shops and distributors stocking DUMU for their local construction markets, supported by bulk supply.',
    products: ['dumu-32-5n', 'dumu-ultra-42-5', 'dumu-ultra-plus-42-5'],
    image: '/images/logistics.png',
  },
]

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        kicker="Industries We Serve"
        title="Cement for every kind of construction."
        description="From a family home to a highway bridge, the DUMU range covers the strength classes Kenya's builders need."
        image="/images/infrastructure.png"
      />
      <section className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-20 md:px-6 md:py-28">
        {industries.map((ind, i) => (
          <Reveal key={ind.title} delay={i * 60}>
            <article className="grid overflow-hidden rounded-lg border border-border bg-card md:grid-cols-5">
              <div className="relative aspect-[16/9] md:col-span-2 md:aspect-auto">
                <Image src={ind.image} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col gap-4 p-6 md:col-span-3 md:p-10">
                <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">{ind.title}</h2>
                <p className="leading-relaxed text-muted-foreground">{ind.body}</p>
                <div>
                  <p className={`${eyebrow} text-muted-foreground`}>Recommended</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {ind.products.map((slug) => {
                      const p = getProduct(slug)!
                      return (
                        <li key={slug}>
                          <Link
                            href={`/products/${slug}`}
                            className="inline-flex rounded-sm bg-secondary px-3 py-1.5 text-sm font-semibold hover:bg-primary hover:text-primary-foreground"
                          >
                            {p.name}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/products" className={cta('primary', 'lg')}>
            Order online
          </Link>
          <Link href="/bulk-orders" className={cta('outline', 'lg')}>
            Request bulk supply
          </Link>
        </div>
      </section>
    </>
  )
}
