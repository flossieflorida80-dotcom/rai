'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import type { z } from 'zod'
import { Field, fieldA11y, postJson } from '@/components/forms/field'
import { contactSchema } from '@/lib/schemas'
import { cta, fieldClass } from '@/lib/ui'
import { cn } from '@/lib/utils'

type In = z.input<typeof contactSchema>
type Out = z.output<typeof contactSchema>

export function ContactForm() {
  const [sent, setSent] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<In, unknown, Out>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', phone: '', email: '', subject: '', message: '', website: '' },
  })

  const onSubmit = async (values: Out) => {
    setServerError(null)
    const result = await postJson<object>('/api/contact', values)
    if (!result.ok) {
      setServerError(result.error)
      Object.entries(result.fieldErrors ?? {}).forEach(([k, m]) => setError(k as keyof In, { message: m }))
      toast.error(result.error)
      return
    }
    reset()
    setSent(true)
    toast.success('Message sent. Our team will get back to you.')
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-lg border border-border bg-card p-8">
        <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
        <h3 className="text-xl font-bold">Thank you — your message has been sent.</h3>
        <p className="text-muted-foreground">Our team will respond during working hours (Mon – Sat, 8 AM – 6 PM).</p>
        <button type="button" onClick={() => setSent(false)} className={cta('outline')}>
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 rounded-lg border border-border bg-card p-6 md:grid-cols-2 md:p-8">
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" {...register('website')} />
      <Field id="c-name" label="Full name" error={errors.name?.message}>
        <input {...fieldA11y('c-name', errors.name?.message)} autoComplete="name" className={fieldClass} {...register('name')} />
      </Field>
      <Field id="c-phone" label="Phone number" error={errors.phone?.message}>
        <input {...fieldA11y('c-phone', errors.phone?.message)} type="tel" autoComplete="tel" placeholder="0712 345 678" className={fieldClass} {...register('phone')} />
      </Field>
      <Field id="c-email" label="Email address" error={errors.email?.message}>
        <input {...fieldA11y('c-email', errors.email?.message)} type="email" autoComplete="email" className={fieldClass} {...register('email')} />
      </Field>
      <Field id="c-subject" label="Subject" error={errors.subject?.message}>
        <input {...fieldA11y('c-subject', errors.subject?.message)} placeholder="e.g. Pricing enquiry" className={fieldClass} {...register('subject')} />
      </Field>
      <Field id="c-message" label="Message" error={errors.message?.message} className="md:col-span-2">
        <textarea {...fieldA11y('c-message', errors.message?.message)} rows={5} className={cn(fieldClass, 'h-auto py-2.5')} {...register('message')} />
      </Field>
      {serverError && (
        <p role="alert" className="rounded-md bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive md:col-span-2">
          {serverError}
        </p>
      )}
      <div className="md:col-span-2">
        <button type="submit" disabled={isSubmitting} className={cta('primary', 'lg')}>
          {isSubmitting ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
          {isSubmitting ? 'Sending…' : 'Send message'}
        </button>
      </div>
    </form>
  )
}
