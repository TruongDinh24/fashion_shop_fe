import { z } from 'zod'

export { paginationSchema, type Pagination } from '@/schemas/catalog'

export const namedRefSchema = z.object({
  name: z.string(),
  slug: z.string(),
})

/** Name + slug of one language (categories, sports) share the shape of a named reference. */
export const localizedTextSchema = namedRefSchema

/** `en` is `null` when there is no English text. */
export const localizedTranslationsSchema = z.object({
  vi: namedRefSchema,
  en: namedRefSchema.nullable(),
})

/** ISO timestamps stay strings: nothing in the admin UI does date math on them. */
export const timestampSchema = z.string()

export type NamedRef = z.infer<typeof namedRefSchema>
export type LocalizedText = z.infer<typeof localizedTextSchema>
export type LocalizedTranslations = z.infer<typeof localizedTranslationsSchema>
