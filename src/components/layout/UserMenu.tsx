import { ChevronDown, LayoutDashboard, LogOut, Package, User } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { INK_GHOST_BUTTON_CLASSES } from '@/constants/home'
import { ADMIN_ROUTES, ROUTES } from '@/constants/routes'
import { selectIsAdmin, useAuthStore } from '@/stores/authStore'
import type { AuthUser } from '@/types/auth'

interface UserMenuProps {
  user: AuthUser
}

/** Account menu of a signed-in shopper: admin shortcut and logout. */
export function UserMenu({ user }: UserMenuProps) {
  const { t } = useTranslation()
  const isAdmin = useAuthStore(selectIsAdmin)
  const logout = useAuthStore((state) => state.logout)

  // A guarded page (admin) sees the deliberate sign-out and sends the user home.
  const handleLogout = () => logout()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="lg"
            className={INK_GHOST_BUTTON_CLASSES}
            data-testid="header-user-menu"
          />
        }
        aria-label={t('common.nav.account')}
      >
        <User aria-hidden />
        <span data-testid="header-email" className="hidden max-w-40 truncate sm:inline">
          {user.email}
        </span>
        <ChevronDown aria-hidden className="hidden sm:inline" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="truncate">{user.email}</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link to={ROUTES.ORDERS} data-testid="nav-my-orders" />}>
          <Package />
          {t('common.nav.myOrders')}
        </DropdownMenuItem>
        {isAdmin ? (
          <DropdownMenuItem
            render={<Link to={ADMIN_ROUTES.PRODUCTS} data-testid="nav-admin" />}
          >
            <LayoutDashboard />
            {t('admin.nav.title')}
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuItem data-testid="header-logout" onClick={handleLogout}>
          <LogOut />
          {t('common.nav.logout')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
