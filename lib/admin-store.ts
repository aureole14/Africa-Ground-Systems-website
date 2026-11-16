import { chmod, mkdir, readFile, rename, writeFile } from "node:fs/promises"
import path from "node:path"

/**
 * Données de sécurité de l'administration, côté serveur :
 * - data/admin-sessions.json : sessions ouvertes (révocables) ;
 * - data/admin-log.json : journal des connexions (200 dernières).
 * Fichiers ignorés par Git, lisibles par le seul propriétaire (0600).
 */

const dataDir = path.join(process.cwd(), "data")
const sessionsPath = path.join(dataDir, "admin-sessions.json")
const logPath = path.join(dataDir, "admin-log.json")
const MAX_LOG = 200
const MAX_SESSIONS = 50

export type AdminSession = { sid: string; createdAt: string; expiresAt: number; ip: string | null }
export type AdminLogEntry = { at: string; ip: string | null; ok: boolean; reason?: string }

let chain: Promise<unknown> = Promise.resolve()
function withLock<T>(task: () => Promise<T>) {
  const run = chain.then(task, task)
  chain = run.catch(() => undefined)
  return run
}

async function readList<T>(file: string): Promise<T[]> {
  try {
    const parsed = JSON.parse(await readFile(file, "utf8"))
    return Array.isArray(parsed) ? (parsed as T[]) : []
  } catch {
    return []
  }
}

/** Écriture atomique, droits 0600 (données personnelles et de sécurité). */
export async function writePrivateJson(file: string, value: unknown) {
  await mkdir(path.dirname(file), { recursive: true })
  const temporary = `${file}.tmp`
  await writeFile(temporary, `${JSON.stringify(value, null, 2)}\n`, { encoding: "utf8", mode: 0o600 })
  await chmod(temporary, 0o600)
  await rename(temporary, file)
}

export function addSession(session: AdminSession) {
  return withLock(async () => {
    const now = Date.now()
    const sessions = (await readList<AdminSession>(sessionsPath)).filter((item) => item.expiresAt > now)
    await writePrivateJson(sessionsPath, [session, ...sessions].slice(0, MAX_SESSIONS))
  })
}

export async function isSessionActive(sid: string) {
  const now = Date.now()
  return (await readList<AdminSession>(sessionsPath)).some((item) => item.sid === sid && item.expiresAt > now)
}

export function removeSession(sid: string) {
  return withLock(async () => {
    const sessions = await readList<AdminSession>(sessionsPath)
    await writePrivateJson(sessionsPath, sessions.filter((item) => item.sid !== sid))
  })
}

export function removeAllSessions() {
  return withLock(() => writePrivateJson(sessionsPath, []))
}

export async function activeSessions() {
  const now = Date.now()
  return (await readList<AdminSession>(sessionsPath)).filter((item) => item.expiresAt > now)
}

export function logAdminAccess(entry: AdminLogEntry) {
  return withLock(async () => {
    const log = await readList<AdminLogEntry>(logPath)
    await writePrivateJson(logPath, [entry, ...log].slice(0, MAX_LOG))
  })
}

export function readAdminLog() {
  return readList<AdminLogEntry>(logPath)
}
