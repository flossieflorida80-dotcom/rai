import { DELIVERY_CHARGE_KES, TAX_RATE, getProduct } from './products'
import type { Customer, DeliveryType } from './schemas'

export type PricedLine = {
  slug: string
  name: string
  packaging: string
  quantity: number
  unitPrice: number | null
  lineTotal: number | null
}

export type OrderTotals = {
  subtotal: number
  deliveryCharge: number | null
  tax: number | null
  total: number
  hasUnpricedItems: boolean
  totalIsEstimate: boolean
}

export type SubmittedOrder = {
  orderReference: string
  invoiceNumber: string
  createdAt: string
  customer: Customer
  lines: PricedLine[]
  totals: OrderTotals
  paymentStatus: 'PENDING PAYMENT'
  totalBags: number
  storage: 'email'
}

const round2 = (n: number) => Math.round(n * 100) / 100

export function priceLines(items: { slug: string; quantity: number }[]): PricedLine[] {
  return items.flatMap((item) => {
    const product = getProduct(item.slug)
    if (!product) return []
    const unitPrice = product.priceKES
    return [
      {
        slug: product.slug,
        name: product.name,
        packaging: product.packaging,
        quantity: item.quantity,
        unitPrice,
        lineTotal: unitPrice === null ? null : round2(unitPrice * item.quantity),
      },
    ]
  })
}

export function deliveryChargeFor(type: DeliveryType | undefined): number | null {
  if (type === 'collection') return 0
  return DELIVERY_CHARGE_KES
}

export function computeTotals(lines: PricedLine[], deliveryType?: DeliveryType): OrderTotals {
  const subtotal = round2(lines.reduce((sum, l) => sum + (l.lineTotal ?? 0), 0))
  const hasUnpricedItems = lines.some((l) => l.unitPrice === null)
  const deliveryCharge = deliveryChargeFor(deliveryType)
  const tax = TAX_RATE === null ? null : round2(subtotal * TAX_RATE)
  const total = round2(subtotal + (deliveryCharge ?? 0) + (tax ?? 0))
  return {
    subtotal,
    deliveryCharge,
    tax,
    total,
    hasUnpricedItems,
    totalIsEstimate: hasUnpricedItems || deliveryCharge === null,
  }
}
