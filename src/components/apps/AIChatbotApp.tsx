import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, Sparkles, Zap, Lightbulb, Trash2 } from 'lucide-react';
import { CyberCard } from '../ui/CyberCard';
import { CyberButton } from '../ui/CyberButton';
import { CyberBadge } from '../ui/CyberBadge';
import { showToast } from '../ui/Toast';
import { getAIResponse, getSuggestedQuestions, isAIConfigured, type Message } from '../../lib/aiChatbot';
import { db } from '../../firebase';
import { collection, addDoc, query, orderBy, limit, onSnapshot, Timestamp } from 'firebase/firestore';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function AIChatbotApp() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isConfigured, setIsConfigured] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsConfigured(isAIConfigured());
    
    // Welcome message
    const welcomeMessage: ChatMessage = {
      id: '1',
      role: 'assistant',
      content: "👋 Hi! I'm Sahil's AI assistant. I can answer questions about his experience, skills, projects, and portfolio. What would you like to know?",
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    try {
      // Build conversation history from recent messages (last 10)
      const conversationHistory: Message[] = messages
        .slice(-10)
        .map(msg => ({
          role: msg.role,
          content: msg.content
        }));

      // Get AI response with conversation context
      const response = await getAIResponse(inputMessage, conversationHistory);

      // Add assistant message after slight delay
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: response,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setIsTyping(false);

        // Save conversation to Firebase (optional - for logged-in users)
        try {
          // Only save if user wants history (can be controlled by a toggle)
          // For now, we'll keep it in local state only
          // Future: Save to Firestore under user's UID when authenticated
        } catch (firebaseError) {
          console.error('Failed to save to Firebase:', firebaseError);
        }
      }, 1000);
    } catch (error) {
      console.error('Chat error:', error);
      showToast('Failed to get AI response', 'error');
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I apologize, but I encountered an error. Please try asking another question!",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
      setIsTyping(false);
    }
  };

  const handleSuggestedQuestion = (question: string) => {
    setInputMessage(question);
  };

  const handleClearChat = () => {
    const welcomeMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'assistant',
      content: "Chat cleared! Ask me anything about Sahil's portfolio.",
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
    showToast('Chat cleared', 'info');
  };

  const suggestedQuestions = getSuggestedQuestions();

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-gray-900 via-purple-900/10 to-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800 bg-gradient-to-r from-purple-900/20 to-cyan-900/20">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900 animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              AI Assistant
            </h1>
            <p className="text-xs text-gray-400">
              {isConfigured ? 'Powered by Gemini AI' : 'Demo Mode'}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <CyberButton
            onClick={handleClearChat}
            variant="ghost"
            className="gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Clear
          </CyberButton>
        </div>
      </div>

      {/* API Status */}
      {!isConfigured && (
        <div className="p-3 bg-yellow-900/20 border-b border-yellow-500/30">
          <div className="flex items-center gap-2 text-yellow-400 text-sm">
            <Lightbulb className="w-4 h-4" />
            <span>Demo mode - Using fallback responses. Configure VITE_GEMINI_API_KEY for AI-powered answers.</span>
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
        <AnimatePresence mode="popLayout">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-2 max-w-[80%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.role === 'user'
                    ? 'bg-gradient-to-br from-cyan-500 to-blue-500'
                    : 'bg-gradient-to-br from-purple-500 to-pink-500'
                }`}>
                  {message.role === 'user' ? (
                    <User className="w-5 h-5 text-white" />
                  ) : (
                    <Bot className="w-5 h-5 text-white" />
                  )}
                </div>

                {/* Message */}
                <div>
                  <div className={`rounded-2xl px-4 py-2 ${
                    message.role === 'user'
                      ? 'bg-gradient-to-br from-cyan-600 to-blue-600 text-white'
                      : 'bg-gray-800 text-gray-100'
                  }`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                  </div>
                  <p className={`text-[10px] text-gray-500 mt-1 ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="flex gap-2 max-w-[80%]">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-gray-800 rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                    className="w-2 h-2 bg-purple-400 rounded-full"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                    className="w-2 h-2 bg-purple-400 rounded-full"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                    className="w-2 h-2 bg-purple-400 rounded-full"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions (show when no messages) */}
      {messages.length <= 1 && (
        <div className="p-4 border-t border-gray-800 bg-gray-900/50">
          <p className="text-sm text-gray-400 mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Suggested questions:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {suggestedQuestions.slice(0, 4).map((question, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleSuggestedQuestion(question)}
                className="text-left p-3 rounded-lg bg-gray-800/50 border border-gray-700 hover:border-purple-500 hover:bg-gray-800 transition-all text-sm text-gray-300 hover:text-white"
              >
                <div className="flex items-start gap-2">
                  <Zap className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span>{question}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-gray-800 bg-gray-900/95">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask me anything about Sahil..."
            disabled={isTyping}
            className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-sm focus:outline-none focus:border-purple-500 transition-colors disabled:opacity-50"
          />
          <CyberButton
            onClick={handleSendMessage}
            variant="primary"
            disabled={!inputMessage.trim() || isTyping}
            className="px-6"
          >
            <Send className="w-5 h-5" />
          </CyberButton>
        </div>
        <p className="text-[10px] text-gray-500 mt-2 text-center">
          AI responses are generated based on portfolio data • May not be 100% accurate
        </p>
      </div>
    </div>
  );
}
