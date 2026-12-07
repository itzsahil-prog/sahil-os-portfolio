/**
 * Rate Limiting for API Protection
 * Prevents abuse and DoS attacks
 * 
 * Strategy: Sliding window with in-memory storage
 * Limit: 10 requests per minute per IP
 */

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

interface RateLimitResult {
  allowed: boolean;
  retryAfter?: number;
}

// In-memory storage (use Redis in production for multi-instance deployments)
const rateLimitStore = new Map<string, RateLimitEntry>();

const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 10; // 10 requests per minute

/**
 * Check if request is allowed based on rate limit
 */
export function checkRateLimit(clientId: string): RateLimitResult {
  const now = Date.now();
  const entry = rateLimitStore.get(clientId);

  // Clean up expired entries periodically
  if (Math.random() < 0.01) { // 1% chance to clean up
    cleanupExpiredEntries(now);
  }

  // No entry exists - allow and create new entry
  if (!entry) {
    rateLimitStore.set(clientId, {
      count: 1,
      resetTime: now + RATE_LIMIT_WINDOW_MS,
    });
    return { allowed: true };
  }

  // Entry expired - reset and allow
  if (now > entry.resetTime) {
    rateLimitStore.set(clientId, {
      count: 1,
      resetTime: now + RATE_LIMIT_WINDOW_MS,
    });
    return { allowed: true };
  }

  // Within window - check limit
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfter = Math.ceil((entry.resetTime - now) / 1000);
    return {
      allowed: false,
      retryAfter,
    };
  }

  // Increment count and allow
  entry.count++;
  return { allowed: true };
}

/**
 * Clean up expired entries to prevent memory leak
 */
function cleanupExpiredEntries(now: number) {
  const expiredKeys: string[] = [];

  rateLimitStore.forEach((entry, key) => {
    if (now > entry.resetTime) {
      expiredKeys.push(key);
    }
  });

  expiredKeys.forEach((key) => rateLimitStore.delete(key));
}

/**
 * Reset rate limit for a specific client (for testing)
 */
export function resetRateLimit(clientId: string) {
  rateLimitStore.delete(clientId);
}

/**
 * Get current rate limit status for a client
 */
export function getRateLimitStatus(clientId: string): {
  requests: number;
  limit: number;
  resetTime: number;
} {
  const entry = rateLimitStore.get(clientId);
  const now = Date.now();

  if (!entry || now > entry.resetTime) {
    return {
      requests: 0,
      limit: RATE_LIMIT_MAX_REQUESTS,
      resetTime: now + RATE_LIMIT_WINDOW_MS,
    };
  }

  return {
    requests: entry.count,
    limit: RATE_LIMIT_MAX_REQUESTS,
    resetTime: entry.resetTime,
  };
}
