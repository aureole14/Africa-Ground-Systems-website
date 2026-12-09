import path from "node:path";
import type { NextConfig } from "next";

// Mode « vitrine statique » (GitHub Pages) : STATIC_EXPORT=true.
// Hors de ce mode, la configuration serveur complète ci-dessous s'applique telle quelle.
const isStaticExport = process.env.STATIC_EXPORT === "true";
// Le site GitHub Pages d'un dépôt est servi sous /<nom-du-dépôt>.
const basePath = isStaticExport && process.env.USE_BASE_PATH === "true" ? "/Africa-Ground-Systems-website" : "";

const isProd = process.env.NODE_ENV === "production";
// CAPTCHA Turnstile (facultatif) : autorise son script et sa fenêtre s'il est configuré.
const captcha = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ? " https://challenges.cloudflare.com" : "";

// Politique de sécurité du contenu (production). Sans nonce : un nonce imposerait
// un rendu dynamique de toutes les pages (perte du pré-rendu statique). Les
// scripts et styles externes, les plugins et l'intégration du site dans un cadre
// sont interdits ; seules les ressources du site lui-même sont chargées.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${captcha}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self'",
  "font-src 'self' data:",
  `connect-src 'self'${captcha}`,
  `frame-src ${captcha ? captcha.trim() : "'none'"}`,
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  ...(isProd ? [{ key: "Content-Security-Policy", value: contentSecurityPolicy }] : []),
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

// Domaines publics supplémentaires autorisés à appeler les Server Actions
// (protection CSRF), ex. derrière un proxy : SERVER_ACTIONS_ALLOWED_ORIGINS="ags-africa.com,www.ags-africa.com"
const allowedOrigins = (process.env.SERVER_ACTIONS_ALLOWED_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const serverConfig: NextConfig = {
  // Ne pas annoncer la technologie utilisée (en-tête X-Powered-By).
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  // Anciennes adresses du site, remplacées lors de la fusion avec ags_website.
  async redirects() {
    return [
      { source: "/entreprise", destination: "/a-propos", permanent: true },
      { source: "/galerie", destination: "/realisations", permanent: true },
    ]
  },
  experimental: {
    serverActions: {
      // Pièce jointe Contact jusqu'à 25 Mo (+ marge multipart) ;
      // candidatures : 2 fichiers de 5 Mo. Photos admin : 5 Mo.
      bodySizeLimit: "26mb",
      ...(allowedOrigins.length ? { allowedOrigins } : {}),
    },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Vitrine statique : pas d'en-têtes, de redirections ni de Server Actions
// (impossibles sans serveur). Deux modules serveur utilisés par les pages
// publiques sont remplacés : les 2 actions des formulaires (lib/actions.static.ts)
// et la lecture du contenu (lib/store.static.ts, figée au build).
// L'administration est retirée du build par la CI.
const staticAlias = {
  "@/lib/actions": "./lib/actions.static.ts",
  "@/lib/store": "./lib/store.static.ts",
};

const staticConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(basePath ? { basePath } : {}),
  poweredByHeader: false,
  turbopack: {
    rules: serverConfig.turbopack?.rules,
    resolveAlias: staticAlias,
  },
  // Pour un éventuel build webpack (`next build --webpack`).
  webpack(config) {
    config.resolve.alias = {
      ...config.resolve.alias,
      ...Object.fromEntries(
        Object.entries(staticAlias).map(([from, to]) => [`${from}$`, path.resolve(process.cwd(), to)]),
      ),
    };
    return config;
  },
};

const nextConfig: NextConfig = {
  ...(isStaticExport ? staticConfig : serverConfig),
  // Préfixe des fichiers de public/ (vidéos, images) côté client : voir lib/asset-path.ts.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
