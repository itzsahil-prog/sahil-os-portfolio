import type { VercelRequest, VercelResponse } from '@vercel/node';
import { generateAIResponse } from './lib/gemini';
import { validateChatRequest } from './lib/validation';
import { checkRateLimit } from './lib/rateLimit';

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
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  
  if (req.method !== 'POST') {
    return res.status(405).json({ 
      error: 'Method not allowed',
      message: 'Only POST requests are accepted'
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
