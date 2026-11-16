import { createHmac, timingSafeEqual } from "node:crypto"

/**
 * Double authentification facultative (codes à 6 chiffres d'une application
 * d'authentification, RFC 6238). Activée si ADMIN_TOTP_SECRET est défini
 * (secret en base32). Voir README pour générer le secret.
 */

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"

export function totpSecret() {
  const raw = process.env.ADMIN_TOTP_SECRET?.replace(/[\s=]/g, "").toUpperCase()
  return raw && /^[A-Z2-7]{16,}$/.test(raw) ? raw : null
}

function base32Decode(input: string) {
  let bits = ""
  for (const char of input) bits += ALPHABET.indexOf(char).toString(2).padStart(5, "0")
  const bytes: number[] = []
  for (let i = 0; i + 8 <= bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8), 2))
  return Buffer.from(bytes)
}

export function totpCode(secret: string, counter: number) {
  const message = Buffer.alloc(8)
  message.writeBigUInt64BE(BigInt(counter))
  const hmac = createHmac("sha1", base32Decode(secret)).update(message).digest()
  const offset = hmac[hmac.length - 1] & 0x0f
  const value = (hmac.readUInt32BE(offset) & 0x7fffffff) % 1_000_000
  return value.toString().padStart(6, "0")
}

/** Accepte le code de la période courante et des périodes voisines (±30 s). */
export function verifyTotp(secret: string, code: string, now = Date.now()) {
  if (!/^\d{6}$/.test(code)) return false
  const counter = Math.floor(now / 1000 / 30)
  return [-1, 0, 1].some((delta) => {
    const expected = Buffer.from(totpCode(secret, counter + delta))
    return timingSafeEqual(expected, Buffer.from(code))
  })
}
