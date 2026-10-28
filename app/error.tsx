"use client"

import Link from "next/link"
import { useEffect } from "react"
import { Button, buttonVariants } from "@/components/ui/button"

export default function Error({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-4 py-24">
      <p className="text-xs tracking-[0.18em] text-brass uppercase">AGS</p>
      <h1 className="mt-3 font-heading text-4xl">Cette page n'a pas pu s'afficher.</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Le contenu est momentanément indisponible. Réessayez. Si cela se reproduit, relisez
        le dernier changement du fichier de contenu avec votre collaboratrice.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button type="button" className="h-10 px-4" onClick={() => retry()}>
          Réessayer
        </Button>
        <Link href="/" className={buttonVariants({ variant: "outline", className: "h-10 px-4" })}>
          Accueil
        </Link>
      </div>
    </div>
  )
}
