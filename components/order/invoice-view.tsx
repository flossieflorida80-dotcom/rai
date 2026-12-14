'use client'

import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { cta } from '@/lib/ui'
import { LoadingBlock, OrderNotFound } from './confirmation-view'
import { InvoiceActions } from './invoice-actions'
import { InvoiceDocument } from './invoice-document'
import { useSubmittedOrder } from './use-submitted-order'

export function InvoiceView({ orderRef }: { orderRef: string }) {
  const order = useSubmittedOrder(orderRef)
  if (order === undefined) return <LoadingBlock />
  if (order === null) return <OrderNotFound />

  return (
    <div className="flex flex-col gap-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Invoice {order.invoiceNumber}</h1>
        <div className="flex flex-wrap gap-3">
          <InvoiceActions order={order} />
        </div>
      </div>
      <InvoiceDocument order={order} />
      <div className="no-print flex flex-wrap gap-3">
        <Link href={`/order-confirmation?ref=${encodeURIComponent(order.orderReference)}`} className={cta('ghost')}>
          <ArrowLeft aria-hidden="true" />
          Back to order
        </Link>
        <Link href="/" className={cta('outline')}>
          Return to website
        </Link>
        <Link href="/products" className={cta('primary')}>
          Continue shopping
        </Link>
      </div>
    </div>
  )
}
