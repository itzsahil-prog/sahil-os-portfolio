import { vi } from 'vitest';

export const generateAIResponse = vi.fn().mockResolvedValue('AI response');
export const getSuggestedQuestions = vi.fn().mockReturnValue([
  'What are your skills?',
  'Tell me about your experience',
]);
