import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormField } from '@/components/auth/FormField'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { CHECKOUT_FIELD_ID_PREFIX, CHECKOUT_NOTE_ROWS, SHIPPING_FIELDS } from '@/constants/checkout'
import { SHIPPING_LIMITS } from '@/constants/validation'
import { useValidationMessage } from '@/hooks/useValidationMessage'
import { cn } from '@/lib/utils'
import type { CheckoutFormInput } from '@/schemas/checkout'

interface ShippingFormProps {
  register: UseFormRegister<CheckoutFormInput>
  errors: FieldErrors<CheckoutFormInput>
}

const NOTE_ID = `${CHECKOUT_FIELD_ID_PREFIX}-note`

/** The six delivery fields plus the optional note. Address is free text, no address book. */
export function ShippingForm({ register, errors }: ShippingFormProps) {
  const { t } = useTranslation()
  const translateValidation = useValidationMessage()
  const noteError = translateValidation(errors.note?.message)

  return (
    <section
      aria-labelledby="checkout-shipping-title"
      data-testid="checkout-shipping"
      className="space-y-5"
    >
      <h2
        id="checkout-shipping-title"
        className="font-heading text-2xl font-bold uppercase leading-none"
      >
        {t('checkout.shippingTitle')}
      </h2>
      <div className="grid gap-5 sm:grid-cols-2">
        {SHIPPING_FIELDS.map((field) => {
          const id = `${CHECKOUT_FIELD_ID_PREFIX}-${field.name}`
          const error = translateValidation(errors.shipping?.[field.name]?.message)
          return (
            <div key={field.name} className={cn(field.wide && 'sm:col-span-2')}>
              <FormField id={id} label={t(`checkout.fields.${field.name}`)} error={error}>
                <Input
                  id={id}
                  type={field.type ?? 'text'}
                  inputMode={field.inputMode}
                  autoComplete={field.autoComplete}
                  maxLength={field.maxLength}
                  placeholder={t(`checkout.placeholders.${field.name}`)}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? `${id}-error` : undefined}
                  className="h-11"
                  {...register(`shipping.${field.name}`)}
                />
              </FormField>
            </div>
          )
        })}
        <div className="sm:col-span-2">
          <FormField
            id={NOTE_ID}
            label={`${t('checkout.fields.note')} (${t('checkout.optional')})`}
            error={noteError}
          >
            <Textarea
              id={NOTE_ID}
              rows={CHECKOUT_NOTE_ROWS}
              maxLength={SHIPPING_LIMITS.NOTE_MAX}
              placeholder={t('checkout.placeholders.note')}
              aria-invalid={noteError ? true : undefined}
              aria-describedby={noteError ? `${NOTE_ID}-error` : undefined}
              {...register('note')}
            />
          </FormField>
        </div>
      </div>
    </section>
  )
}
