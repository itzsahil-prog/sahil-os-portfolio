import { describe, it, expect, vi } from 'vitest';
import { retryWithBackoff, isRetryableError, RetryError } from '../../lib/retry';

describe('retry', () => {
  describe('isRetryableError', () => {
    it('returns true for network errors', () => {
      const error = new TypeError('fetch failed');
      expect(isRetryableError(error)).toBe(true);
    });

    it('returns true for timeout errors', () => {
      const error = new Error('Request timeout');
      expect(isRetryableError(error)).toBe(true);
    });

    it('returns true for Firebase unavailable error', () => {
      const error = new Error('Service unavailable') as any;
      error.code = 'unavailable';
      expect(isRetryableError(error)).toBe(true);
    });

    it('returns true for Firebase deadline-exceeded error', () => {
      const error = new Error('Deadline exceeded') as any;
      error.code = 'deadline-exceeded';
      expect(isRetryableError(error)).toBe(true);
    });

    it('returns true for 5xx status codes', () => {
      const error = new Error('Server error') as any;
      error.status = 503;
      expect(isRetryableError(error)).toBe(true);
    });

    it('returns true for 429 rate limit', () => {
      const error = new Error('Too many requests') as any;
      error.status = 429;
      expect(isRetryableError(error)).toBe(true);
    });

    it('returns false for permission errors', () => {
      const error = new Error('Permission denied') as any;
      error.code = 'permission-denied';
      expect(isRetryableError(error)).toBe(false);
    });

    it('returns false for 4xx client errors', () => {
      const error = new Error('Bad request') as any;
      error.status = 400;
      expect(isRetryableError(error)).toBe(false);
    });

    it('returns false for non-Error objects', () => {
      expect(isRetryableError('error string')).toBe(false);
      expect(isRetryableError(null)).toBe(false);
      expect(isRetryableError(undefined)).toBe(false);
    });
  });

  describe('retryWithBackoff', () => {
    it('returns result on first success', async () => {
      const fn = vi.fn().mockResolvedValue('success');
      const result = await retryWithBackoff(fn);
      
      expect(result).toBe('success');
      expect(fn).toHaveBeenCalledTimes(1);
    });

    it('retries on retryable errors', async () => {
      const fn = vi.fn()
        .mockRejectedValueOnce(new Error('timeout'))
        .mockRejectedValueOnce(new Error('timeout'))
        .mockResolvedValue('success');
      
      const result = await retryWithBackoff(fn, { maxRetries: 3, baseDelay: 10 });
      
      expect(result).toBe('success');
      expect(fn).toHaveBeenCalledTimes(3);
    });

    it('throws after max retries', async () => {
      const fn = vi.fn().mockRejectedValue(new Error('timeout'));
      
      await expect(
        retryWithBackoff(fn, { maxRetries: 2, baseDelay: 10 })
      ).rejects.toThrow('timeout');
      
      expect(fn).toHaveBeenCalledTimes(3); // initial + 2 retries
    });

    it('does not retry non-retryable errors', async () => {
      const error = new Error('Permission denied') as any;
      error.code = 'permission-denied';
      const fn = vi.fn().mockRejectedValue(error);
      
      await expect(
        retryWithBackoff(fn, { maxRetries: 3, baseDelay: 10 })
      ).rejects.toThrow('Permission denied');
      
      expect(fn).toHaveBeenCalledTimes(1);
    });

    it('calls onRetry callback', async () => {
      const onRetry = vi.fn();
      const fn = vi.fn()
        .mockRejectedValueOnce(new Error('timeout'))
        .mockResolvedValue('success');
      
      await retryWithBackoff(fn, { maxRetries: 2, baseDelay: 10, onRetry });
      
      expect(onRetry).toHaveBeenCalledTimes(1);
      expect(onRetry).toHaveBeenCalledWith(1, expect.any(Error));
    });

    it('applies exponential backoff', async () => {
      const fn = vi.fn()
        .mockRejectedValueOnce(new Error('timeout'))
        .mockRejectedValueOnce(new Error('timeout'))
        .mockResolvedValue('success');
      
      const startTime = Date.now();
      await retryWithBackoff(fn, { maxRetries: 3, baseDelay: 100, maxDelay: 1000 });
      const duration = Date.now() - startTime;
      
      // Should have some delay (at least baseDelay)
      expect(duration).toBeGreaterThan(50);
    });

    it('respects maxDelay cap', async () => {
      const fn = vi.fn()
        .mockRejectedValueOnce(new Error('timeout'))
        .mockRejectedValueOnce(new Error('timeout'))
        .mockResolvedValue('success');
      
      await retryWithBackoff(fn, { 
        maxRetries: 3, 
        baseDelay: 10000, 
        maxDelay: 100 
      });
      
      // Should complete relatively quickly due to maxDelay cap
      expect(fn).toHaveBeenCalledTimes(3);
    });
  });
});
