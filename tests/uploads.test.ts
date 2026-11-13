import assert from "node:assert/strict"
import { existsSync, mkdtempSync, readFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import test from "node:test"
import {
  APPLICATION_ATTACHMENT_KINDS,
  checkAttachment,
  cleanOriginalName,
  CONTACT_ATTACHMENT_KINDS,
  detectAttachmentKind,
  MAX_APPLICATION_FILE_BYTES,
} from "../lib/uploads"
import { isSafeStorageKey } from "../lib/private-files"

const enc = (text: string) => new Uint8Array(Buffer.from(text, "latin1"))
const PDF = enc("%PDF-1.7\n%âãÏÓ\n1 0 obj\n")
const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13])
const JPG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 16])
const DOC = new Uint8Array([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1, 0, 0])
const DOCX = enc("PK\u0003\u0004....[Content_Types].xml....word/document.xml")
const DWG = enc("AC1032\u0000\u0000\u0000")

const file = (bytes: Uint8Array, name: string) => new File([Buffer.from(bytes)], name)

test("le format réel est reconnu par la signature du fichier", () => {
  assert.equal(detectAttachmentKind(PDF), "pdf")
  assert.equal(detectAttachmentKind(PNG), "png")
  assert.equal(detectAttachmentKind(JPG), "jpg")
  assert.equal(detectAttachmentKind(DOC), "doc")
  assert.equal(detectAttachmentKind(DOCX), "docx")
  assert.equal(detectAttachmentKind(DWG), "dwg")
  assert.equal(detectAttachmentKind(enc("PK\u0003\u0004 archive quelconque")), null)
  assert.equal(detectAttachmentKind(enc("MZ\u0090\u0000 exécutable")), null)
  assert.equal(detectAttachmentKind(enc("<html><script>")), null)
})

test("une pièce jointe valide est acceptée, son nom est nettoyé", async () => {
  const checked = await checkAttachment(file(PDF, "../../CV Final.pdf"), {
    label: "Le CV",
    accepted: APPLICATION_ATTACHMENT_KINDS,
    maxBytes: MAX_APPLICATION_FILE_BYTES,
  })
  assert.equal(checked?.kind, "pdf")
  assert.equal(checked?.originalName, "CV Final.pdf")
  assert.equal(cleanOriginalName('a"<b>\u0007.pdf'), "ab.pdf")
})

test("aucun fichier choisi : rien n'est enregistré", async () => {
  const options = { label: "Le CV", accepted: APPLICATION_ATTACHMENT_KINDS, maxBytes: 10 }
  assert.equal(await checkAttachment(null, options), null)
  assert.equal(await checkAttachment(new File([], ""), options), null)
})

test("les fichiers refusés le sont avec un message clair", async () => {
  const cv = { label: "Le CV", accepted: APPLICATION_ATTACHMENT_KINDS, maxBytes: MAX_APPLICATION_FILE_BYTES }
  // Extension non acceptée pour une candidature
  await assert.rejects(checkAttachment(file(DWG, "plan.dwg"), cv), /format non accepté/)
  // Contenu déguisé : un exécutable renommé en .pdf
  await assert.rejects(checkAttachment(file(enc("MZ\u0090\u0000"), "cv.pdf"), cv), /ne correspond pas/)
  // Extension et contenu incohérents
  await assert.rejects(checkAttachment(file(PNG, "cv.pdf"), cv), /ne correspond pas/)
  // Trop volumineux
  const big = new Uint8Array(MAX_APPLICATION_FILE_BYTES + 1)
  big.set(PDF)
  await assert.rejects(checkAttachment(file(big, "cv.pdf"), cv), /5 Mo/)
  // Le formulaire Contact accepte les plans DWG
  const contact = { label: "La pièce jointe", accepted: CONTACT_ATTACHMENT_KINDS, maxBytes: 1024 }
  assert.equal((await checkAttachment(file(DWG, "plan.dwg"), contact))?.kind, "dwg")
})

test("les clés de stockage refusent toute sortie du dossier privé", () => {
  assert.equal(isSafeStorageKey(`candidatures/jean-dupont-a1b2c3/${"a".repeat(32)}.pdf`), true)
  assert.equal(isSafeStorageKey(`candidatures/../../etc/${"a".repeat(32)}.pdf`), false)
  assert.equal(isSafeStorageKey(`public/x/${"a".repeat(32)}.pdf`), false)
  assert.equal(isSafeStorageKey(`messages/x/${"a".repeat(32)}.exe`), false)
})

test("une candidature est enregistrée avec ses fichiers, puis supprimée avec eux", async () => {
  const dir = mkdtempSync(join(tmpdir(), "ags-candidatures-"))
  const previous = process.cwd()
  process.chdir(dir)
  process.env.PRIVATE_STORAGE_DIR = join(dir, "prive")
  try {
    const store = await import("../lib/store")
    const cv = await checkAttachment(file(PDF, "cv.pdf"), {
      label: "Le CV",
      accepted: APPLICATION_ATTACHMENT_KINDS,
      maxBytes: MAX_APPLICATION_FILE_BYTES,
    })
    assert.ok(cv)
    const base = {
      kind: "offre" as const,
      offerId: "geometre-topographe-3d",
      offerTitle: "Géomètre",
      firstName: "Awa",
      lastName: "Koné",
      email: "awa@example.com",
      phone: "+225 01 02 03 04",
      country: "Côte d’Ivoire",
      trade: "Géomètre",
      availability: "Immédiate",
      experienceYears: "3 à 5 ans",
      message: "",
      consent: { accepted: true as const, at: new Date().toISOString(), version: "test" },
    }
    const saved = await store.addApplication(base, [{ role: "cv", file: cv }])
    const stored = saved.files[0]
    const onDisk = join(dir, "prive", stored.key)
    assert.equal(existsSync(onDisk), true)
    assert.deepEqual(new Uint8Array(readFileSync(onDisk)), PDF)
    assert.equal((await store.readApplications()).length, 1)
    assert.equal((await store.findAttachment("candidatures", saved.id, stored.id))?.originalName, "cv.pdf")

    // Échec d'enregistrement de la fiche : le fichier déjà écrit est retiré.
    await assert.rejects(store.addApplication({ ...base, email: "invalide" }, [{ role: "cv", file: cv }]))
    assert.equal((await store.readApplications()).length, 1)

    await store.deleteApplication(saved.id)
    assert.equal(existsSync(onDisk), false)
    assert.equal((await store.readApplications()).length, 0)
  } finally {
    process.chdir(previous)
    delete process.env.PRIVATE_STORAGE_DIR
  }
})
