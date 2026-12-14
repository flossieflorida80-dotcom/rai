'use client'

import { ArrowRight, Search } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { products } from '@/lib/products'
import { mainNav, secondaryNav } from '@/lib/site'

const pages = [
  ...mainNav,
  ...secondaryNav,
  { href: '/checkout', label: 'Checkout' },
]

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()

  const productHits = products.filter((p) =>
    !q
      ? true
      : [p.name, p.categoryLabel, p.cementType, p.strengthClass, ...p.applications, ...p.highlights]
          .join(' ')
          .toLowerCase()
          .includes(q),
  )
  const pageHits = q ? pages.filter((p) => p.label.toLowerCase().includes(q)) : []

  const go = (href: string) => {
    onOpenChange(false)
    setQuery('')
    router.push(href)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[12%] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-xl">
        <DialogTitle className="sr-only">Search</DialogTitle>
        <DialogDescription className="sr-only">Search cement products and site pages</DialogDescription>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (productHits[0]) go(`/products/${productHits[0].slug}`)
            else if (pageHits[0]) go(pageHits[0].href)
          }}
          className="flex items-center gap-3 border-b border-border px-4"
        >
          <Search className="size-5 text-muted-foreground" aria-hidden="true" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cement, e.g. “foundations” or “42.5”"
            aria-label="Search"
            className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
        </form>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {productHits.length > 0 && (
            <p className="px-3 pt-2 pb-1 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">Products</p>
          )}
          <ul>
            {productHits.map((p) => (
              <li key={p.slug}>
                <button
                  type="button"
                  onClick={() => go(`/products/${p.slug}`)}
                  className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left hover:bg-secondary"
                >
                  <span className="flex size-11 items-center justify-center rounded bg-concrete">
                    <Image src={p.image} alt="" width={28} height={42} className="h-9 w-auto mix-blend-multiply" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold">{p.name}</span>
                    <span className="block text-xs text-muted-foreground">
                      {p.categoryLabel} · {p.cementType}
                    </span>
                  </span>
                  <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
          {pageHits.length > 0 && (
            <>
              <p className="px-3 pt-3 pb-1 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">Pages</p>
              <ul>
                {pageHits.map((p) => (
                  <li key={p.href}>
                    <button
                      type="button"
                      onClick={() => go(p.href)}
                      className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left font-medium hover:bg-secondary"
                    >
                      {p.label}
                      <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
          {productHits.length === 0 && pageHits.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">No results for “{query}”.</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
