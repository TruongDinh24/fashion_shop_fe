import { z } from 'zod'

export const uploadedImageSchema = z.object({ url: z.string() })

export type UploadedImage = z.infer<typeof uploadedImageSchema>
