/** Saves a blob through a temporary link. */
const REVOKE_DELAY_MS = 1000

export function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.append(link)
  link.click()
  link.remove()
  // Revoking synchronously can cancel the download in Safari and older Firefox.
  setTimeout(() => URL.revokeObjectURL(url), REVOKE_DELAY_MS)
}
