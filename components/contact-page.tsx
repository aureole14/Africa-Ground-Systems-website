import { Container } from "@/components/container"
import { ContactForm } from "@/components/contact-form"
import { getSiteContent } from "@/lib/store"

export async function ContactPage() {
  const { company } = await getSiteContent()
  const hasDetails = Boolean(company.email || company.phone || company.address)

  return (
    <article>
      <section className="border-b border-border py-16 sm:py-24">
        <Container className="max-w-3xl">
          <p className="text-xs tracking-[0.18em] text-brass uppercase">Contact</p>
          <h1 className="mt-4 font-heading text-4xl leading-tight sm:text-6xl">
            Écrire à {company.name}
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Présentez votre demande. Le message est enregistré pour l'équipe, qui le retrouve dans
            l'espace interne.
          </p>
        </Container>
      </section>
      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <ContactForm />
          <aside className="h-fit rounded-2xl border border-border bg-card p-6">
            <h2 className="font-sans text-2xl font-semibold">Coordonnées</h2>
            {hasDetails ? (
              <ul className="mt-4 grid gap-3 text-sm leading-6">
                {company.email ? (
                  <li>
                    <a className="underline-offset-4 hover:underline" href={`mailto:${company.email}`}>
                      {company.email}
                    </a>
                  </li>
                ) : null}
                {company.phone ? (
                  <li>
                    <a
                      className="underline-offset-4 hover:underline"
                      href={`tel:${company.phone.replace(/\s/g, "")}`}
                    >
                      {company.phone}
                    </a>
                  </li>
                ) : null}
                {company.address ? <li>{company.address}</li> : null}
              </ul>
            ) : (
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                L'adresse, le téléphone et l'e-mail public seront affichés ici dès qu'ils sont
                renseignés.
              </p>
            )}
          </aside>
        </Container>
      </section>
    </article>
  )
}
