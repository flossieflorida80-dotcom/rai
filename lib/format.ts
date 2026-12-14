const kes = new Intl.NumberFormat('en-KE', {
  style: 'currency',
  currency: 'KES',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatKES(value: number) {
  return kes.format(value)
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat('en-KE').format(value)
}

export function formatDateTime(iso: string) {
  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'Africa/Nairobi',
  }).format(new Date(iso))
}
