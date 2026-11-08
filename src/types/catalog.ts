import type { SortValue } from '@/constants/catalog'
import type { Language } from '@/constants/i18n'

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

/** Language-independent identity of the product the user was viewing. */
export interface LocalizedProductRef {
  id: string
  /** Slug of the product in `lang`. */
  slug: string
  lang: Language
  brandSlug: string
  gender: string
}
