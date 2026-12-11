/** The app is Vietnamese-only; the type still names the value the API `lang` param expects. */
export const SUPPORTED_LANGUAGES = ['vi'] as const

export type Language = (typeof SUPPORTED_LANGUAGES)[number]

export const DEFAULT_LANGUAGE: Language = 'vi'

/** BCP 47 locale used by every Intl formatter. */
export const DEFAULT_LOCALE = 'vi-VN'

/** Key written by the retired language switcher; removed once at startup. */
export const LEGACY_LANGUAGE_STORAGE_KEY = 'fashionshop.language'
