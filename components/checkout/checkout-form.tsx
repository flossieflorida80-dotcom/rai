'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { AlertTriangle, ArrowLeft, Loader2, Lock, Pencil } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import type { z } from 'zod'
import { CartLines } from '@/components/cart/cart-lines'
import { TotalsPanel } from '@/components/cart/totals-panel'
import { Field, fieldA11y, postJson } from '@/components/forms/field'
import { cart, saveSubmittedOrder, useCart, useHydrated } from '@/lib/cart-store'
import { formatKES, formatNumber } from '@/lib/format'
import { computeTotals, priceLines, type SubmittedOrder } from '@/lib/order'
import { DELIVERY_TYPES, KENYA_COUNTIES, customerSchema, type DeliveryType } from '@/lib/schemas'
import { company } from '@/lib/site'
import { cta, eyebrow, fieldClass } from '@/lib/ui'
import { cn } from '@/lib/utils'

type In = z.input<typeof customerSchema>
type Out = z.output<typeof customerSchema>

const deliveryHints: Record<DeliveryType, string> = {
  collection: 'Collect from the Rai Cement plant in Awasi. No delivery charge.',
  site: 'We deliver to your construction site. Charge confirmed by sales.',
  bulk: 'Large consignments — our logistics team will plan transport with you.',
}

export function CheckoutSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-12" aria-busy="true" aria-label="Loading">
      <div className="flex flex-col gap-6 lg:col-span-7">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-48 animate-pulse rounded-lg bg-secondary" />
        ))}
      </div>
      <div className="h-80 animate-pulse rounded-lg bg-secondary lg:col-span-5" />
    </div>
  )
}

export function CheckoutForm() {
  const router = useRouter()
  const { items, count } = useCart()
  const hydrated = useHydrated()
  const [done, setDone] = useState(false)
  const [step, setStep] = useState<'details' | 'review'>('details')
  const [reviewed, setReviewed] = useState<Out | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors },
  } = useForm<In, unknown, Out>({
    resolver: zodResolver(customerSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      companyName: '',
      phone: '',
      email: '',
      county: '' as In['county'],
      town: '',
      deliveryLocation: '',
      deliveryAddress: '',
      deliveryType: undefined,
      notes: '',
      taxPin: '',
    },
  })

  const deliveryType = watch('deliveryType') as DeliveryType | undefined
  const lines = priceLines(items)
  const totals = computeTotals(lines, deliveryType)

  if (!hydrated) return <CheckoutSkeleton />

  if (done) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-lg border border-border bg-card px-6 py-20 text-center">
        <Loader2 className="size-8 animate-spin text-primary" aria-hidden="true" />
        <p className="font-semibold">Order received — preparing your invoice…</p>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 rounded-lg border border-dashed border-border bg-card px-6 py-20 text-center">
        <h2 className="text-2xl font-bold">Your cart is empty</h2>
        <p className="max-w-sm text-muted-foreground">Add cement to your cart before checking out.</p>
        <Link href="/products" className={cta('primary', 'lg')}>
          Browse products
        </Link>
      </div>
    )
  }

  const goToReview = (values: Out) => {
    setReviewed(values)
    setServerError(null)
    setStep('review')
    window.scrollTo({ top: 0 })
  }

  const submitOrder = async () => {
    if (!reviewed || submitting) return
    setSubmitting(true)
    setServerError(null)
    const result = await postJson<{ order: SubmittedOrder }>('/api/orders', {
      customer: reviewed,
      items: items.map((i) => ({ slug: i.slug, quantity: i.quantity })),
      website: '',
    })
    if (!result.ok) {
      setSubmitting(false)
      setServerError(result.error)
      toast.error('Order not submitted', { description: result.error })
      const fe = result.fieldErrors ?? {}
      const customerErrors = Object.entries(fe).filter(([k]) => k.startsWith('customer.'))
      if (customerErrors.length) {
        customerErrors.forEach(([k, m]) => setError(k.replace('customer.', '') as keyof In, { message: m }))
        setStep('details')
      }
      return
    }
    saveSubmittedOrder(result.order)
    setDone(true)
    cart.clear()
    router.push(`/order-confirmation?ref=${encodeURIComponent(result.order.orderReference)}`)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <ol className="mb-6 flex items-center gap-3 font-mono text-xs tracking-widest uppercase" aria-label="Checkout progress">
          <li className={step === 'details' ? 'text-primary' : 'text-muted-foreground'} aria-current={step === 'details' ? 'step' : undefined}>
            1 · Details
          </li>
          <li aria-hidden="true" className="h-px w-8 bg-border" />
          <li className={step === 'review' ? 'text-primary' : 'text-muted-foreground'} aria-current={step === 'review' ? 'step' : undefined}>
            2 · Review &amp; submit
          </li>
        </ol>

        {step === 'details' ? (
          <form onSubmit={handleSubmit(goToReview)} noValidate className="flex flex-col gap-6">
            <fieldset className="grid gap-5 rounded-lg border border-border bg-card p-6 md:grid-cols-2">
              <legend className={`${eyebrow} px-1 text-primary`}>Customer details</legend>
              <Field id="fullName" label="Full name" error={errors.fullName?.message}>
                <input {...fieldA11y('fullName', errors.fullName?.message)} autoComplete="name" className={fieldClass} {...register('fullName')} />
              </Field>
              <Field id="companyName" label="Company name" optional error={errors.companyName?.message}>
                <input {...fieldA11y('companyName', errors.companyName?.message)} autoComplete="organization" className={fieldClass} {...register('companyName')} />
              </Field>
              <Field id="phone" label="Phone number" error={errors.phone?.message}>
                <input {...fieldA11y('phone', errors.phone?.message)} type="tel" autoComplete="tel" placeholder="0712 345 678" className={fieldClass} {...register('phone')} />
              </Field>
              <Field id="email" label="Email address" error={errors.email?.message}>
                <input {...fieldA11y('email', errors.email?.message)} type="email" autoComplete="email" className={fieldClass} {...register('email')} />
              </Field>
              <Field id="taxPin" label="KRA Tax PIN" optional error={errors.taxPin?.message} hint="For business invoices" className="md:col-span-2">
                <input {...fieldA11y('taxPin', errors.taxPin?.message)} placeholder="A123456789B" className={cn(fieldClass, 'uppercase')} {...register('taxPin')} />
              </Field>
            </fieldset>

            <fieldset className="flex flex-col gap-5 rounded-lg border border-border bg-card p-6">
              <legend className={`${eyebrow} px-1 text-primary`}>Delivery</legend>
              <div role="radiogroup" aria-label="Delivery type" aria-describedby={errors.deliveryType ? 'deliveryType-error' : undefined} className="grid gap-3 md:grid-cols-3">
                {(Object.keys(DELIVERY_TYPES) as DeliveryType[]).map((key) => (
                  <label
                    key={key}
                    className={cn(
                      'flex cursor-pointer flex-col gap-1.5 rounded-md border p-4 transition-colors has-focus-visible:ring-3 has-focus-visible:ring-primary/20',
                      deliveryType === key ? 'border-primary bg-primary/5' : 'border-input hover:border-foreground/30',
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <input type="radio" value={key} className="size-4 accent-[var(--primary)]" {...register('deliveryType')} />
                      <span className="text-sm font-bold">{DELIVERY_TYPES[key]}</span>
                    </span>
                    <span className="text-xs leading-relaxed text-muted-foreground">{deliveryHints[key]}</span>
                  </label>
                ))}
              </div>
              {errors.deliveryType && (
                <p id="deliveryType-error" role="alert" className="-mt-2 text-xs font-medium text-destructive">
                  {errors.deliveryType.message}
                </p>
              )}
              <div className="grid gap-5 md:grid-cols-2">
                <Field id="county" label="County" error={errors.county?.message}>
                  <select {...fieldA11y('county', errors.county?.message)} className={fieldClass} {...register('county')}>
                    <option value="">Select county</option>
                    {KENYA_COUNTIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id="town" label="Town" error={errors.town?.message}>
                  <input {...fieldA11y('town', errors.town?.message)} autoComplete="address-level2" className={fieldClass} {...register('town')} />
                </Field>
                <Field id="deliveryLocation" label="Delivery location / site name" error={errors.deliveryLocation?.message} className="md:col-span-2">
                  <input {...fieldA11y('deliveryLocation', errors.deliveryLocation?.message)} placeholder="e.g. Kisumu – Milimani estate site" className={fieldClass} {...register('deliveryLocation')} />
                </Field>
                <Field id="deliveryAddress" label="Delivery address & directions" error={errors.deliveryAddress?.message} className="md:col-span-2">
                  <textarea {...fieldA11y('deliveryAddress', errors.deliveryAddress?.message)} rows={3} autoComplete="street-address" className={cn(fieldClass, 'h-auto py-2.5')} {...register('deliveryAddress')} />
                </Field>
              </div>
            </fieldset>

            <fieldset className="rounded-lg border border-border bg-card p-6">
              <legend className={`${eyebrow} px-1 text-primary`}>Additional</legend>
              <Field id="notes" label="Order notes" optional error={errors.notes?.message}>
                <textarea {...fieldA11y('notes', errors.notes?.message)} rows={3} placeholder="Preferred delivery date, site contact, offloading needs…" className={cn(fieldClass, 'h-auto py-2.5')} {...register('notes')} />
              </Field>
            </fieldset>

            {Object.keys(errors).length > 0 && (
              <p role="alert" className="rounded-md bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
                Please complete the highlighted fields.
              </p>
            )}

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <Link href="/cart" className={cta('ghost', 'lg')}>
                <ArrowLeft aria-hidden="true" />
                Back to cart
              </Link>
              <button type="submit" className={cta('primary', 'lg')}>
                Review order
              </button>
            </div>
          </form>
        ) : (
          reviewed && (
            <div className="flex flex-col gap-6">
              <section className="rounded-lg border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold">Confirm your details</h2>
                  <button type="button" onClick={() => setStep('details')} className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                    <Pencil className="size-4" aria-hidden="true" />
                    Edit
                  </button>
                </div>
                <dl className="mt-5 grid gap-x-6 gap-y-4 text-sm sm:grid-cols-2">
                  {[
                    ['Full name', reviewed.fullName],
                    ['Company', reviewed.companyName || '—'],
                    ['Phone', reviewed.phone],
                    ['Email', reviewed.email],
                    ['KRA PIN', reviewed.taxPin || '—'],
                    ['Delivery method', DELIVERY_TYPES[reviewed.deliveryType]],
                    ['County / Town', `${reviewed.county} · ${reviewed.town}`],
                    ['Location', reviewed.deliveryLocation],
                    ['Address', reviewed.deliveryAddress],
                    ['Notes', reviewed.notes || '—'],
                  ].map(([k, v]) => (
                    <div key={k} className="min-w-0">
                      <dt className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">{k}</dt>
                      <dd className="mt-0.5 font-semibold break-words whitespace-pre-wrap">{v}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="rounded-lg border border-border bg-card p-6">
                <h2 className="text-lg font-bold">Products</h2>
                <table className="mt-4 w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                      <th className="pb-2 font-medium">Product</th>
                      <th className="pb-2 text-right font-medium">Bags</th>
                      <th className="hidden pb-2 text-right font-medium sm:table-cell">Unit</th>
                      <th className="pb-2 text-right font-medium">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lines.map((l) => (
                      <tr key={l.slug} className="border-b border-border last:border-0">
                        <td className="py-3 font-semibold">{l.name}</td>
                        <td className="py-3 text-right font-mono tabular-nums">{formatNumber(l.quantity)}</td>
                        <td className="hidden py-3 text-right font-mono tabular-nums sm:table-cell">
                          {l.unitPrice === null ? 'TBC' : formatKES(l.unitPrice)}
                        </td>
                        <td className="py-3 text-right font-mono font-semibold tabular-nums">
                          {l.lineTotal === null ? 'TBC' : formatKES(l.lineTotal)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>

              {serverError && (
                <div role="alert" className="flex gap-3 rounded-md border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
                  <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold">Your order was not submitted.</p>
                    <p className="mt-1">{serverError}</p>
                    <p className="mt-1">Your cart has been kept so you can try again.</p>
                  </div>
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <button type="button" onClick={() => setStep('details')} className={cta('ghost', 'lg')} disabled={submitting}>
                  <ArrowLeft aria-hidden="true" />
                  Edit details
                </button>
                <button type="button" onClick={submitOrder} disabled={submitting} className={cta('gold', 'lg', 'min-w-48')}>
                  {submitting ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Lock aria-hidden="true" />}
                  {submitting ? 'Submitting order…' : 'Submit Order'}
                </button>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                By submitting you agree to our{' '}
                <Link href="/terms" className="underline">
                  Terms
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="underline">
                  Privacy Policy
                </Link>
                . No payment is taken online — our sales team will contact you on {reviewed.phone} to arrange payment and
                delivery.
              </p>
            </div>
          )
        )}
      </div>

      <aside className="flex flex-col gap-5 self-start rounded-lg border border-border bg-card p-6 lg:sticky lg:top-28 lg:col-span-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Order summary</h2>
          <Link href="/cart" className="text-sm font-semibold text-primary hover:underline">
            Edit cart
          </Link>
        </div>
        {step === 'details' ? (
          <CartLines items={items} />
        ) : (
          <p className="text-sm text-muted-foreground">
            {formatNumber(count)} bags · {items.length} product{items.length > 1 ? 's' : ''}
          </p>
        )}
        <div className="border-t border-border pt-4">
          <TotalsPanel totals={totals} totalBags={count} deliveryKnown={Boolean(deliveryType)} />
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Need help? Call{' '}
          <a href={`tel:${company.phoneE164}`} className="font-semibold text-foreground underline">
            {company.phoneDisplay}
          </a>
        </p>
      </aside>
    </div>
  )
}
