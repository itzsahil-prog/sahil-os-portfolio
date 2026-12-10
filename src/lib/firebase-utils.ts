/**
 * Firebase utility functions with timeout protection
 */

export class FirebaseTimeoutError extends Error {
  constructor(message: string = 'Firebase operation timeout') {
    super(message);
    this.name = 'FirebaseTimeoutError';
  }
}

/**
 * Wrap a Firebase promise with a timeout
 * Firebase SDK doesn't support AbortController, so we use Promise.race
 * 
 * @param promise - Firebase promise to wrap
 * @param timeoutMs - Timeout in milliseconds (default: 10000ms)
 * @returns Promise that resolves or rejects with timeout
 */
export async function withTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number = 10000
): Promise<T> {
  let timeoutId: NodeJS.Timeout;

  const timeoutPromise = new Promise<T>((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new FirebaseTimeoutError(`Operation timed out after ${timeoutMs}ms`));
    }, timeoutMs);
  });

  try {
    const result = await Promise.race([promise, timeoutPromise]);
    clearTimeout(timeoutId!);
    return result;
  } catch (error) {
    clearTimeout(timeoutId!);
    throw error;
  }
}
