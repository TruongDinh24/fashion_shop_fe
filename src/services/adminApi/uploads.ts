import { API_ENDPOINTS, HTTP_METHODS } from '@/constants/api'
import { UPLOAD_FORM_FIELDS } from '@/constants/upload'
import { apiRequest } from '@/lib/apiClient'
import { uploadedImageSchema } from '@/schemas/admin/upload'

/** Uploads one image and returns its public URL. Does not change any product. */
export async function uploadProductImage(file: File, signal?: AbortSignal): Promise<string> {
  const formData = new FormData()
  formData.append(UPLOAD_FORM_FIELDS.SINGLE, file)

  const { url } = await apiRequest(
    HTTP_METHODS.POST,
    API_ENDPOINTS.ADMIN_UPLOAD_PRODUCT_IMAGE,
    uploadedImageSchema,
    { auth: true, formData, signal },
  )
  return url
}
