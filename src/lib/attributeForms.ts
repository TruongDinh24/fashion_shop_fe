import { NO_PARENT_VALUE } from '@/constants/attributes'
import type { LocalizedText, LocalizedTranslations } from '@/schemas/admin/common'
import type { AdminBrand } from '@/schemas/admin/brand'
import type { AdminCategory } from '@/schemas/admin/category'
import type { AdminColor } from '@/schemas/admin/color'
import type { AdminSport } from '@/schemas/admin/sport'
import type {
  BrandFormValues,
  CategoryFormValues,
  ColorFormValues,
  SportFormValues,
  TranslationFormValues,
} from '@/schemas/admin/attributeForms'
import type {
  CreateBrandPayload,
  CreateCategoryPayload,
  CreateColorPayload,
  CreateSportPayload,
  UpdateBrandPayload,
  UpdateCategoryPayload,
  UpdateColorPayload,
  UpdateSportPayload,
} from '@/types/adminAttributes'

/*
 * Form values -> API payloads. Slugs are never edited in the UI and never sent: the server derives
 * them from the name on create and keeps them on rename. PATCH payloads only carry what changed,
 * and the server rejects an empty PATCH, so every update builder returns null when nothing changed.
 */

interface TextInput {
  name: string
}

interface TranslationsPatch {
  vi?: TextInput
  en?: TextInput | null
}

interface TextValues {
  name: string
}

const EMPTY_TEXT: TextValues = { name: '' }

function isEmptyObject(value: object): boolean {
  return Object.keys(value).length === 0
}

function toTextInput(values: TextValues): TextInput {
  return { name: values.name }
}

function diffText(next: TextValues, prev: LocalizedText): TextInput | null {
  return next.name !== prev.name ? { name: next.name } : null
}

function toTextValues(text: LocalizedText | null): TextValues {
  return text === null ? EMPTY_TEXT : { name: text.name }
}

function toTranslationValues(translations: LocalizedTranslations | null): TranslationFormValues {
  return {
    vi: toTextValues(translations?.vi ?? null),
    en: toTextValues(translations?.en ?? null),
  }
}

function buildTranslationsCreate(values: TranslationFormValues): {
  vi: TextInput
  en?: TextInput
} {
  const vi = toTextInput(values.vi)
  return values.en.name === '' ? { vi } : { vi, en: toTextInput(values.en) }
}

function buildEnglishPatch(
  next: TextValues,
  prev: LocalizedText | null,
): TextInput | null | undefined {
  if (next.name === '') {
    return prev === null ? undefined : null
  }
  if (prev === null) {
    return toTextInput(next)
  }
  return diffText(next, prev) ?? undefined
}

function buildTranslationsPatch(
  next: TranslationFormValues,
  prev: LocalizedTranslations,
): TranslationsPatch | null {
  const vi = diffText(next.vi, prev.vi)
  const en = buildEnglishPatch(next.en, prev.en)
  const patch: TranslationsPatch = {
    ...(vi !== null ? { vi } : {}),
    ...(en !== undefined ? { en } : {}),
  }
  return isEmptyObject(patch) ? null : patch
}

/* Brands */

export function brandToFormValues(brand: AdminBrand | null): BrandFormValues {
  return { name: brand?.name ?? '' }
}

export function buildCreateBrandPayload(values: BrandFormValues): CreateBrandPayload {
  return { name: values.name }
}

export function buildUpdateBrandPayload(
  values: BrandFormValues,
  brand: AdminBrand,
): UpdateBrandPayload | null {
  return values.name !== brand.name ? { name: values.name } : null
}

/* Categories */

export function categoryToFormValues(category: AdminCategory | null): CategoryFormValues {
  return {
    parentId: category?.parentId ?? NO_PARENT_VALUE,
    sortOrder: category === null ? '' : String(category.sortOrder),
    translations: toTranslationValues(category?.translations ?? null),
  }
}

function toParentId(value: string): string | null {
  return value === NO_PARENT_VALUE ? null : value
}

export function buildCreateCategoryPayload(values: CategoryFormValues): CreateCategoryPayload {
  const parentId = toParentId(values.parentId)
  return {
    ...(parentId !== null ? { parentId } : {}),
    ...(values.sortOrder !== '' ? { sortOrder: Number(values.sortOrder) } : {}),
    translations: buildTranslationsCreate(values.translations),
  }
}

export function buildUpdateCategoryPayload(
  values: CategoryFormValues,
  category: AdminCategory,
): UpdateCategoryPayload | null {
  const parentId = toParentId(values.parentId)
  const sortOrder = values.sortOrder === '' ? category.sortOrder : Number(values.sortOrder)
  const translations = buildTranslationsPatch(values.translations, category.translations)
  const patch: UpdateCategoryPayload = {
    ...(parentId !== category.parentId ? { parentId } : {}),
    ...(sortOrder !== category.sortOrder ? { sortOrder } : {}),
    ...(translations !== null ? { translations } : {}),
  }
  return isEmptyObject(patch) ? null : patch
}

/* Sports */

export function sportToFormValues(sport: AdminSport | null): SportFormValues {
  return { translations: toTranslationValues(sport?.translations ?? null) }
}

export function buildCreateSportPayload(values: SportFormValues): CreateSportPayload {
  return { translations: buildTranslationsCreate(values.translations) }
}

export function buildUpdateSportPayload(
  values: SportFormValues,
  sport: AdminSport,
): UpdateSportPayload | null {
  const translations = buildTranslationsPatch(values.translations, sport.translations)
  return translations === null ? null : { translations }
}

/* Colors */

export function colorToFormValues(color: AdminColor | null): ColorFormValues {
  return {
    code: color?.code ?? '',
    hex: color?.hex ?? '',
    labels: { vi: color?.labels.vi ?? '', en: color?.labels.en ?? '' },
  }
}

/** The server stores hex upper-case, so compare in upper-case to avoid a pointless PATCH. */
function normalizeHex(value: string): string {
  return value.toUpperCase()
}

export function buildCreateColorPayload(values: ColorFormValues): CreateColorPayload {
  return {
    code: values.code,
    ...(values.hex !== '' ? { hex: normalizeHex(values.hex) } : {}),
    labels: values.labels.en === '' ? { vi: values.labels.vi } : { ...values.labels },
  }
}

function buildColorLabelsPatch(
  next: ColorFormValues['labels'],
  prev: AdminColor['labels'],
): NonNullable<UpdateColorPayload['labels']> {
  const removeEnglish = next.en === '' && prev.en !== null
  const changeEnglish = next.en !== '' && next.en !== prev.en
  return {
    ...(next.vi !== prev.vi ? { vi: next.vi } : {}),
    ...(removeEnglish ? { en: null } : {}),
    ...(changeEnglish ? { en: next.en } : {}),
  }
}

/** The code is never sent: it can not change, and repeating it adds nothing. */
export function buildUpdateColorPayload(
  values: ColorFormValues,
  color: AdminColor,
): UpdateColorPayload | null {
  const nextHex = values.hex === '' ? null : normalizeHex(values.hex)
  const labels = buildColorLabelsPatch(values.labels, color.labels)
  const patch: UpdateColorPayload = {
    ...(nextHex !== color.hex ? { hex: nextHex } : {}),
    ...(!isEmptyObject(labels) ? { labels } : {}),
  }
  return isEmptyObject(patch) ? null : patch
}
