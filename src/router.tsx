import { createBrowserRouter, Navigate } from 'react-router'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { RequireAdmin } from '@/components/admin/RequireAdmin'
import { RequireAuth } from '@/components/auth/RequireAuth'
import { LegacyProductsRedirect } from '@/components/layout/LegacyProductsRedirect'
import { MainLayout } from '@/components/layout/MainLayout'
import { ADMIN_ROUTE_SEGMENTS, ADMIN_ROUTES, ROUTES } from '@/constants/routes'
import AdminBrandsPage from '@/pages/admin/AdminBrandsPage'
import AdminCategoriesPage from '@/pages/admin/AdminCategoriesPage'
import AdminColorsPage from '@/pages/admin/AdminColorsPage'
import AdminOrderDetailPage from '@/pages/admin/AdminOrderDetailPage'
import AdminOrderListPage from '@/pages/admin/AdminOrderListPage'
import AdminProductFormPage from '@/pages/admin/AdminProductFormPage'
import AdminProductImportPage from '@/pages/admin/AdminProductImportPage'
import AdminProductListPage from '@/pages/admin/AdminProductListPage'
import AdminSportsPage from '@/pages/admin/AdminSportsPage'
import CheckoutPage from '@/pages/CheckoutPage'
import ForbiddenPage from '@/pages/ForbiddenPage'
import OrderDetailPage from '@/pages/OrderDetailPage'
import OrderListPage from '@/pages/OrderListPage'
import ProductDetailPage from '@/pages/ProductDetailPage'
import ProductListPage from '@/pages/ProductListPage'

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: ROUTES.HOME, element: <ProductListPage /> },
      { path: ROUTES.PRODUCTS, element: <LegacyProductsRedirect /> },
      { path: ROUTES.PRODUCT_DETAIL, element: <ProductDetailPage /> },
      { path: ROUTES.FORBIDDEN, element: <ForbiddenPage /> },
      {
        element: <RequireAuth />,
        children: [
          { path: ROUTES.CHECKOUT, element: <CheckoutPage /> },
          { path: ROUTES.ORDERS, element: <OrderListPage /> },
          { path: ROUTES.ORDER_DETAIL, element: <OrderDetailPage /> },
        ],
      },
    ],
  },
  {
    element: <RequireAdmin />,
    children: [
      {
        path: ADMIN_ROUTES.BASE,
        element: <AdminLayout />,
        children: [
          { index: true, element: <Navigate to={ADMIN_ROUTES.PRODUCTS} replace /> },
          { path: ADMIN_ROUTE_SEGMENTS.PRODUCTS, element: <AdminProductListPage /> },
          { path: ADMIN_ROUTE_SEGMENTS.PRODUCT_NEW, element: <AdminProductFormPage /> },
          { path: ADMIN_ROUTE_SEGMENTS.PRODUCT_IMPORT, element: <AdminProductImportPage /> },
          { path: ADMIN_ROUTE_SEGMENTS.PRODUCT_EDIT, element: <AdminProductFormPage /> },
          { path: ADMIN_ROUTE_SEGMENTS.BRANDS, element: <AdminBrandsPage /> },
          { path: ADMIN_ROUTE_SEGMENTS.CATEGORIES, element: <AdminCategoriesPage /> },
          { path: ADMIN_ROUTE_SEGMENTS.SPORTS, element: <AdminSportsPage /> },
          { path: ADMIN_ROUTE_SEGMENTS.COLORS, element: <AdminColorsPage /> },
          { path: ADMIN_ROUTE_SEGMENTS.ORDERS, element: <AdminOrderListPage /> },
          { path: ADMIN_ROUTE_SEGMENTS.ORDER_DETAIL, element: <AdminOrderDetailPage /> },
        ],
      },
    ],
  },
])
