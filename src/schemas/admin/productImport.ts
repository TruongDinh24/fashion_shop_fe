import { z } from 'zod'

const importWarningSchema = z.object({
  path: z.string(),
  message: z.string(),
})

const dryRunResultSchema = z.object({
  dryRun: z.literal(true),
  created: z.number(),
  valid: z.boolean(),
  summary: z.object({
    products: z.number(),
    variants: z.number(),
    images: z.number(),
  }),
  warnings: z.array(importWarningSchema).default([]),
})

const importedProductSchema = z.object({
  key: z.string(),
  row: z.number(),
  id: z.string(),
  slug: z.string(),
})

const importResultSchema = z.object({
  dryRun: z.literal(false),
  created: z.number(),
  products: z.array(importedProductSchema),
  warnings: z.array(importWarningSchema).default([]),
})

export const productImportResponseSchema = z.discriminatedUnion('dryRun', [
  dryRunResultSchema,
  importResultSchema,
])

export type ProductImportWarning = z.infer<typeof importWarningSchema>
export type ProductImportDryRun = z.infer<typeof dryRunResultSchema>
export type ProductImportResult = z.infer<typeof importResultSchema>
export type ProductImportResponse = z.infer<typeof productImportResponseSchema>
