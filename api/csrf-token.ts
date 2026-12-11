import type { VercelRequest, VercelResponse } from '@vercel/node';
import { generateCsrfToken, generateSessionId } from './lib/csrf';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // CORS headers
  const allowedOrigins = [
    'https://sahil-goyal.runs-on.dev',
    'https://sahil-os-portfolio.vercel.app',
    'http://localhost:5173',
    'http://localhost:3000',
  ];

  const origin = req.headers.origin as string;
  if (allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Credentials', 'true');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const clientIp = (req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || 'unknown') as string;
    const userAgent = req.headers['user-agent'] || 'unknown';
    
    const sessionId = generateSessionId(clientIp, userAgent);
    const csrfToken = generateCsrfToken(sessionId);

    return res.status(200).json({
      csrfToken,
      expiresIn: 3600 // 1 hour in seconds
    });
  } catch (error) {
    console.error('CSRF token generation error:', error);
    return res.status(500).json({ error: 'Failed to generate CSRF token' });
  }
}
