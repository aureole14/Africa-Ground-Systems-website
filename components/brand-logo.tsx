import { assetPath } from "@/lib/asset-path"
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
  const light = variant === "light"
  const desktopSrc = light
    ? "/brand/logo-ags-desktop-light.png"
    : "/brand/logo-ags-desktop.png"
  const mobileSrc = light
    ? "/brand/logo-ags-mobile-light.png"
    : "/brand/logo-ags-mobile.png"

  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label="AGS — Africa Ground Systems, accueil"
    >
      {/* Petit écran : Fichier 9 */}
      <Image
        src={assetPath(mobileSrc)}
        alt="AGS — Africa Ground Systems"
        width={153}
        height={153}
        className={cn(
          "h-auto w-auto object-contain object-left md:hidden",
          compact ? "h-11 w-11" : "h-12 w-12",
        )}
        priority
      />
      {/* Grand écran : Fichier 10 */}
      <Image
        src={assetPath(desktopSrc)}
        alt="AGS — Africa Ground Systems"
        width={413}
        height={107}
        className={cn(
          "hidden h-auto w-auto object-contain object-left md:block",
          compact
            ? "h-11 max-w-[13rem] lg:h-12 lg:max-w-[15rem]"
            : "h-12 max-w-[15rem] lg:h-14 lg:max-w-[17rem]",
        )}
        priority
      />
    </Link>
  )
}
