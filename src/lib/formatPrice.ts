import { VND_CURRENCY } from '@/constants/catalog'
import { DEFAULT_LOCALE } from '@/constants/i18n'

const vndFormatter = new Intl.NumberFormat(DEFAULT_LOCALE, {
  style: 'currency',
  currency: VND_CURRENCY,
  maximumFractionDigits: 0,
})

export function formatPrice(amount: number): string {
  return vndFormatter.format(amount)
}

const moneyFormatterCache = new Map<string, Intl.NumberFormat>()

/** Amount in the currency the server returned (orders carry their own `currency`). */
export function formatMoney(amount: number, currency: string): string {
  if (currency === VND_CURRENCY) {
    return formatPrice(amount)
  }
  const cached = moneyFormatterCache.get(currency)
  if (cached) {
    return cached.format(amount)
  }
  try {
    const formatter = new Intl.NumberFormat(DEFAULT_LOCALE, {
      style: 'currency',
      currency,
    })
    moneyFormatterCache.set(currency, formatter)
    return formatter.format(amount)
  } catch {
    // Unknown currency code: show the number with the code rather than failing the page.
    return `${new Intl.NumberFormat(DEFAULT_LOCALE).format(amount)} ${currency}`
  }
}
