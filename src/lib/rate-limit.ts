import 'server-only';

export function createRateLimiter() {
  const attempts = new Map<string, { count: number; resetAt: number }>();

  return function rateLimit(key: string, limit: number, duration: number): number {
    const now = Date.now();
    const bucket = attempts.get(key);
    if (bucket && bucket.resetAt > now) {
      if (bucket.count >= limit) return Math.ceil((bucket.resetAt - now) / 1000);
      bucket.count++;
      return 0;
    }

    if (attempts.size >= 2048) {
      for (const [id, entry] of attempts) {
        if (entry.resetAt <= now) attempts.delete(id);
      }
      // Keep bounded memory and reject bursts from rotating addresses at capacity.
      if (attempts.size >= 2048) return 60;
    }

    attempts.set(key, { count: 1, resetAt: now + duration * 1000 });
    return 0;
  };
}
