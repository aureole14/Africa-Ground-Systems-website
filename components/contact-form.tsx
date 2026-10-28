"use client"

import { useActionState } from "react"
import { FormNotice } from "@/components/form-notice"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { submitContact } from "@/lib/actions"

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, null)
  const sent = state?.status === "success"

  if (sent) {
    return <FormNotice state={state} />
  }

  return (
    <form action={action} className="relative grid gap-4">
      <FormNotice state={state} />
      <div className="pointer-events-none absolute h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Site</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="name">Nom</Label>
          <Input id="name" name="name" required autoComplete="name" className="h-10" maxLength={80} />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="h-10"
            maxLength={120}
          />
        </div>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="subject">Sujet</Label>
        <Input id="subject" name="subject" required className="h-10" maxLength={140} />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="body">Message</Label>
        <Textarea id="body" name="body" required className="min-h-36" maxLength={4000} />
      </div>
      <Button type="submit" disabled={pending} className="h-11 w-fit px-5">
        {pending ? "Envoi…" : "Envoyer le message"}
      </Button>
    </form>
  )
}
