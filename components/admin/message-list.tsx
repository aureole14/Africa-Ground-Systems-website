"use client"

import { useActionState } from "react"
import { FormNotice } from "@/components/form-notice"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { removeMessage } from "@/lib/actions"
import { formatDate } from "@/lib/format"
import type { ContactMessage } from "@/lib/schema"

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
        </p>
        <p className="text-sm leading-6 whitespace-pre-line">{message.body}</p>
        <form
          action={action}
          onSubmit={(event) => {
            if (!window.confirm("Retirer ce message ?")) event.preventDefault()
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
