import { SiteHeader } from "@/components/site-header"
import { SiteFooterReveal } from "@/components/site/footer/site-footer-reveal"

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Aller au contenu
      </a>
      <SiteHeader />
      {/* Contenu opaque qui glisse au-dessus du footer fixe (révélation au défilement). */}
      <main
        id="contenu"
        className="relative z-20 flex-1 bg-background shadow-[0_30px_60px_-15px_rgba(0,0,0,0.35)]"
      >
        {children}
      </main>
      <div className="ags-page">
        <SiteFooterReveal />
      </div>
    </>
  )
}
