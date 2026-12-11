import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { ADMIN_QUERY_KEYS } from '@/constants/query'
import { useInvalidateAdmin } from '@/hooks/admin/useInvalidateAdmin'
import { validateImportFile } from '@/lib/adminProductImport'
import type { ProductImportFileErrorKey } from '@/constants/adminProductImport'
import type { ProductImportDryRun, ProductImportResult } from '@/schemas/admin/productImport'
import { importProducts } from '@/services/adminApi/productImport'

export interface UseProductImportResult {
  /** The picked file; kept so "Import" does not ask for it again. Cleared after a real import. */
  file: File | null
  fileErrorKey: ProductImportFileErrorKey | null
  selectFile: (file: File | null) => void
  check: () => void
  runImport: () => void
  dryRun: ProductImportDryRun | null
  result: ProductImportResult | null
  /** Latest failure of the check or the import (the import wins when both exist). */
  error: Error | null
  isChecking: boolean
  isImporting: boolean
  reset: () => void
}

/**
 * Flow: pick -> check (dry run) -> import (same file). All-or-nothing on the server, so the UI
 * only ever shows "nothing imported" or the full result.
 */
export function useProductImport(): UseProductImportResult {
  const invalidateAdmin = useInvalidateAdmin()
  const [file, setFile] = useState<File | null>(null)
  const [fileErrorKey, setFileErrorKey] = useState<ProductImportFileErrorKey | null>(null)

  const checkMutation = useMutation({
    mutationFn: (target: File) => importProducts({ file: target, dryRun: true }),
  })
  const importMutation = useMutation({
    mutationFn: (target: File) => importProducts({ file: target, dryRun: false }),
    onSuccess: async () => {
      setFile(null)
      await invalidateAdmin(ADMIN_QUERY_KEYS.products.all)
    },
  })

  function reset() {
    checkMutation.reset()
    importMutation.reset()
    setFile(null)
    setFileErrorKey(null)
  }

  function selectFile(next: File | null) {
    checkMutation.reset()
    importMutation.reset()
    const errorKey = next ? validateImportFile(next) : null
    setFileErrorKey(errorKey)
    setFile(next && !errorKey ? next : null)
  }

  function check() {
    if (file && !checkMutation.isPending && !importMutation.isPending) {
      importMutation.reset()
      checkMutation.mutate(file)
    }
  }

  function runImport() {
    if (file && checkMutation.data && !importMutation.isPending) {
      importMutation.mutate(file)
    }
  }

  const dryRun = checkMutation.data?.dryRun === true ? checkMutation.data : null
  const result = importMutation.data?.dryRun === false ? importMutation.data : null

  return {
    file,
    fileErrorKey,
    selectFile,
    check,
    runImport,
    dryRun,
    result,
    error: importMutation.error ?? checkMutation.error,
    isChecking: checkMutation.isPending,
    isImporting: importMutation.isPending,
    reset,
  }
}
