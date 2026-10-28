import { Suspense } from "react"
import { AdminStudio } from "@/components/admin/admin-studio"
import { Container } from "@/components/container"
import { PageFallback } from "@/components/page-fallback"
import { requireAdmin } from "@/lib/guard"
import { getMessages, getSiteContent } from "@/lib/store"

export default function Page() {
  return (
    <Suspense fallback={<PageFallback />}>
      <AdminPage />
    </Suspense>
  )
}

async function AdminPage() {
  await requireAdmin()
  const [content, messages] = await Promise.all([getSiteContent(), getMessages()])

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
      <AdminStudio content={content} messages={messages} />
    </Container>
  )
}
