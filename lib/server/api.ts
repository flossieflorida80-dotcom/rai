import 'server-only'
import { NextResponse } from 'next/server'
import type { ZodError } from 'zod'
import { EmailNotConfiguredError } from './email'

export function validationError(error: ZodError) {
  const fieldErrors: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = issue.path.join('.')
    if (!fieldErrors[key]) fieldErrors[key] = issue.message
  }
  return NextResponse.json(
    { ok: false, error: 'Please correct the highlighted fields and try again.', fieldErrors },
    { status: 422 },
  )
}

export function emailFailure(err: unknown, what: string) {
  if (err instanceof EmailNotConfiguredError) {
    console.error(`[api] ${what} rejected: email service not configured`)
    return NextResponse.json(
      {
        ok: false,
        error: `Online ${what} submission is temporarily unavailable. Please call +254 746 392 602 or WhatsApp us to complete your ${what}.`,
      },
      { status: 503 },
    )
  }
  console.error(`[api] ${what} email failed:`, err instanceof Error ? err.message : err)
  const errorMessage = err instanceof Error ? err.message : String(err)
  return NextResponse.json(
    {
      ok: false,
      error: `We couldn't submit your ${what} right now. ${errorMessage}`,
    },
    { status: 502 },
  )
}

const hits = new Map<string, number[]>()

/** Best-effort per-instance rate limit to slow down form spam. */
export function rateLimited(request: Request, limit = 8, windowMs = 10 * 60_000) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > limit
}

export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json()
  } catch {
    return null
  }
}
