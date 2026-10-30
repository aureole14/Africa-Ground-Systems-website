import { Container } from "@/components/container"
import { Paragraphs } from "@/components/paragraphs"
import { getSiteContent } from "@/lib/store"

export async function ExpertisesPage() {
  const { company, expertises } = await getSiteContent()

  return (
    <article>
      <section className="border-b border-border py-16 sm:py-24">
        <Container className="max-w-3xl">
          <p className="text-xs tracking-[0.18em] text-brass uppercase">Savoir-faire</p>
          <h1 className="mt-4 font-heading text-4xl leading-tight sm:text-6xl">
            Domaines d'expertise
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {company.name} intervient là où ces domaines se croisent. Chaque fiche décrit un
            savoir-faire, son cadre et ce qu'il produit.
          </p>
        </Container>
      </section>
      <section className="py-16 sm:py-20">
        <Container>
          {expertises.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-border px-6 py-12 text-sm text-muted-foreground">
              Aucun domaine n'est publié pour le moment.
            </p>
          ) : (
            <ol className="grid gap-12">
              {expertises.map((item, index) => (
                <li
                  key={item.id}
                  id={item.id}
                  className="scroll-mt-24 grid gap-4 border-t border-border pt-8 md:grid-cols-[8rem_minmax(0,1fr)]"
                >
                  <p className="font-sans text-3xl font-semibold text-brass">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div>
                    <h2 className="font-sans text-3xl font-semibold">{item.title}</h2>
                    <p className="mt-4 text-lg leading-8 text-foreground/85">{item.summary}</p>
                    {item.details ? (
                      <div className="mt-4">
                        <Paragraphs text={item.details} />
                      </div>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </Container>
      </section>
    </article>
  )
}
