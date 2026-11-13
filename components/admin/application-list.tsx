"use client"

import { useActionState, useState } from "react"
import { AttachmentLink } from "@/components/admin/attachment-link"
import { FormNotice } from "@/components/form-notice"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { removeApplication } from "@/lib/actions"
import { formatDate } from "@/lib/format"
import type { Application } from "@/lib/schema"
import { cn } from "@/lib/utils"

type Filter = "toutes" | "spontanee" | "offre"

const FILTERS: { id: Filter; label: string }[] = [
  { id: "toutes", label: "Toutes" },
  { id: "spontanee", label: "Spontanées" },
  { id: "offre", label: "Sur une offre" },
]

const ROLE_LABELS = { cv: "CV", lettre: "Lettre de motivation" } as const

function ApplicationCard({ application }: { application: Application }) {
  const [state, action, pending] = useActionState(removeApplication, null)
  const rows = [
    ["Téléphone", application.phone],
    ["Pays", application.country],
    ["Spécialité", application.trade],
    ["Disponibilité", application.availability],
    ["Expérience", application.experienceYears],
  ].filter((row): row is [string, string] => Boolean(row[1]))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex flex-wrap items-center gap-2">
          {application.firstName} {application.lastName}
          <Badge variant={application.kind === "offre" ? "default" : "secondary"}>
            {application.kind === "offre" ? "Offre" : "Spontanée"}
          </Badge>
          <Badge variant="secondary">{formatDate(application.createdAt)}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {application.kind === "offre" && application.offerTitle ? (
          <p className="text-sm font-medium">Poste visé : {application.offerTitle}</p>
        ) : null}
        <p className="text-sm text-muted-foreground">
          <a className="underline-offset-4 hover:underline" href={`mailto:${application.email}`}>
            {application.email}
          </a>
        </p>
        <dl className="grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[12rem_1fr]">
          {rows.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-muted-foreground">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {application.message ? (
          <p className="text-sm leading-6 whitespace-pre-line">{application.message}</p>
        ) : null}
        <div className="grid gap-2">
          {application.files.length > 0 ? (
            application.files.map((file) => (
              <AttachmentLink
                key={file.id}
                space="candidatures"
                recordId={application.id}
                attachment={file}
                label={ROLE_LABELS[file.role]}
              />
            ))
          ) : (
            <p className="text-sm text-muted-foreground">Aucune pièce jointe.</p>
          )}
        </div>
        <p className="text-xs text-muted-foreground">
          Consentement accepté le {formatDate(application.consent.at)} (texte {application.consent.version}).
        </p>
        <form
          action={action}
          onSubmit={(event) => {
            if (!window.confirm("Supprimer cette candidature et ses pièces jointes ?")) event.preventDefault()
          }}
        >
          <input type="hidden" name="id" value={application.id} />
          <FormNotice state={state} />
          <Button type="submit" variant="destructive" disabled={pending} className="mt-3">
            {pending ? "Suppression…" : "Supprimer"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

export function ApplicationList({ applications }: { applications: Application[] }) {
  const [filter, setFilter] = useState<Filter>("toutes")
  const visible =
    filter === "toutes" ? applications : applications.filter((item) => item.kind === filter)

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer les candidatures">
        {FILTERS.map((item) => {
          const count =
            item.id === "toutes"
              ? applications.length
              : applications.filter((application) => application.kind === item.id).length
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={cn(
                "rounded-full border border-border px-3 py-1.5 text-sm",
                filter === item.id ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted",
              )}
            >
              {item.label} ({count})
            </button>
          )
        })}
      </div>
      {visible.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border px-4 py-8 text-sm text-muted-foreground">
          Aucune candidature pour le moment. Celles envoyées depuis la page Carrières apparaîtront ici.
        </p>
      ) : (
        visible.map((application) => (
          <ApplicationCard key={application.id} application={application} />
        ))
      )}
    </div>
  )
}
