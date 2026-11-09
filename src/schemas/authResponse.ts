import { z } from 'zod'
import { USER_ROLES } from '@/constants/auth'

export const authUserSchema = z.object({
  id: z.string(),
  email: z.string(),
  fullName: z.string(),
  role: z.enum([USER_ROLES.ADMIN, USER_ROLES.CUSTOMER]),
  createdAt: z.string(),
})

export const authSessionSchema = z.object({
  user: authUserSchema,
  accessToken: z.string().min(1),
})
