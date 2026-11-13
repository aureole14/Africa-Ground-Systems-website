import Link from "next/link"

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-4 py-24">
      <p className="text-xs tracking-[0.18em] text-brass uppercase">AGS</p>
      <h1 className="mt-3 font-heading text-4xl">Cette page n'existe pas.</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Le lien est ancien ou incomplet. Depuis l'accueil, retrouvez la présentation d'AGS, ses
        expertises, ses réalisations et ses engagements.
      </p>
      <Link href="/" className="btn-primary-ags mt-6 inline-flex h-10 w-fit items-center rounded-full px-5 text-sm">
        Retour à l'accueil
      </Link>
    </div>
  )
}
