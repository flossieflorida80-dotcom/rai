import Image from 'next/image'
import Link from 'next/link'
import { products } from '@/lib/products'
import { company, mainNav, secondaryNav } from '@/lib/site'
import { cta, eyebrow } from '@/lib/ui'

export function SiteFooter() {
  return (
    <footer className="no-print bg-ink text-ink-foreground">
      <div className="border-b border-ink-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 md:flex-row md:items-center md:px-6">
          <div>
            <p className={`${eyebrow} text-gold`}>Building something big?</p>
            <p className="mt-2 max-w-xl text-balance text-2xl font-bold md:text-3xl">
              Request a bulk cement quotation for your project.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/bulk-orders" className={cta('gold', 'lg')}>
              Request Bulk Supply
            </Link>
            <a href={`tel:${company.phoneE164}`} className={cta('outline-light', 'lg')}>
              Call {company.phoneLocal}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Image src="/images/logo.jpeg" alt="" width={44} height={44} className="size-11 rounded-sm" />
            <span className="text-lg font-extrabold tracking-[0.14em]">RAI CEMENT</span>
          </div>
          <p className="text-sm leading-relaxed text-ink-foreground/70">
            Manufacturer of DUMU cement since {company.established}. Awasi, along the Kericho–Kisumu Highway, serving
            construction across Kenya and East Africa.
          </p>
        </div>

        <nav aria-label="Products">
          <p className={`${eyebrow} text-ink-foreground/50`}>Products</p>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="text-ink-foreground/80 hover:text-gold">
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/bulk-orders" className="text-ink-foreground/80 hover:text-gold">
                Bulk Orders
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Company">
          <p className={`${eyebrow} text-ink-foreground/50`}>Company</p>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {[...mainNav.slice(1), ...secondaryNav.filter((n) => n.href !== '/cart')].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-ink-foreground/80 hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="not-italic">
          <p className={`${eyebrow} text-ink-foreground/50`}>Contact</p>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-ink-foreground/80">
            <li>
              <a href={`tel:${company.phoneE164}`} className="hover:text-gold">
                {company.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="break-all hover:text-gold">
                {company.email}
              </a>
            </li>
            <li>{company.address}</li>
            <li>{company.hours}</li>
          </ul>
        </address>
      </div>

      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-ink-foreground/55 md:flex-row md:justify-between md:px-6">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p className="font-mono tracking-wider uppercase">Quality Assured</p>
        </div>
      </div>
    </footer>
  )
}
