import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock dependencies
vi.mock('../lib/gemini', () => ({
  generateAIResponse: vi.fn().mockResolvedValue('AI response'),
}));

vi.mock('../lib/validation', () => ({
  validateChatRequest: vi.fn(() => ({
    success: true,
    data: {
      message: 'Hello',
      conversationHistory: [],
    },
  })),
}));

vi.mock('../lib/rateLimit', () => ({
  checkRateLimit: vi.fn().mockResolvedValue({
    allowed: true,
    remaining: 9,
  }),
}));

vi.mock('../lib/csrf', () => ({
  validateCsrfToken: vi.fn(() => true),
  generateSessionId: vi.fn(() => 'session-id'),
}));

describe('chat API', () => {
  describe('handler', () => {
    beforeEach(() => {
      vi.clearAllMocks();
    });

    it('handles OPTIONS request', async () => {
      const handler = (await import('../chat')).default;
      const req = {
        method: 'OPTIONS',
        headers: { origin: 'http://localhost:5173' },
      } as any;
      const res = {
        setHeader: vi.fn(),
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
        end: vi.fn(),
      } as any;

      await handler(req, res);
      
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.end).toHaveBeenCalled();
    });

    it('rejects non-POST requests', async () => {
      const handler = (await import('../chat')).default;
      const req = {
        method: 'GET',
        headers: { origin: 'http://localhost:5173' },
      } as any;
      const res = {
        setHeader: vi.fn(),
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
      } as any;

      await handler(req, res);
      
      expect(res.status).toHaveBeenCalledWith(405);
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
        error: 'Method not allowed',
      }));
    });

    it('validates CSRF token', async () => {
      const { validateCsrfToken } = await import('../lib/csrf');
      vi.mocked(validateCsrfToken).mockReturnValue(false);

      const handler = (await import('../chat')).default;
      const req = {
        method: 'POST',
        headers: { 
          origin: 'http://localhost:5173',
          'x-csrf-token': 'invalid',
        },
        body: { message: 'Hello' },
      } as any;
      const res = {
        setHeader: vi.fn(),
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
      } as any;

      await handler(req, res);
      
      expect(res.status).toHaveBeenCalledWith(403);
    });

    it('checks rate limit', async () => {
      const { checkRateLimit } = await import('../lib/rateLimit');
      vi.mocked(checkRateLimit).mockResolvedValue({
        allowed: false,
        retryAfter: 60,
      });

      const handler = (await import('../chat')).default;
      const req = {
        method: 'POST',
        headers: { 
          origin: 'http://localhost:5173',
          'x-csrf-token': 'valid',
        },
        body: { message: 'Hello' },
      } as any;
      const res = {
        setHeader: vi.fn(),
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
      } as any;

      await handler(req, res);
      
      expect(res.status).toHaveBeenCalledWith(429);
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
        error: 'Rate limit exceeded',
      }));
    });

    it('validates request body', async () => {
      const { validateChatRequest } = await import('../lib/validation');
      vi.mocked(validateChatRequest).mockReturnValue({
        success: false,
        error: 'Invalid message',
      });

      const handler = (await import('../chat')).default;
      const req = {
        method: 'POST',
        headers: { 
          origin: 'http://localhost:5173',
          'x-csrf-token': 'valid',
        },
        body: { message: '' },
      } as any;
      const res = {
        setHeader: vi.fn(),
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
      } as any;

      await handler(req, res);
      
      expect(res.status).toHaveBeenCalledWith(400);
    });

    it('generates AI response successfully', async () => {
      const { generateAIResponse } = await import('../lib/gemini');
      vi.mocked(generateAIResponse).mockResolvedValue('Hello, human!');

      const handler = (await import('../chat')).default;
      const req = {
        method: 'POST',
        headers: { 
          origin: 'http://localhost:5173',
          'x-csrf-token': 'valid',
        },
        body: { message: 'Hello' },
      } as any;
      const res = {
        setHeader: vi.fn(),
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
      } as any;

      await handler(req, res);
      
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
        response: 'Hello, human!',
      }));
    });

    it('handles AI generation errors', async () => {
      const { generateAIResponse } = await import('../lib/gemini');
      vi.mocked(generateAIResponse).mockRejectedValue(new Error('AI error'));

      const handler = (await import('../chat')).default;
      const req = {
        method: 'POST',
        headers: { 
          origin: 'http://localhost:5173',
          'x-csrf-token': 'valid',
        },
        body: { message: 'Hello' },
      } as any;
      const res = {
        setHeader: vi.fn(),
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
      } as any;

      await handler(req, res);
      
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
        error: 'Internal server error',
      }));
    });
  });
});
