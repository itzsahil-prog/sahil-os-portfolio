import type { VercelRequest, VercelResponse } from '@vercel/node';
import { generateAIResponse } from './lib/gemini';
import { validateChatRequest } from './lib/validation';
import { checkRateLimit } from './lib/rateLimit';

/**
 * Vercel Serverless API: AI Chat Endpoint
 * 
 * POST /api/chat
 * 
 * Request Body:
 * {
 *   "message": "User's question",
 *   "conversationHistory": [] // Optional
 * }
 * 
 * Response:
 * {
 *   "response": "AI response text",
 *   "timestamp": "ISO date string"
 * }
 * 
 * Security:
 * - GEMINI_API_KEY stored in Vercel environment (not exposed to client)
 * - Rate limiting (10 requests per minute per IP)
 * - Input validation and sanitization
 * - CORS enabled for primary domain only
 */

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // CORS headers - Restrict to your domain in production
  const allowedOrigins = [
    'https://sahil-goyal.runs-on.dev',
    'https://sahil-os-portfolio.vercel.app',
    'http://localhost:5173', // Dev mode
  ];

  const origin = req.headers.origin as string;
  if (allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }

  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ 
      error: 'Method not allowed',
      message: 'Only POST requests are accepted'
    });
  }

  try {
    // Rate limiting check
    const clientIp = req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || 'unknown';
    const rateLimitResult = checkRateLimit(clientIp as string);
    
    if (!rateLimitResult.allowed) {
      return res.status(429).json({
        error: 'Rate limit exceeded',
        message: 'Too many requests. Please try again later.',
        retryAfter: rateLimitResult.retryAfter
      });
    }

    // Validate request body
    const validation = validateChatRequest(req.body);
    if (!validation.valid) {
      return res.status(400).json({
        error: 'Invalid request',
        message: validation.error
      });
    }

    const { message, conversationHistory } = validation.data;

    // Generate AI response using Gemini API
    const aiResponse = await generateAIResponse(message, conversationHistory || []);

    // Success response
    return res.status(200).json({
      response: aiResponse,
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('❌ Chat API Error:', error);

    // Don't expose internal errors to client
    return res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to generate AI response. Please try again later.'
    });
  }
}
