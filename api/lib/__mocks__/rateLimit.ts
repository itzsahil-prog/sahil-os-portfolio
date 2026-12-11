import { vi } from 'vitest';

export const checkRateLimit = vi.fn().mockResolvedValue({
  allowed: true,
  remaining: 9,
});

export const resetRateLimit = vi.fn().mockResolvedValue(undefined);

export const getRateLimitStatus = vi.fn().mockResolvedValue({
  requests: 0,
  limit: 10,
  remaining: 10,
  resetTime: Date.now() + 60000,
});
