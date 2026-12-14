import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { formatKES } from '@/lib/format'
import type { Product } from '@/lib/products'
import { AddToCart } from './add-to-cart'

export function ProductPrice({ product, size = 'md' }: { product: Product; size?: 'md' | 'lg' }) {
  if (product.priceKES === null) {
    return (
      <div>
        <p className={size === 'lg' ? 'text-2xl font-bold text-foreground' : 'text-lg font-bold text-foreground'}>
          Request Current Pricing
        </p>
        <p className="text-xs text-muted-foreground">Price confirmed by our sales team after you order</p>
      </div>
    )
  }
  return (
    <div>
      <p
        className={
          size === 'lg'
            ? 'font-mono text-3xl font-bold tabular-nums text-primary'
            : 'font-mono text-xl font-bold tabular-nums text-primary'
        }
      >
        {formatKES(product.priceKES)}
      </p>
      <p className="text-xs text-muted-foreground">per {product.packaging}</p>
    </div>
  )
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-xl hover:shadow-primary/5">
      <Link
        href={`/products/${product.slug}`}
        className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-concrete"
        aria-label={`View ${product.name} details`}
      >
        <span
          className="pointer-events-none absolute -bottom-6 left-4 font-mono text-[7rem] leading-none font-bold tracking-tighter text-primary/[0.07] select-none"
          aria-hidden="true"
        >
          {product.strengthClass.replace('N', '')}
        </span>
        <Image
          src={product.image}
          alt={product.imageAlt}
          width={323}
          height={498}
          sizes="(min-width: 1024px) 220px, 40vw"
          className="relative h-[85%] w-auto object-contain mix-blend-multiply transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-[1.03]"
        />
        <span className="absolute top-4 left-4 rounded-sm bg-primary px-2 py-1 font-mono text-[10px] font-semibold tracking-widest text-primary-foreground uppercase">
          {product.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
        <div>
          <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">{product.cementType}</p>
          <h3 className="mt-1 text-xl font-extrabold tracking-tight">
            <Link href={`/products/${product.slug}`} className="hover:text-primary">
              {product.name}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.shortDescription}</p>
        </div>
        <ul className="flex flex-wrap gap-1.5">
          {product.highlights.map((h) => (
            <li key={h} className="rounded-sm bg-secondary px-2 py-1 text-xs font-medium text-foreground/80">
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-4">
          <ProductPrice product={product} />
          <Link
            href={`/products/${product.slug}`}
            className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            Details
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <AddToCart product={product} />
      </div>
    </article>
  )
}
