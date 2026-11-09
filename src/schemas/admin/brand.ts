import { z } from 'zod'
import { timestampSchema } from './common'

export const adminBrandSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  productCount: z.number().int(),
  createdAt: timestampSchema,
})

export const adminBrandListSchema = z.object({ items: z.array(adminBrandSchema) })
export const adminBrandResponseSchema = z.object({ brand: adminBrandSchema })

export type AdminBrand = z.infer<typeof adminBrandSchema>
