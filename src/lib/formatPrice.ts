import { VND_CURRENCY } from '@/constants/catalog'
import type { Language } from '@/constants/i18n'

const LOCALE_BY_LANGUAGE: Record<Language, string> = {
  vi: 'vi-VN',
  en: 'en-US',
}

const formatterCache = new Map<Language, Intl.NumberFormat>()

function getFormatter(language: Language): Intl.NumberFormat {
  const cached = formatterCache.get(language)
  if (cached) {
    return cached
  }
  const formatter = new Intl.NumberFormat(LOCALE_BY_LANGUAGE[language], {
    style: 'currency',
    currency: VND_CURRENCY,
    maximumFractionDigits: 0,
  })
  formatterCache.set(language, formatter)
  return formatter
}

export function formatPrice(amount: number, language: Language): string {
  return getFormatter(language).format(amount)
}

const moneyFormatterCache = new Map<string, Intl.NumberFormat>()

/** Amount in the currency the server returned (orders carry their own `currency`). */
export function formatMoney(amount: number, currency: string, language: Language): string {
  if (currency === VND_CURRENCY) {
    return formatPrice(amount, language)
  }
  const cacheKey = `${language}:${currency}`
  const cached = moneyFormatterCache.get(cacheKey)
  if (cached) {
    return cached.format(amount)
  }
  try {
    const formatter = new Intl.NumberFormat(LOCALE_BY_LANGUAGE[language], {
      style: 'currency',
      currency,
    })
    moneyFormatterCache.set(cacheKey, formatter)
    return formatter.format(amount)
  } catch {
    // Unknown currency code: show the number with the code rather than failing the page.
    return `${new Intl.NumberFormat(LOCALE_BY_LANGUAGE[language]).format(amount)} ${currency}`
  }
}
