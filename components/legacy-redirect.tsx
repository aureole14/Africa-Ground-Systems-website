"use client"

import { useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { assetPath } from "@/lib/asset-path"

/**
 * Redirection côté navigateur d'une ancienne adresse du site.
 * Utile seulement pour la vitrine statique (GitHub Pages), où les redirections
 * de next.config.ts n'existent pas. Avec un serveur, celles-ci passent avant :
 * cette page n'est alors jamais affichée.
 */
export function LegacyRedirect({ to }: { to: string }) {
  const router = useRouter()

  useEffect(() => {
    router.replace(to)
  }, [router, to])

  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${assetPath(to)}`} />
      <p className="mx-auto max-w-xl px-5 py-24 text-center">
        Cette page a changé d&apos;adresse : <Link href={to} className="underline">continuer</Link>.
      </p>
    </>
  )
}
