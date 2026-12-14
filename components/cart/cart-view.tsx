'use client'

import { ArrowLeft, ShoppingCart } from 'lucide-react'
import Link from 'next/link'
import { useCart, useHydrated } from '@/lib/cart-store'
import { computeTotals, priceLines } from '@/lib/order'
import { cta } from '@/lib/ui'
import { CartLines } from './cart-lines'
import { TotalsPanel } from './totals-panel'

export function CartView() {
  const { items, count } = useCart()
  const hydrated = useHydrated()

  if (!hydrated) {
    return (
      <div className="grid gap-8 lg:grid-cols-12" aria-busy="true" aria-label="Loading cart">
        <div className="h-72 animate-pulse rounded-lg bg-secondary lg:col-span-8" />
        <div className="h-72 animate-pulse rounded-lg bg-secondary lg:col-span-4" />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 rounded-lg border border-dashed border-border bg-card px-6 py-20 text-center">
        <ShoppingCart className="size-12 text-muted-foreground" aria-hidden="true" />
        <h2 className="text-2xl font-bold">Your cart is empty</h2>
        <p className="max-w-sm text-pretty text-muted-foreground">
          Browse the DUMU range and add the cement you need — any quantity of bags.
        </p>
        <Link href="/products" className={cta('primary', 'lg')}>
          Browse products
        </Link>
      </div>
    )
  }

  const totals = computeTotals(priceLines(items))

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <section aria-label="Cart items" className="rounded-lg border border-border bg-card px-5 lg:col-span-8 md:px-6">
        <CartLines items={items} />
      </section>
      <aside className="flex flex-col gap-5 self-start rounded-lg border border-border bg-card p-6 lg:sticky lg:top-28 lg:col-span-4">
        <h2 className="text-lg font-bold">Order summary</h2>
        <TotalsPanel totals={totals} totalBags={count} deliveryKnown={false} />
        <p className="text-xs leading-relaxed text-muted-foreground">
          Delivery charges depend on location and quantity and are confirmed by our sales team. Customer collection is free.
        </p>
        <Link href="/checkout" className={cta('primary', 'lg', 'w-full')}>
          Proceed to checkout
        </Link>
        <Link href="/products" className={cta('ghost', 'md', 'w-full')}>
          <ArrowLeft aria-hidden="true" />
          Continue shopping
        </Link>
      </aside>
    </div>
  )
}
