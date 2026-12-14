import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { eyebrow } from '@/lib/ui'

export function PageHero({
  kicker,
  title,
  description,
  image,
  crumbs = [],
  children,
}: {
  kicker: string
  title: string
  description?: string
  image?: string
  crumbs?: { href: string; label: string }[]
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      {image && (
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
      )}
      <div className="absolute inset-0 grid-lines" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-16 md:px-6 md:pt-20 md:pb-24">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-wider text-primary-foreground/60 uppercase">
            <li>
              <Link href="/" className="hover:text-gold">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.href} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                <Link href={c.href} className="hover:text-gold">
                  {c.label}
                </Link>
              </li>
            ))}
            <li className="flex items-center gap-2" aria-current="page">
              <span aria-hidden="true">/</span>
              <span className="text-primary-foreground">{kicker}</span>
            </li>
          </ol>
        </nav>
        <p className={`${eyebrow} hero-rise text-gold`}>{kicker}</p>
        <h1
          className="hero-rise mt-3 max-w-3xl text-balance text-4xl font-extrabold tracking-tight md:text-6xl"
          style={{ '--rise-delay': '80ms' } as React.CSSProperties}
        >
          {title}
        </h1>
        {description && (
          <p
            className="hero-rise mt-5 max-w-2xl text-pretty text-base leading-relaxed text-primary-foreground/80 md:text-lg"
            style={{ '--rise-delay': '160ms' } as React.CSSProperties}
          >
            {description}
          </p>
        )}
        {children && (
          <div className="hero-rise mt-8" style={{ '--rise-delay': '240ms' } as React.CSSProperties}>
            {children}
          </div>
        )}
      </div>
    </section>
  )
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
}: {
  kicker: string
  title: string
  description?: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={`${eyebrow} text-primary`}>{kicker}</p>
      <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">{title}</h2>
      {description && (
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground md:text-lg">{description}</p>
      )}
    </div>
  )
}
