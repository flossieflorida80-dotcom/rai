'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { AlertTriangle, CheckCircle2, Download, Loader2, Send } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import type { z } from 'zod'
import { Field, fieldA11y, postJson } from '@/components/forms/field'
import { formatDateTime, formatNumber } from '@/lib/format'
import { downloadEnquiryPdf, type BulkEnquiry } from '@/lib/invoice-pdf'
import { products } from '@/lib/products'
import { bulkSchema } from '@/lib/schemas'
import { cta, eyebrow, fieldClass } from '@/lib/ui'
import { cn } from '@/lib/utils'

type In = z.input<typeof bulkSchema>
type Out = z.output<typeof bulkSchema>

export function BulkForm() {
  const [enquiry, setEnquiry] = useState<BulkEnquiry | null>(null)
  const [serverError, setServerError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<In, unknown, Out>({
    resolver: zodResolver(bulkSchema),
    mode: 'onTouched',
    defaultValues: {
      companyName: '',
      contactPerson: '',
      phone: '',
      email: '',
      productType: '',
      quantityUnit: 'bags',
      projectLocation: '',
      deliveryRequirements: '',
      additionalInfo: '',
      website: '',
    },
  })

  const onSubmit = async (values: Out) => {
    setServerError(null)
    const result = await postJson<{ enquiry: BulkEnquiry }>('/api/bulk-enquiry', values)
    if (!result.ok) {
      setServerError(result.error)
      Object.entries(result.fieldErrors ?? {}).forEach(([k, m]) => setError(k as keyof In, { message: m }))
      toast.error('Enquiry not submitted', { description: result.error })
      return
    }
    setEnquiry(result.enquiry)
    window.scrollTo({ top: 0 })
  }

  if (enquiry) {
    return (
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="flex items-start gap-4 bg-primary p-6 text-primary-foreground md:p-8">
          <CheckCircle2 className="mt-1 size-9 shrink-0 text-gold" aria-hidden="true" />
          <div>
            <p className={`${eyebrow} text-gold`}>Enquiry received</p>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Your bulk quotation request has been sent.</h2>
            <p className="mt-3 font-mono text-lg font-bold">{enquiry.reference}</p>
          </div>
        </div>
        <div className="flex flex-col gap-6 p-6 md:p-8">
          <p className="leading-relaxed text-muted-foreground">
            Our sales team will review your requirements and contact {enquiry.contactPerson} on {enquiry.phone} with a
            formal quotation. Please quote your enquiry reference in any correspondence.
          </p>
          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            {[
              ['Submitted', formatDateTime(enquiry.createdAt)],
              ['Company', enquiry.companyName],
              ['Product', enquiry.productLabel],
              ['Estimated quantity', `${formatNumber(enquiry.quantity)} ${enquiry.quantityUnit}`],
              ['Project location', enquiry.projectLocation],
              ['Delivery requirements', enquiry.deliveryRequirements],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">{k}</dt>
                <dd className="mt-0.5 font-semibold break-words whitespace-pre-wrap">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => downloadEnquiryPdf(enquiry).catch(() => toast.error('Could not generate the PDF.'))}
              className={cta('primary', 'lg')}
            >
              <Download aria-hidden="true" />
              Download enquiry summary
            </button>
            <Link href="/products" className={cta('outline', 'lg')}>
              Browse products
            </Link>
            <button type="button" onClick={() => setEnquiry(null)} className={cta('ghost', 'lg')}>
              New enquiry
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6 rounded-lg border border-border bg-card p-6 md:p-8">
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" {...register('website')} />
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="b-company" label="Company name" error={errors.companyName?.message}>
          <input {...fieldA11y('b-company', errors.companyName?.message)} autoComplete="organization" className={fieldClass} {...register('companyName')} />
        </Field>
        <Field id="b-contact" label="Contact person" error={errors.contactPerson?.message}>
          <input {...fieldA11y('b-contact', errors.contactPerson?.message)} autoComplete="name" className={fieldClass} {...register('contactPerson')} />
        </Field>
        <Field id="b-phone" label="Phone number" error={errors.phone?.message}>
          <input {...fieldA11y('b-phone', errors.phone?.message)} type="tel" autoComplete="tel" placeholder="0712 345 678" className={fieldClass} {...register('phone')} />
        </Field>
        <Field id="b-email" label="Email" error={errors.email?.message}>
          <input {...fieldA11y('b-email', errors.email?.message)} type="email" autoComplete="email" className={fieldClass} {...register('email')} />
        </Field>
        <Field id="b-product" label="Product type" error={errors.productType?.message}>
          <select {...fieldA11y('b-product', errors.productType?.message)} className={fieldClass} {...register('productType')}>
            <option value="">Select product</option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name} — {p.categoryLabel}
              </option>
            ))}
            <option value="mixed">Mixed / multiple products</option>
          </select>
        </Field>
        <Field id="b-qty" label="Estimated quantity" error={errors.quantity?.message}>
          <div className="flex gap-2">
            <input
              {...fieldA11y('b-qty', errors.quantity?.message)}
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              placeholder="e.g. 5000"
              className={cn(fieldClass, 'flex-1 font-mono')}
              {...register('quantity', { valueAsNumber: true })}
            />
            <select aria-label="Quantity unit" className={cn(fieldClass, 'w-28')} {...register('quantityUnit')}>
              <option value="bags">bags</option>
              <option value="tonnes">tonnes</option>
            </select>
          </div>
        </Field>
        <Field id="b-location" label="Project location" error={errors.projectLocation?.message} className="md:col-span-2">
          <input {...fieldA11y('b-location', errors.projectLocation?.message)} placeholder="Town, county and site name" className={fieldClass} {...register('projectLocation')} />
        </Field>
        <Field id="b-delivery" label="Delivery requirements" error={errors.deliveryRequirements?.message} className="md:col-span-2">
          <textarea
            {...fieldA11y('b-delivery', errors.deliveryRequirements?.message)}
            rows={3}
            placeholder="Delivery schedule, phased supply, site access, offloading…"
            className={cn(fieldClass, 'h-auto py-2.5')}
            {...register('deliveryRequirements')}
          />
        </Field>
        <Field id="b-info" label="Additional information" optional error={errors.additionalInfo?.message} className="md:col-span-2">
          <textarea {...fieldA11y('b-info', errors.additionalInfo?.message)} rows={3} className={cn(fieldClass, 'h-auto py-2.5')} {...register('additionalInfo')} />
        </Field>
      </div>
      {serverError && (
        <div role="alert" className="flex gap-3 rounded-md border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <p>{serverError}</p>
        </div>
      )}
      <div>
        <button type="submit" disabled={isSubmitting} className={cta('gold', 'lg')}>
          {isSubmitting ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
          {isSubmitting ? 'Sending request…' : 'Request Bulk Quotation'}
        </button>
      </div>
    </form>
  )
}
