import type { Metadata } from "next"
import { Suspense } from "react"
import { redirect } from "next/navigation"
import { LoginForm } from "@/components/admin/login-form"
import { isAdmin } from "@/lib/auth"
import { DEV_ADMIN_PASSWORD, showsDevPasswordHint } from "@/lib/session"
import { totpSecret } from "@/lib/totp"

export const metadata: Metadata = {
  title: "Connexion",
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center px-4 py-16">
          <p className="text-sm text-muted-foreground">Ouverture de la connexion…</p>
        </div>
      }
    >
      <LoginScreen />
    </Suspense>
  )
}

async function LoginScreen() {
  if (await isAdmin()) redirect("/admin")

  return (
    <div className="grid flex-1 lg:grid-cols-2">
      <section className="hidden flex-col justify-between bg-primary px-10 py-12 text-primary-foreground lg:flex">
        <p className="font-heading text-3xl tracking-[0.12em]">AGS</p>
        <div className="max-w-md">
          <p className="text-xs tracking-[0.18em] text-brass uppercase">Espace interne</p>
          <p className="mt-4 font-sans text-4xl leading-tight font-semibold">
            Les textes et les photos du site se publient ici.
          </p>
        </div>
      </section>
      <section className="flex items-center justify-center px-4 py-16">
        <LoginForm
          demoPassword={showsDevPasswordHint() ? DEV_ADMIN_PASSWORD : null}
          totpEnabled={Boolean(totpSecret())}
        />
      </section>
    </div>
  )
}
