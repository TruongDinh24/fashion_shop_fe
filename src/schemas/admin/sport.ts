import { z } from 'zod'
import { timestampSchema } from './common'

export const adminSportSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  productCount: z.number().int(),
  createdAt: timestampSchema,
})

export const adminSportListSchema = z.object({ items: z.array(adminSportSchema) })
export const adminSportResponseSchema = z.object({ sport: adminSportSchema })

export type AdminSport = z.infer<typeof adminSportSchema>
