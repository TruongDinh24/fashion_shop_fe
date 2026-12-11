import { z } from 'zod'

const optionRefSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
})

const optionBrandSchema = optionRefSchema
const optionSportSchema = optionRefSchema

const optionCategorySchema = optionRefSchema.extend({
  children: z.array(optionRefSchema),
})

const optionColorSchema = z.object({
  code: z.string(),
  label: z.string(),
  hex: z.string().nullable(),
})

export const adminCatalogOptionsSchema = z.object({
  brands: z.array(optionBrandSchema),
  categories: z.array(optionCategorySchema),
  sports: z.array(optionSportSchema),
  colors: z.array(optionColorSchema),
  sizes: z.array(z.string()),
  genders: z.array(z.string()),
  statuses: z.array(z.string()),
  sorts: z.array(z.string()),
})

export type AdminCatalogOptions = z.infer<typeof adminCatalogOptionsSchema>
export type OptionBrand = z.infer<typeof optionBrandSchema>
export type OptionCategory = z.infer<typeof optionCategorySchema>
export type OptionSport = z.infer<typeof optionSportSchema>
export type OptionColor = z.infer<typeof optionColorSchema>
