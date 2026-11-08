import { useTranslation } from 'react-i18next'
import { AUTH_ERROR_KEYS } from '@/constants/auth'
import { VALIDATION_KEYS, type ValidationKey } from '@/constants/validation'

const VALIDATION_KEY_LIST: readonly string[] = Object.values(VALIDATION_KEYS)

function isValidationKey(message: string): message is ValidationKey {
  return VALIDATION_KEY_LIST.includes(message)
}

/** Translates the i18n key a zod schema attached to a field error. */
export function useValidationMessage(): (message: string | undefined) => string | undefined {
  const { t } = useTranslation()

  return (message) => {
    if (message === undefined) {
      return undefined
    }

    return isValidationKey(message) ? t(message) : t(AUTH_ERROR_KEYS.GENERIC)
  }
}
