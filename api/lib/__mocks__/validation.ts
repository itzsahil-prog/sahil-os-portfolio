import { vi } from 'vitest';

export const validateChatRequest = vi.fn().mockReturnValue({
  success: true,
  data: {
    message: 'Hello',
    conversationHistory: [],
  },
});

export const validateContactForm = vi.fn().mockReturnValue({
  success: true,
  data: {
    name: 'Test User',
    email: 'test@example.com',
    subject: 'Test',
    message: 'Test message',
  },
});

export const validateFeedback = vi.fn().mockReturnValue({
  success: true,
  data: {
    name: 'Test User',
    content: 'Test feedback',
  },
});

export const sanitizeInput = vi.fn((input: string) => input);
export const sanitizeHtml = vi.fn((input: string) => input);
export const isValidEmail = vi.fn((email: string) => email.includes('@'));
export const isValidPhone = vi.fn((phone: string) => phone.startsWith('+'));
