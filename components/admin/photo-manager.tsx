"use client"

import Image from "next/image"
import { useActionState, useEffect, useRef } from "react"
import { FormNotice } from "@/components/form-notice"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { savePhoto } from "@/lib/actions"
import type { Photo } from "@/lib/schema"

function PhotoCard({ photo, index, total }: { photo: Photo; index: number; total: number }) {
  const [state, action, pending] = useActionState(savePhoto, null)
  const [moveState, moveAction, movePending] = useActionState(savePhoto, null)
  const [deleteState, deleteAction, deletePending] = useActionState(savePhoto, null)

  return (
    <Card>
      <CardContent className="grid gap-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted sm:aspect-square">
          <Image
            src={`/uploads/${photo.file}`}
            alt={photo.alt}
            fill
            sizes="8rem"
            className="object-cover"
          />
        </div>
        <div className="grid gap-3">
          <form action={action} className="grid gap-3">
            <input type="hidden" name="intent" value="update" />
            <input type="hidden" name="id" value={photo.id} />
            <FormNotice state={state} />
            <div className="grid gap-1.5">
              <Label htmlFor={`alt-${photo.id}`}>Texte alternatif</Label>
              <Input id={`alt-${photo.id}`} name="alt" required defaultValue={photo.alt} className="h-10" maxLength={180} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor={`caption-${photo.id}`}>Légende</Label>
              <Textarea id={`caption-${photo.id}`} name="caption" defaultValue={photo.caption} maxLength={240} />
            </div>
            <Button type="submit" disabled={pending} className="w-fit">
              {pending ? "Publication…" : "Publier la légende"}
            </Button>
          </form>
          <div className="flex flex-wrap gap-2">
            <form action={moveAction}>
              <input type="hidden" name="intent" value="move" />
              <input type="hidden" name="id" value={photo.id} />
              <input type="hidden" name="direction" value="up" />
              <Button type="submit" variant="outline" disabled={index === 0 || movePending}>
                Monter
              </Button>
            </form>
            <form action={moveAction}>
              <input type="hidden" name="intent" value="move" />
              <input type="hidden" name="id" value={photo.id} />
              <input type="hidden" name="direction" value="down" />
              <Button type="submit" variant="outline" disabled={index === total - 1 || movePending}>
                Descendre
              </Button>
            </form>
            <form
              action={deleteAction}
              onSubmit={(event) => {
                if (!window.confirm("Retirer cette photo du site ?")) event.preventDefault()
              }}
            >
              <input type="hidden" name="intent" value="delete" />
              <input type="hidden" name="id" value={photo.id} />
              <Button type="submit" variant="destructive" disabled={deletePending}>
                Retirer
              </Button>
            </form>
          </div>
          <FormNotice state={moveState} />
          <FormNotice state={deleteState} />
        </div>
      </CardContent>
    </Card>
  )
}

export function PhotoManager({ photos }: { photos: Photo[] }) {
  const [state, action, pending] = useActionState(savePhoto, null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state?.status === "success") formRef.current?.reset()
  }, [state])

  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Ajouter une photo</CardTitle>
        </CardHeader>
        <CardContent>
          <form ref={formRef} action={action} className="grid gap-3">
            <input type="hidden" name="intent" value="upload" />
            <FormNotice state={state} />
            <div className="grid gap-1.5">
              <Label htmlFor="file">Fichier</Label>
              <Input
                id="file"
                name="file"
                type="file"
                required
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="h-10"
              />
              <p className="text-xs text-muted-foreground">JPEG, PNG, WebP ou GIF. 5 Mo maximum.</p>
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="new-alt">Texte alternatif</Label>
              <Input id="new-alt" name="alt" required className="h-10" maxLength={180} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="new-caption">Légende</Label>
              <Textarea id="new-caption" name="caption" maxLength={240} />
            </div>
            <Button type="submit" disabled={pending} className="w-fit">
              {pending ? "Envoi…" : "Publier la photo"}
            </Button>
          </form>
        </CardContent>
      </Card>
      {photos.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border px-4 py-8 text-sm text-muted-foreground">
          Aucune photo publiée. La galerie du site affiche un message d'attente.
        </p>
      ) : (
        photos.map((photo, index) => (
          <PhotoCard key={photo.id} photo={photo} index={index} total={photos.length} />
        ))
      )}
    </div>
  )
}
