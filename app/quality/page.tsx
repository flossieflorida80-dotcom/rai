import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { processSteps } from '@/components/home/process'
import { PageHero, SectionHeading } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { company } from '@/lib/site'
import { eyebrow } from '@/lib/ui'

export const metadata: Metadata = {
  title: 'Quality & Manufacturing',
  description:
    'How Rai Cement manufactures DUMU cement in Awasi, Kenya: clinker production, automated grinding, quality testing to EAS 18-1, packaging and logistics.',
  alternates: { canonical: '/quality' },
}

const stages = [
  {
    title: 'Industrial production',
    body: 'Clinker production and automated grinding technology deliver consistent cement across every DUMU grade.',
    image: '/images/hero-plant.png',
    alt: 'Cement plant preheater tower and silos',
  },
  {
    title: 'Laboratory testing',
    body: `Product quality is managed against East African Standard ${company.standard} — covering composition, setting and compressive strength.`,
    image: '/images/lab-testing.png',
    alt: 'Compression testing of concrete cubes in a laboratory',
  },
  {
    title: 'Packaging',
    body: 'Cement is packed into 50 kg bags that identify the product name, strength class and brand.',
    image: '/images/packaging-line.png',
    alt: 'Automated cement bag packing line',
  },
  {
    title: 'Logistics',
    body: 'Our location on the Kericho–Kisumu Highway supports dispatch across the North Rift, South Rift, Nyanza and Western regions.',
    image: '/images/logistics.png',
    alt: 'Trucks loaded with cement bags',
  },
]

export default function QualityPage() {
  return (
    <>
      <PageHero
        kicker="Quality & Manufacturing"
        title="Quality you can build on."
        description={`Every DUMU grade is produced to East African Standards (${company.standard}) and international specifications at our Awasi plant.`}
        image="/images/lab-testing.png"
      />

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
        <Reveal>
          <SectionHeading kicker="The process" title="How DUMU cement is made." />
        </Reveal>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80} className="flex flex-col gap-3 bg-card p-7">
              <span className="font-mono text-sm font-semibold text-primary" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="bg-concrete py-20 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 md:px-6">
          {stages.map((s, i) => (
            <div key={s.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <Reveal className={`relative aspect-[16/10] overflow-hidden rounded-lg ${i % 2 ? 'lg:order-2' : ''}`}>
                <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </Reveal>
              <Reveal delay={100}>
                <h2 className="text-3xl font-extrabold tracking-tight">{s.title}</h2>
                <p className="mt-4 max-w-lg text-pretty leading-relaxed text-muted-foreground md:text-lg">{s.body}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-7">
          <p className={`${eyebrow} text-primary`}>Standardization</p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
            KEBS Standardization Mark permit.
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            The Kenya Bureau of Standards issued Rai Cement a Permit to Use the Standardization Mark (No. 32061) for{' '}
            <strong className="text-foreground">DUMU ULTRA PLUS — Cement CEM I 42.5N</strong>, conforming to{' '}
            <strong className="text-foreground">KS EAS 18-1:2017</strong> Cement Part 1: Composition, specifications and
            conformity criteria for common cements.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            The permit shown was issued on 13 January 2021 (effective 15 January 2021 – 14 January 2023). For current
            certificates and test reports, please{' '}
            <Link href="/contact" className="font-semibold text-primary underline">
              contact our sales team
            </Link>
            .
          </p>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-5">
          <figure className="overflow-hidden rounded-lg border border-border bg-card p-3 shadow-sm">
            <Image
              src="/images/kebs-permit.jpeg"
              alt="KEBS Permit to Use the Standardization Mark No. 32061 issued to Rai Cement for DUMU ULTRA PLUS CEM I 42.5N to KS EAS 18-1:2017"
              width={766}
              height={994}
              className="h-auto w-full"
            />
            <figcaption className="px-1 pt-3 text-xs text-muted-foreground">
              KEBS permit No. 32061 — DUMU ULTRA PLUS, CEM I 42.5N.
            </figcaption>
          </figure>
        </Reveal>
      </section>
    </>
  )
}
