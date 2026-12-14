import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact/contact-form'
import { ContactDetails } from '@/components/contact/enquiry-section'
import { PageHero } from '@/components/site/page-hero'

export const metadata: Metadata = {
  title: 'Contact Rai Cement',
  description: 'Contact Rai Cement Limited in Awasi, Kenya: call +254 746 392 602, WhatsApp, or send an enquiry online.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact Us"
        title="Let's talk about your project."
        description="Reach our sales team for pricing, availability, technical questions and delivery arrangements."
        image="/images/construction-site.png"
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ContactDetails />
          <div className="mt-6 overflow-hidden rounded-lg border border-border">
            <iframe
              title="Map showing Awasi on the Kericho–Kisumu Highway"
              src="https://www.google.com/maps?q=Awasi,+Kenya&output=embed"
              className="aspect-[4/3] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </section>
    </>
  )
}
