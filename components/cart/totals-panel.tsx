import { formatKES, formatNumber } from '@/lib/format'
import type { OrderTotals } from '@/lib/order'
import { cn } from '@/lib/utils'

export function TotalsPanel({
  totals,
  totalBags,
  deliveryKnown,
  className,
}: {
  totals: OrderTotals
  totalBags: number
  deliveryKnown: boolean
  className?: string
}) {
  const deliveryText = !deliveryKnown
    ? 'Select delivery option'
    : totals.deliveryCharge === null
      ? 'To be confirmed'
      : totals.deliveryCharge === 0
        ? 'Free — collection'
        : formatKES(totals.deliveryCharge)

  return (
    <dl className={cn('flex flex-col gap-2.5 text-sm', className)}>
      <div className="flex justify-between">
        <dt className="text-muted-foreground">Total bags</dt>
        <dd className="font-mono font-semibold tabular-nums">{formatNumber(totalBags)}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-muted-foreground">Subtotal</dt>
        <dd className="font-mono font-semibold tabular-nums">{formatKES(totals.subtotal)}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-muted-foreground">Delivery</dt>
        <dd className="font-mono font-semibold tabular-nums">{deliveryText}</dd>
      </div>
      {totals.tax !== null && (
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Taxes</dt>
          <dd className="font-mono font-semibold tabular-nums">{formatKES(totals.tax)}</dd>
        </div>
      )}
      <div className="mt-1 flex items-baseline justify-between border-t border-border pt-3">
        <dt className="font-bold">{totals.totalIsEstimate ? 'Estimated total' : 'Total'}</dt>
        <dd className="font-mono text-lg font-bold tabular-nums text-primary">{formatKES(totals.total)}</dd>
      </div>
      {totals.hasUnpricedItems && (
        <p className="rounded-md bg-gold/15 px-3 py-2 text-xs leading-relaxed text-foreground">
          Some items have no published price. Our sales team will confirm current pricing before payment.
        </p>
      )}
    </dl>
  )
}
