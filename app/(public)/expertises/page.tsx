import type { Metadata } from "next"
import { Suspense } from "react"
import { ExpertisesPage } from "@/components/expertises-page"
import { PageFallback } from "@/components/page-fallback"

export const metadata: Metadata = {
  title: "Expertises",
  description: "Les domaines d'expertise publiés par AGS.",
}

export default function Page() {
  return (
    <Suspense fallback={<PageFallback />}>
      <ExpertisesPage />
    </Suspense>
  )
}
