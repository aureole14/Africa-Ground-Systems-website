"use client"

import { useActionState, useEffect, useRef } from "react"
import { FormNotice } from "@/components/form-notice"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { saveEntry } from "@/lib/actions"
import type { Expertise, CompanyValue } from "@/lib/schema"

type Kind = "expertise" | "value"

function IntentForm({
  kind,
  id,
  intent,
  direction,
  label,
  variant = "outline",
  confirmMessage,
  disabled = false,
}: {
  kind: Kind
  id: string
  intent: "delete" | "move"
  direction?: "up" | "down"
  label: string
  variant?: "outline" | "destructive" | "ghost"
  confirmMessage?: string
  disabled?: boolean
}) {
  const [state, action, pending] = useActionState(saveEntry, null)

  return (
    <form
      action={action}
      className="grid gap-2"
      onSubmit={(event) => {
        if (confirmMessage && !window.confirm(confirmMessage)) event.preventDefault()
      }}
    >
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="intent" value={intent} />
      <input type="hidden" name="id" value={id} />
      {direction ? <input type="hidden" name="direction" value={direction} /> : null}
      <FormNotice state={state} />
      <Button type="submit" variant={variant} disabled={disabled || pending}>
        {pending ? "…" : label}
      </Button>
    </form>
  )
}

function ExpertiseCard({
  item,
  index,
  total,
}: {
  item: Expertise
  index: number
  total: number
}) {
  const [state, action, pending] = useActionState(saveEntry, null)

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {String(index + 1).padStart(2, "0")} — {item.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <form action={action} className="grid gap-3">
          <input type="hidden" name="kind" value="expertise" />
          <input type="hidden" name="intent" value="save" />
          <input type="hidden" name="id" value={item.id} />
          <FormNotice state={state} />
          <div className="grid gap-1.5">
            <Label htmlFor={`title-${item.id}`}>Titre</Label>
            <Input id={`title-${item.id}`} name="title" required defaultValue={item.title} className="h-10" maxLength={80} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor={`summary-${item.id}`}>Résumé</Label>
            <Textarea id={`summary-${item.id}`} name="summary" required defaultValue={item.summary} maxLength={280} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor={`details-${item.id}`}>Détail</Label>
            <Textarea id={`details-${item.id}`} name="details" defaultValue={item.details} maxLength={2000} />
          </div>
          <Button type="submit" disabled={pending} className="w-fit">
            {pending ? "Publication…" : "Publier ce domaine"}
          </Button>
        </form>
        <div className="flex flex-wrap gap-2">
          <IntentForm kind="expertise" id={item.id} intent="move" direction="up" label="Monter" disabled={index === 0} />
          <IntentForm
            kind="expertise"
            id={item.id}
            intent="move"
            direction="down"
            label="Descendre"
            disabled={index === total - 1}
          />
          <IntentForm
            kind="expertise"
            id={item.id}
            intent="delete"
            label="Retirer"
            variant="destructive"
            confirmMessage={`Retirer le domaine « ${item.title} » ?`}
          />
        </div>
      </CardContent>
    </Card>
  )
}

function ValueCard({
  item,
  index,
  total,
}: {
  item: CompanyValue
  index: number
  total: number
}) {
  const [state, action, pending] = useActionState(saveEntry, null)

  return (
    <Card>
      <CardHeader>
        <CardTitle>{item.title}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <form action={action} className="grid gap-3">
          <input type="hidden" name="kind" value="value" />
          <input type="hidden" name="intent" value="save" />
          <input type="hidden" name="id" value={item.id} />
          <FormNotice state={state} />
          <div className="grid gap-1.5">
            <Label htmlFor={`value-title-${item.id}`}>Titre</Label>
            <Input
              id={`value-title-${item.id}`}
              name="title"
              required
              defaultValue={item.title}
              className="h-10"
              maxLength={80}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor={`value-description-${item.id}`}>Description</Label>
            <Textarea
              id={`value-description-${item.id}`}
              name="description"
              required
              defaultValue={item.description}
              maxLength={400}
            />
          </div>
          <Button type="submit" disabled={pending} className="w-fit">
            {pending ? "Publication…" : "Publier cette valeur"}
          </Button>
        </form>
        <div className="flex flex-wrap gap-2">
          <IntentForm kind="value" id={item.id} intent="move" direction="up" label="Monter" disabled={index === 0} />
          <IntentForm
            kind="value"
            id={item.id}
            intent="move"
            direction="down"
            label="Descendre"
            disabled={index === total - 1}
          />
          <IntentForm
            kind="value"
            id={item.id}
            intent="delete"
            label="Retirer"
            variant="destructive"
            confirmMessage={`Retirer la valeur « ${item.title} » ?`}
          />
        </div>
      </CardContent>
    </Card>
  )
}

function AddForm({ kind }: { kind: Kind }) {
  const [state, action, pending] = useActionState(saveEntry, null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state?.status === "success") formRef.current?.reset()
  }, [state])

  return (
    <Card>
      <CardHeader>
        <CardTitle>{kind === "expertise" ? "Nouveau domaine" : "Nouvelle valeur"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={action} className="grid gap-3">
          <input type="hidden" name="kind" value={kind} />
          <input type="hidden" name="intent" value="add" />
          <FormNotice state={state} />
          <div className="grid gap-1.5">
            <Label htmlFor={`${kind}-new-title`}>Titre</Label>
            <Input id={`${kind}-new-title`} name="title" required className="h-10" maxLength={80} />
          </div>
          {kind === "expertise" ? (
            <>
              <div className="grid gap-1.5">
                <Label htmlFor="expertise-new-summary">Résumé</Label>
                <Textarea id="expertise-new-summary" name="summary" required maxLength={280} />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="expertise-new-details">Détail</Label>
                <Textarea id="expertise-new-details" name="details" maxLength={2000} />
              </div>
            </>
          ) : (
            <div className="grid gap-1.5">
              <Label htmlFor="value-new-description">Description</Label>
              <Textarea id="value-new-description" name="description" required maxLength={400} />
            </div>
          )}
          <Button type="submit" disabled={pending} className="w-fit">
            {pending ? "Ajout…" : "Ajouter"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

export function CollectionEditor({
  kind,
  expertises,
  values,
}: {
  kind: Kind
  expertises: Expertise[]
  values: CompanyValue[]
}) {
  if (kind === "expertise") {
    return (
      <div className="grid gap-4">
        {expertises.length === 0 ? (
          <p className="text-sm text-muted-foreground">Aucun domaine publié. La page Expertises l'indiquera.</p>
        ) : (
          expertises.map((item, index) => (
            <ExpertiseCard key={item.id} item={item} index={index} total={expertises.length} />
          ))
        )}
        <AddForm kind="expertise" />
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      {values.length === 0 ? (
        <p className="text-sm text-muted-foreground">Aucune valeur publiée.</p>
      ) : (
        values.map((item, index) => (
          <ValueCard key={item.id} item={item} index={index} total={values.length} />
        ))
      )}
      <AddForm kind="value" />
    </div>
  )
}
