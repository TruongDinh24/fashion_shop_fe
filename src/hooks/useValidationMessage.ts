import { useTranslation } from 'react-i18next'
import { AUTH_ERROR_KEYS } from '@/constants/auth'
import { decodeValidationMessage } from '@/lib/validationMessage'

/** Translates the i18n key (optionally `key|max`) a zod schema attached to a field error. */
export function useValidationMessage(): (message: string | undefined) => string | undefined {
  const { t } = useTranslation()

  return (message) => {
    if (message === undefined) {
      return undefined
    }
    const decoded = decodeValidationMessage(message)
    if (decoded === null) {
      return t(AUTH_ERROR_KEYS.GENERIC)
    }
    return decoded.max === undefined ? t(decoded.key) : t(decoded.key, { max: decoded.max })
  }
}
