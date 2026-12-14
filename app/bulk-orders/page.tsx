import { Building2, HardHat, Store, Truck } from 'lucide-react'
import type { Metadata } from 'next'
import { BulkForm } from '@/components/bulk/bulk-form'
import { PageHero } from '@/components/site/page-hero'
import { company } from '@/lib/site'
import { eyebrow } from '@/lib/ui'

export const metadata: Metadata = {
  title: 'Bulk Cement Orders Kenya — Request a Quotation',
  description:
    'Request a bulk DUMU cement quotation from Rai Cement for contractors, developers, hardware shops and large construction projects across Kenya.',
  alternates: { canonical: '/bulk-orders' },
}

const audiences = [
  { icon: HardHat, title: 'Contractors', body: 'Phased supply for active sites.' },
  { icon: Building2, title: 'Developers', body: 'Volume for multi-unit projects.' },
  { icon: Store, title: 'Hardware shops', body: 'Regular stock replenishment.' },
  { icon: Truck, title: 'Infrastructure', body: 'Logistics planning for large works.' },
]

export default function BulkOrdersPage() {
  return (
    <>
      <PageHero
        kicker="Bulk Orders"
        title="Bulk cement supply for projects of any scale."
        description="Tell us what you're building. Our sales and logistics team will prepare a quotation for your quantity, location and schedule."
        image="/images/logistics.png"
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-12">
        <aside className="flex flex-col gap-8 lg:col-span-4">
          <div>
            <p className={`${eyebrow} text-primary`}>Who it&apos;s for</p>
            <ul className="mt-5 flex flex-col gap-4">
              {audiences.map((a) => (
                <li key={a.title} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <a.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-bold">{a.title}</span>
                    <span className="block text-sm text-muted-foreground">{a.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-border bg-concrete p-6 text-sm leading-relaxed">
            <p className="font-bold">What happens next</p>
            <p className="mt-2 text-muted-foreground">
              You&apos;ll receive an enquiry reference immediately. Our team reviews availability, pricing and transport for
              your location, then contacts you with a formal quotation.
            </p>
            <p className="mt-4 text-muted-foreground">
              Urgent? Call{' '}
              <a href={`tel:${company.phoneE164}`} className="font-semibold text-foreground underline">
                {company.phoneDisplay}
              </a>
            </p>
          </div>
        </aside>
        <div className="lg:col-span-8">
          <BulkForm />
        </div>
      </section>
    </>
  )
}
