import assert from "node:assert/strict"
import test from "node:test"
import { clientIpFrom } from "../lib/client-ip"
import { createLimiter } from "../lib/rate-limit"
import { totpCode, verifyTotp } from "../lib/totp"

test("l'adresse IP n'est lue que depuis l'en-tête du proxy déclaré", () => {
  const headers = new Map([["x-forwarded-for", "6.6.6.6, 203.0.113.9"], ["x-real-ip", "198.51.100.1"]])
  const get = (name: string) => headers.get(name) ?? null
  delete process.env.TRUSTED_PROXY_HEADER
  assert.equal(clientIpFrom(get), null) // sans configuration : inconnue
  process.env.TRUSTED_PROXY_HEADER = "x-forwarded-for"
  // L'adresse ajoutée par le proxy de confiance (la dernière), pas celle fabriquée par le visiteur
  assert.equal(clientIpFrom(get), "203.0.113.9")
  process.env.TRUSTED_PROXY_HEADER = "x-real-ip"
  assert.equal(clientIpFrom(get), "198.51.100.1")
  delete process.env.TRUSTED_PROXY_HEADER
})

test("le limiteur oublie les clés anciennes et plafonne sa mémoire", () => {
  const limiter = createLimiter(2, 1000)
  limiter.hit("a", 0)
  limiter.hit("a", 10)
  assert.equal(limiter.blocked("a", 20), true)
  assert.equal(limiter.blocked("a", 2000), false)
  for (let i = 0; i < 6000; i += 1) limiter.hit(`cle-${i}`, 5000)
  assert.equal(limiter.blocked("cle-5999", 5001), false)
})

test("le code de double authentification suit la RFC 6238", () => {
  // Vecteur de test RFC 6238 (SHA-1) : secret « 12345678901234567890 », T = 59 s
  const secret = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ"
  assert.equal(totpCode(secret, Math.floor(59 / 30)), "287082")
  assert.equal(verifyTotp(secret, "287082", 59_000), true)
  assert.equal(verifyTotp(secret, "287082", 59_000 + 5 * 60_000), false)
  assert.equal(verifyTotp(secret, "abc123", 59_000), false)
})
