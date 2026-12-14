import { NextResponse } from 'next/server'
import { computeTotals, priceLines, type SubmittedOrder } from '@/lib/order'
import { orderSchema } from '@/lib/schemas'
import { emailFailure, rateLimited, readJson, validationError } from '@/lib/server/api'
import { canEmailCustomers, generateReference, sendEmail } from '@/lib/server/email'
import { customerOrderEmail, orderEmail } from '@/lib/server/email-templates'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  if (rateLimited(request)) {
    return NextResponse.json({ ok: false, error: 'Too many submissions. Please wait a few minutes.' }, { status: 429 })
  }

  const parsed = orderSchema.safeParse(await readJson(request))
  if (!parsed.success) return validationError(parsed.error)
  if (parsed.data.website) {
    return NextResponse.json({ ok: false, error: 'Submission rejected.' }, { status: 400 })
  }

  const { customer, items } = parsed.data
  const lines = priceLines(items)
  if (lines.length !== items.length) {
    return NextResponse.json({ ok: false, error: 'One or more products are no longer available.' }, { status: 422 })
  }

  const { date, suffix } = generateReference('RC')
  const order: SubmittedOrder = {
    orderReference: `RC-${date}-${suffix}`,
    invoiceNumber: `INV-${date}-${suffix}`,
    createdAt: new Date().toISOString(),
    customer,
    lines,
    totals: computeTotals(lines, customer.deliveryType),
    paymentStatus: 'PENDING PAYMENT',
    totalBags: lines.reduce((s, l) => s + l.quantity, 0),
    storage: 'email',
  }

  try {
    const message = orderEmail(order)
    await sendEmail({ ...message, replyTo: customer.email })
  } catch (err) {
    return emailFailure(err, 'order')
  }

  if (canEmailCustomers()) {
    try {
      await sendEmail({ ...customerOrderEmail(order), to: customer.email })
    } catch {
      // The company notification succeeded; a failed courtesy copy must not fail the order.
    }
  }

  return NextResponse.json({ ok: true, order }, { status: 201 })
}
