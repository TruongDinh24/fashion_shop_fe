import type { AdminProductSort, AdminProductStatus } from '@/constants/admin'

/** Mirrors the URL search params of the admin product list. Empty string means "not set". */
export interface AdminProductFilters {
  q: string
  status: AdminProductStatus | ''
  /** Brand slug. */
  brand: string
  /** Vietnamese category slug. */
  category: string
  sort: AdminProductSort
  page: number
}

export type AdminProductFilterPatch = Partial<AdminProductFilters>
