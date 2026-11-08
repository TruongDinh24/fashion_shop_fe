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
