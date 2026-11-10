import {
  VALIDATION_KEYS,
  VALIDATION_PARAM_SEPARATOR,
  type ValidationKey,
} from '@/constants/validation'

const VALIDATION_KEY_LIST: readonly string[] = Object.values(VALIDATION_KEYS)

export interface DecodedValidationMessage {
  key: ValidationKey
  max?: number
}

function isValidationKey(value: string): value is ValidationKey {
  return VALIDATION_KEY_LIST.includes(value)
}

/** Message for "at most `max` characters", translated later with the limit. */
export function tooLongMessage(max: number): string {
  return `${VALIDATION_KEYS.TOO_LONG}${VALIDATION_PARAM_SEPARATOR}${max}`
}

/** Splits `key|max`; null when the key is not a known validation key. */
export function decodeValidationMessage(message: string): DecodedValidationMessage | null {
  const [key, rawMax] = message.split(VALIDATION_PARAM_SEPARATOR)
  if (key === undefined || !isValidationKey(key)) {
    return null
  }
  const max = rawMax === undefined ? Number.NaN : Number(rawMax)
  return Number.isSafeInteger(max) ? { key, max } : { key }
}
