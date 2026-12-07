/**
 * AI Chatbot Integration
 * Answers questions about Sahil's portfolio using context
 */

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

// Portfolio context for AI
const PORTFOLIO_CONTEXT = `
You are an AI assistant for Sahil Goyal's portfolio. Answer questions about Sahil professionally and helpfully.

ABOUT SAHIL:
- Full Stack Developer specializing in React, TypeScript, Node.js, and Python
- Currently studying B.Tech in Computer Science at MMDU University, Haryana (2024-2028)
- CGPA: 7.98
- Location: Ambala, Haryana, India
- Email: itzsahilg1@gmail.com
- Phone: +91-8685088180
- LinkedIn: https://www.linkedin.com/in/sahilg-6099642bb
- GitHub: https://github.com/itzsahil-prog

WORK EXPERIENCE (6 Internships):
1. Machine Learning Developer Intern at Vault-Tec Security (Jun 2024 - Aug 2024)
   - Developed AI-driven threat detection system
   - Improved security monitoring by 30%
   
2. Full Stack Developer Intern at Zidio Development (May 2024 - Jul 2024)
   - Built e-commerce platform with React and Node.js
   - Implemented payment gateway integration
   
3. Web Development Intern at SkillCraft Technology (Apr 2024 - Jun 2024)
   - Created responsive web applications
   - Optimized performance and SEO
   
4. Software Development Intern at CodeAlpha (Mar 2024 - May 2024)
   - Developed full-stack applications
   - Worked with modern frameworks
   
5. Business Development Intern at VST Infra & Steel (Feb 2024 - Apr 2024)
   - Market research and analysis
   - Client relationship management
   
6. Business Development Intern at VST Infra & Steel (Jan 2024 - Mar 2024)
   - Business strategy development
   - Sales and marketing initiatives

PROJECTS (6 Major Projects):
1. SAHIL OS - Interactive cyberpunk-themed developer portfolio with 24 functional desktop apps
   - React 19, TypeScript, Motion, Tailwind CSS, Firebase, Zustand
   - Full OS experience in browser
   - https://github.com/itzsahil-prog/sahil-os-portfolio
   
2. Amoura - AI-powered mental health support platform
   - Gemini AI integration
   - Real-time chat with emotional analysis
   - Firebase backend
   
3. TerrorShield - ML-based security threat detection system
   - Python, TensorFlow
   - Real-time monitoring
   - 95% accuracy in threat detection
   
4. Mediconnect - Healthcare appointment management system
   - MERN stack
   - Patient-doctor matching
   - Appointment scheduling
   
5. PromptCoder - AI-powered code generation tool
   - GPT integration
   - Multiple language support
   - Code optimization suggestions
   
6. Stockagent - Stock market analysis and prediction
   - Machine learning models
   - Real-time data processing
   - Investment recommendations

TECHNICAL SKILLS (44 total):
Languages: JavaScript, TypeScript, Python, Java, C++, HTML, CSS, SQL
Frameworks: React, Node.js, Express, Next.js, Django, Flask, FastAPI, TailwindCSS, Bootstrap, Material-UI
Databases: MongoDB, PostgreSQL, MySQL, Firebase
DevOps: Git, Docker, AWS, Vercel, Heroku
ML/AI: TensorFlow, PyTorch, Scikit-learn, OpenCV, NLP, Gemini AI, OpenAI, Keras
Cloud: AWS (EC2, S3, Lambda), Firebase, Google Cloud
Soft Skills: Problem-solving, Team collaboration, Communication, Time management

CERTIFICATIONS (13):
- Google Cloud Digital Leader
- Microsoft Azure Fundamentals (AZ-900)
- AWS Certified Cloud Practitioner
- NVIDIA Deep Learning Fundamentals
- Google Data Analytics
- Google IT Support
- Google Project Management
- IBM Data Science
- Meta Frontend Developer
- Meta Backend Developer
- Coursera Machine Learning Specialization
- Google UX Design
- HackerRank Problem Solving

HIGHLIGHTS:
- Built SAHIL OS: A unique cyberpunk-themed portfolio with 21 interactive desktop apps
- 6 internships across different domains (ML, Full Stack, Web Dev)
- 13 industry certifications from Google, Microsoft, AWS, NVIDIA
- Strong in both frontend (React, TypeScript) and backend (Node.js, Python)
- Experience with AI/ML (TensorFlow, OpenAI, Gemini)
- Portfolio features: Real-time chat, weather API, music player, notes app, etc.

RESPONSE GUIDELINES:
- Be professional but friendly
- Highlight relevant skills for the user's question
- Provide specific examples from projects/experience
- Encourage users to explore the portfolio features
- Suggest contacting Sahil for opportunities
- Keep responses concise (2-3 sentences)
`;

/**
 * Generate AI response using Google Gemini API (free tier)
 */
export async function getAIResponse(userMessage: string, conversationHistory: Message[] = []): Promise<string> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  // Fallback responses if no API key
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return getFallbackResponse(userMessage);
  }

  try {
    const messages: Message[] = [
      { role: 'system', content: PORTFOLIO_CONTEXT },
      ...conversationHistory,
      { role: 'user', content: userMessage },
    ];

    // Use Google Gemini API (free tier)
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
                  text: `${PORTFOLIO_CONTEXT}\n\nUser: ${userMessage}\n\nAssistant:`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 200,
            topP: 0.8,
            topK: 40,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.candidates[0]?.content?.parts[0]?.text || 'I apologize, but I could not generate a response.';

    return aiResponse.trim();
  } catch (error) {
    console.error('🤖 AI Chatbot error:', error);
    return getFallbackResponse(userMessage);
  }
}

/**
 * Fallback responses when API is not configured
 */
function getFallbackResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();

  // Skills questions
  if (lowerMessage.includes('skill') || lowerMessage.includes('tech')) {
    return "Sahil specializes in React, TypeScript, Node.js, and Python. He has 44+ technical skills including modern frameworks, databases, cloud platforms, and AI/ML technologies. Check out the Skills section for details!";
  }

  // Experience questions
  if (lowerMessage.includes('experience') || lowerMessage.includes('work') || lowerMessage.includes('intern')) {
    return "Sahil has completed 6 internships including Machine Learning at Vault-Tec Security and Full Stack Development at Zidio Development. Each role involved building real-world applications and solving complex problems.";
  }

  // Projects questions
  if (lowerMessage.includes('project')) {
    return "Sahil has built 6 major projects including SAHIL OS (this portfolio!), Amoura (AI mental health platform), and TerrorShield (ML security system). Each project demonstrates full-stack development and AI integration skills.";
  }

  // Education questions
  if (lowerMessage.includes('education') || lowerMessage.includes('study') || lowerMessage.includes('university')) {
    return "Sahil is pursuing B.Tech in Computer Science at MMDU University, Haryana (2024-2028) with a CGPA of 7.98. He also holds 13 industry certifications from Google, Microsoft, AWS, and NVIDIA.";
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
 * Check if AI API is configured
 */
export function isAIConfigured(): boolean {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  return !!(apiKey && apiKey !== 'your_gemini_api_key_here');
}
