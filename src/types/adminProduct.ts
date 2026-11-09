import type { AdminProductGender, AdminProductSort, AdminProductStatus } from '@/constants/admin'
import type { Language } from '@/constants/i18n'

/** Query of `GET /admin/products`. Empty / undefined values are not sent. */
export interface ListAdminProductsParams {
  status?: AdminProductStatus
  /** Matches any language's name or a slug, accent-insensitive. */
  q?: string
  /** Brand slug. */
  brand?: string
  /** Category slug in `lang`; includes sub-categories. */
  category?: string
  lang?: Language
  page?: number
  limit?: number
  sort?: AdminProductSort
}

export interface ProductTranslationInput {
  name: string
  /** Omitted: generated from the name. */
  slug?: string
  description?: string
}

export interface ProductTranslationPatch {
  name?: string
  slug?: string
  description?: string
}

export interface ProductVariantInput {
  sku: string
  size: string
  /** Color code (`black`). */
  color: string
  /** `null` or omitted: use the product base price. */
  price?: number | null
  stockQuantity?: number
}

export interface ProductImageInput {
  url: string
  alt?: string
  position?: number
  variantSku?: string
}

export interface CreateProductPayload {
  gender: AdminProductGender
  status?: AdminProductStatus
  basePrice: number
  /** Brand slug. */
  brand: string
  /** Vietnamese category slug. */
  category: string
  translations: {
    vi: ProductTranslationInput
    en?: ProductTranslationInput
  }
  /** Vietnamese sport slugs. */
  sports?: string[]
  variants?: ProductVariantInput[]
  images?: ProductImageInput[]
}

/**
 * Any subset of the create fields, at least one. `sports`, `variants` and `images` REPLACE the
 * whole collection when present: send the complete desired list, or omit the key.
 * `translations.en: null` removes the English text.
 */
export interface UpdateProductPayload {
  gender?: AdminProductGender
  status?: AdminProductStatus
  basePrice?: number
  brand?: string
  category?: string
  translations?: {
    vi?: ProductTranslationPatch
    en?: ProductTranslationPatch | null
  }
  sports?: string[]
  variants?: ProductVariantInput[]
  images?: ProductImageInput[]
}
