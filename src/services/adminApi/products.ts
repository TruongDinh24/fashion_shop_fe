import { API_ENDPOINTS, HTTP_METHODS } from '@/constants/api'
import { apiRequest } from '@/lib/apiClient'
import {
  adminProductListSchema,
  adminProductResponseSchema,
  type AdminProductDetail,
  type AdminProductList,
} from '@/schemas/admin/product'
import type {
  CreateProductPayload,
  ListAdminProductsParams,
  UpdateProductPayload,
} from '@/types/adminProduct'

function productPath(id: string): string {
  return `${API_ENDPOINTS.ADMIN_PRODUCTS}/${encodeURIComponent(id)}`
}

export function fetchAdminProducts(
  params: ListAdminProductsParams,
  signal?: AbortSignal,
): Promise<AdminProductList> {
  return apiRequest(HTTP_METHODS.GET, API_ENDPOINTS.ADMIN_PRODUCTS, adminProductListSchema, {
    auth: true,
    query: { ...params },
    signal,
  })
}

export async function fetchAdminProduct(
  id: string,
  signal?: AbortSignal,
): Promise<AdminProductDetail> {
  const { product } = await apiRequest(HTTP_METHODS.GET, productPath(id), adminProductResponseSchema, {
    auth: true,
    signal,
  })
  return product
}

export async function createAdminProduct(payload: CreateProductPayload): Promise<AdminProductDetail> {
  const { product } = await apiRequest(
    HTTP_METHODS.POST,
    API_ENDPOINTS.ADMIN_PRODUCTS,
    adminProductResponseSchema,
    { auth: true, body: payload },
  )
  return product
}

export async function updateAdminProduct(
  id: string,
  payload: UpdateProductPayload,
): Promise<AdminProductDetail> {
  const { product } = await apiRequest(
    HTTP_METHODS.PATCH,
    productPath(id),
    adminProductResponseSchema,
    { auth: true, body: payload },
  )
  return product
}

/** Soft delete: the product becomes `archived`. Idempotent. */
export async function archiveAdminProduct(id: string): Promise<AdminProductDetail> {
  const { product } = await apiRequest(
    HTTP_METHODS.DELETE,
    productPath(id),
    adminProductResponseSchema,
    { auth: true },
  )
  return product
}
