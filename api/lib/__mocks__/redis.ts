import { vi } from 'vitest';

const mockRedisClient = {
  zremrangebyscore: vi.fn().mockResolvedValue(undefined),
  zcard: vi.fn().mockResolvedValue(0),
  zadd: vi.fn().mockResolvedValue(1),
  expire: vi.fn().mockResolvedValue(1),
  zrange: vi.fn().mockResolvedValue([]),
  del: vi.fn().mockResolvedValue(1),
  ping: vi.fn().mockResolvedValue('PONG'),
};

export const getRedisClient = vi.fn().mockReturnValue(mockRedisClient);
export const testRedisConnection = vi.fn().mockResolvedValue(true);
