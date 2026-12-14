'use client'

import { ShoppingCart } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { toast } from 'sonner'
import { cart } from '@/lib/cart-store'
import { formatNumber } from '@/lib/format'
import type { Product } from '@/lib/products'
import { cta } from '@/lib/ui'
import { cn } from '@/lib/utils'
import { QuantityInput } from './quantity-input'

export function AddToCart({ product, layout = 'card' }: { product: Product; layout?: 'card' | 'detail' }) {
  const router = useRouter()
  const [quantity, setQuantity] = useState(layout === 'detail' ? 10 : 1)

  const add = () => {
    cart.add(product.slug, quantity)
    toast.success(`${formatNumber(quantity)} × ${product.name} added to cart`, {
      action: { label: 'Checkout', onClick: () => router.push('/checkout') },
    })
  }

  const orderNow = () => {
    cart.add(product.slug, quantity)
    router.push('/checkout')
  }

  return (
    <div className={cn('flex flex-col gap-3', layout === 'detail' && 'gap-4')}>
      <div className="flex items-center gap-3">
        <QuantityInput
          value={quantity}
          onChange={setQuantity}
          label={`${product.name} quantity in bags`}
          className={layout === 'detail' ? 'w-44' : 'w-36'}
        />
        <span className="text-sm text-muted-foreground">bags ({product.packaging})</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={add} className={cta('outline', layout === 'detail' ? 'lg' : 'md')}>
          <ShoppingCart aria-hidden="true" />
          Add to Cart
        </button>
        <button type="button" onClick={orderNow} className={cta('primary', layout === 'detail' ? 'lg' : 'md')}>
          Order Now
        </button>
      </div>
    </div>
  )
}
