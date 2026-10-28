type Bucket = {
  blocked: (key: string, now?: number) => boolean
  hit: (key: string, now?: number) => void
}

export function createLimiter(max: number, windowMs: number): Bucket {
  const hits = new Map<string, number[]>()

  function recent(key: string, now: number) {
    const list = (hits.get(key) ?? []).filter((time) => now - time < windowMs)
    hits.set(key, list)
    return list
  }

  return {
    blocked(key, now = Date.now()) {
      return recent(key, now).length >= max
    },
    hit(key, now = Date.now()) {
      const list = recent(key, now)
      list.push(now)
      hits.set(key, list)
    },
  }
}
