"use client"

import Link from "next/link"
import { useActionState } from "react"
import { FormNotice } from "@/components/form-notice"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { login } from "@/lib/actions"

export function LoginForm({
  demoPassword,
  totpEnabled = false,
}: {
  demoPassword: string | null
  totpEnabled?: boolean
}) {
  const [state, action, pending] = useActionState(login, null)

  return (
    <form action={action} className="grid w-full max-w-sm gap-4">
      <div>
        <p className="text-xs tracking-[0.18em] text-brass uppercase">AGS</p>
        <h1 className="mt-3 font-heading text-4xl">Connexion</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Cet espace sert à publier les textes, les domaines et les photos du site.
        </p>
      </div>
      {demoPassword ? (
        <p className="rounded-lg border border-brass/40 bg-accent px-3 py-2 text-sm leading-6">
          Mot de passe local de démonstration : {demoPassword}. Définissez ADMIN_PASSWORD
          avant toute mise en ligne.
        </p>
      ) : null}
      <FormNotice state={state} />
      <div className="grid gap-1.5">
        <Label htmlFor="password">Mot de passe</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="h-10"
        />
      </div>
      {totpEnabled ? (
        <div className="grid gap-1.5">
          <Label htmlFor="code">Code de l’application d’authentification</Label>
          <Input
            id="code"
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            required
            className="h-10 tracking-[0.3em]"
          />
        </div>
      ) : null}
      <Button type="submit" disabled={pending} className="h-11">
        {pending ? "Connexion…" : "Entrer"}
      </Button>
      <Link href="/" className="text-sm text-muted-foreground underline-offset-4 hover:underline">
        Retour au site
      </Link>
    </form>
  )
}
