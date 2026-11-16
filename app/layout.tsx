import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"

const acumin = localFont({
  src: [
    {
      path: "../public/fonts/acumin/AcuminPro-Thin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/fonts/acumin/AcuminPro-ExtraLight.otf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../public/fonts/acumin/AcuminPro-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/acumin/AcuminPro-Book.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/acumin/AcuminPro-BookItalic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/acumin/AcuminPro-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/acumin/AcuminPro-Semibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/acumin/AcuminPro-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/acumin/AcuminPro-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../public/fonts/acumin/AcuminPro-Black.otf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-acumin",
  display: "swap",
})

const zocker = localFont({
  src: [
    {
      path: "../public/fonts/zocker.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-zocker",
  display: "swap",
})

// Caveat (police manuscrite de l'accueil), hébergée dans le projet : la
// compilation ne dépend plus de Google Fonts. Fichier variable (graisses
// 500 à 700), sous-ensemble latin, licence SIL OFL (public/fonts/caveat/OFL.txt).
const script = localFont({
  src: [
    {
      path: "../public/fonts/caveat/Caveat-latin-variable.woff2",
      weight: "500 700",
      style: "normal",
    },
  ],
  variable: "--font-script",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "AGS — Africa Ground Systems",
    template: "%s — AGS",
  },
  description:
    "Façonner les sols, valoriser les espaces. AGS accompagne vos projets sportifs, paysagers, environnementaux et agricoles.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${acumin.variable} ${zocker.variable} ${script.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  )
}
