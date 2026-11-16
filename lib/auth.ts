import { randomBytes } from "node:crypto"
import { cookies } from "next/headers"
import { addSession, isSessionActive, removeAllSessions, removeSession } from "@/lib/admin-store"
import {
  getAdminPassword,
  getSessionSecret,
  SESSION_SECONDS,
  sessionKey,
  signSession,
  verifySession,
} from "@/lib/session"

const COOKIE = "ags_session"

function currentKey() {
  const secret = getSessionSecret()
  const password = getAdminPassword()
  return secret && password ? sessionKey(secret, password) : null
}

async function currentSessionId() {
  const key = currentKey()
  if (!key) return null
  const jar = await cookies()
  return verifySession(key, jar.get(COOKIE)?.value, Date.now())?.sid ?? null
}

/** Session valide = signature correcte, non expirée ET encore ouverte côté serveur. */
export async function isAdmin() {
  const sid = await currentSessionId()
  return sid ? isSessionActive(sid) : false
}

export async function setSessionCookie(ip: string | null) {
  const key = currentKey()
  if (!key) return false
  const now = Date.now()
  const sid = randomBytes(16).toString("hex")
  await addSession({ sid, createdAt: new Date(now).toISOString(), expiresAt: now + SESSION_SECONDS * 1000, ip })
  const jar = await cookies()
  jar.set(COOKIE, signSession(key, now, sid), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_SECONDS,
  })
  return true
}

/** Déconnexion : la session est fermée côté serveur, le cookie ne sert plus à rien. */
export async function clearSessionCookie() {
  const sid = await currentSessionId()
  if (sid) await removeSession(sid)
  const jar = await cookies()
  jar.delete(COOKIE)
}

/** Ferme toutes les sessions ouvertes (tous appareils). */
export async function revokeAllSessions() {
  await removeAllSessions()
  const jar = await cookies()
  jar.delete(COOKIE)
}
