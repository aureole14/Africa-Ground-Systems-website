import { mkdir, readFile, rm, rmdir, writeFile } from "node:fs/promises"
import path from "node:path"
import { ContentError } from "@/lib/errors"

/**
 * Stockage privé des pièces jointes (Contact, Candidatures).
 *
 * Toute lecture ou écriture passe par l'interface PrivateFileStore, pour
 * pouvoir remplacer le stockage local par un service d'objets (S3, R2…)
 * sans toucher au reste du code.
 *
 * DÉVELOPPEMENT : pilote « local », fichiers dans data/private/ (ignoré par Git),
 * jamais servis par le dossier public.
 *
 * PRODUCTION : le module n'est pas prêt tant que la persistance n'est pas
 * garantie. Sur un hébergeur à disque éphémère (Render, conteneurs…), les
 * fichiers et data/*.json disparaissent au redéploiement. Il faut soit un
 * volume persistant (PRIVATE_STORAGE_DIR pointant dessus et
 * PRIVATE_STORAGE_PERSISTENT=true), soit un pilote d'objets à écrire ici.
 * Voir README, section « Pièces jointes et candidatures ».
 */

export interface PrivateFileStore {
  readonly driver: string
  write(key: string, bytes: Uint8Array): Promise<void>
  read(key: string): Promise<Uint8Array | null>
  remove(key: string): Promise<void>
}

/** Clé : <espace>/<identifiant de fiche>/<identifiant aléatoire>.<extension> */
const KEY_PATTERN = /^(messages|candidatures)\/[a-z0-9-]{1,48}\/[a-f0-9]{32}\.(pdf|doc|docx|dwg|jpg|png)$/

export function isSafeStorageKey(key: string) {
  return KEY_PATTERN.test(key)
}

// Données d'exécution : exclues du traçage de build (/*turbopackIgnore: true*/),
// elles ne doivent jamais être embarquées dans le code déployé.
function storageRoot() {
  return path.resolve(
    /*turbopackIgnore: true*/ process.env.PRIVATE_STORAGE_DIR || path.join(process.cwd(), "data", "private"),
  )
}

function localPath(key: string) {
  if (!isSafeStorageKey(key)) throw new ContentError("Référence de fichier invalide.")
  const root = storageRoot()
  const full = path.resolve(/*turbopackIgnore: true*/ root, key)
  if (!full.startsWith(`${root}${path.sep}`)) throw new ContentError("Référence de fichier invalide.")
  return full
}

const localStore: PrivateFileStore = {
  driver: "local",
  async write(key, bytes) {
    const full = localPath(key)
    await mkdir(/*turbopackIgnore: true*/ path.dirname(full), { recursive: true })
    // wx : ne jamais écraser un fichier existant.
    await writeFile(/*turbopackIgnore: true*/ full, bytes, { flag: "wx", mode: 0o600 })
  },
  async read(key) {
    try {
      return new Uint8Array(await readFile(/*turbopackIgnore: true*/ localPath(key)))
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return null
      throw error
    }
  },
  async remove(key) {
    await rm(/*turbopackIgnore: true*/ localPath(key), { force: true })
    // Retire le dossier de la fiche s'il est vide (échoue sans effet sinon).
    await rmdir(/*turbopackIgnore: true*/ path.dirname(localPath(key))).catch(() => undefined)
  },
}

export function getPrivateFileStore(): PrivateFileStore {
  const driver = process.env.PRIVATE_STORAGE_DRIVER || "local"
  if (driver === "local") return localStore
  throw new ContentError(`Pilote de stockage inconnu : ${driver}.`)
}

export type StorageStatus = {
  driver: string
  productionReady: boolean
  note: string
}

/** État affiché dans l'administration. */
export function storageStatus(): StorageStatus {
  const driver = process.env.PRIVATE_STORAGE_DRIVER || "local"
  const persistent = process.env.PRIVATE_STORAGE_PERSISTENT === "true"
  if (driver === "local" && !persistent) {
    return {
      driver,
      productionReady: false,
      note:
        "Stockage local de développement (data/private). Les pièces jointes, messages et candidatures ne sont pas garantis en production tant qu'un stockage persistant n'est pas configuré.",
    }
  }
  return {
    driver,
    productionReady: true,
    note: "Stockage déclaré persistant par la configuration du serveur.",
  }
}

/**
 * Quota global des pièces jointes (Mo), pour éviter la saturation du disque.
 * PRIVATE_STORAGE_MAX_MB, 2048 Mo par défaut.
 */
export function storageQuotaBytes() {
  const mb = Number(process.env.PRIVATE_STORAGE_MAX_MB)
  return (Number.isFinite(mb) && mb > 0 ? mb : 2048) * 1024 * 1024
}
