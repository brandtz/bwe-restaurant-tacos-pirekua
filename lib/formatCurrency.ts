export function formatCurrency(cents: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(cents / 100)
}

export function formatPriceDelta(cents: number): string {
  if (cents === 0) return ''
  const sign = cents > 0 ? '+' : '−'
  const abs = Math.abs(cents)
  return `${sign}${formatCurrency(abs)}`
}
