import { getRedisClient } from './redis';

export interface RateLimitResult {
  allowed: boolean;
  retryAfter?: number;
  remaining?: number;
}

const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 60 seconds
const RATE_LIMIT_MAX_REQUESTS = 10;

/**
 * Check rate limit using Redis-backed sliding window algorithm.
 * Falls back to allowing requests if Redis is unavailable (fail open).
 */
export async function checkRateLimit(clientId: string): Promise<RateLimitResult> {
  const redis = getRedisClient();
  
  // Fail open if Redis is not available
  if (!redis) {
    console.warn('⚠️ Redis unavailable, allowing request (fail open)');
    return { allowed: true };
  }

  const key = `ratelimit:${clientId}`;
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  try {
    // Remove expired entries (older than the sliding window)
    await redis.zremrangebyscore(key, 0, windowStart);

    // Count current requests in the window
    const requestCount = await redis.zcard(key);

    if (requestCount >= RATE_LIMIT_MAX_REQUESTS) {
      // Get the oldest request timestamp to calculate retry time
      const oldestRequests = await redis.zrange(key, 0, 0, { withScores: true });
      const oldestTimestamp = oldestRequests.length > 0 ? Number(oldestRequests[1]) : now;
      const retryAfter = Math.ceil((oldestTimestamp + RATE_LIMIT_WINDOW_MS - now) / 1000);

      return {
        allowed: false,
        retryAfter: Math.max(retryAfter, 1),
        remaining: 0,
      };
    }

    // Add current request timestamp
    await redis.zadd(key, { score: now, member: `${now}-${Math.random()}` });

    // Set expiration on the key to auto-cleanup (window + buffer)
    await redis.expire(key, Math.ceil(RATE_LIMIT_WINDOW_MS / 1000) + 10);

    const remaining = RATE_LIMIT_MAX_REQUESTS - (requestCount + 1);

    return {
      allowed: true,
      remaining: Math.max(remaining, 0),
    };
  } catch (error) {
    console.error('❌ Redis rate limit check failed, allowing request (fail open):', error);
    // Fail open: allow the request if Redis operation fails
    return { allowed: true };
  }
}

/**
 * Reset rate limit for a client (useful for testing)
 */
export async function resetRateLimit(clientId: string): Promise<void> {
  const redis = getRedisClient();
  if (!redis) return;

  const key = `ratelimit:${clientId}`;
  try {
    await redis.del(key);
  } catch (error) {
    console.error('❌ Failed to reset rate limit:', error);
  }
}

/**
 * Get current rate limit status for a client
 */
export async function getRateLimitStatus(clientId: string): Promise<{
  requests: number;
  limit: number;
  remaining: number;
  resetTime: number;
}> {
  const redis = getRedisClient();
  const now = Date.now();

  if (!redis) {
    return {
      requests: 0,
      limit: RATE_LIMIT_MAX_REQUESTS,
      remaining: RATE_LIMIT_MAX_REQUESTS,
      resetTime: now + RATE_LIMIT_WINDOW_MS,
    };
  }

  const key = `ratelimit:${clientId}`;
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  try {
    // Clean up expired entries
    await redis.zremrangebyscore(key, 0, windowStart);

    // Get current count
    const requestCount = await redis.zcard(key);

    // Get oldest request for reset time calculation
    const oldestRequests = await redis.zrange(key, 0, 0, { withScores: true });
    const oldestTimestamp = oldestRequests.length > 0 ? Number(oldestRequests[1]) : now;
    const resetTime = oldestTimestamp + RATE_LIMIT_WINDOW_MS;

    return {
      requests: requestCount,
      limit: RATE_LIMIT_MAX_REQUESTS,
      remaining: Math.max(RATE_LIMIT_MAX_REQUESTS - requestCount, 0),
      resetTime,
    };
  } catch (error) {
    console.error('❌ Failed to get rate limit status:', error);
    return {
      requests: 0,
      limit: RATE_LIMIT_MAX_REQUESTS,
      remaining: RATE_LIMIT_MAX_REQUESTS,
      resetTime: now + RATE_LIMIT_WINDOW_MS,
    };
  }
}
