/**
 * AI Chatbot Integration (Secure)
 * Communicates with backend API - API key never exposed to client
 */

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

/**
 * Generate AI response using secure backend API
 * API key is protected in Vercel serverless function
 */
export async function getAIResponse(
  userMessage: string,
  conversationHistory: Message[] = []
): Promise<string> {
  try {
    // Call secure backend API (no API key in frontend!)
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: userMessage,
        conversationHistory,
      }),
    });

    // Handle rate limiting
    if (response.status === 429) {
      const data = await response.json();
      return `I'm receiving too many requests right now. Please try again in ${data.retryAfter} seconds.`;
    }

    // Handle other errors
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.response || 'I apologize, but I could not generate a response.';
  } catch (error) {
    console.error('🤖 AI Chatbot error:', error);
    
    // Fallback to pattern-based responses if API is down
    return getFallbackResponse(userMessage);
  }
}

/**
 * Fallback responses when API is unavailable
 */
function getFallbackResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();

  // Skills questions
  if (lowerMessage.includes('skill') || lowerMessage.includes('tech')) {
    return "Sahil specializes in React, TypeScript, Node.js, and Python. He has 44+ technical skills including modern frameworks, databases, cloud platforms, and AI/ML technologies. Check out the Skills section for details!";
  }

  // Experience questions
  if (lowerMessage.includes('experience') || lowerMessage.includes('work') || lowerMessage.includes('intern')) {
    return "Sahil has completed 6 internships including Web Development at Vault-Tec Security and MERN Stack at Zidio Development. Each role involved building real-world applications and solving complex problems.";
  }

  // Projects questions
  if (lowerMessage.includes('project')) {
    return "Sahil has built 6 major projects including SAHIL OS (this portfolio!), Amoura (AI platform), and TerrorShield (ML security system). Each project demonstrates full-stack development and AI integration skills.";
  }

  // Education questions
  if (lowerMessage.includes('education') || lowerMessage.includes('study') || lowerMessage.includes('university')) {
    return "Sahil is pursuing B.Tech in Computer Science at MMDU University, Haryana (2024-2028) with a CGPA of 7.98. He also holds 13 industry certifications from top organizations.";
  }

  // Contact questions
  if (lowerMessage.includes('contact') || lowerMessage.includes('hire') || lowerMessage.includes('email')) {
    return "You can reach Sahil at itzsahilg1@gmail.com or +91-8685088180. Connect on LinkedIn or check out his GitHub (@itzsahil-prog) for code samples. He's actively seeking full-stack development opportunities!";
  }

  // Portfolio questions
  if (lowerMessage.includes('portfolio') || lowerMessage.includes('sahil os')) {
    return "SAHIL OS is an interactive cyberpunk-themed portfolio with 24 functional desktop apps including WhatsApp, Weather, Maps, Music Player, Blog, and Notes. It's built with React 19, TypeScript, and Motion. Try opening some apps!";
  }

  // AI/ML questions
  if (lowerMessage.includes('ai') || lowerMessage.includes('machine learning') || lowerMessage.includes('ml')) {
    return "Sahil has strong AI/ML experience with TensorFlow, PyTorch, and multiple AI platforms. He's built projects like TerrorShield (ML security), Amoura (AI mental health), and PromptCoder (GPT integration).";
  }

  // Greeting
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return "Hello! I'm Sahil's AI assistant. I can answer questions about his experience, skills, projects, and portfolio features. What would you like to know?";
  }

  // Default response
  return "I'm Sahil's AI assistant! Ask me about his technical skills, work experience, projects, or education. I can also help you explore the portfolio features. What interests you?";
}

/**
 * Get suggested questions for users
 */
export function getSuggestedQuestions(): string[] {
  return [
    "What are Sahil's main technical skills?",
    "Tell me about Sahil's work experience",
    "What projects has Sahil built?",
    "What is SAHIL OS?",
    "How can I contact Sahil?",
    "What certifications does Sahil have?",
    "What's Sahil's education background?",
    "Does Sahil have AI/ML experience?",
  ];
}

/**
 * Check if AI API is available
 * Always returns true since we have fallback responses
 */
export function isAIConfigured(): boolean {
  return true; // Backend handles API key, frontend always has fallback
}
