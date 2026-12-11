import { 
  chatMessageSchema, 
  contactFormSchema, 
  feedbackSchema,
  type ChatMessage,
  type ContactForm,
  type Feedback 
} from './schemas';

interface ValidationResult<T> {
  success: boolean;
  error?: string;
  data?: T;
}

export function validateChatRequest(body: any): ValidationResult<ChatMessage> {
  try {
    // Sanitize input before validation for defense in depth
    const sanitizedBody = {
      message: typeof body?.message === 'string' ? sanitizeInput(body.message) : body?.message,
      conversationHistory: Array.isArray(body?.conversationHistory)
        ? body.conversationHistory.map((msg: any) => ({
            ...msg,
            content: typeof msg?.content === 'string' ? sanitizeInput(msg.content) : msg?.content,
          }))
        : body?.conversationHistory,
    };

    const result = chatMessageSchema.safeParse(sanitizedBody);
    
    if (!result.success) {
      const errorMessage = result.error.issues[0]?.message || 'Invalid request';
      return {
        success: false,
        error: errorMessage,
      };
    }

    return {
      success: true,
      data: result.data,
    };
  } catch (error) {
    return {
      success: false,
      error: 'Request body is required',
    };
  }
}

export function validateContactForm(body: any): ValidationResult<ContactForm> {
  try {
    // Sanitize input before validation
    const sanitizedBody = {
      name: typeof body?.name === 'string' ? sanitizeInput(body.name) : body?.name,
      email: typeof body?.email === 'string' ? body.email.trim() : body?.email,
      subject: typeof body?.subject === 'string' ? sanitizeInput(body.subject) : body?.subject,
      message: typeof body?.message === 'string' ? sanitizeInput(body.message) : body?.message,
    };

    const result = contactFormSchema.safeParse(sanitizedBody);
    
    if (!result.success) {
      const errorMessage = result.error.issues[0]?.message || 'Invalid form data';
      return {
        success: false,
        error: errorMessage,
      };
    }

    return {
      success: true,
      data: result.data,
    };
  } catch (error) {
    return {
      success: false,
      error: 'Request body is required',
    };
  }
}

export function validateFeedback(body: any): ValidationResult<Feedback> {
  try {
    // Sanitize input before validation
    const sanitizedBody = {
      name: typeof body?.name === 'string' ? sanitizeInput(body.name) : body?.name,
      content: typeof body?.content === 'string' ? sanitizeInput(body.content) : body?.content,
    };

    const result = feedbackSchema.safeParse(sanitizedBody);
    
    if (!result.success) {
      const errorMessage = result.error.issues[0]?.message || 'Invalid feedback data';
      return {
        success: false,
        error: errorMessage,
      };
    }

    return {
      success: true,
      data: result.data,
    };
  } catch (error) {
    return {
      success: false,
      error: 'Request body is required',
    };
  }
}

// Helper function for defense in depth: HTML entity encoding and sanitization
export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[\x00-\x1F\x7F-\x9F]/g, '') // Remove control characters
    .replace(/<script[^>]*>.*?<\/script>/gi, '') // Remove script tags
    .replace(/<[^>]+>/g, '') // Remove HTML tags
    .slice(0, 5000); // Limit max length
}

export function sanitizeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 100;
}

export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^\+?[1-9]\d{1,14}$/; // E.164 format
  return phoneRegex.test(phone.replace(/[\s\-()]/g, ''));
}
