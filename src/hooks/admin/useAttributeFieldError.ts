import {
  get,
  type FieldError,
  type FieldPath,
  type FieldValues,
  type UseFormReturn,
} from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { isAttributeValidationKey } from '@/lib/attributeErrors'

/**
 * Message for one field: a zod error is an i18n key and gets translated, a server error
 * (set through `setError`) is already text and is shown as is.
 */
export function useAttributeFieldError<TValues extends FieldValues>(
  form: UseFormReturn<TValues>,
): (name: FieldPath<TValues>) => string | undefined {
  const { t } = useTranslation()
  const { errors } = form.formState

  return (name) => {
    const fieldState = get(errors, name) as FieldError | undefined
    const message = fieldState?.message
    if (typeof message !== 'string') {
      return undefined
    }
    return isAttributeValidationKey(message) ? t(message) : message
  }
}
