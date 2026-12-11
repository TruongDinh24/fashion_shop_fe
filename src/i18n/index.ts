import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { DEFAULT_LANGUAGE, LEGACY_LANGUAGE_STORAGE_KEY } from '@/constants/i18n'
import { vi } from './locales/vi'

/** Drops the preference saved by the retired language switcher. Storage can throw (private mode). */
function clearLegacyLanguagePreference(): void {
  try {
    window.localStorage.removeItem(LEGACY_LANGUAGE_STORAGE_KEY)
  } catch {
    // Best-effort cleanup; a leftover key is harmless.
  }
}

void i18n.use(initReactI18next).init({
  resources: {
    [DEFAULT_LANGUAGE]: { translation: vi },
  },
  lng: DEFAULT_LANGUAGE,
  fallbackLng: DEFAULT_LANGUAGE,
  interpolation: { escapeValue: false },
})

document.documentElement.lang = DEFAULT_LANGUAGE
clearLegacyLanguagePreference()

export default i18n
