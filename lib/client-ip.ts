/**
 * Adresse IP du visiteur, lue UNIQUEMENT depuis l'en-tête posé par le proxy
 * de l'hébergeur. Sans configuration, l'adresse est inconnue : on ne fait pas
 * confiance à X-Forwarded-For, que n'importe qui peut fabriquer.
 *
 * TRUSTED_PROXY_HEADER : en-tête fourni par l'hébergeur
 *   (ex. « x-forwarded-for », « x-real-ip », « cf-connecting-ip »).
 * TRUSTED_PROXY_HOPS : pour x-forwarded-for, nombre de proxys de confiance
 *   devant le site (1 par défaut) ; on lit l'adresse ajoutée par le dernier.
 */

export function trustedProxyConfigured() {
  return Boolean(process.env.TRUSTED_PROXY_HEADER)
}

export function clientIpFrom(get: (name: string) => string | null): string | null {
  const header = process.env.TRUSTED_PROXY_HEADER?.trim().toLowerCase()
  if (!header) return null
  const raw = get(header)
  if (!raw) return null
  if (header === "x-forwarded-for") {
    const hops = Math.max(1, Number(process.env.TRUSTED_PROXY_HOPS) || 1)
    const chain = raw.split(",").map((part) => part.trim()).filter(Boolean)
    const ip = chain[chain.length - hops]
    return ip ? ip.slice(0, 64) : null
  }
  return raw.split(",")[0].trim().slice(0, 64) || null
}
