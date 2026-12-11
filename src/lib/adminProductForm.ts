import {
  GENERATED_SKU_PREFIX,
  GENERATED_SKU_RANDOM_LENGTH,
  PRODUCT_FORM_DEFAULTS,
} from '@/constants/adminProductForm'
import type { AdminProductDetail } from '@/schemas/admin/product'
import type {
  ProductFormImage,
  ProductFormValues,
  ProductFormVariant,
} from '@/schemas/admin/productForm'
import type {
  CreateProductPayload,
  ProductImageInput,
  ProductVariantInput,
  UpdateProductPayload,
} from '@/types/adminProduct'

export function emptyProductFormValues(): ProductFormValues {
  return {
    gender: PRODUCT_FORM_DEFAULTS.GENDER,
    status: PRODUCT_FORM_DEFAULTS.STATUS,
    basePrice: '',
    brand: '',
    category: '',
    sports: [],
    name: '',
    slug: '',
    description: '',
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
  const sortedImages = [...product.images].sort((a, b) => a.position - b.position)

  return {
    gender: product.gender,
    status: product.status,
    basePrice: String(product.basePrice),
    brand: product.brand.slug,
    category: product.category.slug,
    sports: product.sports.map((sport) => sport.slug),
    name: product.name,
    slug: product.slug,
    description: product.description,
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
  const slug = values.slug.trim()
  const description = values.description.trim()

  return {
    name: values.name.trim(),
    ...(slug !== '' ? { slug } : {}),
    ...(description !== '' ? { description } : {}),
    gender: values.gender,
    status: values.status,
    basePrice: Number(values.basePrice.trim()),
    brand: values.brand,
    category: values.category,
    ...(values.sports.length > 0 ? { sports: values.sports } : {}),
    ...(variants.length > 0 ? { variants } : {}),
    ...(images.length > 0 ? { images } : {}),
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
  const variants = toVariantInputs(current.variants)
  const images = toImageInputs(current.images)
  const name = current.name.trim()
  const slug = current.slug.trim()

  return {
    ...(name !== initial.name.trim() ? { name } : {}),
    // A blank slug is never sent: the server keeps the stored one.
    ...(slug !== '' && slug !== initial.slug.trim() ? { slug } : {}),
    ...(current.description !== initial.description
      ? { description: current.description.trim() }
      : {}),
    ...(current.gender !== initial.gender ? { gender: current.gender } : {}),
    ...(current.status !== initial.status ? { status: current.status } : {}),
    ...(Number(current.basePrice) !== Number(initial.basePrice)
      ? { basePrice: Number(current.basePrice.trim()) }
      : {}),
    ...(current.brand !== initial.brand ? { brand: current.brand } : {}),
    ...(current.category !== initial.category ? { category: current.category } : {}),
    ...(!sameValue(current.sports, initial.sports) ? { sports: current.sports } : {}),
    ...(!sameValue(variants, toVariantInputs(initial.variants)) ? { variants } : {}),
    ...(!sameValue(images, toImageInputs(initial.images)) ? { images } : {}),
  }
}

export function isEmptyPayload(payload: UpdateProductPayload): boolean {
  return Object.keys(payload).length === 0
}
