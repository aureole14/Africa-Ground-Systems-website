import type { Metadata } from "next"
import { Suspense } from "react"
import { ContactPage } from "@/components/contact-page"
import { PageFallback } from "@/components/page-fallback"

export const metadata: Metadata = {
  title: "Contact",
  description: "Écrire à AGS.",
}

export default function Page() {
  return (
    <Suspense fallback={<PageFallback />}>
      <ContactPage />
    </Suspense>
  )
}
