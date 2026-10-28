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

export function signSession(secret: string, now = Date.now()) {
  const exp = Math.floor(now / 1000) + WEEK_SECONDS
  const signature = createHmac("sha256", secret).update(String(exp)).digest("hex")
  return `${exp}.${signature}`
}

export function verifySession(
  secret: string,
  token: string | undefined,
  now = Date.now(),
) {
  if (!token) return false
  const [exp, signature] = token.split(".")
  if (!exp || !signature || token.split(".").length !== 2) return false

  const expected = createHmac("sha256", secret).update(exp).digest("hex")
  const actualBuffer = Buffer.from(signature)
  const expectedBuffer = Buffer.from(expected)
  if (actualBuffer.length !== expectedBuffer.length) return false
  if (!timingSafeEqual(actualBuffer, expectedBuffer)) return false

  const expiresAt = Number(exp)
  if (!Number.isFinite(expiresAt)) return false
  return expiresAt * 1000 > now
}
