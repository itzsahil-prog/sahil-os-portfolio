<div align="center">

# 🌐 SAHIL OS

<img width="1200" alt="SAHIL OS Banner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />

### *Cyberpunk OS-themed developer portfolio built with React 19 + TypeScript + Firebase*

[![CI](https://github.com/itzsahil-prog/sahil-os-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/itzsahil-prog/sahil-os-portfolio/actions)
[![codecov](https://codecov.io/gh/itzsahil-prog/sahil-os-portfolio/branch/main/graph/badge.svg)](https://codecov.io/gh/itzsahil-prog/sahil-os-portfolio)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[Live Demo](https://sahil-os-portfolio.vercel.app) • [Documentation](./docs) • [Report Bug](https://github.com/itzsahil-prog/sahil-os-portfolio/issues)

</div>

---

## ✨ Features

SAHIL OS transforms the traditional developer portfolio into an **interactive desktop operating system experience**:

- 🖥️ **Interactive Desktop OS** - Full window management system with drag, resize, minimize, maximize
- 📱 **24+ Applications** - Terminal, AI Chatbot, GitHub, Music Player, Calculator, Weather, Maps, and more
- 🤖 **AI-Powered Chatbot** - Real-time conversations powered by Google Gemini AI with CSRF protection
- 🔥 **Real-time Data** - Live updates via Firebase Firestore for contact forms, feedback wall, and visitor stats
- 🎨 **Cyberpunk UI** - Glassmorphism, neon accents, animated gradients, particle effects, 3D parallax
- 📊 **Performance Optimized** - Code splitting, lazy loading, GPU-accelerated animations
- 🔐 **Security Hardened** - Rate limiting, CSRF protection, input sanitization, secure API routes
- 🌐 **Fully Responsive** - Desktop, tablet, and mobile-optimized with touch gesture support
- ♿ **Accessibility First** - Keyboard navigation, ARIA labels, reduced motion support, WCAG AA compliant
- 🚀 **SEO Ready** - Meta tags, Open Graph, structured data, sitemap, robots.txt

---

## 🛠️ Tech Stack

### Frontend
- **React 19.0.0** - Latest React with concurrent features
- **TypeScript 5.8.2** - Type-safe development
- **Vite 6.2.0** - Lightning-fast build tool
- **Tailwind CSS 4.1.14** - Utility-first styling
- **Motion 12.23.24** - Smooth animations (Framer Motion fork)
- **Zustand 5.0.12** - Lightweight state management

### Backend & Services
- **Firebase Firestore 12.19.0** - NoSQL real-time database
- **Google Gemini AI** - Conversational AI chatbot
- **Upstash Redis** - Rate limiting with sliding window
- **Vercel Edge Functions** - Serverless API routes

### UI & Utilities
- **Lucide React** - Beautiful icon library
- **Recharts** - Data visualization
- **react-markdown** - Markdown rendering
- **DOMPurify** - XSS protection
- **date-fns** - Date utilities
- **Vercel Analytics** - Performance monitoring

### Testing & Quality
- **Vitest** - Unit and integration testing
- **Playwright** - End-to-end testing
- **axe-core** - Accessibility testing
- **ESLint** - Code linting
- **TypeScript** - Static type checking

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- **Firebase Project** with Firestore enabled
- **Google Gemini API Key** ([Get one here](https://ai.google.dev/))
- **Upstash Redis** account ([Free tier available](https://upstash.com/))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/itzsahil-prog/sahil-os-portfolio.git
   cd sahil-os-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env.local` file in the root directory:

   ```env
   # Google Gemini AI
   GEMINI_API_KEY=your_gemini_api_key_here

   # Upstash Redis (for rate limiting)
   KV_REST_API_URL=your_upstash_redis_rest_url
   KV_REST_API_TOKEN=your_upstash_redis_rest_token
   ```

   > **Note:** Firebase configuration is in `firebase-applet-config.json`. Update it with your Firebase project credentials if needed.

4. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Type check
npm run type-check

# Lint
npm run lint

# Build
npm run build

# Preview production build
npm run preview
```

### Run Tests

```bash
# Unit tests
npm test

# Unit tests with UI
npm run test:ui

# Coverage report
npm run test:coverage

# E2E tests
npm run test:e2e

# E2E tests with UI
npm run test:e2e:ui
```

---

## 📁 Project Structure

```
sahil-os-portfolio/
├── api/                          # Vercel serverless functions
│   ├── chat.ts                   # AI chatbot endpoint
│   ├── csrf-token.ts             # CSRF token generation
│   └── lib/                      # API utilities
│       ├── gemini.ts             # Gemini AI integration
│       ├── rateLimit.ts          # Redis rate limiting
│       ├── validation.ts         # Request validation
│       ├── csrf.ts               # CSRF token utilities
│       └── schemas.ts            # Zod validation schemas
├── src/
│   ├── components/
│   │   ├── apps/                 # 24+ desktop applications
│   │   │   ├── AIChatbotApp.tsx
│   │   │   ├── TerminalApp.tsx
│   │   │   ├── GithubApp.tsx
│   │   │   ├── MusicPlayerApp.tsx
│   │   │   └── ... (20+ more)
│   │   ├── os/                   # OS core components
│   │   │   ├── BootScreen.tsx
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── Desktop.tsx
│   │   │   ├── Window.tsx
│   │   │   ├── TopBar.tsx
│   │   │   ├── Taskbar.tsx
│   │   │   └── CyberNavPill.tsx
│   │   ├── effects/              # Visual effects
│   │   │   ├── DynamicBackground.tsx
│   │   │   ├── FloatingParticles.tsx
│   │   │   ├── CursorGlow.tsx
│   │   │   └── ... (10+ gradients)
│   │   ├── ui/                   # Reusable UI components
│   │   └── ErrorBoundary.tsx
│   ├── hooks/                    # Custom React hooks
│   │   ├── useOnlineStatus.ts
│   │   └── useKeyboardShortcuts.ts
│   ├── lib/                      # Utility functions
│   │   ├── firebase-utils.ts     # Firebase helpers
│   │   ├── retry.ts              # Network retry logic
│   │   ├── sanitize.ts           # XSS protection
│   │   ├── accessibility.ts      # A11y utilities
│   │   └── keyboardShortcuts.ts
│   ├── store/                    # Zustand state stores
│   │   ├── osStore.ts            # OS state management
│   │   └── portfolioStore.ts     # Portfolio data
│   ├── App.tsx                   # Root component
│   ├── main.tsx                  # Entry point
│   └── firebase.ts               # Firebase initialization
├── tests/                        # Test files
│   ├── unit/                     # Vitest unit tests
│   ├── e2e/                      # Playwright E2E tests
│   └── accessibility/            # axe-core a11y tests
├── public/                       # Static assets
├── .agents/                      # AI agent workflows
├── docs/                         # Documentation
│   ├── API.md
│   ├── DEPLOYMENT_GUIDE.md
│   ├── CONTRIBUTING.md
│   ├── LAUNCH_CHECKLIST.md
│   └── FINAL_PROJECT_SUMMARY.md
├── ARCHITECTURE.md               # System architecture
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tailwind.config.js
```

---

## 🖼️ Screenshots

### Desktop Experience
![Desktop Screenshot](https://via.placeholder.com/1200x675/1a1a2e/eaeaea?text=SAHIL+OS+Desktop+View)

### AI Chatbot
![AI Chatbot](https://via.placeholder.com/1200x675/1a1a2e/eaeaea?text=AI+Chatbot+Powered+by+Gemini)

### Window Management
![Window Management](https://via.placeholder.com/1200x675/1a1a2e/eaeaea?text=Multi-Window+Interface)

> **Demo GIF:** See the interactive demo at [sahil-os-portfolio.vercel.app](https://sahil-os-portfolio.vercel.app)

---

## 🎯 Key Applications

| App | Description |
|-----|-------------|
| 🤖 **AI Chatbot** | Real-time AI conversations with Gemini |
| 💻 **Terminal** | Interactive command-line interface |
| 📊 **GitHub** | Live repository statistics |
| 🎵 **Music Player** | Embedded music streaming |
| 🌦️ **Weather** | Real-time weather data |
| 🗺️ **Maps** | Interactive location viewer |
| 📝 **Notes** | Markdown note-taking |
| 📅 **Calendar** | Event management |
| 🧮 **Calculator** | Full-featured calculator |
| 📧 **Contact** | Firebase-powered contact form |
| 💬 **Feedback** | Real-time feedback wall |
| ⚙️ **Settings** | Customizable preferences |

---

## 🚀 Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/itzsahil-prog/sahil-os-portfolio)

For detailed deployment instructions, see [DEPLOYMENT_GUIDE.md](./docs/DEPLOYMENT_GUIDE.md).

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./docs/CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📧 Contact

**Sahil Goyal**

- Portfolio: [sahil-os-portfolio.vercel.app](https://sahil-os-portfolio.vercel.app)
- GitHub: [@itzsahil-prog](https://github.com/itzsahil-prog)
- LinkedIn: [Connect on LinkedIn](https://linkedin.com/in/sahil-goyal)

---

## 🙏 Acknowledgments

- **React Team** - For React 19 and concurrent features
- **Vercel** - For seamless deployment and edge functions
- **Google** - For Gemini AI API
- **Firebase** - For real-time database
- **Upstash** - For Redis rate limiting
- **Motion** - For smooth animations
- **Lucide** - For beautiful icons

---

<div align="center">

Made with ❤️ and ☕ by [Sahil Goyal](https://github.com/itzsahil-prog)

⭐ Star this repo if you find it helpful!

</div>
