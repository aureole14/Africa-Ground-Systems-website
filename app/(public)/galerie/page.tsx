import type { Metadata } from "next"
import { Suspense } from "react"
import { GaleriePage } from "@/components/galerie-page"
import { PageFallback } from "@/components/page-fallback"

export const metadata: Metadata = {
  title: "Galerie",
  description: "Photos publiées par AGS.",
}

export default function Page() {
  return (
    <Suspense fallback={<PageFallback />}>
      <GaleriePage />
    </Suspense>
  )
}
