import type { TFunction } from 'i18next'

const GENDER_LABEL_KEYS = {
  men: 'catalog.gender.men',
  women: 'catalog.gender.women',
  unisex: 'catalog.gender.unisex',
  kids: 'catalog.gender.kids',
} as const

const SORT_LABEL_KEYS = {
  newest: 'catalog.sort.newest',
  price_asc: 'catalog.sort.price_asc',
  price_desc: 'catalog.sort.price_desc',
} as const

function isGender(value: string): value is keyof typeof GENDER_LABEL_KEYS {
  return Object.hasOwn(GENDER_LABEL_KEYS, value)
}

function isSort(value: string): value is keyof typeof SORT_LABEL_KEYS {
  return Object.hasOwn(SORT_LABEL_KEYS, value)
}

/** Server may add enum values later; unknown values render as-is instead of breaking the UI. */
export function genderLabel(t: TFunction, value: string): string {
  return isGender(value) ? t(GENDER_LABEL_KEYS[value]) : value
}

export function sortLabel(t: TFunction, value: string): string {
  return isSort(value) ? t(SORT_LABEL_KEYS[value]) : value
}
