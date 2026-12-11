import { useMutation, type UseMutationResult } from '@tanstack/react-query'
import { PRODUCT_IMPORT_TEMPLATE_FILE_NAME } from '@/constants/adminProductImport'
import { downloadBlob } from '@/lib/downloadBlob'
import { downloadProductImportTemplate } from '@/services/adminApi/productImport'

/** The template lists the brands/categories/colors that exist now, so every click re-downloads. */
export function useProductImportTemplate(): UseMutationResult<void, Error, void> {
  return useMutation<void, Error, void>({
    mutationFn: async () => {
      const blob = await downloadProductImportTemplate()
      downloadBlob(blob, PRODUCT_IMPORT_TEMPLATE_FILE_NAME)
    },
  })
}
