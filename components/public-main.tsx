"use client"

import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export function PublicMain({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const onHome = pathname === "/"

  return (
    <main
      id="contenu"
      className={cn(
        // Contenu opaque qui glisse au-dessus du footer fixe (révélation au défilement).
        "relative z-20 flex-1 bg-background shadow-[0_30px_60px_-15px_rgba(0,0,0,0.35)]",
        // Header fixe : les pages intérieures commencent sous sa hauteur.
        !onHome && "pt-[5.25rem] lg:pt-[5.75rem]",
      )}
    >
      {children}
    </main>
  )
}
