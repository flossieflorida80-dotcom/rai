'use client'

import { CheckCircle2, FileText, Phone } from 'lucide-react'
import Link from 'next/link'
import { formatKES, formatNumber } from '@/lib/format'
import { DELIVERY_TYPES } from '@/lib/schemas'
import { company } from '@/lib/site'
import { cta, eyebrow } from '@/lib/ui'
import { InvoiceActions } from './invoice-actions'
import { InvoiceDocument } from './invoice-document'
import { useSubmittedOrder } from './use-submitted-order'

export function OrderNotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-lg border border-border bg-card px-6 py-16 text-center">
      <FileText className="size-10 text-muted-foreground" aria-hidden="true" />
      <h1 className="text-2xl font-bold">Order not found on this device</h1>
      <p className="text-pretty text-muted-foreground">
        Order details are shown on the device used to place the order. If you placed an order, our sales team has
        received it — contact us with your order reference for a copy of your invoice.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/products" className={cta('primary')}>
          Browse products
        </Link>
        <Link href="/contact" className={cta('outline')}>
          Contact sales
        </Link>
      </div>
    </div>
  )
}

export function LoadingBlock() {
  return <div className="h-96 animate-pulse rounded-lg bg-secondary" aria-busy="true" aria-label="Loading" />
}

export function ConfirmationView({ orderRef }: { orderRef: string }) {
  const order = useSubmittedOrder(orderRef)

  if (order === undefined) return <LoadingBlock />
  if (order === null) return <OrderNotFound />

  const c = order.customer

  return (
    <div className="flex flex-col gap-10">
      <section className="no-print overflow-hidden rounded-lg border border-border bg-card">
        <div className="flex flex-col gap-6 bg-primary p-6 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-10">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="mt-1 size-10 shrink-0 text-gold" aria-hidden="true" />
            <div>
              <p className={`${eyebrow} text-gold`}>Order received</p>
              <h1 className="mt-2 text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
                Your Order Has Been Received Successfully.
              </h1>
            </div>
          </div>
          <div className="rounded-md border border-primary-foreground/20 bg-primary-foreground/5 px-5 py-4 md:text-right">
            <p className="font-mono text-[11px] tracking-widest text-primary-foreground/60 uppercase">Order reference</p>
            <p className="mt-1 font-mono text-xl font-bold tracking-wide">{order.orderReference}</p>
          </div>
        </div>

        <div className="grid gap-8 p-6 md:grid-cols-3 md:p-10">
          <p className="text-pretty leading-relaxed text-muted-foreground md:col-span-3">
            Thank you for choosing Rai Cement Limited. Your order details have been submitted successfully. Our sales team
            will review your order and contact you regarding payment, availability, and delivery arrangements.
          </p>
          <div className="flex flex-col gap-3 text-sm">
            <p className={`${eyebrow} text-primary`}>Summary</p>
            <dl className="flex flex-col gap-3">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Products</dt>
              <dd className="font-semibold">{order.lines.length}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Total bags</dt>
              <dd className="font-mono font-semibold">{formatNumber(order.totalBags)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">{order.totals.totalIsEstimate ? 'Estimated total' : 'Total'}</dt>
              <dd className="font-mono font-bold text-primary">{formatKES(order.totals.total)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Payment status</dt>
              <dd className="font-mono text-xs font-bold">{order.paymentStatus}</dd>
            </div>
            </dl>
          </div>
          <div className="flex flex-col gap-1 text-sm">
            <p className={`${eyebrow} mb-2 text-primary`}>Customer</p>
            <p className="font-semibold">{c.fullName}</p>
            {c.companyName && <p>{c.companyName}</p>}
            <p>{c.phone}</p>
            <p className="break-all">{c.email}</p>
          </div>
          <div className="flex flex-col gap-1 text-sm">
            <p className={`${eyebrow} mb-2 text-primary`}>Delivery</p>
            <p className="font-semibold">{DELIVERY_TYPES[c.deliveryType]}</p>
            <p>{c.deliveryLocation}</p>
            <p className="text-muted-foreground">
              {c.deliveryAddress}, {c.town}, {c.county}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 border-t border-border p-6 md:px-10">
          <InvoiceActions order={order} />
          <Link href="/products" className={cta('outline', 'lg')}>
            Continue Shopping
          </Link>
          <a href={`tel:${company.phoneE164}`} className={cta('ghost', 'lg')}>
            <Phone aria-hidden="true" />
            Contact Sales Team
          </a>
        </div>
      </section>

      <section aria-labelledby="invoice-heading" className="flex flex-col gap-4">
        <div className="no-print flex flex-wrap items-end justify-between gap-3">
          <h2 id="invoice-heading" className="text-2xl font-bold">
            Your invoice
          </h2>
          <Link href={`/invoice?ref=${encodeURIComponent(order.orderReference)}`} className="text-sm font-semibold text-primary hover:underline">
            Open full-page invoice
          </Link>
        </div>
        <InvoiceDocument order={order} />
      </section>
    </div>
  )
}
