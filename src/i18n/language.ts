import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
  type Language,
} from '@/constants/i18n'

export function isSupportedLanguage(value: string | null): value is Language {
  return SUPPORTED_LANGUAGES.some((language) => language === value)
}

/**
 * First visit always resolves to DEFAULT_LANGUAGE (no browser detection).
 * Storage can throw (private mode, blocked cookies); the default is the safe fallback.
 */
export function readStoredLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (isSupportedLanguage(stored)) {
      return stored
    }
  } catch {
    return DEFAULT_LANGUAGE
  }

  return DEFAULT_LANGUAGE
}

export function persistLanguage(language: Language): void {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  } catch {
    // Persistence is best-effort; the in-memory language still applies.
  }
}
