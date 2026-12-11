import type { SortValue } from '@/constants/catalog'

/** Empty string / null means "not set". All values mirror URL search params. */
export interface ProductFilters {
  q: string
  category: string
  brand: string
  sport: string
  gender: string
  size: string
  color: string
  minPrice: number | null
  maxPrice: number | null
  sort: SortValue
  page: number
}

export type FilterPatch = Partial<ProductFilters>
