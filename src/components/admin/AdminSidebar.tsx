import { LogOut, Store, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink, useNavigate } from 'react-router'
import { Button } from '@/components/ui/button'
import { ADMIN_NAV_ITEMS } from '@/constants/admin'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/stores/authStore'

interface AdminSidebarProps {
  open: boolean
  onClose: () => void
}

export function AdminSidebar({ open, onClose }: AdminSidebarProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const clearSession = useAuthStore((state) => state.clearSession)

  const handleLogout = () => {
    clearSession()
    void navigate(ROUTES.LOGIN)
  }

  return (
    <>
      {open ? (
        <button
          type="button"
          aria-label={t('admin.nav.closeMenu')}
          data-testid="admin-sidebar-backdrop"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
        />
      ) : null}

      <aside
        data-testid="admin-sidebar"
        aria-label={t('admin.nav.menu')}
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-primary text-primary-foreground transition-transform md:static md:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Link
            to={ROUTES.HOME}
            className="font-heading text-3xl font-bold uppercase leading-none tracking-tight"
          >
            {t('common.appName')}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            aria-label={t('admin.nav.closeMenu')}
            onClick={onClose}
            className="text-primary-foreground hover:bg-white/10 hover:text-primary-foreground md:hidden"
          >
            <X />
          </Button>
        </div>

        <p className="px-5 pb-2 text-xs font-semibold uppercase tracking-widest text-accent">
          {t('admin.nav.title')}
        </p>

        <nav className="flex-1 space-y-1 px-3">
          {ADMIN_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              data-testid={item.testId}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'block rounded-md border-l-4 px-3 py-2 text-sm font-semibold uppercase tracking-wider transition-colors hover:bg-white/10',
                  isActive ? 'border-accent bg-white/10' : 'border-transparent',
                )
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className="space-y-1 border-t border-white/10 p-3">
          <Link
            to={ROUTES.HOME}
            data-testid="admin-back-to-store"
            className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-white/10"
          >
            <Store className="size-4" />
            {t('admin.nav.backToStore')}
          </Link>
          <button
            type="button"
            data-testid="admin-logout"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-white/10"
          >
            <LogOut className="size-4" />
            {t('admin.nav.logout')}
          </button>
        </div>
      </aside>
    </>
  )
}
