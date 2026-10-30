import { Container } from "@/components/container"
import { Paragraphs } from "@/components/paragraphs"
import { getSiteContent } from "@/lib/store"

export async function EntreprisePage() {
  const { company, values } = await getSiteContent()

  return (
    <article>
      <section className="border-b border-border py-16 sm:py-24">
        <Container className="max-w-3xl">
          <p className="text-xs tracking-[0.18em] text-brass uppercase">L'entreprise</p>
          <h1 className="mt-4 font-heading text-4xl leading-tight sm:text-6xl">{company.name}</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{company.summary}</p>
        </Container>
      </section>
      <section className="py-16 sm:py-20" aria-labelledby="histoire-titre">
        <Container className="grid gap-12 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <h2 id="histoire-titre" className="font-sans text-3xl font-semibold">
            Présentation
          </h2>
          <Paragraphs text={company.about} className="text-base leading-8 text-foreground/85" />
        </Container>
      </section>
      <section className="border-y border-border bg-card py-16 sm:py-20" aria-labelledby="cap-titre">
        <Container>
          <h2 id="cap-titre" className="font-sans text-3xl font-semibold">
            Cap
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
              <p className="text-xs tracking-[0.16em] text-brass uppercase">Mission</p>
              <p className="mt-4 font-sans text-2xl leading-snug font-medium">{company.mission}</p>
            </div>
            <div className="rounded-2xl border border-border p-6 sm:p-8">
              <p className="text-xs tracking-[0.16em] text-brass uppercase">Vision</p>
              <p className="mt-4 font-sans text-2xl leading-snug font-medium">{company.vision}</p>
            </div>
          </div>
        </Container>
      </section>
      <section className="py-16 sm:py-20" aria-labelledby="valeurs-titre">
        <Container>
          <h2 id="valeurs-titre" className="font-sans text-3xl font-semibold">
            Valeurs
          </h2>
          {values.length === 0 ? (
            <p className="mt-6 text-sm text-muted-foreground">
              Les valeurs de l'entreprise seront publiées ici.
            </p>
          ) : (
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {values.map((value, index) => (
                <li key={value.id} className="rounded-2xl border border-border p-6">
                  <span className="text-sm text-brass">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 font-sans text-2xl font-semibold">{value.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{value.description}</p>
                </li>
              ))}
            </ol>
          )}
        </Container>
      </section>
    </article>
  )
}
