import { useTranslation } from 'react-i18next'
import { DEFAULT_LANGUAGE, type Language } from '@/constants/i18n'
import { isSupportedLanguage } from '@/i18n/language'

export function useCurrentLanguage(): Language {
  const { i18n } = useTranslation()
  const resolved = i18n.resolvedLanguage ?? null
  return isSupportedLanguage(resolved) ? resolved : DEFAULT_LANGUAGE
}
