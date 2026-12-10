


interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface ChatRequest {
  message: string;
  conversationHistory?: Message[];
}

interface ValidationResult {
  valid: boolean;
  error?: string;
  data?: ChatRequest;
}


export function validateChatRequest(body: any): ValidationResult {
  
  if (!body || typeof body !== 'object') {
    return {
      valid: false,
      error: 'Request body is required',
    };
  }

  const { message, conversationHistory } = body;

  
  if (!message) {
    return {
      valid: false,
      error: 'Message is required',
    };
  }

  if (typeof message !== 'string') {
    return {
      valid: false,
      error: 'Message must be a string',
    };
  }

  
  const sanitizedMessage = sanitizeInput(message);

  if (sanitizedMessage.length === 0) {
    return {
      valid: false,
      error: 'Message cannot be empty',
    };
  }

  if (sanitizedMessage.length > 2000) {
    return {
      valid: false,
      error: 'Message too long (max 2000 characters)',
    };
  }

  
  let sanitizedHistory: Message[] = [];
  
  if (conversationHistory) {
    if (!Array.isArray(conversationHistory)) {
      return {
        valid: false,
        error: 'conversationHistory must be an array',
      };
    }

    if (conversationHistory.length > 20) {
      return {
        valid: false,
        error: 'Conversation history too long (max 20 messages)',
      };
    }

    
    for (const msg of conversationHistory) {
      if (!msg || typeof msg !== 'object') {
        return {
          valid: false,
          error: 'Invalid message format in conversation history',
        };
      }

      if (!['user', 'assistant', 'system'].includes(msg.role)) {
        return {
          valid: false,
          error: 'Invalid message role in conversation history',
        };
      }

      if (typeof msg.content !== 'string') {
        return {
          valid: false,
          error: 'Message content must be a string',
        };
      }

      sanitizedHistory.push({
        role: msg.role,
        content: sanitizeInput(msg.content),
      });
    }
  }

  
  return {
    valid: true,
    data: {
      message: sanitizedMessage,
      conversationHistory: sanitizedHistory,
    },
  };
}


export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[\x00-\x1F\x7F-\x9F]/g, '') 
    .replace(/<script[^>]*>.*?<\/script>/gi, '') 
    .replace(/<[^>]+>/g, '') 
    .slice(0, 2000); 
}


export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 100;
}


export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^\+?[1-9]\d{1,14}$/; 
  return phoneRegex.test(phone.replace(/[\s\-()]/g, ''));
}
