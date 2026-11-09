export interface CreateBrandPayload {
  name: string
  /** Omitted: derived from the name. */
  slug?: string
}

/** At least one field. Renaming keeps the slug; sending `slug` changes the public URL. */
export interface UpdateBrandPayload {
  name?: string
  slug?: string
}

export interface CategoryTextInput {
  name: string
  slug?: string
}

export interface CategoryTextPatch {
  name?: string
  slug?: string
}

export interface CreateCategoryPayload {
  /** A top-level category id, or omitted / null for a top-level category. */
  parentId?: string | null
  sortOrder?: number
  translations: {
    vi: CategoryTextInput
    en?: CategoryTextInput
  }
}

/** `translations.en: null` removes English; `parentId: null` makes it top-level. */
export interface UpdateCategoryPayload {
  parentId?: string | null
  sortOrder?: number
  translations?: {
    vi?: CategoryTextPatch
    en?: CategoryTextPatch | null
  }
}

export interface SportTextInput {
  name: string
  slug?: string
}

export interface CreateSportPayload {
  translations: {
    vi: SportTextInput
    en?: SportTextInput
  }
}

/** `translations` is required. `en: null` removes English. */
export interface UpdateSportPayload {
  translations: {
    vi?: { name?: string; slug?: string }
    en?: { name?: string; slug?: string } | null
  }
}

export interface CreateColorPayload {
  /** Lowercase letters, digits and dashes. Can never change afterwards. */
  code: string
  /** `#RRGGBB`, omitted or null. */
  hex?: string | null
  labels: {
    vi: string
    en?: string
  }
}

/** The code can never change: repeating the current one is harmless, a different one is 422. */
export interface UpdateColorPayload {
  code?: string
  hex?: string | null
  labels?: {
    vi?: string
    en?: string | null
  }
}
