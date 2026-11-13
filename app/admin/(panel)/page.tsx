import { Suspense } from "react"
import { AdminStudio } from "@/components/admin/admin-studio"
import { Container } from "@/components/container"
import { PageFallback } from "@/components/page-fallback"
import { requireAdmin } from "@/lib/guard"
import { privacyConfig } from "@/lib/privacy-config"
import { storageStatus } from "@/lib/private-files"
import { getApplications, getMessages, getSiteContent } from "@/lib/store"
import { ANTIVIRUS_ENABLED } from "@/lib/uploads"

export default function Page() {
  return (
    <Suspense fallback={<PageFallback />}>
      <AdminPage />
    </Suspense>
  )
}

async function AdminPage() {
  await requireAdmin()
  const [content, messages, applications] = await Promise.all([
    getSiteContent(),
    getMessages(),
    getApplications(),
  ])
  const storage = storageStatus()
  const pending = [
    !storage.productionReady ? storage.note : null,
    !ANTIVIRUS_ENABLED
      ? "Les pièces jointes ne sont pas analysées par un antivirus : n'ouvrez que les fichiers attendus, avec des logiciels à jour."
      : null,
    !privacyConfig.validatedByAGS
      ? "Candidatures : la durée de conservation et la mention d'information sur les données personnelles doivent être validées par AGS (lib/privacy-config.ts)."
      : null,
  ].filter((item): item is string => Boolean(item))

  return (
    <Container className="py-8 sm:py-10">
      <div className="mb-6 max-w-3xl">
        <h1 className="font-heading text-3xl">Publier le site</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Les changements sont écrits dans les fichiers du projet. Pour que votre
          collaboratrice les voie, commitez-les sur une branche, puis ouvrez une pull
          request. Le site public se met à jour après la fusion.
        </p>
      </div>
      {pending.length > 0 ? (
        <div
          role="note"
          className="mb-6 max-w-3xl rounded-xl border border-amber-500/40 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900"
        >
          <p className="font-semibold">À régler avant la mise en production</p>
          <ul className="mt-1 list-disc pl-5">
            {pending.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <AdminStudio content={content} messages={messages} applications={applications} />
    </Container>
  )
}
