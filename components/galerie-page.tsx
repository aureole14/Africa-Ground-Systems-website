import Image from "next/image"
import { Container } from "@/components/container"
import { getSiteContent } from "@/lib/store"

export async function GaleriePage() {
  const { company, photos } = await getSiteContent()

  return (
    <article>
      <section className="border-b border-border py-16 sm:py-24">
        <Container className="max-w-3xl">
          <p className="text-xs tracking-[0.18em] text-brass uppercase">Visuels</p>
          <h1 className="mt-4 font-heading text-4xl leading-tight sm:text-6xl">Galerie</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Une sélection d'images pour montrer le travail et l'univers de {company.name}.
          </p>
        </Container>
      </section>
      <section className="py-16 sm:py-20">
        <Container>
          {photos.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
              <p className="font-sans text-3xl font-semibold">Aucune photo publiée</p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                La galerie reste vide tant qu'une image n'a pas été ajoutée dans l'espace interne.
                Chaque photo a besoin d'un texte alternatif.
              </p>
            </div>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((photo) => (
                <li key={photo.id} className="overflow-hidden rounded-2xl border border-border bg-card">
                  <div className="relative aspect-[4/3] bg-muted">
                    <Image
                      src={`/uploads/${photo.file}`}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="grid gap-1 px-4 py-4">
                    {photo.caption ? <p className="text-sm leading-6">{photo.caption}</p> : null}
                    <p className="text-xs text-muted-foreground">{photo.alt}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>
    </article>
  )
}
