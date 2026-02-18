const ipHits = new Map<string, { count: number; ts: number }>();

export function allowByRateLimit(ip: string, limit = 5, windowMs = 60_000) {
  const now = Date.now();
  const current = ipHits.get(ip);
  if (!current || now - current.ts > windowMs) {
    ipHits.set(ip, { count: 1, ts: now });
    return true;
  }

  if (current.count >= limit) return false;
  current.count += 1;
  return true;
}
