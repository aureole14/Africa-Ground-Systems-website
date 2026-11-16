type Bucket = {
  blocked: (key: string, now?: number) => boolean
  hit: (key: string, now?: number) => void
}

/** Nombre maximal de clés suivies : au-delà, les plus anciennes sont oubliées. */
const MAX_KEYS = 5000

/**
 * Limiteur en mémoire (par processus). Les clés sans tentative récente sont
 * supprimées et le nombre de clés est plafonné : la mémoire ne peut pas
 * grossir sans limite, même avec des clés fabriquées par un attaquant.
 * Limite connue : remis à zéro au redémarrage, non partagé entre plusieurs
 * instances du serveur.
 */
export function createLimiter(max: number, windowMs: number): Bucket {
  const hits = new Map<string, number[]>()

  function recent(key: string, now: number) {
    const list = (hits.get(key) ?? []).filter((time) => now - time < windowMs)
    if (list.length === 0) hits.delete(key)
    else hits.set(key, list)
    return list
  }

  function prune(now: number) {
    for (const [key, list] of hits) {
      if (!list.some((time) => now - time < windowMs)) hits.delete(key)
    }
    // On redescend à 90 % de la capacité pour que ce nettoyage reste rare.
    while (hits.size > MAX_KEYS * 0.9) {
      const oldest = hits.keys().next().value
      if (oldest === undefined) break
      hits.delete(oldest)
    }
  }

  return {
    blocked(key, now = Date.now()) {
      return recent(key, now).length >= max
    },
    hit(key, now = Date.now()) {
      const list = recent(key, now)
      list.push(now)
      hits.delete(key)
      hits.set(key, list)
      if (hits.size > MAX_KEYS) prune(now)
    },
  }
}
