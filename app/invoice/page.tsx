import type { Metadata } from 'next'
import { InvoiceView } from '@/components/order/invoice-view'

export const metadata: Metadata = {
  title: 'Invoice Preview',
  robots: { index: false },
}

export default async function InvoicePage({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref = '' } = await searchParams
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-16">
      <InvoiceView orderRef={ref} />
    </div>
  )
}
