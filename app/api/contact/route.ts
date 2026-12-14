import { NextResponse } from 'next/server'
import { contactSchema } from '@/lib/schemas'
import { emailFailure, rateLimited, readJson, validationError } from '@/lib/server/api'
import { sendEmail } from '@/lib/server/email'
import { contactEmail } from '@/lib/server/email-templates'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  if (rateLimited(request)) {
    return NextResponse.json({ ok: false, error: 'Too many submissions. Please wait a few minutes.' }, { status: 429 })
  }
  const parsed = contactSchema.safeParse(await readJson(request))
  if (!parsed.success) return validationError(parsed.error)
  if (parsed.data.website) return NextResponse.json({ ok: false, error: 'Submission rejected.' }, { status: 400 })

  try {
    await sendEmail({ ...contactEmail(parsed.data), replyTo: parsed.data.email })
  } catch (err) {
    return emailFailure(err, 'message')
  }
  return NextResponse.json({ ok: true }, { status: 201 })
}
