export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: '/products/:slug',
} as const

export function productDetailPath(slug: string): string {
  return `${ROUTES.PRODUCTS}/${encodeURIComponent(slug)}`
}

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]
