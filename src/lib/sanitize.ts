import DOMPurify from 'dompurify';

// Strict sanitization for user input (no HTML allowed)
export function sanitizeText(input: string): string {
  return DOMPurify.sanitize(input, {
    ALLOWED_TAGS: [],  // No HTML tags
    ALLOWED_ATTR: [],  // No attributes
    KEEP_CONTENT: true  // Keep text content
  });
}

// Moderate sanitization for markdown-rendered content
export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      'p', 'br', 'strong', 'em', 'u', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'ul', 'ol', 'li', 'blockquote', 'code', 'pre', 'a', 'img'
    ],
    ALLOWED_ATTR: {
      'a': ['href', 'title', 'target', 'rel'],
      'img': ['src', 'alt', 'title', 'width', 'height']
    },
    ALLOW_DATA_ATTR: false,
    ALLOWED_URI_REGEXP: /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|cid|xmpp):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i,
  });
}

// Sanitize URLs (for link safety)
export function sanitizeUrl(url: string): string {
  const sanitized = DOMPurify.sanitize(url, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });
  
  // Only allow http(s), mailto, tel
  if (!/^(https?:\/\/|mailto:|tel:)/i.test(sanitized)) {
    return '';
  }
  
  return sanitized;
}
