import { useTranslation } from 'react-i18next'
import { LoginForm } from '@/components/auth/LoginForm'
import { RegisterForm } from '@/components/auth/RegisterForm'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AUTH_DIALOG_MODES, isAuthDialogMode } from '@/constants/auth'
import { useAuthDialog } from '@/hooks/useAuthDialog'
import { selectIsAuthenticated, useAuthStore } from '@/stores/authStore'

/** Login / register popup, opened from the header or by a "please sign in" redirect. */
export function AuthDialog() {
  const { t } = useTranslation()
  const { mode, open, close } = useAuthDialog()
  const isAuthenticated = useAuthStore(selectIsAuthenticated)

  if (mode === null) {
    return null
  }

  const isLogin = mode === AUTH_DIALOG_MODES.LOGIN

  return (
    <Dialog
      open={!isAuthenticated}
      onOpenChange={(next) => {
        if (!next) {
          close()
        }
      }}
    >
      <DialogContent
        data-testid="auth-dialog"
        className="max-h-[calc(100svh-2rem)] gap-5 overflow-y-auto p-6 sm:max-w-md"
      >
        <DialogHeader className="gap-2">
          <DialogTitle className="font-heading text-4xl font-bold uppercase leading-[1.1]">
            {isLogin ? t('auth.login.title') : t('auth.register.title')}
          </DialogTitle>
          <DialogDescription>
            {isLogin ? t('auth.login.subtitle') : t('auth.register.subtitle')}
          </DialogDescription>
        </DialogHeader>

        <Tabs
          value={mode}
          onValueChange={(next) => {
            if (typeof next === 'string' && isAuthDialogMode(next)) {
              open(next)
            }
          }}
        >
          <TabsList className="w-full">
            <TabsTrigger value={AUTH_DIALOG_MODES.LOGIN} data-testid="auth-tab-login">
              {t('common.nav.login')}
            </TabsTrigger>
            <TabsTrigger value={AUTH_DIALOG_MODES.REGISTER} data-testid="auth-tab-register">
              {t('common.nav.register')}
            </TabsTrigger>
          </TabsList>
          <TabsContent value={AUTH_DIALOG_MODES.LOGIN} className="pt-3">
            <LoginForm />
          </TabsContent>
          <TabsContent value={AUTH_DIALOG_MODES.REGISTER} className="pt-3">
            <RegisterForm />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
