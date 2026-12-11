import { z } from 'zod';

// Message schema for conversation history
const messageSchema = z.object({
  role: z.enum(['user', 'assistant', 'system']),
  content: z.string().min(1).max(2000),
});

// Chat message schema: message 1-2000 chars, conversationHistory max 20 messages
// Block HTML tags and special characters
export const chatMessageSchema = z.object({
  message: z
    .string()
    .min(1, 'Message cannot be empty')
    .max(2000, 'Message too long (max 2000 characters)')
    .refine((val) => !/<|>/.test(val), {
      message: 'Message contains invalid characters',
    }),
  conversationHistory: z
    .array(messageSchema)
    .max(20, 'Conversation history too long (max 20 messages)')
    .optional(),
});

// Contact form schema: name, email, subject, message 10-5000 chars
// Name field uses regex validation for letters, spaces, hyphens, apostrophes
export const contactFormSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name too long (max 100 characters)')
    .regex(/^[a-zA-Z\s'\-]+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes'),
  email: z
    .string()
    .email('Invalid email format')
    .max(100, 'Email too long (max 100 characters)'),
  subject: z
    .string()
    .min(1, 'Subject is required')
    .max(200, 'Subject too long (max 200 characters)'),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(5000, 'Message too long (max 5000 characters)')
    .refine((val) => !/<|>/.test(val), {
      message: 'Message contains invalid characters',
    }),
});

// Feedback schema: name, content 1-2000 chars
export const feedbackSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name too long (max 100 characters)')
    .regex(/^[a-zA-Z\s'\-]+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes'),
  content: z
    .string()
    .min(1, 'Content cannot be empty')
    .max(2000, 'Content too long (max 2000 characters)')
    .refine((val) => !/<|>/.test(val), {
      message: 'Content contains invalid characters',
    }),
});

// Export TypeScript types using z.infer<>
export type ChatMessage = z.infer<typeof chatMessageSchema>;
export type ContactForm = z.infer<typeof contactFormSchema>;
export type Feedback = z.infer<typeof feedbackSchema>;
export type Message = z.infer<typeof messageSchema>;
