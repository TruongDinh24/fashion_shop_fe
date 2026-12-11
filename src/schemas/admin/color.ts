import { z } from 'zod'
import { timestampSchema } from './common'

export const adminColorSchema = z.object({
  code: z.string(),
  label: z.string(),
  /** `#RRGGBB`, or `null` when the color has no hex value. */
  hex: z.string().nullable(),
  variantCount: z.number().int(),
  createdAt: timestampSchema,
})

export const adminColorListSchema = z.object({ items: z.array(adminColorSchema) })
export const adminColorResponseSchema = z.object({ color: adminColorSchema })

export type AdminColor = z.infer<typeof adminColorSchema>
