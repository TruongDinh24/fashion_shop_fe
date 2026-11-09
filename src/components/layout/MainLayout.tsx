import { Outlet } from 'react-router'
import { AuthDialog } from '@/components/auth/AuthDialog'
import { SiteHeader } from '@/components/layout/SiteHeader'

export function MainLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <Outlet />
      </main>
      <AuthDialog />
    </div>
  )
}
