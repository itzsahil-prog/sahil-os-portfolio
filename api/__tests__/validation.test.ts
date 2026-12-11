import { describe, it, expect } from 'vitest';
import { 
  validateChatRequest, 
  validateContactForm, 
  validateFeedback,
  sanitizeInput,
  sanitizeHtml,
  isValidEmail,
  isValidPhone
} from '../lib/validation';

describe('validation', () => {
  describe('validateChatRequest', () => {
    it('validates valid chat request', () => {
      const body = {
        message: 'Hello, AI!',
        conversationHistory: [],
      };
      const result = validateChatRequest(body);
      expect(result.success).toBe(true);
      expect(result.data?.message).toBe('Hello, AI!');
    });

    it('rejects empty message', () => {
      const body = {
        message: '',
        conversationHistory: [],
      };
      const result = validateChatRequest(body);
      expect(result.success).toBe(false);
    });

    it('sanitizes HTML in message', () => {
      const body = {
        message: 'Hello <script>alert(1)</script>',
        conversationHistory: [],
      };
      const result = validateChatRequest(body);
      expect(result.success).toBe(true);
      expect(result.data?.message).not.toContain('<script>');
    });

    it('handles missing body', () => {
      const result = validateChatRequest(null);
      expect(result.success).toBe(false);
    });

    it('validates conversation history', () => {
      const body = {
        message: 'Follow-up question',
        conversationHistory: [
          { role: 'user' as const, content: 'First message' },
          { role: 'assistant' as const, content: 'First response' },
        ],
      };
      const result = validateChatRequest(body);
      expect(result.success).toBe(true);
    });
  });

  describe('validateContactForm', () => {
    it('validates valid contact form', () => {
      const body = {
        name: 'John Doe',
        email: 'john@example.com',
        subject: 'Question',
        message: 'Hello!',
      };
      const result = validateContactForm(body);
      expect(result.success).toBe(true);
      expect(result.data?.email).toBe('john@example.com');
    });

    it('rejects invalid email', () => {
      const body = {
        name: 'John Doe',
        email: 'invalid-email',
        subject: 'Question',
        message: 'Hello!',
      };
      const result = validateContactForm(body);
      expect(result.success).toBe(false);
    });

    it('rejects missing required fields', () => {
      const body = {
        name: 'John Doe',
      };
      const result = validateContactForm(body);
      expect(result.success).toBe(false);
    });

    it('sanitizes form inputs', () => {
      const body = {
        name: 'John <b>Doe</b>',
        email: 'john@example.com',
        subject: '<script>alert(1)</script>',
        message: 'Hello <img src=x>',
      };
      const result = validateContactForm(body);
      expect(result.success).toBe(true);
      expect(result.data?.name).not.toContain('<b>');
    });
  });

  describe('validateFeedback', () => {
    it('validates valid feedback', () => {
      const body = {
        name: 'John Doe',
        content: 'Great site!',
      };
      const result = validateFeedback(body);
      expect(result.success).toBe(true);
    });

    it('rejects empty content', () => {
      const body = {
        name: 'John Doe',
        content: '',
      };
      const result = validateFeedback(body);
      expect(result.success).toBe(false);
    });

    it('sanitizes feedback content', () => {
      const body = {
        name: 'John Doe',
        content: 'Great <script>alert(1)</script> site!',
      };
      const result = validateFeedback(body);
      expect(result.success).toBe(true);
      expect(result.data?.content).not.toContain('<script>');
    });
  });

  describe('sanitizeInput', () => {
    it('removes HTML tags', () => {
      const result = sanitizeInput('<div>Hello</div>');
      expect(result).toBe('Hello');
    });

    it('removes script tags', () => {
      const result = sanitizeInput('Hello<script>alert(1)</script>World');
      expect(result).toBe('HelloWorld');
    });

    it('removes control characters', () => {
      const result = sanitizeInput('Hello\x00\x1F World');
      expect(result).toBe('Hello World');
    });

    it('trims whitespace', () => {
      const result = sanitizeInput('  Hello World  ');
      expect(result).toBe('Hello World');
    });

    it('limits length to 5000 characters', () => {
      const longString = 'a'.repeat(6000);
      const result = sanitizeInput(longString);
      expect(result.length).toBe(5000);
    });
  });

  describe('sanitizeHtml', () => {
    it('escapes HTML entities', () => {
      const result = sanitizeHtml('<div>Hello & "World"</div>');
      expect(result).toContain('&lt;');
      expect(result).toContain('&gt;');
      expect(result).toContain('&amp;');
      expect(result).toContain('&quot;');
    });

    it('escapes single quotes', () => {
      const result = sanitizeHtml("It's a test");
      expect(result).toContain('&#x27;');
    });

    it('escapes forward slashes', () => {
      const result = sanitizeHtml('http://example.com');
      expect(result).toContain('&#x2F;');
    });
  });

  describe('isValidEmail', () => {
    it('validates correct email', () => {
      expect(isValidEmail('test@example.com')).toBe(true);
    });

    it('rejects email without @', () => {
      expect(isValidEmail('testexample.com')).toBe(false);
    });

    it('rejects email without domain', () => {
      expect(isValidEmail('test@')).toBe(false);
    });

    it('rejects email without TLD', () => {
      expect(isValidEmail('test@example')).toBe(false);
    });

    it('rejects emails longer than 100 characters', () => {
      const longEmail = 'a'.repeat(90) + '@example.com';
      expect(isValidEmail(longEmail)).toBe(false);
    });
  });

  describe('isValidPhone', () => {
    it('validates E.164 format', () => {
      expect(isValidPhone('+12345678901')).toBe(true);
    });

    it('handles phone with spaces', () => {
      expect(isValidPhone('+1 234 567 8901')).toBe(true);
    });

    it('handles phone with dashes', () => {
      expect(isValidPhone('+1-234-567-8901')).toBe(true);
    });

    it('handles phone with parentheses', () => {
      expect(isValidPhone('+1 (234) 567-8901')).toBe(true);
    });

    it('rejects invalid phone', () => {
      expect(isValidPhone('abc')).toBe(false);
    });

    it('rejects phone starting with 0', () => {
      expect(isValidPhone('01234567890')).toBe(false);
    });
  });
});
