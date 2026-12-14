'use client'

import { Download, Loader2, Printer } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { downloadInvoicePdf } from '@/lib/invoice-pdf'
import type { SubmittedOrder } from '@/lib/order'
import { cta } from '@/lib/ui'

export function InvoiceActions({ order }: { order: SubmittedOrder }) {
  const [busy, setBusy] = useState(false)

  const download = async () => {
    setBusy(true)
    try {
      await downloadInvoicePdf(order)
    } catch (err) {
      console.error('[invoice] PDF generation failed', err)
      toast.error('Could not generate the PDF. Please use Print and choose “Save as PDF”.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <button type="button" onClick={download} disabled={busy} className={cta('primary', 'lg')}>
        {busy ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Download aria-hidden="true" />}
        Download Invoice
      </button>
      <button type="button" onClick={() => window.print()} className={cta('outline', 'lg')}>
        <Printer aria-hidden="true" />
        Print Invoice
      </button>
    </>
  )
}
