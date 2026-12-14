import { NextResponse } from 'next/server'
import { getProduct } from '@/lib/products'
import { bulkSchema } from '@/lib/schemas'
import { emailFailure, rateLimited, readJson, validationError } from '@/lib/server/api'
import { generateReference, sendEmail } from '@/lib/server/email'
import { bulkEmail } from '@/lib/server/email-templates'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  if (rateLimited(request)) {
    return NextResponse.json({ ok: false, error: 'Too many submissions. Please wait a few minutes.' }, { status: 429 })
  }
  const parsed = bulkSchema.safeParse(await readJson(request))
  if (!parsed.success) return validationError(parsed.error)
  const d = parsed.data
  if (d.website) return NextResponse.json({ ok: false, error: 'Submission rejected.' }, { status: 400 })

  const enquiry = {
    reference: generateReference('BQ').ref,
    createdAt: new Date().toISOString(),
    companyName: d.companyName,
    contactPerson: d.contactPerson,
    phone: d.phone,
    email: d.email,
    productType: d.productType,
    productLabel: d.productType === 'mixed' ? 'Mixed / multiple products' : (getProduct(d.productType)?.name ?? d.productType),
    quantity: d.quantity,
    quantityUnit: d.quantityUnit,
    projectLocation: d.projectLocation,
    deliveryRequirements: d.deliveryRequirements,
    additionalInfo: d.additionalInfo,
  }

  try {
    await sendEmail({ ...bulkEmail(enquiry), replyTo: d.email })
  } catch (err) {
    return emailFailure(err, 'enquiry')
  }

  return NextResponse.json({ ok: true, enquiry }, { status: 201 })
}
