import { describe, it, expect } from 'vitest';
import { cn } from '../../lib/utils';

describe('utils', () => {
  describe('cn', () => {
    it('merges class names', () => {
      const result = cn('foo', 'bar');
      expect(result).toBe('foo bar');
    });

    it('handles conditional classes', () => {
      const isActive = false;
      const result = cn('foo', isActive && 'bar', 'baz');
      expect(result).toBe('foo baz');
    });

    it('merges Tailwind classes correctly', () => {
      const result = cn('p-4', 'p-8');
      // tailwind-merge should keep only the last padding class
      expect(result).toBe('p-8');
    });

    it('handles arrays of classes', () => {
      const result = cn(['foo', 'bar'], 'baz');
      expect(result).toBe('foo bar baz');
    });

    it('handles objects with boolean values', () => {
      const result = cn({ foo: true, bar: false, baz: true });
      expect(result).toBe('foo baz');
    });

    it('handles undefined and null', () => {
      const result = cn('foo', undefined, null, 'bar');
      expect(result).toBe('foo bar');
    });

    it('handles empty strings', () => {
      const result = cn('foo', '', 'bar');
      expect(result).toBe('foo bar');
    });

    it('deduplicates classes', () => {
      const result = cn('foo', 'foo', 'bar');
      expect(result).toContain('foo');
      expect(result).toContain('bar');
    });

    it('merges conflicting Tailwind classes intelligently', () => {
      const result = cn('bg-red-500', 'bg-blue-500');
      // Should keep only the last background class
      expect(result).toBe('bg-blue-500');
    });

    it('handles complex Tailwind class combinations', () => {
      const result = cn(
        'px-4 py-2',
        'hover:bg-blue-500',
        'dark:bg-gray-800'
      );
      expect(result).toContain('px-4');
      expect(result).toContain('py-2');
      expect(result).toContain('hover:bg-blue-500');
      expect(result).toContain('dark:bg-gray-800');
    });

    it('returns empty string for no arguments', () => {
      const result = cn();
      expect(result).toBe('');
    });
  });
});
