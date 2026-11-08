import { useTranslation } from 'react-i18next'
import { AuthHeading } from '@/components/auth/AuthHeading'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { AuthSwitchPrompt } from '@/components/auth/AuthSwitchPrompt'
import { RegisterForm } from '@/components/auth/RegisterForm'
import { ROUTES } from '@/constants/routes'

export default function RegisterPage() {
  const { t } = useTranslation()

  return (
    <AuthLayout testId="register-page">
      <AuthHeading title={t('auth.register.title')} subtitle={t('auth.register.subtitle')} />
      <RegisterForm />
      <AuthSwitchPrompt
        text={t('auth.register.hasAccount')}
        linkText={t('auth.register.loginLink')}
        to={ROUTES.LOGIN}
        testId="go-to-login"
      />
    </AuthLayout>
  )
}
