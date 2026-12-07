import { PORTFOLIO_CONTEXT } from './portfolioContext';

/**
 * Gemini AI Client
 * Handles secure communication with Google Gemini API
 */

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

/**
 * Generate AI response using Google Gemini API
 * API key is stored securely in Vercel environment variables
 */
export async function generateAIResponse(
  userMessage: string,
  conversationHistory: Message[] = []
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error('GEMINI_API_KEY not configured in environment');
  }

  try {
    // Build conversation context
    const conversationContext = conversationHistory
      .map((msg) => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
      .join('\n');

    const fullPrompt = `${PORTFOLIO_CONTEXT}\n\n${conversationContext}\n\nUser: ${userMessage}\n\nAssistant:`;

    // Call Gemini API (server-side only - key is secure)
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: fullPrompt,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 300,
            topP: 0.8,
            topK: 40,
          },
          safetySettings: [
            {
              category: 'HARM_CATEGORY_HARASSMENT',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE',
            },
            {
              category: 'HARM_CATEGORY_HATE_SPEECH',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE',
            },
            {
              category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE',
            },
            {
              category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE',
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Gemini API error: ${response.status} - ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    
    // Extract response text
    const aiResponse =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      'I apologize, but I could not generate a response at this time.';

    return aiResponse.trim();
  } catch (error: any) {
    console.error('🤖 Gemini API error:', error);
    
    // Return fallback response instead of exposing error
    return getFallbackResponse(userMessage);
  }
}

/**
 * Fallback responses when API is unavailable
 * Uses pattern matching for common questions
 */
function getFallbackResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();

  if (lowerMessage.includes('skill') || lowerMessage.includes('tech')) {
    return "Sahil specializes in React, TypeScript, Node.js, and Python with 44+ technical skills. Check out the Skills section in the About Me app!";
  }

  if (lowerMessage.includes('experience') || lowerMessage.includes('work') || lowerMessage.includes('intern')) {
    return "Sahil has completed 6 internships including roles at Vault-Tec Security, Zidio Development, and SkillCraft Technology. Each role involved building real-world applications.";
  }

  if (lowerMessage.includes('project')) {
    return "Sahil has built 6 major projects including SAHIL OS (this portfolio!), Amoura (AI platform), and TerrorShield (ML security system). Explore them in the Projects section!";
  }

  if (lowerMessage.includes('education') || lowerMessage.includes('study')) {
    return "Sahil is pursuing B.Tech in Computer Science at MMDU University, Haryana (2024-2028) with 13 industry certifications.";
  }

  if (lowerMessage.includes('contact') || lowerMessage.includes('hire') || lowerMessage.includes('email')) {
    return "Reach Sahil at itzsahilg1@gmail.com or +91-8685088180. Connect on LinkedIn or GitHub (@itzsahil-prog)!";
  }

  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return "Hello! I'm Sahil's AI assistant. Ask me about his experience, skills, projects, or education. What would you like to know?";
  }

  return "I'm Sahil's AI assistant! Ask me about his technical skills, work experience, projects, or education. I can also help you explore portfolio features.";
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
  ];
}
