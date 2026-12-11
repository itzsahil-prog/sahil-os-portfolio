import type { VercelRequest, VercelResponse } from '@vercel/node';
import { generateAIResponse } from './lib/gemini';
import { validateChatRequest } from './lib/validation';
import { checkRateLimit } from './lib/rateLimit';
import { validateCsrfToken, generateSessionId } from './lib/csrf';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  
  const allowedOrigins = [
    'https://sahil-goyal.runs-on.dev',
    'https://sahil-os-portfolio.vercel.app',
    'http://localhost:5173', 
  ];

  const origin = req.headers.origin as string;
  if (allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }

  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-CSRF-Token');
  res.setHeader('Access-Control-Allow-Credentials', 'true');

  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  
  if (req.method !== 'POST') {
    return res.status(405).json({ 
      error: 'Method not allowed',
      message: 'Only POST requests are accepted'
    });
  }

  // Extract and validate CSRF token
  const csrfToken = req.headers['x-csrf-token'] as string;
  const clientIp = (req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || 'unknown') as string;
  const userAgent = req.headers['user-agent'] || 'unknown';
  const sessionId = generateSessionId(clientIp, userAgent);

  if (!validateCsrfToken(csrfToken, sessionId)) {
    return res.status(403).json({
      error: 'Invalid CSRF token',
      message: 'CSRF token is missing or invalid'
    });
  }

  try {
    
    const clientIp = req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || 'unknown';
    const rateLimitResult = await checkRateLimit(clientIp as string);
    
    if (!rateLimitResult.allowed) {
      return res.status(429).json({
        error: 'Rate limit exceeded',
        message: 'Too many requests. Please try again later.',
        retryAfter: rateLimitResult.retryAfter
      });
    }

    
    const validation = validateChatRequest(req.body);
    if (!validation.success) {
      return res.status(400).json({
        error: 'Invalid request',
        message: validation.error
      });
    }

    const { message, conversationHistory } = validation.data!;

    
    const aiResponse = await generateAIResponse(message, conversationHistory || []);

    
    return res.status(200).json({
      response: aiResponse,
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('❌ Chat API Error:', error);

    
    return res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to generate AI response. Please try again later.'
    });
  }
}
