import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { SectionHeading } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'

export const sectors = [
  {
    title: 'Residential construction',
    body: 'Homes, plastering and masonry with DUMU 32.5N.',
    image: '/images/construction-site.png',
    alt: 'Concrete building under construction',
    product: 'dumu-32-5n',
  },
  {
    title: 'Structural & commercial',
    body: 'Foundations, columns and load-bearing frames with DUMU ULTRA 42.5.',
    image: '/images/packaging-line.png',
    alt: 'Cement bags on an automated packing line',
    product: 'dumu-ultra-42-5',
  },
  {
    title: 'Heavy infrastructure',
    body: 'Bridges, dams and demanding works with DUMU ULTRA PLUS 42.5.',
    image: '/images/infrastructure.png',
    alt: 'Concrete highway bridge spanning a river valley',
    product: 'dumu-ultra-plus-42-5',
  },
]

export function Applications() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <SectionHeading
            kicker="Applications"
            title="The right cement for every structure."
            description="Contractors, developers, hardware stockists and homeowners rely on DUMU for projects of every scale."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {sectors.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <Link
                href={`/products/${s.product}`}
                className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-lg p-6 text-primary-foreground md:aspect-[4/5]"
              >
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--ink)_5%,transparent_70%)]" />
                <h3 className="text-2xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">{s.body}</p>
                <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-gold">
                  View product
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <Link href="/industries" className="font-semibold text-primary hover:underline">
            See all industries we serve
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
