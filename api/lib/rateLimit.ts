


interface RateLimitEntry {
  count: number;
  resetTime: number;
}

interface RateLimitResult {
  allowed: boolean;
  retryAfter?: number;
}


const rateLimitStore = new Map<string, RateLimitEntry>();

const RATE_LIMIT_WINDOW_MS = 60 * 1000; 
const RATE_LIMIT_MAX_REQUESTS = 10; 


export function checkRateLimit(clientId: string): RateLimitResult {
  const now = Date.now();
  const entry = rateLimitStore.get(clientId);

  
  if (Math.random() < 0.01) { 
    cleanupExpiredEntries(now);
  }

  
  if (!entry) {
    rateLimitStore.set(clientId, {
      count: 1,
      resetTime: now + RATE_LIMIT_WINDOW_MS,
    });
    return { allowed: true };
  }

  
  if (now > entry.resetTime) {
    rateLimitStore.set(clientId, {
      count: 1,
      resetTime: now + RATE_LIMIT_WINDOW_MS,
    });
    return { allowed: true };
  }

  
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfter = Math.ceil((entry.resetTime - now) / 1000);
    return {
      allowed: false,
      retryAfter,
    };
  }

  
  entry.count++;
  return { allowed: true };
}


function cleanupExpiredEntries(now: number) {
  const expiredKeys: string[] = [];

  rateLimitStore.forEach((entry, key) => {
    if (now > entry.resetTime) {
      expiredKeys.push(key);
    }
  });

  expiredKeys.forEach((key) => rateLimitStore.delete(key));
}


export function resetRateLimit(clientId: string) {
  rateLimitStore.delete(clientId);
}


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
