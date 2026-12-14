'use client'

import { ShoppingCart } from 'lucide-react'
import Link from 'next/link'
import { CartLines } from '@/components/cart/cart-lines'
import { TotalsPanel } from '@/components/cart/totals-panel'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { useCart } from '@/lib/cart-store'
import { computeTotals, priceLines } from '@/lib/order'
import { cta } from '@/lib/ui'

export function CartSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { items, count } = useCart()
  const totals = computeTotals(priceLines(items))
  const close = () => onOpenChange(false)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full max-w-md gap-0 bg-card p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-5">
          <SheetTitle className="text-lg font-bold">Your cart</SheetTitle>
          <SheetDescription>
            {count === 0 ? 'No products added yet' : `${count.toLocaleString('en-KE')} bags across ${items.length} product${items.length > 1 ? 's' : ''}`}
          </SheetDescription>
        </SheetHeader>
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <ShoppingCart className="size-10 text-muted-foreground" aria-hidden="true" />
            <p className="text-pretty text-muted-foreground">Add DUMU cement to your cart to start an order.</p>
            <Link href="/products" onClick={close} className={cta('primary')}>
              Browse products
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5">
              <CartLines items={items} onNavigate={close} />
            </div>
            <SheetFooter className="gap-4 border-t border-border bg-secondary/50 p-5">
              <TotalsPanel totals={totals} totalBags={count} deliveryKnown={false} />
              <div className="grid grid-cols-2 gap-2">
                <Link href="/cart" onClick={close} className={cta('outline')}>
                  View cart
                </Link>
                <Link href="/checkout" onClick={close} className={cta('primary')}>
                  Checkout
                </Link>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
