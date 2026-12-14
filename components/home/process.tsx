import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/site/reveal'
import { eyebrow } from '@/lib/ui'

export const processSteps = [
  {
    title: 'Clinker production',
    body: 'Raw materials are processed into clinker using state-of-the-art clinker production technology.',
  },
  {
    title: 'Automated grinding',
    body: 'Clinker is ground with controlled additions to produce each DUMU grade consistently.',
  },
  {
    title: 'Quality testing',
    body: 'Samples are tested against EAS 18-1 requirements for material purity, setting and compressive strength.',
  },
  {
    title: 'Packing & dispatch',
    body: 'Cement is packed into 50 kg bags and dispatched to customers across the region.',
  },
]

export function Process() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-primary-foreground md:py-28">
      <div className="absolute inset-0 grid-lines" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <Reveal>
            <p className={`${eyebrow} text-gold`}>From quarry to construction site</p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight md:text-5xl">
              Manufactured with control at every stage.
            </h2>
            <p className="mt-5 max-w-md text-pretty leading-relaxed text-primary-foreground/75">
              Strict adherence to East African Standards (EAS 18-1) and international specifications underpins every bag
              that leaves Awasi.
            </p>
          </Reveal>
          <Reveal delay={100} className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="/images/lab-testing.png"
              alt="Technician testing concrete cube samples in a compression testing machine"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={150}>
            <Link href="/quality" className="font-semibold text-gold underline-offset-4 hover:underline">
              Explore quality &amp; manufacturing
            </Link>
          </Reveal>
        </div>

        <ol className="flex flex-col lg:col-span-7 lg:pl-10">
          {processSteps.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={i * 90}
              className="grid grid-cols-[auto_1fr] gap-6 border-t border-primary-foreground/15 py-8 last:border-b"
            >
              <span className="font-mono text-sm font-semibold text-gold" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-xl font-bold md:text-2xl">{s.title}</h3>
                <p className="mt-2 max-w-lg leading-relaxed text-primary-foreground/70">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
