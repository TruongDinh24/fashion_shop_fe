import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useLogin } from '@/hooks/useLogin'
import { useValidationMessage } from '@/hooks/useValidationMessage'
import { loginSchema, type LoginFormValues } from '@/schemas/auth'
import { getAuthErrorKey } from '@/services/authError'
import { CheckboxField } from './CheckboxField'
import { FormError } from './FormError'
import { FormField } from './FormField'
import { PasswordInput } from './PasswordInput'

export function LoginForm() {
  const { t } = useTranslation()
  const translateValidation = useValidationMessage()
  const { mutate, isPending, error } = useLogin()
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    // Validate when a field is left, then on every change, so errors clear as soon as fixed.
    mode: 'onTouched',
    defaultValues: { email: '', password: '', rememberMe: false },
  })

  const emailError = translateValidation(errors.email?.message)
  const passwordError = translateValidation(errors.password?.message)

  return (
    <form
      noValidate
      data-testid="login-form"
      onSubmit={handleSubmit((values) => mutate(values))}
      className="space-y-5"
    >
      {error ? <FormError message={t(getAuthErrorKey(error))} /> : null}

      <FormField id="login-email" label={t('auth.fields.email')} error={emailError}>
        <Input
          id="login-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder={t('auth.placeholders.email')}
          aria-invalid={emailError ? true : undefined}
          aria-describedby={emailError ? 'login-email-error' : undefined}
          className="h-11"
          {...register('email')}
        />
      </FormField>

      <FormField id="login-password" label={t('auth.fields.password')} error={passwordError}>
        <PasswordInput
          id="login-password"
          autoComplete="current-password"
          placeholder={t('auth.placeholders.password')}
          aria-invalid={passwordError ? true : undefined}
          aria-describedby={passwordError ? 'login-password-error' : undefined}
          {...register('password')}
        />
      </FormField>

      <Controller
        control={control}
        name="rememberMe"
        render={({ field }) => (
          <CheckboxField
            id="login-remember-me"
            label={t('auth.login.rememberMe')}
            checked={field.value}
            onCheckedChange={field.onChange}
          />
        )}
      />

      <Button
        type="submit"
        disabled={isPending || !isValid}
        data-testid="login-submit"
        className="h-11 w-full text-sm tracking-wide"
      >
        {isPending ? t('auth.login.submitting') : t('auth.login.submit')}
      </Button>
    </form>
  )
}
