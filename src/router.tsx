import { createBrowserRouter } from 'react-router'
import { MainLayout } from '@/components/layout/MainLayout'
import { ROUTES } from '@/constants/routes'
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
    ],
  },
])
