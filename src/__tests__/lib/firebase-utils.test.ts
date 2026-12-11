import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { withTimeout, FirebaseTimeoutError } from '../../lib/firebase-utils';

describe('firebase-utils', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  describe('withTimeout', () => {
    it('resolves when promise completes before timeout', async () => {
      const promise = Promise.resolve('success');
      const resultPromise = withTimeout(promise, 1000);
      
      const result = await resultPromise;
      expect(result).toBe('success');
    });

    it('rejects when promise times out', async () => {
      const promise = new Promise((resolve) => {
        setTimeout(() => resolve('too late'), 2000);
      });
      
      const resultPromise = withTimeout(promise, 1000);
      
      // Fast-forward time
      vi.advanceTimersByTime(1000);
      
      await expect(resultPromise).rejects.toThrow(FirebaseTimeoutError);
    });

    it('rejects with FirebaseTimeoutError on timeout', async () => {
      const promise = new Promise((resolve) => {
        setTimeout(() => resolve('too late'), 2000);
      });
      
      const resultPromise = withTimeout(promise, 1000);
      vi.advanceTimersByTime(1000);
      
      await expect(resultPromise).rejects.toThrow('Operation timed out after 1000ms');
    });

    it('propagates promise rejection', async () => {
      const promise = Promise.reject(new Error('original error'));
      
      await expect(withTimeout(promise, 1000)).rejects.toThrow('original error');
    });

    it('clears timeout when promise completes', async () => {
      const clearTimeoutSpy = vi.spyOn(global, 'clearTimeout');
      const promise = Promise.resolve('success');
      
      await withTimeout(promise, 1000);
      
      expect(clearTimeoutSpy).toHaveBeenCalled();
    });

    it('clears timeout when promise rejects', async () => {
      const clearTimeoutSpy = vi.spyOn(global, 'clearTimeout');
      const promise = Promise.reject(new Error('error'));
      
      try {
        await withTimeout(promise, 1000);
      } catch (e) {
        // Expected
      }
      
      expect(clearTimeoutSpy).toHaveBeenCalled();
    });

    it('uses default timeout of 10000ms', async () => {
      const promise = new Promise((resolve) => {
        setTimeout(() => resolve('done'), 15000);
      });
      
      const resultPromise = withTimeout(promise);
      vi.advanceTimersByTime(10000);
      
      await expect(resultPromise).rejects.toThrow('Operation timed out after 10000ms');
    });
  });
});
