import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"
import * as z from "zod"
import { formatIssue } from "../lib/format"
import { imageExtension, isSafePhotoFilename } from "../lib/images"
import { moveItem } from "../lib/order"
import { createLimiter } from "../lib/rate-limit"
import { companySchema, siteContentSchema } from "../lib/schema"
import { passwordsMatch, sessionKey, signSession, verifySession } from "../lib/session"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")

test("le contenu de départ est valide", () => {
  const raw = JSON.parse(readFileSync(join(root, "data/content.json"), "utf8"))
  const parsed = siteContentSchema.safeParse(raw)
  assert.equal(parsed.success, true)
})

test("les champs du formulaire ont un message en français", () => {
  const missing = companySchema.safeParse({
    name: "",
    tagline: "Signature",
    summary: "Résumé",
    about: "Présentation",
    mission: "Mission",
    vision: "Vision",
    email: "",
    phone: "",
    address: "",
  })
  assert.equal(missing.success, false)
  if (!missing.success) {
    assert.equal(formatIssue(missing.error), "Le nom est obligatoire.")
  }

  const email = z.object({ email: z.email() }).safeParse({ email: "nope" })
  assert.equal(email.success, false)
  if (!email.success) {
    assert.equal(formatIssue(email.error), "L'adresse e-mail n'est pas valide.")
  }

  const phone = companySchema.safeParse({
    name: "AGS",
    tagline: "Signature",
    summary: "Résumé",
    about: "Présentation",
    mission: "Mission",
    vision: "Vision",
    email: "",
    phone: "12",
    address: "",
  })
  assert.equal(phone.success, false)
  if (!phone.success) {
    assert.equal(formatIssue(phone.error), "Le téléphone n'est pas valide.")
  }
})

test("la session signée expire et refuse une signature modifiée", () => {
  const secret = "secret-de-test"
  const key = sessionKey(secret, "mot-de-passe-solide")
  const now = Date.parse("2026-10-28T12:00:00.000Z")
  const sid = "0123456789abcdef0123456789abcdef"
  const token = signSession(key, now, sid)

  assert.equal(verifySession(key, token, now + 60_000)?.sid, sid)
  assert.equal(verifySession(sessionKey("autre-secret", "mot-de-passe-solide"), token, now + 60_000), null)
  // Changer le mot de passe invalide les sessions existantes.
  assert.equal(verifySession(sessionKey("secret-de-test", "nouveau-mot-de-passe"), token, now + 60_000), null)
  // Durée de vie : 12 heures.
  assert.equal(verifySession(key, token, now + 13 * 60 * 60 * 1000), null)
  assert.equal(verifySession(key, undefined, now), null)

  const flipped = `${token.slice(0, -1)}${token.endsWith("a") ? "b" : "a"}`
  assert.equal(verifySession(key, flipped, now + 60_000), null)
  assert.equal(passwordsMatch("ags-demo", "ags-demo", secret), true)
  assert.equal(passwordsMatch("autre", "ags-demo", secret), false)
})

test("seules les images reconnues et les noms sûrs passent", () => {
  assert.equal(imageExtension(Uint8Array.of(0xff, 0xd8, 0xff, 0x00)), "jpg")
  assert.equal(imageExtension(Uint8Array.of(0x89, 0x50, 0x4e, 0x47, 0x0d)), "png")
  assert.equal(imageExtension(Uint8Array.of(0x47, 0x49, 0x46, 0x38)), "gif")
  assert.equal(
    imageExtension(
      Uint8Array.of(0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50),
    ),
    "webp",
  )
  assert.equal(imageExtension(Uint8Array.of(0x3c, 0x73, 0x76, 0x67)), null)
  assert.equal(isSafePhotoFilename("facade-a1b2c3.jpg"), true)
  assert.equal(isSafePhotoFilename("../secret.jpg"), false)
  assert.equal(isSafePhotoFilename("photo.JPG"), false)
  assert.equal(isSafePhotoFilename("photo.jpeg"), false)
})

test("l'ordre d'une liste se déplace d'un cran", () => {
  assert.deepEqual(moveItem(["a", "b", "c"], 1, -1), ["b", "a", "c"])
  assert.deepEqual(moveItem(["a", "b", "c"], 0, -1), ["a", "b", "c"])
  assert.deepEqual(moveItem(["a", "b", "c"], 2, 1), ["a", "b", "c"])
})

test("le limiteur bloque après le maximum dans la fenêtre", () => {
  const limiter = createLimiter(2, 1_000)
  assert.equal(limiter.blocked("ada", 0), false)
  limiter.hit("ada", 0)
  limiter.hit("ada", 10)
  assert.equal(limiter.blocked("ada", 20), true)
  assert.equal(limiter.blocked("ada", 2_000), false)
})
