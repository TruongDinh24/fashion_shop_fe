import { useTranslation } from 'react-i18next'
import { AuthHeading } from '@/components/auth/AuthHeading'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { AuthSwitchPrompt } from '@/components/auth/AuthSwitchPrompt'
import { LoginForm } from '@/components/auth/LoginForm'
import { ROUTES } from '@/constants/routes'

export default function LoginPage() {
  const { t } = useTranslation()

  return (
    <AuthLayout testId="login-page">
      <AuthHeading title={t('auth.login.title')} subtitle={t('auth.login.subtitle')} />
      <LoginForm />
      <AuthSwitchPrompt
        text={t('auth.login.noAccount')}
        linkText={t('auth.login.registerLink')}
        to={ROUTES.REGISTER}
        testId="go-to-register"
      />
    </AuthLayout>
  )
}
