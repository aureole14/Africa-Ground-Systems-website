"use client"

import { useActionState } from "react"
import { AttachmentLink } from "@/components/admin/attachment-link"
import { FormNotice } from "@/components/form-notice"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { removeMessage } from "@/lib/actions"
import { formatDate } from "@/lib/format"
import type { ContactMessage } from "@/lib/schema"

/** Champs supplémentaires du formulaire Contact (absents des anciens messages). */
function MessageDetails({ message }: { message: ContactMessage }) {
  const rows = [
    ["Entreprise / organisme", message.organization],
    ["Pays", message.country],
    ["Localisation du projet", message.projectLocation],
    ["Type de projet", message.projectType],
    ["Surface estimée", message.surfaceEstimate],
  ].filter((row): row is [string, string] => Boolean(row[1]))
  if (rows.length === 0) return null
  return (
    <dl className="grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[12rem_1fr]">
      {rows.map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="text-muted-foreground">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function MessageCard({ message }: { message: ContactMessage }) {
  const [state, action, pending] = useActionState(removeMessage, null)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex flex-wrap items-center gap-2">
          {message.subject}
          <Badge variant="secondary">{formatDate(message.createdAt)}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        <p className="text-sm text-muted-foreground">
          {message.name} — {message.email}
          {message.phone ? ` — ${message.phone}` : ""}
        </p>
        <MessageDetails message={message} />
        <p className="text-sm leading-6 whitespace-pre-line">{message.body}</p>
        {message.attachment ? (
          <AttachmentLink space="messages" recordId={message.id} attachment={message.attachment} />
        ) : null}
        <form
          action={action}
          onSubmit={(event) => {
            const text = message.attachment
              ? "Retirer ce message ? Sa pièce jointe sera aussi supprimée."
              : "Retirer ce message ?"
            if (!window.confirm(text)) event.preventDefault()
          }}
        >
          <input type="hidden" name="id" value={message.id} />
          <FormNotice state={state} />
          <Button type="submit" variant="destructive" disabled={pending} className="mt-3">
            {pending ? "Retrait…" : "Retirer"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

export function MessageList({ messages }: { messages: ContactMessage[] }) {
  if (messages.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border px-4 py-8 text-sm text-muted-foreground">
        Aucun message pour le moment. Ceux envoyés depuis la page Contact apparaîtront ici.
      </p>
    )
  }

  return (
    <div className="grid gap-4">
      {messages.map((message) => (
        <MessageCard key={message.id} message={message} />
      ))}
    </div>
  )
}
