import type { Metadata } from "next"
import { Suspense } from "react"
import { HomePage } from "@/components/home-page"
import { PageFallback } from "@/components/page-fallback"

export const metadata: Metadata = {
  title: { absolute: "AGS" },
  description:
    "Vitrine d'AGS : l'entreprise, ses domaines d'expertise et une sélection de visuels.",
}

export default function Page() {
  return (
    <Suspense fallback={<PageFallback />}>
      <HomePage />
    </Suspense>
  )
}
