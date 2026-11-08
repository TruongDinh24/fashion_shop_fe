import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { DEFAULT_LANGUAGE } from '@/constants/i18n'
import { persistLanguage, isSupportedLanguage, readStoredLanguage } from './language'
import { en } from './locales/en'
import { vi } from './locales/vi'

function syncDocumentLanguage(language: string): void {
  document.documentElement.lang = language
  if (isSupportedLanguage(language)) {
    persistLanguage(language)
  }
}

const initialLanguage = readStoredLanguage()

void i18n.use(initReactI18next).init({
  resources: {
    vi: { translation: vi },
    en: { translation: en },
  },
  lng: initialLanguage,
  fallbackLng: DEFAULT_LANGUAGE,
  interpolation: { escapeValue: false },
})

syncDocumentLanguage(initialLanguage)
i18n.on('languageChanged', syncDocumentLanguage)

export default i18n
