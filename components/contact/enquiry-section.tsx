import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import { company, whatsappLink } from '@/lib/site'
import { eyebrow } from '@/lib/ui'
import { ContactForm } from './contact-form'

export function ContactDetails() {
  const items = [
    { icon: Phone, label: 'Phone', value: company.phoneDisplay, href: `tel:${company.phoneE164}` },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with sales', href: whatsappLink() },
    { icon: Mail, label: 'Email', value: company.email, href: `mailto:${company.email}` },
    { icon: MapPin, label: 'Location', value: company.address },
    { icon: Clock, label: 'Working hours', value: company.hours },
  ]
  return (
    <ul className="flex flex-col divide-y divide-border rounded-lg border border-border bg-card">
      {items.map((i) => {
        const content = (
          <>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
              <i.icon className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-[11px] tracking-widest text-muted-foreground uppercase">{i.label}</span>
              <span className="block font-semibold break-words">{i.value}</span>
            </span>
          </>
        )
        return (
          <li key={i.label}>
            {i.href ? (
              <a
                href={i.href}
                {...(i.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center gap-4 p-4 hover:bg-secondary/60"
              >
                {content}
              </a>
            ) : (
              <div className="flex items-center gap-4 p-4">{content}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export function EnquirySection() {
  return (
    <section className="bg-background py-20 md:py-28" id="enquiry">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <Reveal>
            <p className={`${eyebrow} text-primary`}>Customer enquiries</p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
              Talk to our sales team.
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Questions about pricing, availability, technical suitability or delivery? Send a message and we&apos;ll respond
              during working hours.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <ContactDetails />
          </Reveal>
        </div>
        <Reveal delay={150} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
