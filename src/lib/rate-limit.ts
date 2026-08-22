/**
 * In-Memory Rate Limiter for Single Node / Development Environments.
 *
 * NOTE FOR PRODUCTION DEPLOYMENT:
 * In a multi-instance, serverless, or edge production deployment (e.g., Vercel, AWS Lambda, Kubernetes pods),
 * in-memory state is NOT shared across instances. For distributed production environments,
 * replace this implementation with a distributed cache such as Redis or Upstash (@upstash/ratelimit).
 */

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const tracker = new Map<string, RateLimitRecord>();

export function checkRateLimit(
  identifier: string,
  limit: number = 5,
  windowMs: number = 60 * 1000
): { success: boolean; limit: number; remaining: number; reset: number } {
  const now = Date.now();
  const record = tracker.get(identifier);

  // Clean up expired entries periodically
  if (tracker.size > 1000) {
    for (const [key, value] of tracker.entries()) {
      if (value.resetAt < now) {
        tracker.delete(key);
      }
    }
  }

  if (!record || record.resetAt < now) {
    const newRecord: RateLimitRecord = {
      count: 1,
      resetAt: now + windowMs,
    };
    tracker.set(identifier, newRecord);
    return {
      success: true,
      limit,
      remaining: limit - 1,
      reset: Math.ceil(newRecord.resetAt / 1000),
    };
  }

  if (record.count >= limit) {
    return {
      success: false,
      limit,
      remaining: 0,
      reset: Math.ceil(record.resetAt / 1000),
    };
  }

  record.count += 1;
  return {
    success: true,
    limit,
    remaining: limit - record.count,
    reset: Math.ceil(record.resetAt / 1000),
  };
}
