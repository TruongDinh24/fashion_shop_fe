import {
  GENERATED_SKU_PREFIX,
  GENERATED_SKU_RANDOM_LENGTH,
  PRODUCT_FORM_DEFAULTS,
} from '@/constants/adminProductForm'
import type { AdminProductDetail } from '@/schemas/admin/product'
import type {
  ProductFormImage,
  ProductFormTranslation,
  ProductFormValues,
  ProductFormVariant,
} from '@/schemas/admin/productForm'
import type {
  CreateProductPayload,
  ProductImageInput,
  ProductTranslationInput,
  ProductTranslationPatch,
  ProductVariantInput,
  UpdateProductPayload,
} from '@/types/adminProduct'

const EMPTY_TRANSLATION: ProductFormTranslation = { name: '', slug: '', description: '' }

export function emptyProductFormValues(): ProductFormValues {
  return {
    gender: PRODUCT_FORM_DEFAULTS.GENDER,
    status: PRODUCT_FORM_DEFAULTS.STATUS,
    basePrice: '',
    brand: '',
    category: '',
    sports: [],
    hasEnglish: false,
    translations: { vi: EMPTY_TRANSLATION, en: EMPTY_TRANSLATION },
    variants: [],
    images: [],
  }
}

/** Unique per variant and stable while the form is open, so images can link to it before saving. */
function generateSku(): string {
  const random = crypto.randomUUID().replaceAll('-', '').slice(0, GENERATED_SKU_RANDOM_LENGTH)
  return `${GENERATED_SKU_PREFIX}${random.toUpperCase()}`
}

export function emptyVariant(): ProductFormVariant {
  return {
    sku: generateSku(),
    size: '',
    color: '',
    price: '',
    stockQuantity: PRODUCT_FORM_DEFAULTS.STOCK,
    isExisting: false,
  }
}

export function productToFormValues(product: AdminProductDetail): ProductFormValues {
  const { vi, en } = product.translations
  const sortedImages = [...product.images].sort((a, b) => a.position - b.position)

  return {
    gender: product.gender,
    status: product.status,
    basePrice: String(product.basePrice),
    brand: product.brand.slug,
    category: product.category.slug,
    sports: product.sports.map((sport) => sport.slug),
    hasEnglish: en !== null,
    translations: {
      vi: { name: vi.name, slug: vi.slug, description: vi.description },
      en: en ? { name: en.name, slug: en.slug, description: en.description } : EMPTY_TRANSLATION,
    },
    variants: product.variants.map((variant) => ({
      sku: variant.sku,
      size: variant.size,
      color: variant.colorCode,
      price: variant.price === null ? '' : String(variant.price),
      stockQuantity: String(variant.stockQuantity),
      isExisting: true,
    })),
    images: sortedImages.map((image) => ({
      url: image.url,
      alt: image.alt,
      variantSku: image.variantSku ?? '',
    })),
  }
}

function toTranslationInput(translation: ProductFormTranslation): ProductTranslationInput {
  const slug = translation.slug.trim()
  const description = translation.description.trim()
  return {
    name: translation.name.trim(),
    ...(slug !== '' ? { slug } : {}),
    ...(description !== '' ? { description } : {}),
  }
}

function toVariantInputs(variants: readonly ProductFormVariant[]): ProductVariantInput[] {
  return variants.map((variant) => ({
    sku: variant.sku.trim(),
    size: variant.size.trim(),
    color: variant.color,
    price: variant.price.trim() === '' ? null : Number(variant.price.trim()),
    stockQuantity: Number(variant.stockQuantity.trim()),
  }))
}

/** The whole gallery is always sent: `images` replaces it on the server. Position = index. */
function toImageInputs(images: readonly ProductFormImage[]): ProductImageInput[] {
  return images.map((image, index) => ({
    url: image.url.trim(),
    alt: image.alt,
    position: index,
    ...(image.variantSku !== '' ? { variantSku: image.variantSku } : {}),
  }))
}

export function toCreatePayload(values: ProductFormValues): CreateProductPayload {
  const variants = toVariantInputs(values.variants)
  const images = toImageInputs(values.images)

  return {
    gender: values.gender,
    status: values.status,
    basePrice: Number(values.basePrice.trim()),
    brand: values.brand,
    category: values.category,
    translations: {
      vi: toTranslationInput(values.translations.vi),
      ...(values.hasEnglish ? { en: toTranslationInput(values.translations.en) } : {}),
    },
    ...(values.sports.length > 0 ? { sports: values.sports } : {}),
    ...(variants.length > 0 ? { variants } : {}),
    ...(images.length > 0 ? { images } : {}),
  }
}

function translationPatch(
  current: ProductFormTranslation,
  initial: ProductFormTranslation,
): ProductTranslationPatch | undefined {
  const name = current.name.trim()
  const slug = current.slug.trim()
  const patch: ProductTranslationPatch = {
    ...(name !== initial.name.trim() ? { name } : {}),
    // A blank slug is never sent: the server keeps the stored one.
    ...(slug !== '' && slug !== initial.slug.trim() ? { slug } : {}),
    ...(current.description !== initial.description
      ? { description: current.description.trim() }
      : {}),
  }
  return Object.keys(patch).length > 0 ? patch : undefined
}

function englishPatch(
  current: ProductFormValues,
  initial: ProductFormValues,
): ProductTranslationPatch | null | undefined {
  if (!current.hasEnglish) {
    // Removing text that never existed is a no-op.
    return initial.hasEnglish ? null : undefined
  }
  if (!initial.hasEnglish) {
    // A language that does not exist yet needs its `name`.
    return toTranslationInput(current.translations.en)
  }
  return translationPatch(current.translations.en, initial.translations.en)
}

function buildTranslationsPatch(
  current: ProductFormValues,
  initial: ProductFormValues,
): UpdateProductPayload['translations'] {
  const vi = translationPatch(current.translations.vi, initial.translations.vi)
  const en = englishPatch(current, initial)
  if (vi === undefined && en === undefined) {
    return undefined
  }
  return {
    ...(vi !== undefined ? { vi } : {}),
    ...(en !== undefined ? { en } : {}),
  }
}

function sameValue<T>(a: T, b: T): boolean {
  return JSON.stringify(a) === JSON.stringify(b)
}

/** Only changed fields. Collections (`sports`, `variants`, `images`) go out whole when they changed. */
export function toUpdatePayload(
  current: ProductFormValues,
  initial: ProductFormValues,
): UpdateProductPayload {
  const translations = buildTranslationsPatch(current, initial)
  const variants = toVariantInputs(current.variants)
  const images = toImageInputs(current.images)

  return {
    ...(current.gender !== initial.gender ? { gender: current.gender } : {}),
    ...(current.status !== initial.status ? { status: current.status } : {}),
    ...(Number(current.basePrice) !== Number(initial.basePrice)
      ? { basePrice: Number(current.basePrice.trim()) }
      : {}),
    ...(current.brand !== initial.brand ? { brand: current.brand } : {}),
    ...(current.category !== initial.category ? { category: current.category } : {}),
    ...(translations !== undefined ? { translations } : {}),
    ...(!sameValue(current.sports, initial.sports) ? { sports: current.sports } : {}),
    ...(!sameValue(variants, toVariantInputs(initial.variants)) ? { variants } : {}),
    ...(!sameValue(images, toImageInputs(initial.images)) ? { images } : {}),
  }
}

export function isEmptyPayload(payload: UpdateProductPayload): boolean {
  return Object.keys(payload).length === 0
}
