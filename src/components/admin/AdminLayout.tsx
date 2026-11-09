import { Menu } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Outlet } from 'react-router'
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher'
import { Button } from '@/components/ui/button'
import { Toaster } from '@/components/ui/sonner'
import { useAuthStore } from '@/stores/authStore'
import { AdminSidebar } from './AdminSidebar'

export function AdminLayout() {
  const { t } = useTranslation()
  const user = useAuthStore((state) => state.user)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div data-testid="admin-layout" className="flex min-h-svh bg-background">
      <AdminSidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6">
          <Button
            variant="ghost"
            size="icon"
            aria-label={t('admin.nav.openMenu')}
            data-testid="admin-menu-toggle"
            onClick={() => setMenuOpen(true)}
            className="md:hidden"
          >
            <Menu />
          </Button>
          <div className="flex-1" />
          <LanguageSwitcher />
          {user ? (
            <span data-testid="admin-user" className="hidden text-sm font-medium sm:inline">
              {user.fullName || user.email}
            </span>
          ) : null}
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
          <Outlet />
        </main>
      </div>

      <Toaster position="top-right" />
    </div>
  )
}
