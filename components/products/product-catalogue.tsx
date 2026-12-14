'use client'

import { Search, X } from 'lucide-react'
import { useState } from 'react'
import { productCategories, products } from '@/lib/products'
import { fieldClass } from '@/lib/ui'
import { cn } from '@/lib/utils'
import { ProductCard } from './product-card'

export function ProductCatalogue() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<(typeof productCategories)[number]>('All')

  const q = query.trim().toLowerCase()
  const visible = products.filter(
    (p) =>
      (category === 'All' || p.category === category) &&
      (!q ||
        [p.name, p.categoryLabel, p.cementType, p.description, ...p.applications, ...p.highlights]
          .join(' ')
          .toLowerCase()
          .includes(q)),
  )

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {productCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={cn(
                'h-9 rounded-md border px-3.5 text-sm font-semibold transition-colors',
                category === c
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground/80 hover:border-foreground/30',
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative md:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by use, e.g. plastering"
            aria-label="Search products"
            className={cn(fieldClass, 'pl-9')}
          />
        </div>
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        Showing {visible.length} of {products.length} products
      </p>

      {visible.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border py-16 text-center">
          <p className="font-semibold">No products match your search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setCategory('All')
            }}
            className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            <X className="size-4" aria-hidden="true" />
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
