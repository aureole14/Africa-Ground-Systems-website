import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"
import { Container } from "@/components/container"
import { buttonVariants } from "@/components/ui/button"
import { Button } from "@/components/ui/button"
import { logout, logoutEverywhere } from "@/lib/actions"
import { requireAdmin } from "@/lib/guard"
import { showsDevPasswordHint } from "@/lib/session"

export const metadata: Metadata = {
  title: "Administration",
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center px-4">
          <p className="text-sm text-muted-foreground">Ouverture de l'espace interne…</p>
        </div>
      }
    >
      <AdminFrame>{children}</AdminFrame>
    </Suspense>
  )
}

async function AdminFrame({ children }: { children: React.ReactNode }) {
  await requireAdmin()
  const hint = showsDevPasswordHint()

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border bg-card">
        <Container className="flex h-16 items-center justify-between gap-3">
          <div>
            <p className="text-[11px] tracking-[0.16em] text-brass uppercase">AGS</p>
            <p className="font-sans text-lg leading-none font-semibold">Espace interne</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" className={buttonVariants({ variant: "outline" })}>
              Voir le site
            </Link>
            <form action={logout}>
              <Button type="submit" variant="ghost">
                Se déconnecter
              </Button>
            </form>
            <form action={logoutEverywhere}>
              <Button type="submit" variant="ghost" title="Ferme toutes les sessions ouvertes, sur tous les appareils">
                Partout
              </Button>
            </form>
          </div>
        </Container>
      </header>
      {hint ? (
        <div className="border-b border-brass/30 bg-accent">
          <Container className="py-3 text-sm leading-6">
            Le mot de passe de démonstration est actif. Définissez ADMIN_PASSWORD et
            SESSION_SECRET avant de publier le site.
          </Container>
        </div>
      ) : null}
      <div className="flex-1">{children}</div>
    </div>
  )
}
