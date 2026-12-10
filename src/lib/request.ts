/**
 * Request utilities with timeout and cancellation support
 */

export interface RequestOptions extends RequestInit {
  timeout?: number;
}

export class RequestError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly status?: number
  ) {
    super(message);
    this.name = 'RequestError';
  }
}

/**
 * Fetch with timeout support
 * @param url - URL to fetch
 * @param options - Fetch options with optional timeout
 * @param timeout - Timeout in milliseconds (default: 10000ms)
 */
export async function fetchWithTimeout(
  url: string,
  options: RequestOptions = {},
  timeout: number = 10000
): Promise<Response> {
  const { timeout: optionsTimeout, ...fetchOptions } = options;
  const finalTimeout = optionsTimeout || timeout;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), finalTimeout);

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);

    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new RequestError(
          `Request timeout after ${finalTimeout}ms`,
          'TIMEOUT'
        );
      }
      throw new RequestError(
        error.message || 'Network request failed',
        'NETWORK_ERROR'
      );
    }

    throw error;
  }
}

/**
 * Request Manager - tracks and cancels in-flight requests
 */
export class RequestManager {
  private requests = new Map<string, AbortController>();

  /**
   * Start a new request, cancelling any existing request with the same key
   */
  start(key: string): AbortController {
    // Cancel existing request if any
    this.cancel(key);

    const controller = new AbortController();
    this.requests.set(key, controller);
    return controller;
  }

  /**
   * Cancel a specific request by key
   */
  cancel(key: string): void {
    const controller = this.requests.get(key);
    if (controller) {
      controller.abort();
      this.requests.delete(key);
    }
  }

  /**
   * Cancel all tracked requests
   */
  cancelAll(): void {
    this.requests.forEach((controller) => controller.abort());
    this.requests.clear();
  }

  /**
   * Check if a request is in flight
   */
  has(key: string): boolean {
    return this.requests.has(key);
  }

  /**
   * Get the abort signal for a request
   */
  getSignal(key: string): AbortSignal | undefined {
    return this.requests.get(key)?.signal;
  }

  /**
   * Cleanup a completed request
   */
  cleanup(key: string): void {
    this.requests.delete(key);
  }
}
