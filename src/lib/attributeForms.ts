import { NO_PARENT_VALUE } from '@/constants/attributes'
import type { AdminBrand } from '@/schemas/admin/brand'
import type { AdminCategory } from '@/schemas/admin/category'
import type { AdminColor } from '@/schemas/admin/color'
import type { AdminSport } from '@/schemas/admin/sport'
import type {
  BrandFormValues,
  CategoryFormValues,
  ColorFormValues,
  SportFormValues,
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

function isEmptyObject(value: object): boolean {
  return Object.keys(value).length === 0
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
    name: category?.name ?? '',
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
    name: values.name,
  }
}

export function buildUpdateCategoryPayload(
  values: CategoryFormValues,
  category: AdminCategory,
): UpdateCategoryPayload | null {
  const parentId = toParentId(values.parentId)
  const sortOrder = values.sortOrder === '' ? category.sortOrder : Number(values.sortOrder)
  const patch: UpdateCategoryPayload = {
    ...(parentId !== category.parentId ? { parentId } : {}),
    ...(sortOrder !== category.sortOrder ? { sortOrder } : {}),
    ...(values.name !== category.name ? { name: values.name } : {}),
  }
  return isEmptyObject(patch) ? null : patch
}

/* Sports */

export function sportToFormValues(sport: AdminSport | null): SportFormValues {
  return { name: sport?.name ?? '' }
}

export function buildCreateSportPayload(values: SportFormValues): CreateSportPayload {
  return { name: values.name }
}

export function buildUpdateSportPayload(
  values: SportFormValues,
  sport: AdminSport,
): UpdateSportPayload | null {
  return values.name !== sport.name ? { name: values.name } : null
}

/* Colors */

export function colorToFormValues(color: AdminColor | null): ColorFormValues {
  return {
    code: color?.code ?? '',
    hex: color?.hex ?? '',
    label: color?.label ?? '',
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
    label: values.label,
  }
}

/** The code is never sent: it can not change, and repeating it adds nothing. */
export function buildUpdateColorPayload(
  values: ColorFormValues,
  color: AdminColor,
): UpdateColorPayload | null {
  const nextHex = values.hex === '' ? null : normalizeHex(values.hex)
  const patch: UpdateColorPayload = {
    ...(nextHex !== color.hex ? { hex: nextHex } : {}),
    ...(values.label !== color.label ? { label: values.label } : {}),
  }
  return isEmptyObject(patch) ? null : patch
}
