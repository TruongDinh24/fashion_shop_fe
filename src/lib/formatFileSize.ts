const BYTES_PER_KIB = 1024
const BYTES_PER_MIB = BYTES_PER_KIB * 1024
const FRACTION_DIGITS = 1

export function formatFileSize(bytes: number): string {
  if (bytes >= BYTES_PER_MIB) {
    return `${(bytes / BYTES_PER_MIB).toFixed(FRACTION_DIGITS)} MB`
  }
  return `${Math.max(bytes / BYTES_PER_KIB, 0.1).toFixed(FRACTION_DIGITS)} KB`
}
