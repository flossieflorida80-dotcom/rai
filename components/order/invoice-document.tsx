import Image from 'next/image'
import { formatDateTime, formatKES, formatNumber } from '@/lib/format'
import type { SubmittedOrder } from '@/lib/order'
import { DELIVERY_TYPES } from '@/lib/schemas'
import { company } from '@/lib/site'

export const INVOICE_DISCLAIMER =
  'This invoice confirms the details of your submitted order only. It is not proof of payment, and it does not confirm that payment has been received or that goods have been dispatched.'

export function InvoiceDocument({ order }: { order: SubmittedOrder }) {
  const c = order.customer
  const t = order.totals
  const address = [c.deliveryAddress, c.deliveryLocation, c.town, `${c.county} County`].join(', ')

  return (
    <article
      id="printable-invoice"
      className="overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-sm"
      aria-label={`Invoice ${order.invoiceNumber}`}
    >
      <header className="flex flex-col gap-6 border-b-4 border-gold bg-primary p-6 text-primary-foreground sm:flex-row sm:items-start sm:justify-between md:p-8">
        <div className="flex items-center gap-4">
          <Image src="/images/logo.jpeg" alt="Rai Cement logo" width={56} height={56} className="size-14 rounded-sm" />
          <div>
            <p className="text-lg font-extrabold tracking-[0.14em]">RAI CEMENT LIMITED</p>
            <p className="text-xs leading-relaxed text-primary-foreground/70">
              {company.address}
              <br />
              {company.phoneDisplay} · {company.email}
            </p>
          </div>
        </div>
        <div className="sm:text-right">
          <p className="font-mono text-xs tracking-[0.25em] text-gold uppercase">Order Invoice</p>
          <p className="mt-1 font-mono text-lg font-bold">{order.invoiceNumber}</p>
        </div>
      </header>

      <div className="grid gap-6 border-b border-border p-6 text-sm sm:grid-cols-2 md:p-8">
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
          <dt className="text-muted-foreground">Order reference</dt>
          <dd className="font-mono font-bold text-primary">{order.orderReference}</dd>
          <dt className="text-muted-foreground">Invoice date</dt>
          <dd className="font-semibold">{formatDateTime(order.createdAt)}</dd>
          <dt className="text-muted-foreground">Delivery method</dt>
          <dd className="font-semibold">{DELIVERY_TYPES[c.deliveryType]}</dd>
          <dt className="text-muted-foreground">Payment status</dt>
          <dd>
            <span className="inline-block rounded-sm bg-gold/20 px-2 py-0.5 font-mono text-xs font-bold tracking-wider">
              {order.paymentStatus}
            </span>
          </dd>
        </dl>
        <div>
          <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">Bill to</p>
          <p className="mt-1 font-bold">{c.fullName}</p>
          {c.companyName && <p>{c.companyName}</p>}
          <p>{c.phone}</p>
          <p className="break-all">{c.email}</p>
          {c.taxPin && <p>KRA PIN: {c.taxPin}</p>}
          <p className="mt-2 text-muted-foreground">{address}</p>
        </div>
      </div>

      <div className="overflow-x-auto p-6 md:p-8">
        <table className="w-full min-w-[480px] text-sm">
          <thead>
            <tr className="bg-secondary text-left font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
              <th className="px-3 py-2.5 font-medium">Product</th>
              <th className="px-3 py-2.5 text-right font-medium">Quantity</th>
              <th className="px-3 py-2.5 text-right font-medium">Unit Price</th>
              <th className="px-3 py-2.5 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {order.lines.map((l) => (
              <tr key={l.slug} className="border-b border-border">
                <td className="px-3 py-3">
                  <span className="font-semibold">{l.name}</span>
                  <span className="block text-xs text-muted-foreground">{l.packaging}</span>
                </td>
                <td className="px-3 py-3 text-right font-mono tabular-nums">{formatNumber(l.quantity)} bags</td>
                <td className="px-3 py-3 text-right font-mono tabular-nums">
                  {l.unitPrice === null ? 'To be confirmed' : formatKES(l.unitPrice)}
                </td>
                <td className="px-3 py-3 text-right font-mono font-semibold tabular-nums">
                  {l.lineTotal === null ? 'To be confirmed' : formatKES(l.lineTotal)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <dl className="mt-6 ml-auto flex max-w-xs flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd className="font-mono font-semibold tabular-nums">{formatKES(t.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Delivery charge</dt>
            <dd className="font-mono font-semibold tabular-nums">
              {t.deliveryCharge === null ? 'To be confirmed' : formatKES(t.deliveryCharge)}
            </dd>
          </div>
          {t.tax !== null && (
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Taxes</dt>
              <dd className="font-mono font-semibold tabular-nums">{formatKES(t.tax)}</dd>
            </div>
          )}
          <div className="flex items-baseline justify-between border-t-2 border-primary pt-3">
            <dt className="font-bold">{t.totalIsEstimate ? 'Estimated Total' : 'Total Amount'}</dt>
            <dd className="font-mono text-lg font-bold tabular-nums text-primary">{formatKES(t.total)}</dd>
          </div>
        </dl>
        {t.totalIsEstimate && (
          <p className="mt-3 text-right text-xs text-muted-foreground">
            Final amount will be confirmed by Rai Cement once pricing and delivery are finalised.
          </p>
        )}
      </div>

      <footer className="border-t border-border bg-secondary/60 p-6 text-xs leading-relaxed text-muted-foreground md:p-8">
        <p className="text-sm font-bold text-foreground">Thank you for choosing Rai Cement Limited.</p>
        <p className="mt-2">{INVOICE_DISCLAIMER}</p>
      </footer>
    </article>
  )
}
