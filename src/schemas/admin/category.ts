import { z } from 'zod'
import { timestampSchema } from './common'

export const adminCategorySchema = z.object({
  id: z.string(),
  parentId: z.string().nullable(),
  name: z.string(),
  slug: z.string(),
  sortOrder: z.number().int(),
  productCount: z.number().int(),
  childCount: z.number().int(),
  createdAt: timestampSchema,
})

/** Flat list ordered by `sortOrder`; build the tree from `parentId`. */
export const adminCategoryListSchema = z.object({ items: z.array(adminCategorySchema) })
export const adminCategoryResponseSchema = z.object({ category: adminCategorySchema })

export type AdminCategory = z.infer<typeof adminCategorySchema>
