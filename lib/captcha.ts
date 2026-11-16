/**
 * CAPTCHA discret facultatif : Cloudflare Turnstile.
 * Activé quand NEXT_PUBLIC_TURNSTILE_SITE_KEY et TURNSTILE_SECRET_KEY sont définis
 * (clés gratuites, à créer dans le tableau de bord Cloudflare). Sans ces clés,
 * seuls le champ piège et les limites d'envoi protègent les formulaires.
 */

export function captchaEnabled() {
  return Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET_KEY)
}

/** Vérifie le jeton auprès de Cloudflare. Configuré mais injoignable : refusé. */
export async function verifyCaptcha(token: string, ip: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!captchaEnabled() || !secret) return true
  if (!token) return false
  try {
    const body = new URLSearchParams({ secret, response: token })
    if (ip) body.set("remoteip", ip)
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(8000),
    })
    const result = (await response.json()) as { success?: boolean }
    return result.success === true
  } catch {
    return false
  }
}
