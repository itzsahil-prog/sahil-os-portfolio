import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock Redis
const mockRedis = {
  zremrangebyscore: vi.fn(),
  zcard: vi.fn(),
  zadd: vi.fn(),
  expire: vi.fn(),
  zrange: vi.fn(),
  del: vi.fn(),
};

vi.mock('../lib/redis', () => ({
  getRedisClient: vi.fn(() => mockRedis),
}));

import { checkRateLimit, resetRateLimit } from '../lib/rateLimit';
import { getRedisClient } from '../lib/redis';

describe('rateLimit', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    
    // Reset to default mock implementations
    mockRedis.zremrangebyscore.mockResolvedValue(undefined);
    mockRedis.zcard.mockResolvedValue(0);
    mockRedis.zadd.mockResolvedValue(1);
    mockRedis.expire.mockResolvedValue(1);
    mockRedis.zrange.mockResolvedValue([]);
    mockRedis.del.mockResolvedValue(1);
    vi.mocked(getRedisClient).mockReturnValue(mockRedis as any);
  });

  describe('checkRateLimit', () => {
    it('allows request within rate limit', async () => {
      const result = await checkRateLimit('client-1');
      expect(result.allowed).toBe(true);
      expect(result.remaining).toBeGreaterThanOrEqual(0);
    });

    it('tracks sliding window correctly', async () => {
      mockRedis.zcard.mockResolvedValue(5);
      
      const result = await checkRateLimit('client-1');
      expect(result.allowed).toBe(true);
      expect(result.remaining).toBe(4); // 10 - 5 - 1
    });

    it('blocks request when rate limit exceeded', async () => {
      mockRedis.zcard.mockResolvedValue(10);
      mockRedis.zrange.mockResolvedValue(['key', Date.now()]);
      
      const result = await checkRateLimit('client-1');
      expect(result.allowed).toBe(false);
      expect(result.retryAfter).toBeGreaterThan(0);
    });

    it('calculates retryAfter correctly', async () => {
      const oldTimestamp = Date.now() - 30000; // 30 seconds ago
      mockRedis.zcard.mockResolvedValue(10);
      mockRedis.zrange.mockResolvedValue(['key', oldTimestamp]);
      
      const result = await checkRateLimit('client-1');
      expect(result.allowed).toBe(false);
      expect(result.retryAfter).toBeGreaterThan(0);
      expect(result.retryAfter).toBeLessThanOrEqual(60);
    });

    it('fails open when Redis unavailable', async () => {
      vi.mocked(getRedisClient).mockReturnValue(null);
      
      const result = await checkRateLimit('client-1');
      expect(result.allowed).toBe(true);
    });

    it('fails open when Redis throws error', async () => {
      mockRedis.zcard.mockRejectedValue(new Error('Redis error'));
      
      const result = await checkRateLimit('client-1');
      expect(result.allowed).toBe(true);
    });

    it('removes expired entries', async () => {
      await checkRateLimit('client-1');
      
      expect(mockRedis.zremrangebyscore).toHaveBeenCalled();
    });

    it('sets expiration on keys', async () => {
      await checkRateLimit('client-1');
      
      expect(mockRedis.expire).toHaveBeenCalled();
    });
  });

  describe('resetRateLimit', () => {
    it('deletes rate limit key', async () => {
      await resetRateLimit('client-1');
      
      expect(mockRedis.del).toHaveBeenCalledWith('ratelimit:client-1');
    });

    it('handles Redis unavailable gracefully', async () => {
      vi.mocked(getRedisClient).mockReturnValue(null);
      
      await expect(resetRateLimit('client-1')).resolves.not.toThrow();
    });
  });
});
