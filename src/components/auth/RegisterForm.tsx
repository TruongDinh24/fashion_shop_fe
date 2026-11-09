import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useRegister } from '@/hooks/useRegister'
import { useValidationMessage } from '@/hooks/useValidationMessage'
import { registerSchema, type RegisterFormValues } from '@/schemas/auth'
import { getAuthErrorKey } from '@/services/authError'
import { CheckboxField } from './CheckboxField'
import { FormError } from './FormError'
import { FormField } from './FormField'
import { PasswordInput } from './PasswordInput'

export function RegisterForm() {
  const { t } = useTranslation()
  const translateValidation = useValidationMessage()
  const { mutate, isPending, error } = useRegister()
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    // Validate when a field is left, then on every change, so errors clear as soon as fixed.
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  })

  const fullNameError = translateValidation(errors.fullName?.message)
  const emailError = translateValidation(errors.email?.message)
  const passwordError = translateValidation(errors.password?.message)
  const confirmPasswordError = translateValidation(errors.confirmPassword?.message)
  const acceptTermsError = translateValidation(errors.acceptTerms?.message)

  return (
    <form
      noValidate
      data-testid="register-form"
      onSubmit={handleSubmit(({ fullName, email, password }) =>
        mutate({ fullName, email, password }),
      )}
      className="space-y-5"
    >
      {error ? <FormError message={t(getAuthErrorKey(error))} /> : null}

      <FormField id="register-full-name" label={t('auth.fields.fullName')} error={fullNameError}>
        <Input
          id="register-full-name"
          type="text"
          autoComplete="name"
          placeholder={t('auth.placeholders.fullName')}
          aria-invalid={fullNameError ? true : undefined}
          aria-describedby={fullNameError ? 'register-full-name-error' : undefined}
          className="h-11"
          {...register('fullName')}
        />
      </FormField>

      <FormField id="register-email" label={t('auth.fields.email')} error={emailError}>
        <Input
          id="register-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder={t('auth.placeholders.email')}
          aria-invalid={emailError ? true : undefined}
          aria-describedby={emailError ? 'register-email-error' : undefined}
          className="h-11"
          {...register('email')}
        />
      </FormField>

      <FormField id="register-password" label={t('auth.fields.password')} error={passwordError}>
        <PasswordInput
          id="register-password"
          autoComplete="new-password"
          placeholder={t('auth.placeholders.password')}
          aria-invalid={passwordError ? true : undefined}
          aria-describedby={passwordError ? 'register-password-error' : undefined}
          // Changing the password must re-check "confirm password" against the new value.
          {...register('password', { deps: ['confirmPassword'] })}
        />
      </FormField>

      <FormField
        id="register-confirm-password"
        label={t('auth.fields.confirmPassword')}
        error={confirmPasswordError}
      >
        <PasswordInput
          id="register-confirm-password"
          autoComplete="new-password"
          placeholder={t('auth.placeholders.confirmPassword')}
          aria-invalid={confirmPasswordError ? true : undefined}
          aria-describedby={confirmPasswordError ? 'register-confirm-password-error' : undefined}
          {...register('confirmPassword')}
        />
      </FormField>

      <Controller
        control={control}
        name="acceptTerms"
        render={({ field }) => (
          <CheckboxField
            id="register-accept-terms"
            label={t('auth.register.acceptTerms')}
            checked={field.value}
            onCheckedChange={field.onChange}
            error={acceptTermsError}
          />
        )}
      />

      <Button
        type="submit"
        disabled={isPending || !isValid}
        data-testid="register-submit"
        className="h-11 w-full text-sm tracking-wide"
      >
        {isPending ? t('auth.register.submitting') : t('auth.register.submit')}
      </Button>
    </form>
  )
}
