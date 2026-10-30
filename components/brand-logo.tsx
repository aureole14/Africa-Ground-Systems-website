import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"

export function BrandLogo({
  className,
  compact = false,
  variant = "default",
}: {
  className?: string
  compact?: boolean
  variant?: "default" | "light"
}) {
  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label="AGS — Africa Ground System, accueil"
    >
      <Image
        src={
          variant === "light"
            ? "/brand/logo-ags-header-white.png"
            : "/brand/logo-ags-header.png"
        }
        alt="AGS — Africa Ground System — Sols · Espaces · Avenir"
        width={compact ? 200 : 280}
        height={compact ? 92 : 129}
        className={cn(
          "h-auto w-auto max-w-[12rem] object-contain object-left sm:max-w-[14rem] lg:max-w-[16rem]",
          compact ? "h-12 sm:h-14 lg:h-[3.75rem]" : "h-14 sm:h-16",
        )}
        priority
      />
    </Link>
  )
}
