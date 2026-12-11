export const ROUTES = {
  /** The product catalog is the home page. Login and register are a dialog (`?auth=`), not pages. */
  HOME: '/',
  /** Product detail base; the bare `/products` only redirects to HOME for old links. */
  PRODUCTS: '/products',
  PRODUCT_DETAIL: '/products/:slug',
  FORBIDDEN: '/forbidden',
  CHECKOUT: '/checkout',
  ORDERS: '/orders',
  ORDER_DETAIL: '/orders/:code',
} as const

/** Route param name of ORDER_DETAIL. */
export const ORDER_CODE_ROUTE_PARAM = 'code'

const ADMIN_BASE = '/admin'

export const ADMIN_ROUTES = {
  BASE: ADMIN_BASE,
  PRODUCTS: `${ADMIN_BASE}/products`,
  PRODUCT_NEW: `${ADMIN_BASE}/products/new`,
  PRODUCT_IMPORT: `${ADMIN_BASE}/products/import`,
  PRODUCT_EDIT: `${ADMIN_BASE}/products/:id`,
  BRANDS: `${ADMIN_BASE}/brands`,
  CATEGORIES: `${ADMIN_BASE}/categories`,
  SPORTS: `${ADMIN_BASE}/sports`,
  COLORS: `${ADMIN_BASE}/colors`,
  ORDERS: `${ADMIN_BASE}/orders`,
  ORDER_DETAIL: `${ADMIN_BASE}/orders/:${ORDER_CODE_ROUTE_PARAM}`,
} as const

/** Route segments relative to the admin layout, for nested route definitions. */
export const ADMIN_ROUTE_SEGMENTS = {
  PRODUCTS: 'products',
  PRODUCT_NEW: 'products/new',
  PRODUCT_IMPORT: 'products/import',
  PRODUCT_EDIT: 'products/:id',
  BRANDS: 'brands',
  CATEGORIES: 'categories',
  SPORTS: 'sports',
  COLORS: 'colors',
  ORDERS: 'orders',
  ORDER_DETAIL: `orders/:${ORDER_CODE_ROUTE_PARAM}`,
} as const

export function productDetailPath(slug: string): string {
  return `${ROUTES.PRODUCTS}/${encodeURIComponent(slug)}`
}

export function orderDetailPath(code: string): string {
  return `${ROUTES.ORDERS}/${encodeURIComponent(code)}`
}

export function adminProductEditPath(id: string): string {
  return `${ADMIN_ROUTES.PRODUCTS}/${encodeURIComponent(id)}`
}

/** Admin order detail; reads the same `code` param as ORDER_DETAIL. */
export function adminOrderDetailPath(code: string): string {
  return `${ADMIN_ROUTES.ORDERS}/${encodeURIComponent(code)}`
}

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]
