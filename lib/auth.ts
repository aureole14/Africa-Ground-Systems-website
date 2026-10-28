import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import {
  getSessionSecret,
  signSession,
  verifySession,
} from "@/lib/session"

const COOKIE = "ags_session"
const WEEK = 60 * 60 * 24 * 7

export async function isAdmin() {
  const secret = getSessionSecret()
  if (!secret) return false
  const jar = await cookies()
  return verifySession(secret, jar.get(COOKIE)?.value)
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/connexion")
}

export async function setSessionCookie() {
  const secret = getSessionSecret()
  if (!secret) return false
  const jar = await cookies()
  jar.set(COOKIE, signSession(secret), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: WEEK,
  })
  return true
}

export async function clearSessionCookie() {
  const jar = await cookies()
  jar.delete(COOKIE)
}
