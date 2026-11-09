import type { TFunction } from 'i18next'
import { ADMIN_PRODUCT_SORTS, ADMIN_PRODUCT_STATUSES } from '@/constants/admin'
import { ADMIN_SORT_LABEL_KEYS, ADMIN_STATUS_LABEL_KEYS } from '@/constants/adminProductList'
import { CATEGORY_CHILD_PREFIX } from '@/constants/admin'
import type { Language } from '@/constants/i18n'
import type { LocalizedTranslations } from '@/schemas/admin/common'
import type { AdminCatalogOptions } from '@/schemas/admin/options'

export interface SelectOption {
  value: string
  label: string
}

export function statusOptions(t: TFunction): SelectOption[] {
  return ADMIN_PRODUCT_STATUSES.map((status) => ({
    value: status,
    label: t(ADMIN_STATUS_LABEL_KEYS[status]),
  }))
}

export function sortOptions(t: TFunction): SelectOption[] {
  return ADMIN_PRODUCT_SORTS.map((sort) => ({
    value: sort,
    label: t(ADMIN_SORT_LABEL_KEYS[sort]),
  }))
}

/** Name in the UI language, falling back to Vietnamese (the language every record has). */
export function localizedName(translations: LocalizedTranslations, language: Language): string {
  return (translations[language] ?? translations.vi).name
}

export function brandOptions(options: AdminCatalogOptions | undefined): SelectOption[] {
  return (options?.brands ?? []).map((brand) => ({ value: brand.slug, label: brand.name }))
}

/**
 * Flattens the two-level tree. The value is always the Vietnamese slug (the list queries with
 * `lang=vi`); the label follows the UI language and falls back to Vietnamese.
 */
export function categoryOptions(
  options: AdminCatalogOptions | undefined,
  language: Language,
): SelectOption[] {
  return (options?.categories ?? []).flatMap((parent) => [
    { value: parent.translations.vi.slug, label: localizedName(parent.translations, language) },
    ...parent.children.map((child) => ({
      value: child.translations.vi.slug,
      label: `${CATEGORY_CHILD_PREFIX}${localizedName(child.translations, language)}`,
    })),
  ])
}
