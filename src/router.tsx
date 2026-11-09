import { createBrowserRouter, Navigate } from 'react-router'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { RequireAdmin } from '@/components/admin/RequireAdmin'
import { MainLayout } from '@/components/layout/MainLayout'
import { ADMIN_ROUTE_SEGMENTS, ADMIN_ROUTES, ROUTES } from '@/constants/routes'
import AdminBrandsPage from '@/pages/admin/AdminBrandsPage'
import AdminCategoriesPage from '@/pages/admin/AdminCategoriesPage'
import AdminColorsPage from '@/pages/admin/AdminColorsPage'
import AdminProductFormPage from '@/pages/admin/AdminProductFormPage'
import AdminProductListPage from '@/pages/admin/AdminProductListPage'
import AdminSportsPage from '@/pages/admin/AdminSportsPage'
import ForbiddenPage from '@/pages/ForbiddenPage'
import HomePage from '@/pages/HomePage'
import LoginPage from '@/pages/LoginPage'
import ProductDetailPage from '@/pages/ProductDetailPage'
import ProductListPage from '@/pages/ProductListPage'
import RegisterPage from '@/pages/RegisterPage'

export const router = createBrowserRouter([
  { path: ROUTES.HOME, element: <HomePage /> },
  { path: ROUTES.LOGIN, element: <LoginPage /> },
  { path: ROUTES.REGISTER, element: <RegisterPage /> },
  {
    element: <MainLayout />,
    children: [
      { path: ROUTES.PRODUCTS, element: <ProductListPage /> },
      { path: ROUTES.PRODUCT_DETAIL, element: <ProductDetailPage /> },
      { path: ROUTES.FORBIDDEN, element: <ForbiddenPage /> },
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
          { path: ADMIN_ROUTE_SEGMENTS.PRODUCT_EDIT, element: <AdminProductFormPage /> },
          { path: ADMIN_ROUTE_SEGMENTS.BRANDS, element: <AdminBrandsPage /> },
          { path: ADMIN_ROUTE_SEGMENTS.CATEGORIES, element: <AdminCategoriesPage /> },
          { path: ADMIN_ROUTE_SEGMENTS.SPORTS, element: <AdminSportsPage /> },
          { path: ADMIN_ROUTE_SEGMENTS.COLORS, element: <AdminColorsPage /> },
        ],
      },
    ],
  },
])
