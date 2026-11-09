import { useMutation, type UseMutationResult } from '@tanstack/react-query'
import { uploadProductImage } from '@/services/adminApi/uploads'

export interface UploadProductImageVariables {
  file: File
  /** Aborts the request, e.g. when the admin removes the item or leaves the form. */
  signal?: AbortSignal
}

/** Resolves with the public URL. Uploading alone does not change any product. */
export function useUploadProductImage(): UseMutationResult<
  string,
  Error,
  UploadProductImageVariables
> {
  return useMutation<string, Error, UploadProductImageVariables>({
    mutationFn: ({ file, signal }) => uploadProductImage(file, signal),
  })
}
