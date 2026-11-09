import type { Language } from '@/constants/i18n'

const formatterCache = new Map<Language, Intl.DateTimeFormat>()

function getFormatter(language: Language): Intl.DateTimeFormat {
  const cached = formatterCache.get(language)
  if (cached) {
    return cached
  }
  const formatter = new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeStyle: 'short' })
  formatterCache.set(language, formatter)
  return formatter
}

/** Unparseable input is returned as-is instead of rendering "Invalid Date". */
export function formatDateTime(iso: string, language: Language): string {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? iso : getFormatter(language).format(date)
}
