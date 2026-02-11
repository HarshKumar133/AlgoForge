export type RateLimitStatus = {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetSec: number;
  retryAfterSec: number;
};

type Bucket = {
  tokens: number;
  updatedAt: number;
};

type TokenBucketLimiterOptions = {
  capacity: number;
  windowMs: number;
  maxEntries?: number;
};

export function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) {
      return first;
    }
  }

  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp;
  }

  return "unknown";
}

export function getClientFingerprint(request: Request) {
  const ip = getClientIp(request);
  const userAgent = request.headers.get("user-agent") || "unknown-agent";
  return `${ip}:${userAgent.slice(0, 120)}`;
}

export function createTokenBucketLimiter({
  capacity,
  windowMs,
  maxEntries = 4000
}: TokenBucketLimiterOptions) {
  const buckets = new Map<string, Bucket>();
  const refillPerMs = capacity / windowMs;

  const compact = () => {
    if (buckets.size <= maxEntries) {
      return;
    }

    const idleThreshold = Date.now() - windowMs * 2;
    for (const [key, bucket] of buckets) {
      if (bucket.updatedAt < idleThreshold) {
        buckets.delete(key);
      }

      if (buckets.size <= maxEntries) {
        break;
      }
    }

    while (buckets.size > maxEntries) {
      const oldest = buckets.keys().next().value;
      if (!oldest) {
        break;
      }
      buckets.delete(oldest);
    }
  };

  return {
    take(key: string): RateLimitStatus {
      const now = Date.now();
      const existing = buckets.get(key);

      if (!existing) {
        buckets.set(key, { tokens: capacity - 1, updatedAt: now });
        compact();

        return {
          allowed: true,
          limit: capacity,
          remaining: capacity - 1,
          resetSec: Math.ceil(windowMs / 1000),
          retryAfterSec: 0
        };
      }

      const elapsed = Math.max(0, now - existing.updatedAt);
      const refilled = Math.min(capacity, existing.tokens + elapsed * refillPerMs);

      if (refilled < 1) {
        const required = (1 - refilled) / refillPerMs;
        existing.tokens = refilled;
        existing.updatedAt = now;
        buckets.set(key, existing);

        return {
          allowed: false,
          limit: capacity,
          remaining: 0,
          resetSec: Math.ceil(required / 1000),
          retryAfterSec: Math.max(1, Math.ceil(required / 1000))
        };
      }

      existing.tokens = refilled - 1;
      existing.updatedAt = now;
      buckets.set(key, existing);

      const missing = capacity - existing.tokens;
      const resetMs = missing / refillPerMs;

      return {
        allowed: true,
        limit: capacity,
        remaining: Math.max(0, Math.floor(existing.tokens)),
        resetSec: Math.ceil(resetMs / 1000),
        retryAfterSec: 0
      };
    }
  };
}
