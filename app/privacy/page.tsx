import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { company } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        {company.name} (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy explains what information we
        collect through this website and how we use it, in line with the Kenya Data Protection Act, 2019.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Order details you submit: name, company, phone, email, county, town, delivery address, KRA PIN (optional), products, quantities and notes.</li>
        <li>Bulk quotation and contact enquiries you submit.</li>
        <li>Your cart contents, stored only in your own browser so they persist between visits.</li>
        <li>Basic, anonymous usage analytics to help us improve the site.</li>
      </ul>
      <h2>How we use it</h2>
      <p>
        We use your information only to process your order or enquiry, contact you about payment, availability and
        delivery, prepare invoices and quotations, and meet legal and accounting obligations. Order and enquiry details are
        delivered to our sales team by email. A copy of your submitted order is stored in your browser so you can view and
        download your invoice.
      </p>
      <h2>Sharing</h2>
      <p>
        We do not sell your personal data. We share it only with service providers that help us operate the site (such as
        hosting and email delivery) and with logistics partners where needed to deliver your order.
      </p>
      <h2>Your rights</h2>
      <p>
        You may request access to, correction of, or deletion of your personal data by contacting us at{' '}
        <a href={`mailto:${company.email}`} className="font-semibold text-primary underline">
          {company.email}
        </a>{' '}
        or {company.phoneDisplay}.
      </p>
    </LegalPage>
  )
}
