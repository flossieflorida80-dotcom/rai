'use client'

import { formatDateTime, formatNumber } from './format'
import type { SubmittedOrder } from './order'
import { DELIVERY_TYPES } from './schemas'
import { company } from './site'

const NAVY: [number, number, number] = [19, 48, 79]
const GOLD: [number, number, number] = [227, 169, 43]
const INK: [number, number, number] = [35, 39, 46]
const GREY: [number, number, number] = [91, 100, 112]

const DISCLAIMER =
  'This invoice confirms the details of your submitted order only. It is not proof of payment, and it does not confirm that payment has been received or that goods have been dispatched.'

// jsPDF's core fonts lack some currency glyph spacing, so format plainly.
const money = (n: number | null) =>
  n === null ? 'To be confirmed' : `KES ${n.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

async function loadLogo(): Promise<string | null> {
  try {
    const res = await fetch('/images/logo.jpeg')
    const blob = await res.blob()
    return await new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = () => resolve(null)
      reader.readAsDataURL(blob)
    })
  } catch {
    return null
  }
}

async function buildHeader(title: string, number: string) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const w = doc.internal.pageSize.getWidth()

  doc.setFillColor(...NAVY)
  doc.rect(0, 0, w, 96, 'F')
  doc.setFillColor(...GOLD)
  doc.rect(0, 96, w, 4, 'F')

  const logo = await loadLogo()
  if (logo) doc.addImage(logo, 'JPEG', 40, 22, 52, 52)

  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(15)
  doc.text('RAI CEMENT LIMITED', logo ? 104 : 40, 44)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.setTextColor(200, 211, 223)
  doc.text(company.address.replace('–', '-'), logo ? 104 : 40, 58)
  doc.text(`${company.phoneDisplay}  |  ${company.email}`, logo ? 104 : 40, 70)

  doc.setTextColor(...GOLD)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  doc.text(title, w - 40, 42, { align: 'right' })
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(12)
  doc.text(number, w - 40, 60, { align: 'right' })

  return { doc, w }
}

export async function downloadInvoicePdf(order: SubmittedOrder) {
  const { doc, w } = await buildHeader('ORDER INVOICE', order.invoiceNumber)
  const { default: autoTable } = await import('jspdf-autotable')
  const c = order.customer
  const t = order.totals

  let y = 132
  const label = (text: string, x: number, yy: number) => {
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.setTextColor(...GREY)
    doc.text(text.toUpperCase(), x, yy)
  }
  const value = (text: string, x: number, yy: number, bold = true) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal')
    doc.setFontSize(10)
    doc.setTextColor(...INK)
    doc.text(text, x, yy)
  }

  label('Order reference', 40, y)
  value(order.orderReference, 40, y + 14)
  label('Invoice date', 40, y + 36)
  value(formatDateTime(order.createdAt), 40, y + 50)
  label('Delivery method', 40, y + 72)
  value(DELIVERY_TYPES[c.deliveryType], 40, y + 86)
  label('Payment status', 40, y + 108)
  doc.setTextColor(161, 92, 0)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10)
  doc.text(order.paymentStatus, 40, y + 122)

  const bx = w / 2 + 10
  label('Bill to', bx, y)
  const billLines = [
    c.fullName,
    c.companyName,
    c.phone,
    c.email,
    c.taxPin ? `KRA PIN: ${c.taxPin}` : '',
  ].filter(Boolean)
  billLines.forEach((line, i) => value(line, bx, y + 14 + i * 14, i === 0))
  const address = [c.deliveryAddress, c.deliveryLocation, c.town, `${c.county} County`].join(', ')
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(...GREY)
  doc.text(doc.splitTextToSize(address, w / 2 - 50), bx, y + 18 + billLines.length * 14)

  y += 150

  autoTable(doc, {
    startY: y,
    margin: { left: 40, right: 40 },
    head: [['Product', 'Quantity', 'Unit Price', 'Amount']],
    body: order.lines.map((l) => [
      `${l.name}\n${l.packaging}`,
      `${formatNumber(l.quantity)} bags`,
      money(l.unitPrice),
      money(l.lineTotal),
    ]),
    styles: { font: 'helvetica', fontSize: 9, textColor: INK, cellPadding: 7 },
    headStyles: { fillColor: NAVY, textColor: [255, 255, 255], fontStyle: 'bold' },
    columnStyles: { 1: { halign: 'right' }, 2: { halign: 'right' }, 3: { halign: 'right', fontStyle: 'bold' } },
    alternateRowStyles: { fillColor: [244, 245, 247] },
  })

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  y = ((doc as any).lastAutoTable?.finalY ?? y) + 24
  const rows: [string, string][] = [
    ['Subtotal', money(t.subtotal)],
    ['Delivery charge', t.deliveryCharge === null ? 'To be confirmed' : money(t.deliveryCharge)],
    ...(t.tax !== null ? ([['Taxes', money(t.tax)]] as [string, string][]) : []),
  ]
  const sx = w - 260
  rows.forEach(([k, v]) => {
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.setTextColor(...GREY)
    doc.text(k, sx, y)
    doc.setTextColor(...INK)
    doc.setFont('helvetica', 'bold')
    doc.text(v, w - 40, y, { align: 'right' })
    y += 18
  })
  doc.setDrawColor(...NAVY)
  doc.setLineWidth(1.5)
  doc.line(sx, y - 6, w - 40, y - 6)
  y += 10
  doc.setFontSize(12)
  doc.setTextColor(...INK)
  doc.text(t.totalIsEstimate ? 'Estimated Total' : 'Total Amount', sx, y)
  doc.setTextColor(...NAVY)
  doc.text(money(t.total), w - 40, y, { align: 'right' })
  if (t.totalIsEstimate) {
    y += 16
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.setTextColor(...GREY)
    doc.text('Final amount will be confirmed once pricing and delivery are finalised.', w - 40, y, { align: 'right' })
  }

  const h = doc.internal.pageSize.getHeight()
  doc.setFillColor(244, 245, 247)
  doc.rect(0, h - 110, w, 110, 'F')
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(11)
  doc.setTextColor(...INK)
  doc.text('Thank you for choosing Rai Cement Limited.', 40, h - 80)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8.5)
  doc.setTextColor(...GREY)
  doc.text(doc.splitTextToSize(DISCLAIMER, w - 80), 40, h - 62)

  doc.save(`Rai-Cement-${order.invoiceNumber}.pdf`)
}

export type BulkEnquiry = {
  reference: string
  createdAt: string
  companyName: string
  contactPerson: string
  phone: string
  email: string
  productLabel: string
  quantity: number
  quantityUnit: string
  projectLocation: string
  deliveryRequirements: string
  additionalInfo: string
}

export async function downloadEnquiryPdf(e: BulkEnquiry) {
  const { doc, w } = await buildHeader('BULK ENQUIRY SUMMARY', e.reference)
  let y = 140
  const rows: [string, string][] = [
    ['Submitted', formatDateTime(e.createdAt)],
    ['Company', e.companyName],
    ['Contact person', e.contactPerson],
    ['Phone', e.phone],
    ['Email', e.email],
    ['Product', e.productLabel],
    ['Estimated quantity', `${formatNumber(e.quantity)} ${e.quantityUnit}`],
    ['Project location', e.projectLocation],
    ['Delivery requirements', e.deliveryRequirements],
    ['Additional information', e.additionalInfo || 'None'],
  ]
  rows.forEach(([k, v]) => {
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.setTextColor(...GREY)
    doc.text(k.toUpperCase(), 40, y)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)
    doc.setTextColor(...INK)
    const lines = doc.splitTextToSize(v, w - 80)
    doc.text(lines, 40, y + 14)
    y += 26 + lines.length * 12
  })
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8.5)
  doc.setTextColor(...GREY)
  doc.text(
    doc.splitTextToSize(
      'This is a summary of your quotation request. It is not a quotation, price offer or order confirmation. Our sales team will contact you with a formal quotation.',
      w - 80,
    ),
    40,
    y + 10,
  )
  doc.save(`Rai-Cement-${e.reference}.pdf`)
}
