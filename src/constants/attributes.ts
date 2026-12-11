export const ATTRIBUTE_VALIDATION_KEYS = {
  REQUIRED: 'admin.attributes.validation.required',
  INTEGER: 'admin.attributes.validation.integer',
  COLOR_CODE: 'admin.attributes.validation.colorCode',
  HEX: 'admin.attributes.validation.hex',
} as const

export type AttributeValidationKey =
  (typeof ATTRIBUTE_VALIDATION_KEYS)[keyof typeof ATTRIBUTE_VALIDATION_KEYS]

/** Lowercase letters, digits and dashes (server rule for a color code). */
export const COLOR_CODE_PATTERN = /^[a-z0-9-]+$/
/** `#RRGGBB`: the only hex format the server accepts. */
export const HEX_COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/
export const INTEGER_PATTERN = /^\d+$/

/** Table cell for a missing optional value (no English text, no hex). */
export const EMPTY_CELL = '—'

/** `<input type="color">` always needs a valid value; used while the hex field is empty/invalid. */
export const COLOR_PICKER_FALLBACK = '#000000'

/** Select items cannot carry an empty value, so "top-level" has its own sentinel. */
export const NO_PARENT_VALUE = '__none__'

/** `details[].path` values the server uses for `*_IN_USE`, mapped to the i18n label of the blocker. */
export const USAGE_LABEL_KEYS = {
  products: 'admin.attributes.shared.usage.products',
  children: 'admin.attributes.shared.usage.children',
  variants: 'admin.attributes.shared.usage.variants',
} as const

export type UsagePath = keyof typeof USAGE_LABEL_KEYS

/** A slug is derived from the name and has no input, so a slug clash is shown on the name. */
export const SLUG_PATH_SUFFIX = /(^|\.)slug$/
export const NAME_PATH_REPLACEMENT = '$1name'

export const ATTRIBUTE_FIELD_BY_CODE = {
  brand: { BRAND_SLUG_TAKEN: 'name', BRAND_NAME_TAKEN: 'name' },
  category: {
    CATEGORY_SLUG_TAKEN: 'name',
    CATEGORY_NAME_TAKEN: 'name',
    CATEGORY_PARENT_INVALID: 'parentId',
  },
  sport: { SPORT_SLUG_TAKEN: 'name', SPORT_NAME_TAKEN: 'name' },
  color: { COLOR_CODE_TAKEN: 'code', COLOR_CODE_IMMUTABLE: 'code' },
} as const
