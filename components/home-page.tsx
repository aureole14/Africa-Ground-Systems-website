import Image from "next/image"
import Link from "next/link"
import { Container } from "@/components/container"
import { Paragraphs } from "@/components/paragraphs"
import { buttonVariants } from "@/components/ui/button"
import { getSiteContent } from "@/lib/store"
import { cn } from "@/lib/utils"

export async function HomePage() {
  const content = await getSiteContent()
  const { company, expertises, values, photos } = content
  const preview = photos.slice(0, 3)

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "linear-gradient(to bottom, black, transparent 82%)",
          }}
        />
        <Container className="relative grid gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.8fr)] lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-brass uppercase">
              {company.name}
            </p>
            <h1 className="mt-4 max-w-3xl font-heading text-4xl leading-[1.05] text-balance sm:text-6xl">
              {company.tagline}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              {company.summary}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/entreprise"
                className={buttonVariants({
                  size: "lg",
                  className: "h-11 px-5",
                })}
              >
                L'entreprise
              </Link>
              <Link
                href="/expertises"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "h-11 px-5",
                })}
              >
                Domaines d'expertise
              </Link>
            </div>
          </div>
          <aside className="rounded-2xl bg-primary p-6 text-primary-foreground shadow-sm sm:p-8">
            <p className="text-xs tracking-[0.18em] text-brass uppercase">Mission</p>
            <p className="mt-4 font-heading text-2xl leading-snug">{company.mission}</p>
            <p className="mt-8 text-sm text-primary-foreground/75">
              {String(expertises.length).padStart(2, "0")} domaines publiés
            </p>
          </aside>
        </Container>
      </section>

      <section aria-labelledby="expertises-titre" className="py-16 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs tracking-[0.18em] text-brass uppercase">Savoir-faire</p>
              <h2 id="expertises-titre" className="mt-3 font-heading text-3xl sm:text-4xl">
                Domaines d'expertise
              </h2>
            </div>
            <Link href="/expertises" className="text-sm text-primary underline-offset-4 hover:underline">
              Voir le détail
            </Link>
          </div>
          {expertises.length === 0 ? (
            <p className="mt-8 rounded-2xl border border-dashed border-border px-6 py-10 text-sm text-muted-foreground">
              Les domaines d'expertise apparaîtront ici dès qu'ils seront publiés.
            </p>
          ) : (
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {expertises.map((item, index) => (
                <li key={item.id}>
                  <Link
                    href={`/expertises#${item.id}`}
                    className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brass/60"
                  >
                    <span className="font-heading text-sm text-brass">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-6 font-heading text-2xl">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.summary}</p>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </Container>
      </section>

      <section aria-labelledby="entreprise-titre" className="border-y border-border bg-card py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)]">
          <div>
            <p className="text-xs tracking-[0.18em] text-brass uppercase">L'entreprise</p>
            <h2 id="entreprise-titre" className="mt-3 font-heading text-3xl sm:text-4xl">
              {company.name}, en quelques mots
            </h2>
            <div className="mt-6">
              <Paragraphs text={company.about} />
            </div>
            <Link
              href="/entreprise"
              className={cn(buttonVariants({ variant: "outline", className: "mt-8" }))}
            >
              Lire la présentation
            </Link>
          </div>
          <ul className="grid gap-4 content-start">
            {values.map((value) => (
              <li key={value.id} className="rounded-2xl border border-border p-5">
                <h3 className="font-heading text-xl">{value.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{value.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="galerie-titre" className="py-16 sm:py-24">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.18em] text-brass uppercase">Visuels</p>
              <h2 id="galerie-titre" className="mt-3 font-heading text-3xl sm:text-4xl">
                Galerie
              </h2>
            </div>
            <Link href="/galerie" className="text-sm text-primary underline-offset-4 hover:underline">
              Toute la galerie
            </Link>
          </div>
          {preview.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
              <p className="font-heading text-2xl">Galerie en préparation</p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                Les photos de {company.name} seront publiées ici, avec une légende pour chacune.
              </p>
            </div>
          ) : (
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {preview.map((photo) => (
                <li key={photo.id}>
                  <Link href="/galerie" className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                      <Image
                        src={`/uploads/${photo.file}`}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 640px) 33vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    {photo.caption ? (
                      <p className="mt-3 text-sm text-muted-foreground">{photo.caption}</p>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>

      <section aria-labelledby="contact-titre" className="pb-16 sm:pb-24">
        <Container>
          <div className="rounded-3xl bg-ink px-6 py-12 text-primary-foreground sm:px-10">
            <p className="text-xs tracking-[0.18em] text-brass uppercase">Échange</p>
            <h2 id="contact-titre" className="mt-3 max-w-2xl font-heading text-3xl sm:text-4xl">
              Un projet, une question, une collaboration.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-primary-foreground/80">
              Écrivez à {company.name}. L'équipe lit chaque message.
            </p>
            <Link
              href="/contact"
              className={buttonVariants({
                variant: "secondary",
                size: "lg",
                className: "mt-8 h-11 px-5",
              })}
            >
              Écrire à {company.name}
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
