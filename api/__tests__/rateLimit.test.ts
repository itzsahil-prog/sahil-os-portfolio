import { describe, it, expect, vi, beforeEach } from 'vitest';
import { checkRateLimit, resetRateLimit } from '../lib/rateLimit';

// Mock Redis
vi.mock('../lib/redis', () => ({
  getRedisClient: vi.fn(() => ({
    zremrangebyscore: vi.fn().mockResolvedValue(undefined),
    zcard: vi.fn().mockResolvedValue(0),
    zadd: vi.fn().mockResolvedValue(1),
    expire: vi.fn().mockResolvedValue(1),
    zrange: vi.fn().mockResolvedValue([]),
    del: vi.fn().mockResolvedValue(1),
  })),
}));

describe('rateLimit', () => {
  describe('checkRateLimit', () => {
    beforeEach(() => {
      vi.clearAllMocks();
    });

    it('allows request within rate limit', async () => {
      const result = await checkRateLimit('client-1');
      expect(result.allowed).toBe(true);
      expect(result.remaining).toBeGreaterThanOrEqual(0);
    });

    it('tracks sliding window correctly', async () => {
      const { getRedisClient } = await import('../lib/redis');
      const mockRedis = getRedisClient() as any;
      
      mockRedis.zcard.mockResolvedValue(5);
      
      const result = await checkRateLimit('client-1');
      expect(result.allowed).toBe(true);
      expect(result.remaining).toBe(4); // 10 - 5 - 1
    });

    it('blocks request when rate limit exceeded', async () => {
      const { getRedisClient } = await import('../lib/redis');
      const mockRedis = getRedisClient() as any;
      
      mockRedis.zcard.mockResolvedValue(10);
      mockRedis.zrange.mockResolvedValue(['key', Date.now()]);
      
      const result = await checkRateLimit('client-1');
      expect(result.allowed).toBe(false);
      expect(result.retryAfter).toBeGreaterThan(0);
    });

    it('calculates retryAfter correctly', async () => {
      const { getRedisClient } = await import('../lib/redis');
      const mockRedis = getRedisClient() as any;
      
      const oldTimestamp = Date.now() - 30000; // 30 seconds ago
      mockRedis.zcard.mockResolvedValue(10);
      mockRedis.zrange.mockResolvedValue(['key', oldTimestamp]);
      
      const result = await checkRateLimit('client-1');
      expect(result.allowed).toBe(false);
      expect(result.retryAfter).toBeGreaterThan(0);
      expect(result.retryAfter).toBeLessThanOrEqual(60);
    });

    it('fails open when Redis unavailable', async () => {
      const { getRedisClient } = await import('../lib/redis');
      vi.mocked(getRedisClient).mockReturnValue(null);
      
      const result = await checkRateLimit('client-1');
      expect(result.allowed).toBe(true);
    });

    it('fails open when Redis throws error', async () => {
      const { getRedisClient } = await import('../lib/redis');
      const mockRedis = getRedisClient() as any;
      
      mockRedis.zcard.mockRejectedValue(new Error('Redis error'));
      
      const result = await checkRateLimit('client-1');
      expect(result.allowed).toBe(true);
    });

    it('removes expired entries', async () => {
      const { getRedisClient } = await import('../lib/redis');
      const mockRedis = getRedisClient() as any;
      
      await checkRateLimit('client-1');
      
      expect(mockRedis.zremrangebyscore).toHaveBeenCalled();
    });

    it('sets expiration on keys', async () => {
      const { getRedisClient } = await import('../lib/redis');
      const mockRedis = getRedisClient() as any;
      
      await checkRateLimit('client-1');
      
      expect(mockRedis.expire).toHaveBeenCalled();
    });
  });

  describe('resetRateLimit', () => {
    it('deletes rate limit key', async () => {
      const { getRedisClient } = await import('../lib/redis');
      const mockRedis = getRedisClient() as any;
      
      await resetRateLimit('client-1');
      
      expect(mockRedis.del).toHaveBeenCalledWith('ratelimit:client-1');
    });

    it('handles Redis unavailable gracefully', async () => {
      const { getRedisClient } = await import('../lib/redis');
      vi.mocked(getRedisClient).mockReturnValue(null);
      
      await expect(resetRateLimit('client-1')).resolves.not.toThrow();
    });
  });
});
