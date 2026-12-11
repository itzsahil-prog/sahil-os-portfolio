import { vi } from 'vitest';

export const generateCsrfToken = vi.fn().mockReturnValue('mock-csrf-token');
export const validateCsrfToken = vi.fn().mockReturnValue(true);
export const generateSessionId = vi.fn().mockReturnValue('session-id');
