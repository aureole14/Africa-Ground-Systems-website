import type { Metadata } from "next"
import { Suspense } from "react"
import { EntreprisePage } from "@/components/entreprise-page"
import { PageFallback } from "@/components/page-fallback"

export const metadata: Metadata = {
  title: "L'entreprise",
  description: "Présentation d'AGS, sa mission, sa vision et ses valeurs.",
}

export default function Page() {
  return (
    <Suspense fallback={<PageFallback />}>
      <EntreprisePage />
    </Suspense>
  )
}
