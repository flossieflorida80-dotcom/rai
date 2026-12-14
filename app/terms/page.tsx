import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { company } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" updated="December 2026">
      <p>These terms apply to orders and enquiries submitted through the {company.name} website.</p>
      <h2>Orders</h2>
      <ul>
        <li>Submitting an order sends your request to our sales team. It is not a binding sale until we confirm availability, pricing and delivery with you.</li>
        <li>Prices shown are in Kenya Shillings per bag. Where a price is shown as “Request Current Pricing” or “To be confirmed”, the final price will be confirmed before payment.</li>
        <li>Delivery charges depend on location and quantity and are confirmed by our sales team. Customer collection carries no delivery charge.</li>
      </ul>
      <h2>Invoices and payment</h2>
      <ul>
        <li>The invoice generated after submitting an order confirms the details of your order only. It is not proof of payment and does not confirm that payment has been received or that goods have been dispatched.</li>
        <li>No payment is taken on this website. Our sales team will contact you with payment instructions. Only make payments through channels confirmed directly by {company.name}.</li>
      </ul>
      <h2>Bulk quotations</h2>
      <p>A bulk enquiry is a request for quotation. Any quotation we issue will state its own price, validity and terms.</p>
      <h2>Product use</h2>
      <p>
        Product recommendations on this site are general guidance. Always follow your engineer&apos;s specifications and
        good construction practice.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms: {company.phoneDisplay} or {company.email}.
      </p>
    </LegalPage>
  )
}
