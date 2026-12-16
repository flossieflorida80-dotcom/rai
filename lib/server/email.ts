import 'server-only'
import { randomBytes } from 'node:crypto'
import { Resend } from 'resend'

const DEFAULT_RECEIVER = 'raicement33@gmail.com'
const DEFAULT_FROM = 'Rai Cement Orders <onboarding@resend.dev>'

export class EmailNotConfiguredError extends Error {}
export class EmailSendError extends Error {}

export function emailConfig() {
  return {
    apiKey: process.env.RESEND_API_KEY?.trim() || '',
    to: process.env.ORDER_RECEIVER_EMAIL?.trim() || DEFAULT_RECEIVER,
    from: process.env.EMAIL_FROM?.trim() || DEFAULT_FROM,
  }
}

/** Resend's shared onboarding sender can only deliver to the account owner's address. */
export function canEmailCustomers() {
  const { from } = emailConfig()
  return !/@resend\.dev>?$/i.test(from)
}

export async function sendEmail(params: {
  subject: string
  html: string
  text: string
  replyTo?: string
  to?: string
}) {
  const config = emailConfig()
  if (!config.apiKey) {
    throw new EmailNotConfiguredError('RESEND_API_KEY is not configured')
  }
  const resend = new Resend(config.apiKey)
  const { data, error } = await resend.emails.send({
    from: config.from,
    to: params.to ?? config.to,
    subject: params.subject,
    html: params.html,
    text: params.text,
    replyTo: params.replyTo,
  })
  if (error || !data?.id) {
    console.error('[email] Resend error:', error?.name, error?.message)
    console.error('[email] Config:', { from: config.from, to: params.to ?? config.to })
    throw new EmailSendError(error?.message || 'Email provider rejected the message')
  }
  return data.id
}

export function generateReference(prefix: string) {
  const now = new Date()
  const date = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Nairobi',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
    .format(now)
    .replaceAll('-', '')
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const bytes = randomBytes(6)
  const suffix = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('')
  return { date, suffix, ref: `${prefix}-${date}-${suffix}` }
}
