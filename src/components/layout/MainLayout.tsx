import { Outlet } from 'react-router'
import { AuthDialog } from '@/components/auth/AuthDialog'
import { CartSheet } from '@/components/cart/CartSheet'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Toaster } from '@/components/ui/sonner'

export function MainLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <Outlet />
      </main>
      <SiteFooter />
      <AuthDialog />
      <CartSheet />
      {/* Bottom-center keeps toasts clear of the right-side cart drawer. */}
      <Toaster position="bottom-center" />
    </div>
  )
}
