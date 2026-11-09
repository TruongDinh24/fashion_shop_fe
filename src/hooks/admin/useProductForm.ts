import { zodResolver } from '@hookform/resolvers/zod'
import { useCallback, useEffect, useMemo, useRef, useState, type BaseSyntheticEvent } from 'react'
import { useForm, type FieldPath, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { PRODUCT_CONFLICT_CODES } from '@/constants/adminProductForm'
import { adminProductEditPath } from '@/constants/routes'
import {
  applyServerErrorsToForm,
  getAdminErrorKey,
  hasValueAtPath,
} from '@/lib/adminErrors'
import {
  emptyProductFormValues,
  isEmptyPayload,
  productToFormValues,
  toCreatePayload,
  toUpdatePayload,
} from '@/lib/adminProductForm'
import { ApiError } from '@/lib/apiClient'
import type { AdminProductDetail } from '@/schemas/admin/product'
import { productFormSchema, type ProductFormValues } from '@/schemas/admin/productForm'
import { useCreateAdminProduct, useUpdateAdminProduct } from './useAdminProductMutations'

export interface UseProductFormResult {
  form: UseFormReturn<ProductFormValues>
  isEditing: boolean
  isSaving: boolean
  /** Last failed save, shown in a banner with the request id. */
  submitError: Error | null
  submit: (event?: BaseSyntheticEvent) => Promise<void>
}

/** The slug is derived from the name and has no input, so a slug clash is shown on the name. */
const SLUG_PATH_SUFFIX = /\.slug$/
const NAME_PATH_SUFFIX = '.name'

/**
 * A 409 names the clashing field in `details[].path`; show it next to the field. A path that is
 * not a field of the form (e.g. a bare `slug`) is left to the banner, which lists every detail.
 */
function applyConflictErrors(
  error: ApiError,
  form: UseFormReturn<ProductFormValues>,
  message: string,
): void {
  const values = form.getValues()
  for (const detail of error.details) {
    const path = detail.path.replace(SLUG_PATH_SUFFIX, NAME_PATH_SUFFIX)
    if (path !== '' && hasValueAtPath(values, path)) {
      // hasValueAtPath confirmed the server path exists in the form values.
      form.setError(path as FieldPath<ProductFormValues>, { type: 'server', message })
    }
  }
}

/**
 * Create / edit form state. The baseline for "what changed" is the server copy, so after a save the
 * form is rebuilt from the response (not from local state).
 */
export function useProductForm(product: AdminProductDetail | undefined): UseProductFormResult {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const createMutation = useCreateAdminProduct()
  const updateMutation = useUpdateAdminProduct()
  const [submitError, setSubmitError] = useState<Error | null>(null)

  const initial = useMemo(
    () => (product ? productToFormValues(product) : emptyProductFormValues()),
    [product],
  )

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    mode: 'onTouched',
    defaultValues: initial,
  })
  const { reset, setError, handleSubmit } = form
  const { isDirty } = form.formState

  const isDirtyRef = useRef(false)
  const appliedProductIdRef = useRef<string | undefined>(product?.id)

  useEffect(() => {
    isDirtyRef.current = isDirty
  }, [isDirty])

  // A background refetch (e.g. after an attribute rename) must not wipe unsaved edits: the form is
  // rebuilt only when a different product is shown, or when nothing has been edited yet. Saving
  // resets it explicitly from the response (see `submit`).
  useEffect(() => {
    const productChanged = appliedProductIdRef.current !== product?.id
    if (productChanged || !isDirtyRef.current) {
      reset(initial)
      appliedProductIdRef.current = product?.id
    }
  }, [initial, product?.id, reset])

  const handleFailure = useCallback(
    (error: unknown) => {
      const failure = error instanceof Error ? error : new Error(String(error))
      setSubmitError(failure)
      toast.error(t(getAdminErrorKey(failure)))

      if (failure instanceof ApiError) {
        applyServerErrorsToForm(failure, setError, (detail) => detail.message, form.getValues())
        if (PRODUCT_CONFLICT_CODES.includes(failure.code)) {
          applyConflictErrors(failure, form, t(getAdminErrorKey(failure)))
        }
      }
    },
    [form, setError, t],
  )

  const submit = useMemo(
    () =>
      handleSubmit(async (values) => {
        setSubmitError(null)
        try {
          if (product) {
            const payload = toUpdatePayload(values, initial)
            if (isEmptyPayload(payload)) {
              toast.info(t('admin.products.form.noChanges'))
              return
            }
            const saved = await updateMutation.mutateAsync({ id: product.id, payload })
            // Render from the response, not from local state (image ids change on every save).
            reset(productToFormValues(saved))
            toast.success(t('admin.common.saved'))
            return
          }
          const created = await createMutation.mutateAsync(toCreatePayload(values))
          toast.success(t('admin.products.form.created'))
          navigate(adminProductEditPath(created.id), { replace: true })
        } catch (error: unknown) {
          handleFailure(error)
        }
      }),
    [
      createMutation,
      handleFailure,
      handleSubmit,
      initial,
      navigate,
      product,
      reset,
      t,
      updateMutation,
    ],
  )

  return {
    form,
    isEditing: product !== undefined,
    isSaving: createMutation.isPending || updateMutation.isPending,
    submitError,
    submit,
  }
}
