import { useCallback, useEffect, useRef, useState } from 'react'
import type { AdminErrorKey } from '@/constants/admin'
import { getAdminErrorKey } from '@/lib/adminErrors'
import {
  UPLOAD_ITEM_STATUS,
  UPLOAD_REJECTION_REASONS,
  type UploadItemStatus,
  type UploadRejectionReason,
} from '@/constants/adminProductForm'
import {
  PRODUCT_MAX_IMAGES,
  UPLOAD_ACCEPTED_MIME_TYPES,
  UPLOAD_CONCURRENCY,
  UPLOAD_MAX_FILE_BYTES,
} from '@/constants/upload'
import { useUploadProductImage } from './useUploadProductImage'

export interface UploadItem {
  id: string
  file: File
  /** Object URL, revoked as soon as the item leaves the queue. */
  previewUrl: string
  status: UploadItemStatus
  /** i18n key of the failure, set when `status` is failed. */
  errorKey: AdminErrorKey | null
}

export interface UploadRejection {
  name: string
  reason: UploadRejectionReason
}

interface UseImageUploadsOptions {
  /** Images already in the gallery; counts toward the per-product limit. */
  galleryCount: number
  /** Called once per file, with the public URL, as soon as its upload succeeds. */
  onUploaded: (url: string) => void
}

export interface UseImageUploadsResult {
  items: readonly UploadItem[]
  /** True while anything is queued, uploading or failed: saving must wait. */
  isBlocking: boolean
  addFiles: (files: readonly File[]) => readonly UploadRejection[]
  retry: (id: string) => void
  remove: (id: string) => void
}

function isAcceptedType(file: File): boolean {
  return UPLOAD_ACCEPTED_MIME_TYPES.some((type) => type === file.type)
}

/**
 * Uploads images one request per file with a small concurrency, so each file has its own state
 * and a retry. The server also checks magic bytes, so a client pass does not guarantee success.
 */
export function useImageUploads({
  galleryCount,
  onUploaded,
}: UseImageUploadsOptions): UseImageUploadsResult {
  const { mutateAsync } = useUploadProductImage()
  const [items, setItems] = useState<readonly UploadItem[]>([])
  const itemsRef = useRef<readonly UploadItem[]>([])
  const queueRef = useRef<string[]>([])
  const activeRef = useRef(0)
  const onUploadedRef = useRef(onUploaded)
  const drainRef = useRef<() => void>(() => undefined)
  /** One controller per in-flight request, so a removed item can cancel its own upload. */
  const controllersRef = useRef<Map<string, AbortController>>(new Map())

  useEffect(() => {
    onUploadedRef.current = onUploaded
  }, [onUploaded])

  const commit = useCallback((next: readonly UploadItem[]) => {
    itemsRef.current = next
    setItems(next)
  }, [])

  const patchItem = useCallback(
    (id: string, patch: Partial<UploadItem>) => {
      commit(itemsRef.current.map((item) => (item.id === id ? { ...item, ...patch } : item)))
    },
    [commit],
  )

  const discard = useCallback(
    (id: string) => {
      const target = itemsRef.current.find((item) => item.id === id)
      if (target) {
        URL.revokeObjectURL(target.previewUrl)
      }
      queueRef.current = queueRef.current.filter((queuedId) => queuedId !== id)
      commit(itemsRef.current.filter((item) => item.id !== id))
    },
    [commit],
  )

  const remove = useCallback(
    (id: string) => {
      controllersRef.current.get(id)?.abort()
      discard(id)
    },
    [discard],
  )

  const drain = useCallback(() => {
    while (activeRef.current < UPLOAD_CONCURRENCY && queueRef.current.length > 0) {
      const id = queueRef.current.shift()
      const item = itemsRef.current.find((candidate) => candidate.id === id)
      if (id === undefined || !item) {
        continue
      }

      activeRef.current += 1
      patchItem(id, { status: UPLOAD_ITEM_STATUS.UPLOADING, errorKey: null })

      const controller = new AbortController()
      controllersRef.current.set(id, controller)

      mutateAsync({ file: item.file, signal: controller.signal })
        .then((url) => {
          // The item may have been removed while its request was in flight: drop the result.
          if (itemsRef.current.some((candidate) => candidate.id === id)) {
            onUploadedRef.current(url)
            discard(id)
          }
        })
        .catch((error: unknown) => {
          if (itemsRef.current.some((candidate) => candidate.id === id)) {
            patchItem(id, {
              status: UPLOAD_ITEM_STATUS.FAILED,
              errorKey: getAdminErrorKey(error instanceof Error ? error : null),
            })
          }
        })
        .finally(() => {
          controllersRef.current.delete(id)
          activeRef.current -= 1
          drainRef.current()
        })
    }
  }, [discard, mutateAsync, patchItem])

  // A callback cannot call itself while it is being created; go through a ref.
  useEffect(() => {
    drainRef.current = drain
  }, [drain])

  const addFiles = useCallback(
    (files: readonly File[]): readonly UploadRejection[] => {
      const rejections: UploadRejection[] = []
      const accepted: UploadItem[] = []
      let slotsLeft = PRODUCT_MAX_IMAGES - galleryCount - itemsRef.current.length

      for (const file of files) {
        if (!isAcceptedType(file)) {
          rejections.push({ name: file.name, reason: UPLOAD_REJECTION_REASONS.INVALID_TYPE })
        } else if (file.size > UPLOAD_MAX_FILE_BYTES) {
          rejections.push({ name: file.name, reason: UPLOAD_REJECTION_REASONS.TOO_LARGE })
        } else if (slotsLeft <= 0) {
          rejections.push({ name: file.name, reason: UPLOAD_REJECTION_REASONS.LIMIT_REACHED })
        } else {
          slotsLeft -= 1
          accepted.push({
            id: crypto.randomUUID(),
            file,
            previewUrl: URL.createObjectURL(file),
            status: UPLOAD_ITEM_STATUS.QUEUED,
            errorKey: null,
          })
        }
      }

      if (accepted.length > 0) {
        commit([...itemsRef.current, ...accepted])
        queueRef.current = [...queueRef.current, ...accepted.map((item) => item.id)]
        drain()
      }
      return rejections
    },
    [commit, drain, galleryCount],
  )

  const retry = useCallback(
    (id: string) => {
      patchItem(id, { status: UPLOAD_ITEM_STATUS.QUEUED, errorKey: null })
      queueRef.current = [...queueRef.current, id]
      drain()
    },
    [drain, patchItem],
  )

  useEffect(() => {
    const controllers = controllersRef.current
    return () => {
      // Stop the queue first so finishing requests cannot start the remaining files.
      queueRef.current = []
      for (const controller of controllers.values()) {
        controller.abort()
      }
      for (const item of itemsRef.current) {
        URL.revokeObjectURL(item.previewUrl)
      }
      itemsRef.current = []
    }
  }, [])

  return { items, isBlocking: items.length > 0, addFiles, retry, remove }
}
