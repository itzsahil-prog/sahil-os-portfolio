# API Documentation

This document describes all API routes, Firebase Firestore collections, and environment variables used in SAHIL OS.

---

## Table of Contents

- [API Routes](#api-routes)
  - [POST /api/chat](#post-apichat)
  - [GET /api/csrf-token](#get-apicsrf-token)
- [Firebase Firestore](#firebase-firestore)
  - [Collections](#collections)
  - [Data Structure](#data-structure)
- [Environment Variables](#environment-variables)
- [Rate Limiting](#rate-limiting)
- [Error Handling](#error-handling)
- [Example Requests](#example-requests)

---

## API Routes

### POST /api/chat

AI chatbot endpoint powered by Google Gemini API with rate limiting and CSRF protection.

**Endpoint:** `POST /api/chat`

**Headers:**
```
Content-Type: application/json
X-CSRF-Token: <token from /api/csrf-token>
```

**Request Body:**
```json
{
  "message": "Hello, how are you?",
  "conversationHistory": [
    {
      "role": "user",
      "content": "Previous message"
    },
    {
      "role": "assistant",
      "content": "Previous response"
    }
  ]
}
```

**Request Schema:**
- `message` (string, required): User's message to the AI (1-2000 characters)
- `conversationHistory` (array, optional): Array of previous conversation turns
  - `role` (string): Either "user" or "assistant"
  - `content` (string): Message content

**Response (200 OK):**
```json
{
  "response": "AI-generated response text here",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

**Response Schema:**
- `response` (string): AI-generated response
- `timestamp` (string): ISO 8601 timestamp

**Error Responses:**

| Status | Error Code | Description |
|--------|------------|-------------|
| 400 | `Invalid request` | Missing or invalid request body |
| 403 | `Invalid CSRF token` | CSRF token is missing or invalid |
| 429 | `Rate limit exceeded` | Too many requests (10 req/min per IP) |
| 500 | `Internal server error` | Server-side error |

**Error Response Example:**
```json
{
  "error": "Rate limit exceeded",
  "message": "Too many requests. Please try again later.",
  "retryAfter": 45
}
```

**Rate Limiting:**
- **Limit:** 10 requests per minute per IP address
- **Implementation:** Redis sliding window algorithm via Upstash
- **Headers:** No rate limit headers exposed (security consideration)
- **Retry After:** Included in 429 response (seconds until next allowed request)

**CSRF Protection:**
- All POST requests require a valid CSRF token
- Token must be obtained from `/api/csrf-token` before making requests
- Token expires after 1 hour
- Token validation uses HMAC-SHA256 with session fingerprinting

**CORS:**
- Allowed origins:
  - `https://sahil-goyal.runs-on.dev`
  - `https://sahil-os-portfolio.vercel.app`
  - `http://localhost:5173` (development)
- Credentials: Allowed
- Methods: `POST, OPTIONS`

---

### GET /api/csrf-token

Generates a CSRF token for authenticated API requests.

**Endpoint:** `GET /api/csrf-token`

**Headers:**
```
Content-Type: application/json
```

**Request:** No body required

**Response (200 OK):**
```json
{
  "csrfToken": "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6",
  "expiresIn": 3600
}
```

**Response Schema:**
- `csrfToken` (string): Generated CSRF token (60 characters)
- `expiresIn` (number): Token validity duration in seconds (3600 = 1 hour)

**Token Generation:**
- Uses HMAC-SHA256 for token generation
- Session ID generated from: `IP address + User-Agent + timestamp`
- Token is deterministic for the same session within validity period
- No server-side token storage required (stateless validation)

**Error Response (500):**
```json
{
  "error": "Failed to generate CSRF token"
}
```

**CORS:**
- Allowed origins: Same as `/api/chat`
- Credentials: Allowed
- Methods: `GET, OPTIONS`

---

## Firebase Firestore

### Collections

SAHIL OS uses the following Firestore collections:

| Collection | Purpose | Public Access |
|------------|---------|---------------|
| `contact_messages` | Contact form submissions | Write: Yes, Read: Admin only |
| `feedbacks` | Public feedback wall posts | Read/Write: Yes |
| `stats` | Visitor statistics | Read: Yes, Write: Admin only |
| `blog` | Blog posts (future feature) | Read: Yes, Write: Admin only |

### Data Structure

#### `contact_messages` Collection

Stores contact form submissions.

```typescript
interface ContactMessage {
  id: string;              // Auto-generated document ID
  name: string;            // Sender's name
  email: string;           // Sender's email
  subject: string;         // Message subject
  message: string;         // Message content
  timestamp: Timestamp;    // Firestore server timestamp
  status: "new" | "read" | "replied";  // Message status
  ipAddress?: string;      // Optional IP for spam prevention
}
```

**Example Document:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I'd like to discuss a potential project...",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "status": "new"
}
```

**Firestore Security Rules:**
```javascript
match /contact_messages/{messageId} {
  // Anyone can create (submit contact form)
  allow create: if request.resource.data.keys().hasAll(['name', 'email', 'message']);
  
  // Only authenticated admins can read
  allow read: if request.auth != null && request.auth.token.admin == true;
  
  // Only authenticated admins can update
  allow update: if request.auth != null && request.auth.token.admin == true;
}
```

---

#### `feedbacks` Collection

Public feedback wall where visitors can leave comments.

```typescript
interface Feedback {
  id: string;              // Auto-generated document ID
  name: string;            // Commenter's name
  message: string;         // Feedback message
  rating?: number;         // Optional rating (1-5)
  timestamp: Timestamp;    // Firestore server timestamp
  approved: boolean;       // Moderation flag
}
```

**Example Document:**
```json
{
  "name": "Jane Smith",
  "message": "Amazing portfolio! Love the OS design.",
  "rating": 5,
  "timestamp": "2024-01-15T10:30:00.000Z",
  "approved": true
}
```

**Firestore Security Rules:**
```javascript
match /feedbacks/{feedbackId} {
  // Anyone can read approved feedback
  allow read: if resource.data.approved == true;
  
  // Anyone can create feedback (requires moderation)
  allow create: if request.resource.data.keys().hasAll(['name', 'message']);
  
  // Only authenticated admins can approve/delete
  allow update, delete: if request.auth != null && request.auth.token.admin == true;
}
```

---

#### `stats` Collection

Tracks visitor statistics and analytics.

```typescript
interface Stats {
  id: "visitor_count";     // Single document ID
  count: number;           // Total visitor count
  lastUpdated: Timestamp;  // Last update timestamp
  dailyVisits: {
    [date: string]: number;  // Daily breakdown
  };
}
```

**Example Document:**
```json
{
  "count": 1234,
  "lastUpdated": "2024-01-15T10:30:00.000Z",
  "dailyVisits": {
    "2024-01-15": 45,
    "2024-01-14": 38,
    "2024-01-13": 52
  }
}
```

---

#### `blog` Collection (Future Feature)

Planned blog post storage.

```typescript
interface BlogPost {
  id: string;              // Auto-generated or slug
  title: string;           // Post title
  slug: string;            // URL-friendly slug
  content: string;         // Markdown content
  excerpt: string;         // Short description
  author: string;          // Author name
  tags: string[];          // Post tags
  published: boolean;      // Publish status
  publishedAt: Timestamp;  // Publish date
  updatedAt: Timestamp;    // Last update
  coverImage?: string;     // Optional cover image URL
}
```

---

## Environment Variables

### Required Variables

**Google Gemini AI:**
```env
GEMINI_API_KEY=your_gemini_api_key_here
```
- **Description:** API key for Google Gemini AI
- **Required:** Yes (for AI chatbot)
- **Get it:** [https://ai.google.dev/](https://ai.google.dev/)
- **Used in:** `api/lib/gemini.ts`

**Upstash Redis (Rate Limiting):**
```env
KV_REST_API_URL=https://your-redis-instance.upstash.io
KV_REST_API_TOKEN=your_redis_rest_api_token
```
- **Description:** Upstash Redis REST API credentials
- **Required:** Yes (for rate limiting)
- **Get it:** [https://upstash.com/](https://upstash.com/)
- **Used in:** `api/lib/rateLimit.ts`, `api/lib/redis.ts`

### Firebase Configuration

Firebase credentials are stored in `firebase-applet-config.json`:

```json
{
  "projectId": "your-project-id",
  "appId": "your-app-id",
  "apiKey": "your-firebase-api-key",
  "authDomain": "your-project.firebaseapp.com",
  "firestoreDatabaseId": "your-firestore-database-id",
  "storageBucket": "your-project.firebasestorage.app",
  "messagingSenderId": "your-messaging-sender-id",
  "measurementId": ""
}
```

> **Note:** Firebase API keys are safe to expose in client-side code. Security is controlled by Firestore Security Rules.

### Optional Variables

**CSRF Secret (Auto-generated if not provided):**
```env
CSRF_SECRET=your_32_character_secret_key
```
- **Description:** Secret key for CSRF token generation
- **Required:** No (auto-generated from environment if missing)
- **Used in:** `api/lib/csrf.ts`

---

## Rate Limiting

### Implementation

SAHIL OS uses Upstash Redis with a **sliding window algorithm** for rate limiting.

**Configuration:**
- **Window Size:** 60 seconds (1 minute)
- **Max Requests:** 10 requests per window
- **Identifier:** Client IP address (from `x-forwarded-for` or `x-real-ip` headers)

**Algorithm:**
```typescript
// Pseudo-code
const key = `rate_limit:${clientIp}`;
const currentCount = await redis.get(key);

if (currentCount >= 10) {
  return { allowed: false, retryAfter: ttl };
}

await redis.incr(key);
await redis.expire(key, 60);
return { allowed: true };
```

**Rate Limit Response:**
```json
{
  "allowed": false,
  "retryAfter": 45
}
```

### Bypassing Rate Limits (Development)

For local development, you can temporarily disable rate limiting:

```typescript
// api/lib/rateLimit.ts
export async function checkRateLimit(identifier: string) {
  if (process.env.NODE_ENV === 'development') {
    return { allowed: true, retryAfter: 0 };
  }
  // ... normal rate limit logic
}
```

---

## Error Handling

All API endpoints return consistent error responses:

```typescript
interface ErrorResponse {
  error: string;        // Error code (e.g., "Rate limit exceeded")
  message: string;      // Human-readable error message
  retryAfter?: number;  // Optional: seconds until retry (for 429)
}
```

### Common Error Codes

| HTTP Status | Error | Reason | Action |
|-------------|-------|--------|--------|
| 400 | `Invalid request` | Missing/malformed request body | Check request format |
| 403 | `Invalid CSRF token` | Missing or expired CSRF token | Obtain new token from `/api/csrf-token` |
| 405 | `Method not allowed` | Wrong HTTP method | Use correct method (GET/POST) |
| 429 | `Rate limit exceeded` | Too many requests | Wait `retryAfter` seconds |
| 500 | `Internal server error` | Server-side error | Retry after a delay |

### Error Handling Best Practices

```typescript
try {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': csrfToken,
    },
    body: JSON.stringify({ message, conversationHistory }),
  });

  if (!response.ok) {
    const error = await response.json();
    
    if (response.status === 429) {
      // Rate limited - retry after delay
      setTimeout(() => retryRequest(), error.retryAfter * 1000);
    } else if (response.status === 403) {
      // CSRF token expired - get new token
      await refreshCsrfToken();
      retryRequest();
    } else {
      // Other errors
      showErrorToUser(error.message);
    }
    return;
  }

  const data = await response.json();
  // Handle success
} catch (error) {
  // Network error
  console.error('Network error:', error);
}
```

---

## Example Requests

### cURL Examples

**Get CSRF Token:**
```bash
curl -X GET https://sahil-os-portfolio.vercel.app/api/csrf-token \
  -H "Content-Type: application/json"
```

**Send Chat Message:**
```bash
curl -X POST https://sahil-os-portfolio.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -H "X-CSRF-Token: your_csrf_token_here" \
  -d '{
    "message": "Hello, what can you do?",
    "conversationHistory": []
  }'
```

### JavaScript Fetch Examples

**Get CSRF Token:**
```javascript
async function getCsrfToken() {
  const response = await fetch('/api/csrf-token', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  
  if (!response.ok) {
    throw new Error('Failed to get CSRF token');
  }
  
  const data = await response.json();
  return data.csrfToken;
}
```

**Send Chat Message:**
```javascript
async function sendChatMessage(message, conversationHistory = []) {
  // Get CSRF token first
  const csrfToken = await getCsrfToken();
  
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': csrfToken,
    },
    body: JSON.stringify({
      message,
      conversationHistory,
    }),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message);
  }
  
  const data = await response.json();
  return data.response;
}

// Usage
try {
  const response = await sendChatMessage('Tell me about SAHIL OS');
  console.log('AI Response:', response);
} catch (error) {
  console.error('Error:', error.message);
}
```

**With Conversation History:**
```javascript
const conversationHistory = [
  { role: 'user', content: 'What is React?' },
  { role: 'assistant', content: 'React is a JavaScript library...' },
  { role: 'user', content: 'Tell me more about hooks' },
];

const response = await sendChatMessage(
  'Explain useState hook',
  conversationHistory
);
```

### React Hook Example

```typescript
import { useState, useCallback } from 'react';

function useChatbot() {
  const [csrfToken, setCsrfToken] = useState<string | null>(null);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch CSRF token on mount
  useEffect(() => {
    async function fetchToken() {
      try {
        const response = await fetch('/api/csrf-token');
        const data = await response.json();
        setCsrfToken(data.csrfToken);
      } catch (err) {
        setError('Failed to initialize chatbot');
      }
    }
    fetchToken();
  }, []);

  const sendMessage = useCallback(async (message: string) => {
    if (!csrfToken) {
      setError('CSRF token not initialized');
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken,
        },
        body: JSON.stringify({
          message,
          conversationHistory,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message);
      }

      const data = await response.json();
      
      // Update conversation history
      setConversationHistory(prev => [
        ...prev,
        { role: 'user', content: message },
        { role: 'assistant', content: data.response },
      ]);

      return data.response;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [csrfToken, conversationHistory]);

  return { sendMessage, loading, error, conversationHistory };
}
```

---

## Security Considerations

### Input Validation

All user inputs are validated before processing:

```typescript
// api/lib/validation.ts
import { z } from 'zod';

export const chatRequestSchema = z.object({
  message: z.string().min(1).max(2000),
  conversationHistory: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string(),
  })).optional(),
});
```

### Sanitization

User-generated content is sanitized before display:

```typescript
import DOMPurify from 'dompurify';

const sanitizedMessage = DOMPurify.sanitize(userMessage);
```

### CSRF Protection

- All state-changing requests require CSRF tokens
- Tokens are session-specific (IP + User-Agent fingerprint)
- Tokens expire after 1 hour
- Stateless validation using HMAC signatures

### Rate Limiting

- Prevents abuse and DoS attacks
- 10 requests per minute per IP
- Sliding window algorithm for fair distribution
- Transparent retry-after guidance

### CORS

- Strict origin whitelisting
- Credentials allowed only for trusted origins
- Preflight requests handled correctly

---

## Testing API Routes

### Local Testing

```bash
# Start development server
npm run dev

# In another terminal, test endpoints
curl -X GET http://localhost:5173/api/csrf-token
curl -X POST http://localhost:5173/api/chat \
  -H "Content-Type: application/json" \
  -H "X-CSRF-Token: $(curl -s http://localhost:5173/api/csrf-token | jq -r .csrfToken)" \
  -d '{"message": "Hello"}'
```

### Automated Testing

```typescript
// tests/api/chat.test.ts
import { describe, it, expect } from 'vitest';

describe('POST /api/chat', () => {
  it('should require CSRF token', async () => {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Hello' }),
    });
    
    expect(response.status).toBe(403);
    const data = await response.json();
    expect(data.error).toBe('Invalid CSRF token');
  });

  it('should enforce rate limiting', async () => {
    // Send 11 requests rapidly
    const requests = Array(11).fill(null).map(() =>
      fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': validToken,
        },
        body: JSON.stringify({ message: 'Hello' }),
      })
    );
    
    const responses = await Promise.all(requests);
    const rateLimited = responses.filter(r => r.status === 429);
    
    expect(rateLimited.length).toBeGreaterThan(0);
  });
});
```

---

## Support

For API-related issues or questions:

- **GitHub Issues:** [https://github.com/itzsahil-prog/sahil-os-portfolio/issues](https://github.com/itzsahil-prog/sahil-os-portfolio/issues)
- **Email:** Contact via the portfolio website
- **Documentation:** See [ARCHITECTURE.md](./ARCHITECTURE.md) for system design

---

**Last Updated:** 2024-12-20  
**API Version:** 1.0.0
