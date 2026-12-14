'use client'

import { useSyncExternalStore } from 'react'
import { MAX_BAGS_PER_LINE } from './schemas'
import { getProduct } from './products'
import type { SubmittedOrder } from './order'

export type CartItem = { slug: string; quantity: number }

const CART_KEY = 'rai-cement-cart-v1'
const ORDERS_KEY = 'rai-cement-orders-v1'
const EMPTY: CartItem[] = []

let cache: CartItem[] | null = null
const listeners = new Set<() => void>()

function clamp(q: number) {
  if (!Number.isFinite(q)) return 1
  return Math.min(MAX_BAGS_PER_LINE, Math.max(1, Math.floor(q)))
}

function read(): CartItem[] {
  if (cache) return cache
  try {
    const raw = window.localStorage.getItem(CART_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    cache = Array.isArray(parsed)
      ? parsed
          .filter(
            (i): i is CartItem =>
              typeof i?.slug === 'string' && typeof i?.quantity === 'number' && Boolean(getProduct(i.slug)),
          )
          .map((i) => ({ slug: i.slug, quantity: clamp(i.quantity) }))
      : []
  } catch {
    cache = []
  }
  return cache
}

function write(items: CartItem[]) {
  cache = items
  try {
    window.localStorage.setItem(CART_KEY, JSON.stringify(items))
  } catch {
    // Storage may be unavailable (private mode); the cart still works in memory.
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key === CART_KEY) {
      cache = null
      listener()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

export const cart = {
  add(slug: string, quantity = 1) {
    const items = read()
    const existing = items.find((i) => i.slug === slug)
    write(
      existing
        ? items.map((i) => (i.slug === slug ? { ...i, quantity: clamp(i.quantity + quantity) } : i))
        : [...items, { slug, quantity: clamp(quantity) }],
    )
  },
  setQuantity(slug: string, quantity: number) {
    write(read().map((i) => (i.slug === slug ? { ...i, quantity: clamp(quantity) } : i)))
  },
  remove(slug: string) {
    write(read().filter((i) => i.slug !== slug))
  },
  clear() {
    write([])
  },
}

export function useCart() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY)
  const count = items.reduce((sum, i) => sum + i.quantity, 0)
  return { items, count }
}

const noopSubscribe = () => () => {}

/** True only after hydration, so cart-dependent UI never flashes an empty state. */
export function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )
}

export function saveSubmittedOrder(order: SubmittedOrder) {
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY)
    const all: Record<string, SubmittedOrder> = raw ? JSON.parse(raw) : {}
    all[order.orderReference] = order
    const trimmed = Object.fromEntries(Object.entries(all).slice(-20))
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(trimmed))
  } catch {
    // Non-fatal: the confirmation page also receives the order via sessionStorage.
  }
  try {
    window.sessionStorage.setItem(`order:${order.orderReference}`, JSON.stringify(order))
  } catch {}
}

export function loadSubmittedOrder(ref: string): SubmittedOrder | null {
  try {
    const session = window.sessionStorage.getItem(`order:${ref}`)
    if (session) return JSON.parse(session)
    const raw = window.localStorage.getItem(ORDERS_KEY)
    const all: Record<string, SubmittedOrder> = raw ? JSON.parse(raw) : {}
    return all[ref] ?? null
  } catch {
    return null
  }
}
