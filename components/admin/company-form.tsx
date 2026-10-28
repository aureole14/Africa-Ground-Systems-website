"use client"

import { useActionState } from "react"
import { FormNotice } from "@/components/form-notice"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { saveCompany } from "@/lib/actions"
import type { Company } from "@/lib/schema"

function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string
  label: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  )
}

export function CompanyForm({ company }: { company: Company }) {
  const [state, action, pending] = useActionState(saveCompany, null)

  return (
    <form action={action} className="grid gap-4">
      <FormNotice state={state} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Nom">
          <Input id="name" name="name" required defaultValue={company.name} className="h-10" maxLength={80} />
        </Field>
        <Field id="tagline" label="Signature" hint="La grande phrase de l'accueil.">
          <Input
            id="tagline"
            name="tagline"
            required
            defaultValue={company.tagline}
            className="h-10"
            maxLength={160}
          />
        </Field>
      </div>
      <Field id="summary" label="Résumé">
        <Textarea id="summary" name="summary" required defaultValue={company.summary} maxLength={600} />
      </Field>
      <Field id="about" label="Présentation" hint="Séparez les paragraphes par une ligne vide.">
        <Textarea
          id="about"
          name="about"
          required
          defaultValue={company.about}
          className="min-h-40"
          maxLength={4000}
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="mission" label="Mission">
          <Textarea id="mission" name="mission" required defaultValue={company.mission} maxLength={800} />
        </Field>
        <Field id="vision" label="Vision">
          <Textarea id="vision" name="vision" required defaultValue={company.vision} maxLength={800} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field id="email" label="E-mail public" hint="Laissez vide pour le masquer.">
          <Input
            id="email"
            name="email"
            type="email"
            defaultValue={company.email}
            className="h-10"
            maxLength={120}
          />
        </Field>
        <Field id="phone" label="Téléphone">
          <Input id="phone" name="phone" defaultValue={company.phone} className="h-10" maxLength={40} />
        </Field>
        <Field id="address" label="Adresse">
          <Input
            id="address"
            name="address"
            defaultValue={company.address}
            className="h-10"
            maxLength={200}
          />
        </Field>
      </div>
      <Button type="submit" disabled={pending} className="h-11 w-fit px-5">
        {pending ? "Publication…" : "Publier la présentation"}
      </Button>
    </form>
  )
}
