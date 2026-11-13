"use client"

import { useRouter } from "next/navigation"
import { useCallback } from "react"
import { routeFor, type NavPage } from "@/lib/navigation"

/**
 * Remplace la fonction `onNavigate(page)` de l'application AI Studio :
 * même appel dans les composants, mais navigation réelle entre routes Next.js.
 */
export function useSiteNavigate() {
  const router = useRouter()
  return useCallback(
    (page: NavPage, query?: Record<string, string>) => {
      const search = query ? `?${new URLSearchParams(query).toString()}` : ""
      router.push(`${routeFor[page]}${search}`)
    },
    [router],
  )
}
