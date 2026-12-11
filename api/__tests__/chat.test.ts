import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { VercelRequest, VercelResponse } from '@vercel/node';

// Mock dependencies
vi.mock('../lib/gemini');
vi.mock('../lib/validation');
vi.mock('../lib/rateLimit');
vi.mock('../lib/csrf');

import { generateAIResponse } from '../lib/gemini';
import { validateChatRequest } from '../lib/validation';
import { checkRateLimit } from '../lib/rateLimit';
import { validateCsrfToken, generateSessionId } from '../lib/csrf';
import handler from '../chat';

describe('chat API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    
    // Reset to default mock implementations
    vi.mocked(generateAIResponse).mockResolvedValue('AI response');
    vi.mocked(validateChatRequest).mockReturnValue({
      success: true,
      data: {
        message: 'Hello',
        conversationHistory: [],
      },
    });
    vi.mocked(checkRateLimit).mockResolvedValue({
      allowed: true,
      remaining: 9,
    });
    vi.mocked(validateCsrfToken).mockReturnValue(true);
    vi.mocked(generateSessionId).mockReturnValue('session-id');
  });

  it('handles OPTIONS request', async () => {
    const req = {
      method: 'OPTIONS',
      headers: { origin: 'http://localhost:5173' },
    } as unknown as VercelRequest;
    const res = {
      setHeader: vi.fn(),
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
      end: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);
    
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.end).toHaveBeenCalled();
  });

  it('rejects non-POST requests', async () => {
    const req = {
      method: 'GET',
      headers: { origin: 'http://localhost:5173' },
    } as unknown as VercelRequest;
    const res = {
      setHeader: vi.fn(),
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);
    
    expect(res.status).toHaveBeenCalledWith(405);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
      error: 'Method not allowed',
    }));
  });

  it('validates CSRF token', async () => {
    vi.mocked(validateCsrfToken).mockReturnValue(false);

    const req = {
      method: 'POST',
      headers: { 
        origin: 'http://localhost:5173',
        'x-csrf-token': 'invalid',
      },
      body: { message: 'Hello' },
    } as unknown as VercelRequest;
    const res = {
      setHeader: vi.fn(),
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);
    
    expect(res.status).toHaveBeenCalledWith(403);
  });

  it('checks rate limit', async () => {
    vi.mocked(checkRateLimit).mockResolvedValue({
      allowed: false,
      retryAfter: 60,
    });

    const req = {
      method: 'POST',
      headers: { 
        origin: 'http://localhost:5173',
        'x-csrf-token': 'valid',
      },
      body: { message: 'Hello' },
    } as unknown as VercelRequest;
    const res = {
      setHeader: vi.fn(),
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);
    
    expect(res.status).toHaveBeenCalledWith(429);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
      error: 'Rate limit exceeded',
    }));
  });

  it('validates request body', async () => {
    vi.mocked(validateChatRequest).mockReturnValue({
      success: false,
      error: 'Invalid message',
    });

    const req = {
      method: 'POST',
      headers: { 
        origin: 'http://localhost:5173',
        'x-csrf-token': 'valid',
      },
      body: { message: '' },
    } as unknown as VercelRequest;
    const res = {
      setHeader: vi.fn(),
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);
    
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it('generates AI response successfully', async () => {
    vi.mocked(generateAIResponse).mockResolvedValue('Hello, human!');

    const req = {
      method: 'POST',
      headers: { 
        origin: 'http://localhost:5173',
        'x-csrf-token': 'valid',
      },
      body: { message: 'Hello' },
    } as unknown as VercelRequest;
    const res = {
      setHeader: vi.fn(),
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);
    
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
      response: 'Hello, human!',
    }));
  });

  it('handles AI generation errors', async () => {
    vi.mocked(generateAIResponse).mockRejectedValue(new Error('AI error'));

    const req = {
      method: 'POST',
      headers: { 
        origin: 'http://localhost:5173',
        'x-csrf-token': 'valid',
      },
      body: { message: 'Hello' },
    } as unknown as VercelRequest;
    const res = {
      setHeader: vi.fn(),
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);
    
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
      error: 'Internal server error',
    }));
  });
});
