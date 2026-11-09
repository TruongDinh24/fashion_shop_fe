import { z } from 'zod'
import { timestampSchema } from './common'

/** `en` is `null` when there is no English label. */
export const colorLabelsSchema = z.object({
  vi: z.string(),
  en: z.string().nullable(),
})

export const adminColorSchema = z.object({
  code: z.string(),
  /** `#RRGGBB`, or `null` when the color has no hex value. */
  hex: z.string().nullable(),
  labels: colorLabelsSchema,
  variantCount: z.number().int(),
  createdAt: timestampSchema,
})

export const adminColorListSchema = z.object({ items: z.array(adminColorSchema) })
export const adminColorResponseSchema = z.object({ color: adminColorSchema })

export type AdminColor = z.infer<typeof adminColorSchema>
