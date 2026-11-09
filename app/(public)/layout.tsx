import { Suspense } from "react"
import { FooterFallback, SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { PublicMain } from "@/components/public-main"
import { SiteCursor } from "@/components/site-cursor"

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Aller au contenu
      </a>
      <SiteCursor />
      <SiteHeader />
      <PublicMain>{children}</PublicMain>
      <Suspense fallback={<FooterFallback />}>
        <SiteFooter />
      </Suspense>
    </>
  )
}
