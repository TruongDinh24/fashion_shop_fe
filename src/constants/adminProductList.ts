import type { AdminProductSort, AdminProductStatus } from '@/constants/admin'
import type { Language } from '@/constants/i18n'

/** URL search-param keys of the admin product list. */
export const ADMIN_PRODUCT_FILTER_PARAM = {
  Q: 'q',
  STATUS: 'status',
  BRAND: 'brand',
  CATEGORY: 'category',
  SORT: 'sort',
  PAGE: 'page',
} as const

export const ADMIN_PRODUCT_DEFAULT_SORT: AdminProductSort = 'newest'

/**
 * The list always asks the API for Vietnamese: Vietnamese is the one language every product has,
 * and the category filter needs a slug in the same language as `lang`.
 */
export const ADMIN_PRODUCT_API_LANGUAGE: Language = 'vi'

export const ADMIN_PRODUCT_SKELETON_ROWS = 8

/** Thumbnail box in the table and card list. */
export const ADMIN_THUMB_SIZE_CLASS = 'size-14'

export const ADMIN_STATUS_BADGE_VARIANT = {
  draft: 'secondary',
  active: 'default',
  archived: 'outline',
} as const satisfies Record<AdminProductStatus, 'secondary' | 'default' | 'outline'>

export const ADMIN_STATUS_LABEL_KEYS = {
  draft: 'admin.products.list.status.draft',
  active: 'admin.products.list.status.active',
  archived: 'admin.products.list.status.archived',
} as const satisfies Record<AdminProductStatus, string>

export const ADMIN_SORT_LABEL_KEYS = {
  newest: 'admin.products.list.sort.newest',
  oldest: 'admin.products.list.sort.oldest',
  updated: 'admin.products.list.sort.updated',
  name: 'admin.products.list.sort.name',
} as const satisfies Record<AdminProductSort, string>

/** Statuses an archived product can be restored to. */
export const ADMIN_RESTORE_STATUSES = [
  'draft',
  'active',
] as const satisfies readonly AdminProductStatus[]
export type AdminRestoreStatus = (typeof ADMIN_RESTORE_STATUSES)[number]

export const ADMIN_RESTORE_LABEL_KEYS = {
  draft: 'admin.products.list.restore.asDraft',
  active: 'admin.products.list.restore.asActive',
} as const satisfies Record<AdminRestoreStatus, string>
