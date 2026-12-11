import { describe, it, expect } from 'vitest';
import { sanitizeText, sanitizeHtml, sanitizeUrl } from '../../lib/sanitize';

describe('sanitize', () => {
  describe('sanitizeText', () => {
    it('removes all HTML tags', () => {
      const input = '<script>alert("xss")</script>Hello';
      const result = sanitizeText(input);
      expect(result).toBe('Hello');
    });

    it('removes dangerous attributes', () => {
      const input = '<div onclick="alert(1)">Click me</div>';
      const result = sanitizeText(input);
      expect(result).toBe('Click me');
    });

    it('keeps text content', () => {
      const input = 'Hello World!';
      const result = sanitizeText(input);
      expect(result).toBe('Hello World!');
    });

    it('removes script tags completely', () => {
      const input = 'Before<script>evil()</script>After';
      const result = sanitizeText(input);
      expect(result).toBe('BeforeAfter');
    });

    it('handles empty strings', () => {
      const result = sanitizeText('');
      expect(result).toBe('');
    });

    it('handles special characters', () => {
      const input = 'Hello & goodbye < > "quotes"';
      const result = sanitizeText(input);
      expect(result).toContain('Hello');
    });
  });

  describe('sanitizeHtml', () => {
    it('allows safe HTML tags', () => {
      const input = '<p>Hello <strong>World</strong></p>';
      const result = sanitizeHtml(input);
      expect(result).toContain('<p>');
      expect(result).toContain('<strong>');
    });

    it('removes script tags', () => {
      const input = '<p>Hello</p><script>alert(1)</script>';
      const result = sanitizeHtml(input);
      expect(result).not.toContain('<script>');
      expect(result).toContain('<p>Hello</p>');
    });

    it('removes dangerous event handlers', () => {
      const input = '<p onclick="alert(1)">Click</p>';
      const result = sanitizeHtml(input);
      expect(result).not.toContain('onclick');
    });

    it('allows safe link attributes', () => {
      const input = '<a href="https://example.com" title="Example">Link</a>';
      const result = sanitizeHtml(input);
      expect(result).toContain('href');
      expect(result).toContain('https://example.com');
    });

    it('allows images with safe attributes', () => {
      const input = '<img src="https://example.com/img.jpg" alt="Image">';
      const result = sanitizeHtml(input);
      expect(result).toContain('src');
      expect(result).toContain('alt');
    });

    it('removes data attributes', () => {
      const input = '<div data-custom="value">Content</div>';
      const result = sanitizeHtml(input);
      expect(result).not.toContain('data-custom');
    });

    it('handles markdown-style code blocks', () => {
      const input = '<pre><code>const x = 1;</code></pre>';
      const result = sanitizeHtml(input);
      expect(result).toContain('<pre>');
      expect(result).toContain('<code>');
    });
  });

  describe('sanitizeUrl', () => {
    it('allows https URLs', () => {
      const input = 'https://example.com';
      const result = sanitizeUrl(input);
      expect(result).toBe('https://example.com');
    });

    it('allows http URLs', () => {
      const input = 'http://example.com';
      const result = sanitizeUrl(input);
      expect(result).toBe('http://example.com');
    });

    it('allows mailto URLs', () => {
      const input = 'mailto:test@example.com';
      const result = sanitizeUrl(input);
      expect(result).toBe('mailto:test@example.com');
    });

    it('allows tel URLs', () => {
      const input = 'tel:+1234567890';
      const result = sanitizeUrl(input);
      expect(result).toBe('tel:+1234567890');
    });

    it('blocks javascript URLs', () => {
      const input = 'javascript:alert(1)';
      const result = sanitizeUrl(input);
      expect(result).toBe('');
    });

    it('blocks data URLs', () => {
      const input = 'data:text/html,<script>alert(1)</script>';
      const result = sanitizeUrl(input);
      expect(result).toBe('');
    });

    it('handles malformed URLs', () => {
      const input = 'not a url';
      const result = sanitizeUrl(input);
      expect(result).toBe('');
    });

    it('removes script tags from URLs', () => {
      const input = '<script>alert(1)</script>https://example.com';
      const result = sanitizeUrl(input);
      expect(result).not.toContain('<script>');
    });
  });
});
