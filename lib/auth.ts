import { cookies } from "next/headers"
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
  const token = jar.get(COOKIE)?.value
  if (!token) return false
  return verifySession(secret, token, Date.now())
}

export async function setSessionCookie() {
  const secret = getSessionSecret()
  if (!secret) return false
  const jar = await cookies()
  jar.set(COOKIE, signSession(secret, Date.now()), {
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
