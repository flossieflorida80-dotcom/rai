import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/site/reveal'
import { company } from '@/lib/site'
import { eyebrow } from '@/lib/ui'

export function AboutStrip() {
  return (
    <section className="bg-concrete py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-6 lg:grid-cols-12">
        <Reveal className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg md:aspect-[5/4]">
            <Image
              src="/images/construction-site.png"
              alt="Reinforced concrete building under construction with tower crane"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute right-4 -bottom-6 max-w-[16rem] rounded-md bg-primary p-5 text-primary-foreground shadow-xl md:-right-6">
            <p className={`${eyebrow} text-gold`}>Rai Group</p>
            <p className="mt-2 text-sm leading-relaxed">
              Operating under the multi-billion-shilling Rai Group conglomeration.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6 lg:col-span-6 lg:pl-8">
          <Reveal>
            <p className={`${eyebrow} text-primary`}>Built on quality. Driven by innovation.</p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight md:text-5xl">
              An ultra-modern plant on the Kericho–Kisumu Highway.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-pretty leading-relaxed text-muted-foreground md:text-lg">
              Established in {company.established}, Rai Cement Limited is a technologically advanced manufacturing facility in
              Awasi, Nyanza. The plant uses clinker production and automated grinding technology to serve the regional
              construction sector of East Africa.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
              <div className="bg-card p-5">
                <dt className="font-mono text-xs tracking-wider text-muted-foreground uppercase">Standards</dt>
                <dd className="mt-1 font-bold">East African Standard {company.standard}</dd>
              </div>
              <div className="bg-card p-5">
                <dt className="font-mono text-xs tracking-wider text-muted-foreground uppercase">Supply reach</dt>
                <dd className="mt-1 font-bold">North &amp; South Rift, Nyanza, Western</dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={220}>
            <Link href="/about" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
              About Rai Cement
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
