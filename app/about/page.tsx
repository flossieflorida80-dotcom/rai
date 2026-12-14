import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { PageHero, SectionHeading } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { company } from '@/lib/site'
import { cta, eyebrow } from '@/lib/ui'

export const metadata: Metadata = {
  title: 'About Rai Cement — Cement Manufacturer in Kenya',
  description:
    'Established in 2017, Rai Cement Limited is an ultra-modern cement manufacturing facility in Awasi, Nyanza, operating under the Rai Group.',
  alternates: { canonical: '/about' },
}

const pillars = [
  {
    title: 'Modern technology',
    body: 'State-of-the-art clinker production and automated grinding technology at the Awasi plant.',
  },
  {
    title: 'Standards-led quality',
    body: `Strict adherence to East African Standards (${company.standard}) and international specifications.`,
  },
  {
    title: 'Strategic location',
    body: 'Positioned on the Kericho–Kisumu Highway to bridge infrastructure demand across western Kenya and beyond.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Rai Cement"
        title="Engineering Kenya's strongest foundations."
        description="An ultra-modern, technologically advanced cement manufacturer operating under the multi-billion-shilling Rai Group conglomeration."
        image="/images/hero-plant.png"
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-2 lg:items-center">
        <Reveal className="flex flex-col gap-5">
          <p className={`${eyebrow} text-primary`}>Our story</p>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
            Built in Awasi. Building across East Africa.
          </h2>
          <p className="leading-relaxed text-muted-foreground md:text-lg">
            Established in {company.established}, Rai Cement Limited is strategically positioned along the Kericho–Kisumu
            Highway in Awasi, Nyanza region. The plant uses state-of-the-art clinker production and automated grinding
            technology to service the regional construction sectors of East Africa.
          </p>
          <p className="leading-relaxed text-muted-foreground md:text-lg">
            Benefiting from its location, Rai Cement serves as a core supplier bridging structural infrastructure demand
            across the North Rift, South Rift, Nyanza, Western, and regional border economies — ensuring robust material
            purity, optimised setting and high early compressive strength.
          </p>
        </Reveal>
        <Reveal delay={100} className="relative aspect-[4/3] overflow-hidden rounded-lg">
          <Image src="/images/packaging-line.png" alt="Automated cement packing line" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </Reveal>
      </section>

      <section className="bg-concrete py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <SectionHeading kicker="What defines us" title="Three commitments behind every bag." />
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 100} className="flex flex-col gap-3 bg-card p-8">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="flex flex-col gap-8 rounded-lg bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <p className={`${eyebrow} text-gold`}>Supply regions</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {company.regions.map((r) => (
                <li key={r} className="rounded-sm border border-primary-foreground/20 px-3 py-1.5 text-sm font-semibold">
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/products" className={cta('gold', 'lg')}>
              Explore products
            </Link>
            <Link href="/contact" className={cta('outline-light', 'lg')}>
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
