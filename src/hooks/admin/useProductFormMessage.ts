import { useTranslation } from 'react-i18next'
import {
  PRODUCT_FORM_VALIDATION_KEYS,
  type ProductFormValidationKey,
} from '@/constants/adminProductForm'

const VALIDATION_KEY_LIST: readonly string[] = Object.values(PRODUCT_FORM_VALIDATION_KEYS)

function isProductFormValidationKey(message: string): message is ProductFormValidationKey {
  return VALIDATION_KEY_LIST.includes(message)
}

/**
 * Translates the i18n key a zod schema attached to a field error. Any other text is a message the
 * server sent for that field (`setError`) and is shown as it is.
 */
export function useProductFormMessage(): (message: string | undefined) => string | undefined {
  const { t } = useTranslation()

  return (message) => {
    if (message === undefined) {
      return undefined
    }
    return isProductFormValidationKey(message) ? t(message) : message
  }
}
