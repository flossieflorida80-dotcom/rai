import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { company } from '@/lib/site'
import { cta, eyebrow } from '@/lib/ui'

const facts = [
  { label: 'Established', value: '2017' },
  { label: 'Standard', value: company.standard },
  { label: 'Plant', value: 'Awasi, Nyanza' },
  { label: 'Grades', value: '32.5N · 42.5' },
]

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-primary-foreground">
      <Image
        src="/images/hero-plant.png"
        alt="Rai Cement manufacturing plant with preheater tower and cement silos at dusk"
        fill
        priority
        sizes="100vw"
        className="hero-zoom -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/70 md:bg-transparent md:bg-[linear-gradient(90deg,var(--ink)_0%,color-mix(in_oklch,var(--ink)_82%,transparent)_45%,color-mix(in_oklch,var(--ink)_25%,transparent)_100%)]" />

      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-end px-4 pt-24 pb-10 md:min-h-[44rem] md:px-6 md:pb-14">
        <div className="max-w-3xl">
          <p className={`${eyebrow} hero-rise flex items-center gap-3 text-gold`}>
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            Rai Cement Limited · Kenya
          </p>
          <h1
            className="hero-rise mt-6 text-balance text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
            style={{ '--rise-delay': '100ms' } as React.CSSProperties}
          >
            Strength That Builds Tomorrow.
          </h1>
          <p
            className="hero-rise mt-6 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/80 md:text-lg"
            style={{ '--rise-delay': '220ms' } as React.CSSProperties}
          >
            Premium cement solutions engineered to support stronger homes, stronger infrastructure, and a stronger future.
          </p>
          <div
            className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ '--rise-delay': '340ms' } as React.CSSProperties}
          >
            <Link href="/products" className={cta('gold', 'lg')}>
              Explore Our Products
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/checkout" className={cta('outline-light', 'lg', 'bg-primary-foreground/5 backdrop-blur-sm')}>
              Place an Order
            </Link>
            <Link
              href="/bulk-orders"
              className="inline-flex h-12 items-center justify-center gap-2 px-2 text-base font-semibold text-primary-foreground underline-offset-4 hover:text-gold hover:underline"
            >
              Request Bulk Supply
            </Link>
          </div>
        </div>

        <dl
          className="hero-rise mt-14 grid grid-cols-2 border-t border-primary-foreground/15 md:mt-20 md:grid-cols-4"
          style={{ '--rise-delay': '460ms' } as React.CSSProperties}
        >
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1 border-primary-foreground/15 py-5 pr-4 md:border-r md:pl-6 md:first:pl-0 md:last:border-r-0">
              <dt className="font-mono text-[11px] tracking-[0.2em] text-primary-foreground/55 uppercase">{f.label}</dt>
              <dd className="text-lg font-bold md:text-xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
