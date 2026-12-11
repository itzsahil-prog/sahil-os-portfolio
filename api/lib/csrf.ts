import crypto from 'crypto';

const CSRF_SECRET = process.env.CSRF_SECRET || 'dev_secret_change_in_production';
const TOKEN_EXPIRY_MS = 60 * 60 * 1000; // 1 hour

export function generateCsrfToken(sessionId: string): string {
  const timestamp = Date.now();
  const payload = `${sessionId}:${timestamp}`;
  const hmac = crypto.createHmac('sha256', CSRF_SECRET);
  hmac.update(payload);
  const signature = hmac.digest('hex');
  
  // Token format: timestamp.signature
  return `${timestamp}.${signature}`;
}

export function validateCsrfToken(token: string, sessionId: string): boolean {
  if (!token || !sessionId) return false;
  
  try {
    const [timestampStr, receivedSignature] = token.split('.');
    const timestamp = parseInt(timestampStr, 10);
    
    // Check expiry
    if (Date.now() - timestamp > TOKEN_EXPIRY_MS) {
      return false;
    }
    
    // Verify signature
    const payload = `${sessionId}:${timestamp}`;
    const hmac = crypto.createHmac('sha256', CSRF_SECRET);
    hmac.update(payload);
    const expectedSignature = hmac.digest('hex');
    
    // Constant-time comparison to prevent timing attacks
    return crypto.timingSafeEqual(
      Buffer.from(receivedSignature),
      Buffer.from(expectedSignature)
    );
  } catch (error) {
    return false;
  }
}

// Generate session ID from request metadata
export function generateSessionId(ip: string, userAgent: string): string {
  const hash = crypto.createHash('sha256');
  hash.update(`${ip}:${userAgent}`);
  return hash.digest('hex');
}
