import type { Metadata } from 'next'
import { ConfirmationView } from '@/components/order/confirmation-view'

export const metadata: Metadata = {
  title: 'Order Confirmation',
  robots: { index: false },
}

export default async function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>
}) {
  const { ref = '' } = await searchParams
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-16">
      <ConfirmationView orderRef={ref} />
    </div>
  )
}
