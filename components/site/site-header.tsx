'use client'

import { Clock, Mail, Menu, Phone, Search, ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { useCart } from '@/lib/cart-store'
import { company, mainNav, secondaryNav } from '@/lib/site'
import { cta } from '@/lib/ui'
import { cn } from '@/lib/utils'
import { CartSheet } from './cart-sheet'
import { SearchDialog } from './search-dialog'

export function SiteHeader() {
  const pathname = usePathname()
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-50 no-print">
      <div className="hidden bg-ink text-ink-foreground/80 md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 text-xs">
          <p className="font-mono tracking-wider uppercase">Manufacturer of DUMU Cement · Awasi, Kenya</p>
          <div className="flex items-center gap-6">
            <a href={`tel:${company.phoneE164}`} className="flex items-center gap-1.5 hover:text-ink-foreground">
              <Phone className="size-3.5" aria-hidden="true" />
              {company.phoneDisplay}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-1.5 hover:text-ink-foreground">
              <Mail className="size-3.5" aria-hidden="true" />
              {company.email}
            </a>
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden="true" />
              {company.hours}
            </span>
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/85">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 md:h-18 md:px-6">
          <Link href="/" className="flex items-center gap-3" aria-label="Rai Cement — home">
            <Image
              src="/images/logo.jpeg"
              alt=""
              width={44}
              height={44}
              className="size-10 rounded-sm md:size-11"
              priority
            />
            <span className="flex flex-col leading-none">
              <span className="text-base font-extrabold tracking-[0.14em] text-primary md:text-lg">RAI CEMENT</span>
              <span className="mt-1 font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
                Limited
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="ml-6 hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={cn(
                      'relative rounded-md px-3 py-2 text-sm font-semibold text-foreground/75 transition-colors hover:text-primary',
                      isActive(item.href) &&
                        'text-primary after:absolute after:inset-x-3 after:-bottom-[1.15rem] after:h-0.5 after:bg-gold',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1 md:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex size-10 items-center justify-center rounded-md text-foreground/80 hover:bg-secondary hover:text-primary"
              aria-label="Search products and pages"
            >
              <Search className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative flex size-10 items-center justify-center rounded-md text-foreground/80 hover:bg-secondary hover:text-primary"
              aria-label={`Open cart, ${count} bags`}
            >
              <ShoppingCart className="size-5" />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 font-mono text-[10px] font-bold text-gold-foreground">
                  {count > 999 ? '999+' : count}
                </span>
              )}
            </button>
            <Link href="/products" className={cta('primary', 'sm', 'hidden sm:inline-flex')}>
              Order Now
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex size-10 items-center justify-center rounded-md text-foreground hover:bg-secondary lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="right" className="w-full max-w-sm gap-0 bg-card p-0">
          <SheetHeader className="border-b border-border p-5">
            <SheetTitle className="text-lg font-extrabold tracking-[0.14em] text-primary">RAI CEMENT</SheetTitle>
            <SheetDescription>Navigate the site</SheetDescription>
          </SheetHeader>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto p-3">
            <ul className="flex flex-col">
              {[...mainNav, ...secondaryNav].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between rounded-md px-3 py-3 text-base font-semibold text-foreground hover:bg-secondary',
                      isActive(item.href) && 'bg-secondary text-primary',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-2 border-t border-border p-5">
            <Link href="/products" onClick={() => setMenuOpen(false)} className={cta('gold', 'lg', 'w-full')}>
              Order Now
            </Link>
            <a href={`tel:${company.phoneE164}`} className={cta('outline', 'lg', 'w-full')}>
              <Phone aria-hidden="true" />
              Call {company.phoneLocal}
            </a>
          </div>
        </SheetContent>
      </Sheet>

      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  )
}
