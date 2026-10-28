const JPEG = [0xff, 0xd8, 0xff]
const PNG = [0x89, 0x50, 0x4e, 0x47]
const GIF = [0x47, 0x49, 0x46]
const RIFF = [0x52, 0x49, 0x46, 0x46]
const WEBP = [0x57, 0x45, 0x42, 0x50]

export const MAX_PHOTO_BYTES = 5 * 1024 * 1024

export type ImageExtension = "jpg" | "png" | "webp" | "gif"

function startsWith(bytes: Uint8Array, signature: number[], offset = 0) {
  if (bytes.length < offset + signature.length) return false
  return signature.every((value, index) => bytes[offset + index] === value)
}

export function imageExtension(bytes: Uint8Array): ImageExtension | null {
  if (startsWith(bytes, JPEG)) return "jpg"
  if (startsWith(bytes, PNG)) return "png"
  if (startsWith(bytes, GIF)) return "gif"
  if (startsWith(bytes, RIFF) && startsWith(bytes, WEBP, 8)) return "webp"
  return null
}

export function isSafePhotoFilename(file: string) {
  return /^[a-z0-9-]+\.(jpg|png|webp|gif)$/.test(file)
}
