"use client"

import { useSearchParams } from "next/navigation"
import { ContactView } from "@/components/site/pages/contact-view"

/** Lit ?projet= et pré-remplit le formulaire (« projet similaire à … »). */
export function ContactViewWithQuery() {
  const projet = useSearchParams().get("projet")?.slice(0, 200) ?? ""
  return <ContactView key={projet} prefilledProjectTitle={projet || undefined} />
}
