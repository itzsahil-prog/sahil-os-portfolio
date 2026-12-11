import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Send, Paperclip, Smile, MoreVertical, 
  Phone, Video, ArrowLeft, Check, CheckCheck,
  Mic, Camera, Image as ImageIcon
} from 'lucide-react';
import { CyberButton } from '../ui/CyberButton';
import { CyberInput } from '../ui/CyberInput';
import { CyberBadge } from '../ui/CyberBadge';
import { debounce } from '../../utils/performance';

interface Message {
  id: string;
  text: string;
  timestamp: Date;
  sender: 'me' | 'contact';
  status: 'sent' | 'delivered' | 'read';
}

interface Contact {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
  typing?: boolean;
}

const CONTACTS: Contact[] = [
  {
    id: '1',
    name: 'Hiring Manager',
    avatar: '👔',
    lastMessage: 'Your portfolio looks amazing!',
    timestamp: '2m ago',
    unread: 2,
    online: true,
  },
  {
    id: '2',
    name: 'Tech Recruiter',
    avatar: '🎯',
    lastMessage: "Let's schedule an interview",
    timestamp: '15m ago',
    unread: 1,
    online: true,
  },
  {
    id: '3',
    name: 'Team Lead',
    avatar: '💼',
    lastMessage: 'Great work on the project demo',
    timestamp: '1h ago',
    unread: 0,
    online: false,
  },
  {
    id: '4',
    name: 'Startup Founder',
    avatar: '🚀',
    lastMessage: 'Interested in joining our team?',
    timestamp: '3h ago',
    unread: 0,
    online: true,
  },
  {
    id: '5',
    name: 'Developer Friend',
    avatar: '💻',
    lastMessage: 'Check out this new framework',
    timestamp: 'Yesterday',
    unread: 0,
    online: false,
  },
];

const AUTO_REPLIES: Record<string, string[]> = {
  hello: ['Hey! Thanks for checking out my portfolio!', 'Hi there! Feel free to explore SAHIL OS 😊'],
  hi: ['Hello! 👋', 'Hey! How can I help you?'],
  portfolio: ['My portfolio showcases React, TypeScript, and cyberpunk design!', "I've built this entire OS experience from scratch"],
  project: ['Check out my projects section for detailed case studies', 'I have 6 major projects including SAHIL OS, Amoura, and TerrorShield'],
  skills: ['I specialize in React, TypeScript, Node.js, and Python', 'Full-stack development with 44+ technical skills'],
  hire: ['I would love to discuss opportunities! Check my contact section.', "Let's connect! My resume is available for download."],
  interview: ['I would be happy to schedule an interview!', 'Looking forward to discussing how I can contribute to your team!'],
  default: ['Thanks for your message!', 'Interesting! Tell me more.', 'That sounds great!', 'Absolutely!'],
};

export function WhatsAppApp() {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Debounce search to avoid filtering on every keystroke
  const debouncedSetSearchQuery = useMemo(
    () => debounce((value: string) => setDebouncedSearchQuery(value), 300),
    []
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    
    if (selectedContact) {
      const initialMessages: Message[] = [
        {
          id: '1',
          text: `Hi Sahil! I came across your portfolio and I'm impressed!`,
          timestamp: new Date(Date.now() - 3600000),
          sender: 'contact',
          status: 'read',
        },
        {
          id: '2',
          text: 'Thank you! Feel free to explore the interactive desktop experience.',
          timestamp: new Date(Date.now() - 3500000),
          sender: 'me',
          status: 'read',
        },
      ];
      setMessages(initialMessages);
    }
  }, [selectedContact]);

  const handleSendMessage = () => {
    if (!inputMessage.trim() || !selectedContact) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      timestamp: new Date(),
      sender: 'me',
      status: 'sent',
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputMessage('');

    
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === newMessage.id ? { ...msg, status: 'delivered' } : msg
        )
      );
    }, 500);

    setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === newMessage.id ? { ...msg, status: 'read' } : msg
        )
      );
    }, 1000);

    
    setTimeout(() => {
      setIsTyping(true);
    }, 1500);

    setTimeout(() => {
      setIsTyping(false);
      const lowerMessage = inputMessage.toLowerCase();
      let replyText = AUTO_REPLIES.default[0];

      
      for (const [key, replies] of Object.entries(AUTO_REPLIES)) {
        if (lowerMessage.includes(key)) {
          replyText = replies[Math.floor(Math.random() * replies.length)];
          break;
        }
      }

      const autoReply: Message = {
        id: (Date.now() + 1).toString(),
        text: replyText,
        timestamp: new Date(),
        sender: 'contact',
        status: 'read',
      };

      setMessages((prev) => [...prev, autoReply]);
    }, 3000);
  };

  const filteredContacts = CONTACTS.filter((contact) =>
    contact.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
  );

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  return (
    <div className="flex h-full bg-gray-900 text-gray-100 overflow-hidden">
      <div
        className={`${
          selectedContact ? 'hidden md:flex' : 'flex'
        } flex-col w-full md:w-96 border-r border-gray-800 bg-gray-900/95`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-800 bg-gradient-to-r from-green-900/20 to-cyan-900/20">
          <h2 className="text-xl font-bold text-green-400">WhatsApp</h2>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
              <Camera className="w-5 h-5 text-gray-400" />
            </button>
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
        <div className="p-3 border-b border-gray-800">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search chats..."
              value={searchQuery}
              onChange={(e) => {
                const value = e.target.value;
                setSearchQuery(value);
                debouncedSetSearchQuery(value);
              }}
              className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm focus:outline-none focus:border-green-500 transition-colors"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
          <AnimatePresence mode="popLayout">
            {filteredContacts.map((contact) => (
              <motion.button
                key={contact.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onClick={() => setSelectedContact(contact)}
                className={`w-full flex items-center gap-3 p-4 hover:bg-gray-800/50 transition-colors border-b border-gray-800/50 ${
                  selectedContact?.id === contact.id ? 'bg-gray-800' : ''
                }`}
              >
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-cyan-500 flex items-center justify-center text-2xl">
                    {contact.avatar}
                  </div>
                  {contact.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900"></div>
                  )}
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm truncate">
                      {contact.name}
                    </span>
                    <span className="text-xs text-gray-500 flex-shrink-0">
                      {contact.timestamp}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm text-gray-400 truncate">
                      {contact.typing ? (
                        <span className="text-green-400 italic">typing...</span>
                      ) : (
                        contact.lastMessage
                      )}
                    </p>
                    {contact.unread > 0 && (
                      <CyberBadge variant="success" className="flex-shrink-0">
                        {contact.unread}
                      </CyberBadge>
                    )}
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>
      {selectedContact ? (
        <div className="flex-1 flex flex-col bg-[#0a0a0a]">
          <div className="flex items-center gap-3 p-4 border-b border-gray-800 bg-gradient-to-r from-green-900/20 to-cyan-900/20">
            <button
              onClick={() => setSelectedContact(null)}
              className="md:hidden p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-cyan-500 flex items-center justify-center text-xl">
                {selectedContact.avatar}
              </div>
              {selectedContact.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900"></div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold truncate">{selectedContact.name}</h3>
              <p className="text-xs text-gray-400">
                {selectedContact.online ? 'online' : 'offline'}
              </p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                <Video className="w-5 h-5 text-gray-400" />
              </button>
              <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                <Phone className="w-5 h-5 text-gray-400" />
              </button>
              <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                <MoreVertical className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] bg-repeat">
            <AnimatePresence mode="popLayout">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`flex ${
                    message.sender === 'me' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[70%] rounded-lg px-4 py-2 ${
                      message.sender === 'me'
                        ? 'bg-gradient-to-br from-green-600 to-green-700 text-white'
                        : 'bg-gray-800 text-gray-100'
                    }`}
                  >
                    <p className="text-sm break-words">{message.text}</p>
                    <div className="flex items-center justify-end gap-1 mt-1">
                      <span className="text-[10px] opacity-70">
                        {formatTime(message.timestamp)}
                      </span>
                      {message.sender === 'me' && (
                        <span className="text-white opacity-70">
                          {message.status === 'sent' && <Check className="w-3 h-3" />}
                          {message.status === 'delivered' && (
                            <CheckCheck className="w-3 h-3" />
                          )}
                          {message.status === 'read' && (
                            <CheckCheck className="w-3 h-3 text-cyan-400" />
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="bg-gray-800 rounded-lg px-4 py-3">
                  <div className="flex gap-1">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                      className="w-2 h-2 bg-gray-500 rounded-full"
                    ></motion.div>
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                      className="w-2 h-2 bg-gray-500 rounded-full"
                    ></motion.div>
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                      className="w-2 h-2 bg-gray-500 rounded-full"
                    ></motion.div>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-4 border-t border-gray-800 bg-gray-900/95">
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                <Smile className="w-5 h-5 text-gray-400" />
              </button>
              <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                <Paperclip className="w-5 h-5 text-gray-400" />
              </button>
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-full text-sm focus:outline-none focus:border-green-500 transition-colors"
              />
              {inputMessage.trim() ? (
                <CyberButton
                  onClick={handleSendMessage}
                  variant="primary"
                  className="rounded-full px-4"
                >
                  <Send className="w-4 h-4" />
                </CyberButton>
              ) : (
                <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                  <Mic className="w-5 h-5 text-gray-400" />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 items-center justify-center bg-[#0a0a0a]">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-green-500 to-cyan-500 flex items-center justify-center text-4xl">
              💬
            </div>
            <h3 className="text-xl font-semibold text-gray-300">
              WhatsApp Web (Demo)
            </h3>
            <p className="text-gray-500 max-w-sm">
              Select a chat to start messaging. This is a simulated demo showcasing
              real-time chat interface design.
            </p>
            <div className="pt-4">
              <CyberBadge variant="success">Interactive Demo</CyberBadge>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
