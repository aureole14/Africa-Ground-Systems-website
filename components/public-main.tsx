"use client"

import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export function PublicMain({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const onHome = pathname === "/"

  return (
    <main
      id="contenu"
      className={cn("flex-1", !onHome && "pt-[5.25rem] lg:pt-[5.75rem]")}
    >
      {children}
    </main>
  )
}
