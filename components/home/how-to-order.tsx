import { ClipboardCheck, FileText, PackageSearch, Truck } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/site/reveal'
import { cta, eyebrow } from '@/lib/ui'

const steps = [
  { icon: PackageSearch, title: 'Choose cement', body: 'Pick a DUMU grade and enter any number of bags.' },
  { icon: ClipboardCheck, title: 'Submit your order', body: 'No account needed — just your contact and delivery details.' },
  { icon: FileText, title: 'Get your invoice', body: 'Receive an order reference and downloadable invoice instantly.' },
  { icon: Truck, title: 'We arrange delivery', body: 'Our sales team confirms payment, availability and dispatch.' },
]

export function HowToOrder() {
  return (
    <section className="bg-concrete py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <Reveal>
            <p className={`${eyebrow} text-primary`}>Order online</p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight md:text-5xl">
              From cart to construction site in four steps.
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="flex flex-col gap-3">
                <span className="flex size-11 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <s.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={200} className="mt-10 flex flex-wrap gap-3">
            <Link href="/products" className={cta('primary', 'lg')}>
              Start an order
            </Link>
            <Link href="/bulk-orders" className={cta('outline', 'lg')}>
              Request a bulk quotation
            </Link>
          </Reveal>
        </div>
        <Reveal delay={100} className="relative aspect-[4/3] overflow-hidden rounded-lg lg:aspect-[5/6]">
          <Image
            src="/images/logistics.png"
            alt="Trucks loaded with cement bags on a highway"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </Reveal>
      </div>
    </section>
  )
}
