'use client'

import { Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { QuantityInput } from '@/components/products/quantity-input'
import { cart, type CartItem } from '@/lib/cart-store'
import { formatKES } from '@/lib/format'
import { getProduct } from '@/lib/products'

export function CartLines({ items, onNavigate }: { items: CartItem[]; onNavigate?: () => void }) {
  return (
    <ul className="flex flex-col divide-y divide-border">
      {items.map((item) => {
        const product = getProduct(item.slug)
        if (!product) return null
        const line = product.priceKES === null ? null : product.priceKES * item.quantity
        return (
          <li key={item.slug} className="flex gap-4 py-4">
            <Link
              href={`/products/${product.slug}`}
              onClick={onNavigate}
              className="flex size-20 shrink-0 items-center justify-center rounded-md bg-concrete p-1.5"
            >
              <Image src={product.image} alt={product.imageAlt} width={64} height={96} className="h-full w-auto object-contain mix-blend-multiply" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={onNavigate}
                    className="block font-bold text-foreground hover:text-primary"
                  >
                    {product.name}
                  </Link>
                  <p className="text-xs text-muted-foreground">
                    {product.packaging} ·{' '}
                    {product.priceKES === null ? 'Price on request' : `${formatKES(product.priceKES)} / bag`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => cart.remove(item.slug)}
                  className="flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-destructive"
                  aria-label={`Remove ${product.name} from cart`}
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
              <div className="flex items-center justify-between gap-3">
                <QuantityInput
                  size="sm"
                  className="w-32"
                  value={item.quantity}
                  onChange={(q) => cart.setQuantity(item.slug, q)}
                  label={`${product.name} quantity in bags`}
                />
                <p className="text-right font-mono text-sm font-semibold tabular-nums">
                  {line === null ? 'TBC' : formatKES(line)}
                </p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
