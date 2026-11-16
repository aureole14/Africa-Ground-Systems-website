import { createHmac, timingSafeEqual } from "node:crypto"

const WEEK_SECONDS = 60 * 60 * 24 * 7

export const DEV_ADMIN_PASSWORD = "ags-demo"
export const DEV_SESSION_SECRET = "dev-session-secret-change-me-ags"

export function showsDevPasswordHint() {
  return process.env.NODE_ENV !== "production" && !process.env.ADMIN_PASSWORD
}

export function getAdminPassword() {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD
  if (process.env.NODE_ENV === "production") return null
  return DEV_ADMIN_PASSWORD
}

export function getSessionSecret() {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET
  if (process.env.NODE_ENV === "production") return null
  return DEV_SESSION_SECRET
}

export function passwordsMatch(input: string, expected: string, secret: string) {
  const left = createHmac("sha256", secret).update(input).digest()
  const right = createHmac("sha256", secret).update(expected).digest()
  return timingSafeEqual(left, right)
}

/** Durée de vie d'une session d'administration : 12 heures. */
export const SESSION_SECONDS = 60 * 60 * 12

/** Longueur minimale du mot de passe d'administration en production. */
export const MIN_ADMIN_PASSWORD_LENGTH = 12

export function adminPasswordTooShort(password: string) {
  return process.env.NODE_ENV === "production" && password.length < MIN_ADMIN_PASSWORD_LENGTH
}

/**
 * Clé de signature des sessions, dérivée du secret ET du mot de passe :
 * changer ADMIN_PASSWORD (ou SESSION_SECRET) invalide toutes les sessions.
 */
export function sessionKey(secret: string, password: string) {
  return createHmac("sha256", secret).update(`ags-admin-session:${password}`).digest("hex")
}

/** Jeton : <expiration>.<identifiant de session>.<signature> */
export function signSession(key: string, now: number, sid: string) {
  const exp = Math.floor(now / 1000) + SESSION_SECONDS
  const signature = createHmac("sha256", key).update(`${exp}.${sid}`).digest("hex")
  return `${exp}.${sid}.${signature}`
}

/** Vérifie signature et expiration ; renvoie l'identifiant de session, ou null. */
export function verifySession(key: string, token: string | undefined, now: number) {
  if (!token) return null
  const parts = token.split(".")
  if (parts.length !== 3) return null
  const [exp, sid, signature] = parts
  if (!/^\d{1,12}$/.test(exp) || !/^[a-f0-9]{32}$/.test(sid) || !signature) return null

  const expected = createHmac("sha256", key).update(`${exp}.${sid}`).digest("hex")
  const actualBuffer = Buffer.from(signature)
  const expectedBuffer = Buffer.from(expected)
  if (actualBuffer.length !== expectedBuffer.length) return null
  if (!timingSafeEqual(actualBuffer, expectedBuffer)) return null

  const expiresAt = Number(exp)
  if (!Number.isFinite(expiresAt) || expiresAt * 1000 <= now) return null
  return { sid, expiresAt: expiresAt * 1000 }
}
