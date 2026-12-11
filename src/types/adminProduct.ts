import type { AdminProductGender, AdminProductSort, AdminProductStatus } from '@/constants/admin'
import type { Language } from '@/constants/i18n'

/** Query of `GET /admin/products`. Empty / undefined values are not sent. */
export interface ListAdminProductsParams {
  status?: AdminProductStatus
  /** Matches a product name or a slug, accent-insensitive. */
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
  name: string
  /** Omitted: generated from the name. */
  slug?: string
  description?: string
  gender: AdminProductGender
  status?: AdminProductStatus
  basePrice: number
  /** Brand slug. */
  brand: string
  /** Category slug. */
  category: string
  /** Sport slugs. */
  sports?: string[]
  variants?: ProductVariantInput[]
  images?: ProductImageInput[]
}

/**
 * Any subset of the create fields, at least one. `sports`, `variants` and `images` REPLACE the
 * whole collection when present: send the complete desired list, or omit the key.
 */
export interface UpdateProductPayload {
  name?: string
  slug?: string
  description?: string
  gender?: AdminProductGender
  status?: AdminProductStatus
  basePrice?: number
  brand?: string
  category?: string
  sports?: string[]
  variants?: ProductVariantInput[]
  images?: ProductImageInput[]
}
