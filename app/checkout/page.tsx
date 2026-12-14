import type { Metadata } from 'next'
import { CheckoutForm } from '@/components/checkout/checkout-form'

export const metadata: Metadata = {
  title: 'Checkout',
  robots: { index: false },
}

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
      <h1 className="mb-2 text-3xl font-extrabold tracking-tight md:text-4xl">Checkout</h1>
      <p className="mb-8 text-muted-foreground">No account needed. No online payment — our sales team confirms payment and delivery.</p>
      <CheckoutForm />
    </div>
  )
}
