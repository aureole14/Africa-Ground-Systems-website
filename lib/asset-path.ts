/**
 * Préfixe un chemin de fichier de `public/` (vidéo, image, affiche…) par le
 * basePath du site. `basePath` de Next.js ne s'applique pas automatiquement aux
 * <video src>, <img src>, `poster`, ni au `src` de next/image.
 *
 * Hors GitHub Pages, NEXT_PUBLIC_BASE_PATH est vide : le chemin est renvoyé tel quel.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

export function assetPath(path: string): string {
  if (!basePath || !path.startsWith("/") || path.startsWith("//")) return path
  if (path === basePath || path.startsWith(`${basePath}/`)) return path
  return `${basePath}${path}`
}
