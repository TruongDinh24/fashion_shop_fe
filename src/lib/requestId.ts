const UUID_BYTES = 16
const HEX_RADIX = 16
const BYTE_HEX_WIDTH = 2
const HEX_PAD = '0'
/** Byte 6 carries the version (4), byte 8 the RFC 4122 variant (10xx). */
const VERSION_BYTE = 6
const VARIANT_BYTE = 8
const VERSION_MASK = 0x0f
const VERSION_4 = 0x40
const VARIANT_MASK = 0x3f
const VARIANT_RFC4122 = 0x80
/** Hex offsets of the dashes in `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`. */
const UUID_GROUP_ENDS = [8, 12, 16, 20] as const
const UUID_SEPARATOR = '-'

function uuidFromRandomBytes(bytes: Uint8Array): string {
  const tuned = bytes.map((byte, index) => {
    if (index === VERSION_BYTE) {
      return (byte & VERSION_MASK) | VERSION_4
    }
    if (index === VARIANT_BYTE) {
      return (byte & VARIANT_MASK) | VARIANT_RFC4122
    }
    return byte
  })
  const hex = Array.from(tuned, (byte) => byte.toString(HEX_RADIX).padStart(BYTE_HEX_WIDTH, HEX_PAD)).join('')
  const [a, b, c, d] = UUID_GROUP_ENDS
  return [hex.slice(0, a), hex.slice(a, b), hex.slice(b, c), hex.slice(c, d), hex.slice(d)].join(
    UUID_SEPARATOR,
  )
}

/**
 * Idempotency key of one checkout attempt. `crypto.randomUUID` only exists in secure contexts
 * (https / localhost), so plain-http previews fall back to `getRandomValues`. Without any crypto
 * the key is omitted: the order still goes through, only replay protection is lost.
 */
export function createRequestId(): string | undefined {
  const cryptoApi = globalThis.crypto
  if (cryptoApi && typeof cryptoApi.randomUUID === 'function') {
    return cryptoApi.randomUUID()
  }
  if (cryptoApi && typeof cryptoApi.getRandomValues === 'function') {
    return uuidFromRandomBytes(cryptoApi.getRandomValues(new Uint8Array(UUID_BYTES)))
  }
  return undefined
}
