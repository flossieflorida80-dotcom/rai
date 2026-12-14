import 'server-only'
import { formatDateTime, formatKES, formatNumber } from '@/lib/format'
import type { SubmittedOrder } from '@/lib/order'
import { DELIVERY_TYPES } from '@/lib/schemas'

const NAVY = '#13304f'
const INK = '#23272e'
const GREY = '#eef0f2'
const GOLD = '#e3a92b'

export function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

const money = (n: number | null) => (n === null ? 'Price to be confirmed' : formatKES(n))

function row(label: string, value: string) {
  return `<tr><td style="padding:6px 0;color:#5b6470;font-size:13px;width:170px;vertical-align:top">${escapeHtml(
    label,
  )}</td><td style="padding:6px 0;color:${INK};font-size:14px;font-weight:600">${escapeHtml(value || '—')}</td></tr>`
}

function shell(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:${GREY};font-family:Helvetica,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${GREY};padding:24px 0">
<tr><td align="center">
<table role="presentation" width="640" cellpadding="0" cellspacing="0" style="max-width:640px;width:100%;background:#ffffff;border-radius:6px;overflow:hidden">
<tr><td style="background:${NAVY};padding:24px 28px;border-bottom:4px solid ${GOLD}">
<div style="color:#ffffff;font-size:18px;font-weight:800;letter-spacing:2px">RAI CEMENT LIMITED</div>
<div style="color:#c9d3df;font-size:13px;margin-top:4px">${escapeHtml(title)}</div>
</td></tr>
<tr><td style="padding:28px">${body}</td></tr>
<tr><td style="background:${GREY};padding:16px 28px;color:#5b6470;font-size:12px">
Rai Cement Limited · Awasi, Kericho–Kisumu Highway, Nyanza Region, Kenya · +254 746 392 602
</td></tr>
</table></td></tr></table></body></html>`
}

function heading(text: string) {
  return `<h2 style="margin:28px 0 10px;font-size:13px;letter-spacing:1.5px;text-transform:uppercase;color:${NAVY}">${escapeHtml(
    text,
  )}</h2>`
}

export function orderEmail(order: SubmittedOrder) {
  const c = order.customer
  const t = order.totals
  const deliveryLabel = DELIVERY_TYPES[c.deliveryType]
  const fullAddress = [c.deliveryAddress, c.deliveryLocation, c.town, `${c.county} County`].filter(Boolean).join(', ')

  const itemsRows = order.lines
    .map(
      (l) => `<tr>
<td style="padding:10px 8px;border-bottom:1px solid ${GREY};font-size:14px;color:${INK}"><strong>${escapeHtml(
        l.name,
      )}</strong><br><span style="color:#5b6470;font-size:12px">${escapeHtml(l.packaging)}</span></td>
<td align="right" style="padding:10px 8px;border-bottom:1px solid ${GREY};font-size:14px">${formatNumber(l.quantity)}</td>
<td align="right" style="padding:10px 8px;border-bottom:1px solid ${GREY};font-size:14px">${money(l.unitPrice)}</td>
<td align="right" style="padding:10px 8px;border-bottom:1px solid ${GREY};font-size:14px;font-weight:700">${money(
        l.lineTotal,
      )}</td></tr>`,
    )
    .join('')

  const summaryLine = (label: string, value: string, strong = false) =>
    `<tr><td style="padding:4px 8px;font-size:${strong ? 16 : 14}px;color:${INK};${
      strong ? 'font-weight:800' : ''
    }">${escapeHtml(label)}</td><td align="right" style="padding:4px 8px;font-size:${strong ? 16 : 14}px;color:${INK};${
      strong ? 'font-weight:800' : ''
    }">${escapeHtml(value)}</td></tr>`

  const body = `
<p style="margin:0 0 6px;font-size:22px;font-weight:800;color:${INK}">New online order</p>
<p style="margin:0;color:#5b6470;font-size:14px">Submitted ${escapeHtml(formatDateTime(order.createdAt))} (EAT)</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:18px;background:${GREY};border-radius:4px;width:100%"><tr>
<td style="padding:14px 16px"><div style="font-size:11px;color:#5b6470;letter-spacing:1px">ORDER REFERENCE</div><div style="font-size:18px;font-weight:800;color:${NAVY}">${escapeHtml(
    order.orderReference,
  )}</div></td>
<td style="padding:14px 16px"><div style="font-size:11px;color:#5b6470;letter-spacing:1px">INVOICE NO.</div><div style="font-size:15px;font-weight:700;color:${INK}">${escapeHtml(
    order.invoiceNumber,
  )}</div></td>
<td style="padding:14px 16px"><div style="font-size:11px;color:#5b6470;letter-spacing:1px">PAYMENT STATUS</div><div style="font-size:14px;font-weight:800;color:#a15c00">${order.paymentStatus}</div></td>
</tr></table>
${heading('Customer')}
<table role="presentation" cellpadding="0" cellspacing="0" width="100%">
${row('Customer name', c.fullName)}
${row('Company name', c.companyName)}
${row('Phone', c.phone)}
${row('Email', c.email)}
${row('KRA PIN', c.taxPin)}
</table>
${heading('Delivery')}
<table role="presentation" cellpadding="0" cellspacing="0" width="100%">
${row('Delivery method', deliveryLabel)}
${row('Delivery address', fullAddress)}
</table>
${heading('Products ordered')}
<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse">
<tr style="background:${NAVY}"><th align="left" style="padding:8px;color:#fff;font-size:12px">Product</th><th align="right" style="padding:8px;color:#fff;font-size:12px">Qty (bags)</th><th align="right" style="padding:8px;color:#fff;font-size:12px">Unit price</th><th align="right" style="padding:8px;color:#fff;font-size:12px">Line total</th></tr>
${itemsRows}
</table>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:12px;margin-left:auto;min-width:300px">
${summaryLine('Total bags', formatNumber(order.totalBags))}
${summaryLine('Subtotal', formatKES(t.subtotal))}
${summaryLine('Delivery charge', t.deliveryCharge === null ? 'To be confirmed' : formatKES(t.deliveryCharge))}
${t.tax !== null ? summaryLine('Taxes', formatKES(t.tax)) : ''}
${summaryLine(t.totalIsEstimate ? 'Estimated total' : 'Total amount', formatKES(t.total), true)}
</table>
${
  t.hasUnpricedItems
    ? `<p style="margin:12px 0 0;padding:10px 12px;background:#fff6e0;border-radius:4px;font-size:13px;color:${INK}">One or more items have no published price. Confirm current pricing with the customer before invoicing.</p>`
    : ''
}
${heading('Order notes')}
<p style="margin:0;font-size:14px;color:${INK};white-space:pre-wrap">${escapeHtml(c.notes || 'None')}</p>
<p style="margin:24px 0 0;font-size:12px;color:#5b6470">Reply to this email to contact the customer directly. Payment has not been received for this order.</p>`

  const text = [
    `NEW ONLINE ORDER — ${order.orderReference}`,
    `Invoice: ${order.invoiceNumber}`,
    `Date: ${formatDateTime(order.createdAt)} (EAT)`,
    `Payment status: ${order.paymentStatus}`,
    '',
    `Customer: ${c.fullName}`,
    `Company: ${c.companyName || '—'}`,
    `Phone: ${c.phone}`,
    `Email: ${c.email}`,
    `KRA PIN: ${c.taxPin || '—'}`,
    `Delivery method: ${deliveryLabel}`,
    `Delivery address: ${fullAddress}`,
    '',
    'Products:',
    ...order.lines.map(
      (l) => `- ${l.name} × ${formatNumber(l.quantity)} bags @ ${money(l.unitPrice)} = ${money(l.lineTotal)}`,
    ),
    '',
    `Subtotal: ${formatKES(t.subtotal)}`,
    `Delivery charge: ${t.deliveryCharge === null ? 'To be confirmed' : formatKES(t.deliveryCharge)}`,
    ...(t.tax !== null ? [`Taxes: ${formatKES(t.tax)}`] : []),
    `${t.totalIsEstimate ? 'Estimated total' : 'Total'}: ${formatKES(t.total)}`,
    '',
    `Notes: ${c.notes || 'None'}`,
  ].join('\n')

  return {
    subject: `New Order ${order.orderReference} — ${c.fullName} — ${formatNumber(order.totalBags)} bags`,
    html: shell('Online Order Notification', body),
    text,
  }
}

export function customerOrderEmail(order: SubmittedOrder) {
  const body = `
<p style="margin:0 0 8px;font-size:20px;font-weight:800;color:${INK}">Thank you, ${escapeHtml(order.customer.fullName)}.</p>
<p style="margin:0 0 16px;font-size:14px;color:${INK};line-height:1.6">We have received your order <strong>${escapeHtml(
    order.orderReference,
  )}</strong>. Our sales team will contact you regarding payment, availability and delivery arrangements.</p>
<p style="margin:0;font-size:14px;color:${INK}">Estimated total: <strong>${formatKES(order.totals.total)}</strong> · Payment status: <strong>${order.paymentStatus}</strong></p>
<p style="margin:20px 0 0;font-size:12px;color:#5b6470">This message confirms receipt of your order details only. It is not proof of payment.</p>`
  return {
    subject: `We received your order ${order.orderReference} — Rai Cement`,
    html: shell('Order received', body),
    text: `Thank you, ${order.customer.fullName}. We received your order ${order.orderReference}. Estimated total ${formatKES(
      order.totals.total,
    )}. Payment status: ${order.paymentStatus}. Our sales team will contact you.`,
  }
}

export function bulkEmail(e: {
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
}) {
  const body = `
<p style="margin:0 0 6px;font-size:22px;font-weight:800;color:${INK}">Bulk quotation request</p>
<p style="margin:0;color:#5b6470;font-size:14px">Reference <strong style="color:${NAVY}">${escapeHtml(
    e.reference,
  )}</strong> · ${escapeHtml(formatDateTime(e.createdAt))} (EAT)</p>
${heading('Client')}
<table role="presentation" cellpadding="0" cellspacing="0" width="100%">
${row('Company', e.companyName)}${row('Contact person', e.contactPerson)}${row('Phone', e.phone)}${row('Email', e.email)}
</table>
${heading('Requirement')}
<table role="presentation" cellpadding="0" cellspacing="0" width="100%">
${row('Product', e.productLabel)}${row('Estimated quantity', `${formatNumber(e.quantity)} ${e.quantityUnit}`)}${row(
    'Project location',
    e.projectLocation,
  )}
</table>
${heading('Delivery requirements')}
<p style="margin:0;font-size:14px;color:${INK};white-space:pre-wrap">${escapeHtml(e.deliveryRequirements)}</p>
${heading('Additional information')}
<p style="margin:0;font-size:14px;color:${INK};white-space:pre-wrap">${escapeHtml(e.additionalInfo || 'None')}</p>`
  return {
    subject: `Bulk Quotation ${e.reference} — ${e.companyName} — ${formatNumber(e.quantity)} ${e.quantityUnit}`,
    html: shell('Bulk Quotation Request', body),
    text: [
      `BULK QUOTATION REQUEST — ${e.reference}`,
      `Company: ${e.companyName}`,
      `Contact: ${e.contactPerson}`,
      `Phone: ${e.phone}`,
      `Email: ${e.email}`,
      `Product: ${e.productLabel}`,
      `Quantity: ${formatNumber(e.quantity)} ${e.quantityUnit}`,
      `Location: ${e.projectLocation}`,
      `Delivery: ${e.deliveryRequirements}`,
      `Additional: ${e.additionalInfo || 'None'}`,
    ].join('\n'),
  }
}

export function contactEmail(e: { name: string; phone: string; email: string; subject: string; message: string }) {
  const body = `
<p style="margin:0 0 6px;font-size:20px;font-weight:800;color:${INK}">${escapeHtml(e.subject)}</p>
<table role="presentation" cellpadding="0" cellspacing="0" width="100%">${row('Name', e.name)}${row('Phone', e.phone)}${row(
    'Email',
    e.email,
  )}</table>
${heading('Message')}
<p style="margin:0;font-size:14px;color:${INK};white-space:pre-wrap;line-height:1.6">${escapeHtml(e.message)}</p>`
  return {
    subject: `Website enquiry: ${e.subject} — ${e.name}`,
    html: shell('Website Enquiry', body),
    text: `Website enquiry from ${e.name} (${e.phone}, ${e.email})\nSubject: ${e.subject}\n\n${e.message}`,
  }
}
