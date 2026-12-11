import type { TFunction } from 'i18next'
import { ADMIN_PRODUCT_SORTS, ADMIN_PRODUCT_STATUSES } from '@/constants/admin'
import { ADMIN_SORT_LABEL_KEYS, ADMIN_STATUS_LABEL_KEYS } from '@/constants/adminProductList'
import { CATEGORY_CHILD_PREFIX } from '@/constants/admin'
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

export function brandOptions(options: AdminCatalogOptions | undefined): SelectOption[] {
  return (options?.brands ?? []).map((brand) => ({ value: brand.slug, label: brand.name }))
}

/** Flattens the two-level tree. The value is the category slug, the label its name. */
export function categoryOptions(options: AdminCatalogOptions | undefined): SelectOption[] {
  return (options?.categories ?? []).flatMap((parent) => [
    { value: parent.slug, label: parent.name },
    ...parent.children.map((child) => ({
      value: child.slug,
      label: `${CATEGORY_CHILD_PREFIX}${child.name}`,
    })),
  ])
}
