'use client'

import { useMemo, useSyncExternalStore } from 'react'
import { loadSubmittedOrder } from '@/lib/cart-store'

const noop = () => () => {}

/** Reads a submitted order saved on this device. `undefined` while hydrating, `null` if not found. */
export function useSubmittedOrder(ref: string) {
  const raw = useSyncExternalStore(
    noop,
    () => {
      const order = ref ? loadSubmittedOrder(ref) : null
      return order ? JSON.stringify(order) : ''
    },
    () => undefined,
  )
  return useMemo(() => (raw === undefined ? undefined : raw ? JSON.parse(raw) : null), [raw]) as
    | import('@/lib/order').SubmittedOrder
    | null
    | undefined
}
