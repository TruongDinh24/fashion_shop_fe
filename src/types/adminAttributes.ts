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

export interface CreateCategoryPayload {
  /** A top-level category id, or omitted / null for a top-level category. */
  parentId?: string | null
  sortOrder?: number
  name: string
  /** Omitted: derived from the name. */
  slug?: string
}

/** At least one field. `parentId: null` makes it top-level. Renaming keeps the slug. */
export interface UpdateCategoryPayload {
  parentId?: string | null
  sortOrder?: number
  name?: string
  slug?: string
}

export interface CreateSportPayload {
  name: string
  /** Omitted: derived from the name. */
  slug?: string
}

/** At least one field. Renaming keeps the slug. */
export interface UpdateSportPayload {
  name?: string
  slug?: string
}

export interface CreateColorPayload {
  /** Lowercase letters, digits and dashes. Can never change afterwards. */
  code: string
  /** `#RRGGBB`, omitted or null. */
  hex?: string | null
  label: string
}

/** The code can never change: repeating the current one is harmless, a different one is 422. */
export interface UpdateColorPayload {
  code?: string
  hex?: string | null
  label?: string
}
