import { Check } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { AddToCart } from '@/components/products/add-to-cart'
import { ProductCard, ProductPrice } from '@/components/products/product-card'
import { getProduct, products } from '@/lib/products'
import { company, siteUrl } from '@/lib/site'
import { eyebrow } from '@/lib/ui'

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}
  return {
    title: `${product.name} — ${product.categoryLabel}`,
    description: `${product.name} (${product.cementType}) by Rai Cement Kenya. ${product.shortDescription}`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { images: [{ url: product.image, alt: product.imageAlt }] },
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: `${siteUrl}${product.image}`,
    category: product.categoryLabel,
    brand: { '@type': 'Brand', name: 'DUMU' },
    manufacturer: { '@type': 'Organization', name: company.name },
    ...(product.priceKES !== null && {
      offers: {
        '@type': 'Offer',
        priceCurrency: 'KES',
        price: product.priceKES.toFixed(2),
        availability: 'https://schema.org/InStock',
        url: `${siteUrl}/products/${product.slug}`,
      },
    }),
  }

  const specs = [
    ['Cement type', product.cementType],
    ['Strength class', product.strengthClass],
    ['Category', product.categoryLabel],
    ['Packaging', product.packaging],
    ['Standard', `East African Standard ${company.standard}`],
  ]

  return (
    <>
      <section className="bg-concrete">
        <div className="mx-auto max-w-7xl px-4 pt-8 md:px-6">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-wider text-muted-foreground uppercase">
              <li>
                <Link href="/" className="hover:text-primary">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/products" className="hover:text-primary">
                  Products
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                {product.name}
              </li>
            </ol>
          </nav>
        </div>
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 md:px-6 md:py-16 lg:grid-cols-2 lg:gap-16">
          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-card">
            <span
              className="pointer-events-none absolute -bottom-10 -left-2 font-mono text-[12rem] leading-none font-bold tracking-tighter text-primary/[0.06] select-none md:text-[16rem]"
              aria-hidden="true"
            >
              {product.strengthClass.replace('N', '')}
            </span>
            <Image
              src={product.image}
              alt={product.imageAlt}
              width={323}
              height={498}
              priority
              className="relative h-[82%] w-auto object-contain mix-blend-multiply"
            />
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <p className={`${eyebrow} text-primary`}>{product.categoryLabel}</p>
              <h1 className="mt-3 text-balance text-4xl font-extrabold tracking-tight md:text-5xl">{product.name}</h1>
              <p className="mt-2 font-mono text-sm text-muted-foreground">{product.cementType}</p>
            </div>
            <p className="text-pretty leading-relaxed text-foreground/80 md:text-lg">{product.description}</p>
            <ul className="grid grid-cols-2 gap-2">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm font-semibold">
                  <Check className="size-4 text-primary" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-5 rounded-lg border border-border bg-card p-5 md:p-6">
              <ProductPrice product={product} size="lg" />
              <AddToCart product={product} layout="detail" />
              <p className="text-xs text-muted-foreground">
                Ordering 500+ bags?{' '}
                <Link href="/bulk-orders" className="font-semibold text-primary underline">
                  Request a bulk quotation
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 md:py-20 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">Specifications</h2>
          <dl className="mt-6 divide-y divide-border rounded-lg border border-border bg-card">
            {specs.map(([k, v]) => (
              <div key={k} className="grid grid-cols-2 gap-4 px-5 py-3.5 text-sm">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-muted-foreground">
            For detailed test certificates and technical data sheets, please{' '}
            <Link href="/contact" className="underline">
              contact our sales team
            </Link>
            .
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold">Recommended applications</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {product.applications.map((a) => (
              <li key={a} className="rounded-lg border border-border bg-card px-5 py-4 font-semibold">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-concrete py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="text-2xl font-bold">Other DUMU grades</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {products
              .filter((p) => p.slug !== product.slug)
              .map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
