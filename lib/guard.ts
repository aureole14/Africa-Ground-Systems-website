import { redirect } from "next/navigation"
import { connection } from "next/server"
import { isAdmin } from "@/lib/auth"

export async function requireAdmin() {
  await connection()
  if (!(await isAdmin())) redirect("/admin/connexion")
}
