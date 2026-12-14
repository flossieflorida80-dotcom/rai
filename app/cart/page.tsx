import type { Metadata } from 'next'
import { CartView } from '@/components/cart/cart-view'

export const metadata: Metadata = {
  title: 'Your Cart',
  robots: { index: false },
}

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
      <h1 className="mb-8 text-3xl font-extrabold tracking-tight md:text-4xl">Your cart</h1>
      <CartView />
    </div>
  )
}
