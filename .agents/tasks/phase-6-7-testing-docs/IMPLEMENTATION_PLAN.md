# Implementation Plan: Phases 6 & 7 - Testing Infrastructure & Production Documentation

**Project:** SAHIL OS Portfolio  
**Current State:** Phases 0-5 Complete (commit bca6727)  
**Tech Stack:** React 18→19, TypeScript, Vite, Firebase, Vercel, Gemini AI  
**Goal:** Comprehensive automated testing (60%+ coverage) + production-ready documentation

---

## Overview

This plan implements **Phase 6 (Automated Testing)** and **Phase 7 (Final Documentation)** to bring the SAHIL OS portfolio to production-ready status. The work is structured into two major features that can be implemented sequentially.

**Investigation Summary:**
- Explored 24+ app components, core OS components (Desktop, Window, Taskbar, BootScreen, LoginScreen)
- Identified 1 custom hook (useOnlineStatus) and 10+ utility modules (keyboardShortcuts, retry, sanitize, firebase-utils, etc.)
- Found 4 API routes in api/ directory (chat, csrf-token, csrf, validation, rateLimit, redis, gemini, schemas)
- No existing test infrastructure found (no vitest.config.ts, no automated tests)
- Existing TESTING_GUIDE.md is manual checklist only
- README.md is minimal, no API docs, no deployment guide, no contributing guidelines
- ARCHITECTURE.md exists and is comprehensive (will enhance, not replace)

---

## Feature Breakdown

### FEAT-001: Automated Testing Infrastructure ⚡ (Phase 6)

**Goal:** 60%+ test coverage with Vitest unit/integration tests, Playwright E2E tests, axe-core accessibility tests, CI integration

**Components to Test:**
- **Core OS Components:** Desktop.tsx (90 lines), Window.tsx (200+ lines), Taskbar.tsx (120+ lines), BootScreen.tsx, LoginScreen.tsx, ErrorBoundary.tsx
- **Custom Hooks:** useOnlineStatus.ts (40 lines)
- **Utilities:** keyboardShortcuts.ts (200+ lines), retry.ts (100+ lines), sanitize.ts (40 lines), firebase-utils.ts (40 lines), utils.ts (cn function)
- **API Routes:** api/chat.ts (100+ lines), api/lib/validation.ts (80+ lines), api/lib/rateLimit.ts (80+ lines)
- **24+ App Components:** About, AIChatbot, Blog, Browser, Calculator, Calendar, Clock, Contact, Feedback, Terminal, Weather, etc.

**Critical User Flows for E2E:**
1. Boot sequence → Login → Desktop loaded
2. Desktop icon double-click → Window opens → Window controls work
3. Contact form validation → Submission → Success
4. Feedback form submission
5. AI chat message → Response received
6. Terminal app commands
7. Window management (maximize, minimize, close, drag)
8. Keyboard shortcuts (Ctrl+K, Ctrl+W, Ctrl+Shift+T, etc.)
9. Responsive design (mobile app drawer)

**Mocking Strategy:**
- **Firebase Firestore:** Mock all Firestore calls (collection, doc, getDoc, setDoc, addDoc) to avoid real database operations
- **Gemini API:** Mock fetch calls to googleapis.com with predetermined responses
- **Upstash Redis:** Mock Redis client methods (zremrangebyscore, zcard, zadd, expire, del) for rate limit tests
- **Window APIs:** Mock window.matchMedia for responsive tests, online/offline events for useOnlineStatus

---

### FEAT-002: Production Documentation Suite 📚 (Phase 7)

**Goal:** Comprehensive, professional documentation covering all aspects of the project

**Documents to Create/Enhance:**

1. **README.md** (rewrite)
   - Hero with banner/tagline
   - Features showcase
   - Tech stack
   - Getting started (installation, env vars, run, build)
   - Project structure
   - Screenshots/demo

2. **API.md** (new)
   - POST /api/chat endpoint (request/response schemas, rate limiting, CSRF)
   - GET /api/csrf-token endpoint
   - Firebase collections schema (contacts, feedback, blog)
   - Environment variables reference
   - Example requests/responses

3. **DEPLOYMENT_GUIDE.md** (new)
   - Vercel deployment step-by-step
   - Environment variables setup
   - Firebase configuration
   - Post-deployment verification
   - Troubleshooting

4. **CONTRIBUTING.md** (new)
   - Development workflow (fork, branch, PR)
   - Code style and patterns
   - Testing requirements
   - PR process and review
   - Bug reports and feature requests

5. **LAUNCH_CHECKLIST.md** (new)
   - Code quality checks
   - Functionality verification (all apps, forms, features)
   - Performance metrics (Lighthouse, FPS, bundle size)
   - SEO checklist (meta tags, sitemap, robots.txt)
   - Security verification (rate limiting, CSRF, sanitization)
   - Accessibility compliance (keyboard nav, WCAG AA)
   - Cross-browser and mobile testing
   - Analytics configuration
   - Post-launch monitoring

6. **ARCHITECTURE.md** (enhance existing)
   - Add Testing Strategy section
   - Add Deployment Architecture section
   - Add Security Architecture section
   - Add Performance Optimizations section
   - Update component diagrams
   - Add data flow diagrams

7. **FINAL_PROJECT_SUMMARY.md** (new)
   - Project overview and goals
   - Timeline retrospective (Phases 0-7)
   - Key metrics (components, coverage, bundle size, Lighthouse)
   - Technical highlights
   - Challenges and lessons learned
   - Future roadmap
   - Acknowledgments

---

## Implementation Plan

### Phase 6: Automated Testing (FEAT-001)

- [ ] **1. Install and configure Vitest testing framework**
      
      Install vitest, @testing-library/react, @testing-library/jest-dom, @testing-library/user-event, jsdom, happy-dom, @vitest/ui, c8/istanbul for coverage.
      
      Create vitest.config.ts with:
      - jsdom environment for DOM testing
      - Path aliases matching vite.config.ts (@/ → root)
      - Coverage thresholds (60% lines, 60% statements)
      - Test file patterns (**/*.test.ts, **/*.test.tsx, **/*.spec.ts)
      - Setup file reference (src/__tests__/setup.ts)
      
      Add package.json scripts:
      - `test`: vitest run
      - `test:watch`: vitest watch
      - `test:ui`: vitest --ui
      - `test:coverage`: vitest run --coverage
      
      **Files:** vitest.config.ts, package.json
      
      **Verify:** `npm test -- --version` shows vitest version, `npm run test:coverage` runs (may fail on coverage threshold until tests written)

- [ ] **2. Create test setup and utilities**
      
      Create src/__tests__/setup.ts with:
      - Mock implementations for Firebase (getFirestore, collection, doc, getDoc, setDoc, addDoc, getDocs, query, where, orderBy, limit)
      - Mock implementations for fetch (Gemini API calls)
      - Mock implementations for Upstash Redis client
      - Mock window.matchMedia for responsive tests
      - Mock window.addEventListener for online/offline events
      - Custom render helper: renderWithProviders(component) that wraps in necessary providers
      - Cleanup utilities (afterEach cleanup)
      
      **Files:** src/__tests__/setup.ts
      
      **Verify:** Import setup in a test file, verify mocks are available

- [ ] **3. Write component unit tests**
      
      Create tests in src/__tests__/components/:
      
      - **Desktop.test.tsx**: 
        - Renders desktop icons grid
        - Shows correct number of enabled apps from systemAppsConfig
        - Handles double-click to open app (desktop)
        - Handles single-click to open app (mobile)
        - Opens app drawer on mobile
        - External links (LinkedIn, GitHub, WhatsApp) open in new tab
        - Custom apps from portfolioStore render
      
      - **Window.test.tsx**:
        - Window opens with animation
        - Window can be closed via X button
        - Window can be minimized
        - Window can be maximized/restored
        - Dragging works (desktop only)
        - Focus management (clicking window brings to front)
        - Minimized windows don't render
        - Maximized windows fill screen
      
      - **Taskbar.test.tsx**:
        - Renders app icons
        - Shows active window indicator
        - Clicking icon opens/focuses window
        - Clicking active icon minimizes window
        - External links work (LinkedIn, GitHub, WhatsApp)
        - Tooltips show on hover
      
      - **ErrorBoundary.test.tsx**:
        - Catches React errors
        - Shows error UI with message
        - Shows network error UI for network errors
        - Retry button works for retryable errors
        - Reload button reloads page
        - Go Home button navigates to /
      
      Target: 60%+ coverage of core components
      
      **Files:** src/__tests__/components/Desktop.test.tsx, Window.test.tsx, Taskbar.test.tsx, ErrorBoundary.test.tsx
      
      **Verify:** `npm test src/__tests__/components` passes all tests

- [ ] **4. Write hook and utility unit tests**
      
      Create tests in src/__tests__/hooks/ and src/__tests__/lib/:
      
      - **useOnlineStatus.test.ts**:
        - Returns online status from navigator.onLine
        - Updates when online event fires
        - Updates when offline event fires
        - Sets wasOffline flag when coming back online
        - Clears wasOffline after 3 seconds
        - Cleans up event listeners on unmount
      
      - **keyboardShortcuts.test.ts**:
        - Registers shortcut successfully
        - Triggers action on correct key combination
        - Respects ctrl/shift/alt/meta modifiers
        - Prevents default on match
        - Doesn't trigger in input fields (unless global: true)
        - Unregisters shortcut on cleanup
        - getAllShortcuts returns registered shortcuts
      
      - **retry.test.ts**:
        - Retries on retryable errors (network, timeout, 5xx)
        - Doesn't retry on non-retryable errors (4xx)
        - Uses exponential backoff
        - Respects maxRetries limit
        - Calls onRetry callback
        - isRetryableError correctly identifies retryable errors
      
      - **sanitize.test.ts**:
        - sanitizeText removes all HTML tags
        - sanitizeText prevents XSS
        - sanitizeHtml allows safe tags (p, strong, a, etc.)
        - sanitizeHtml removes dangerous tags (script, iframe)
        - sanitizeUrl validates HTTP/HTTPS URLs
        - sanitizeUrl rejects javascript: URLs
      
      - **firebase-utils.test.ts**:
        - withTimeout resolves if promise completes in time
        - withTimeout rejects with FirebaseTimeoutError if timeout
        - Clears timeout after completion
      
      - **utils.test.ts**:
        - cn() merges class names correctly
        - cn() handles conditional classes
        - cn() uses tailwind-merge to dedupe
      
      Target: 70%+ coverage of utilities
      
      **Files:** src/__tests__/hooks/useOnlineStatus.test.ts, src/__tests__/lib/keyboardShortcuts.test.ts, retry.test.ts, sanitize.test.ts, firebase-utils.test.ts, utils.test.ts
      
      **Verify:** `npm test src/__tests__/hooks src/__tests__/lib` passes all tests

- [ ] **5. Write API route unit tests**
      
      Create tests in api/__tests__/:
      
      - **chat.test.ts**:
        - Returns 405 for non-POST methods
        - Returns 403 for missing/invalid CSRF token
        - Returns 429 when rate limit exceeded
        - Returns 400 for invalid request body
        - Returns 200 with AI response for valid request
        - Handles Gemini API errors gracefully
        - CORS headers set correctly
      
      - **validation.test.ts**:
        - validateChatRequest accepts valid input
        - validateChatRequest rejects empty message
        - validateChatRequest rejects oversized message
        - validateChatRequest sanitizes input
        - validateContactForm validates email format
        - validateFeedbackForm validates required fields
      
      - **rateLimit.test.ts**:
        - Allows requests under limit
        - Blocks requests over limit (10 req/min)
        - Returns correct retryAfter value
        - Sliding window cleans up old entries
        - Fails open if Redis unavailable
        - resetRateLimit clears client rate limit
      
      Target: 60%+ coverage of API routes
      
      **Files:** api/__tests__/chat.test.ts, validation.test.ts, rateLimit.test.ts
      
      **Verify:** `npm test api/__tests__` passes all tests

- [ ] **6. Install and configure Playwright for E2E testing**
      
      Install @playwright/test and @axe-core/playwright.
      
      Run `npx playwright install` to install browsers (Chromium, Firefox, WebKit).
      
      Create playwright.config.ts with:
      - baseURL: http://localhost:3000
      - Browsers: chromium, firefox, webkit
      - Retries: 2 on CI, 0 locally
      - Screenshots on failure
      - Trace on first retry
      - Timeout: 30s per test
      - Workers: 4 (parallel)
      
      Add package.json scripts:
      - `test:e2e`: playwright test
      - `test:e2e:ui`: playwright test --ui
      - `test:e2e:headed`: playwright test --headed
      
      **Files:** playwright.config.ts, package.json
      
      **Verify:** `npx playwright test --version` shows playwright version, browsers installed

- [ ] **7. Write E2E test scenarios for critical user flows**
      
      Create tests in e2e/:
      
      - **boot-login.spec.ts**: Boot screen animation → Login form → Enter name → Desktop loads
      
      - **desktop-navigation.spec.ts**: Icons visible → Double-click icon → Window opens → Window visible in taskbar
      
      - **contact-form.spec.ts**: Open Contact app → Fill form → Validation works → Submit → Success message
      
      - **feedback-form.spec.ts**: Open Feedback app → Fill feedback → Submit → Confirmation
      
      - **ai-chat.spec.ts**: Open AI Assistant → Type message → Send → Response appears → Markdown renders
      
      - **terminal.spec.ts**: Open Terminal → Type command (help, clear, about) → Output appears
      
      - **window-management.spec.ts**: Open window → Maximize → Minimize → Restore → Close → Window gone
      
      - **keyboard-shortcuts.spec.ts**: Press Ctrl+K → Command palette opens → Type → Filter works → Escape closes. Press Ctrl+W → Active window closes. Press Ctrl+Shift+T → Terminal opens.
      
      - **responsive.spec.ts**: Desktop viewport → Icons in grid. Mobile viewport → App drawer button appears → Click → Drawer opens → Select app → Opens.
      
      Target: 8+ critical user journeys covered
      
      **Files:** e2e/boot-login.spec.ts, desktop-navigation.spec.ts, contact-form.spec.ts, feedback-form.spec.ts, ai-chat.spec.ts, terminal.spec.ts, window-management.spec.ts, keyboard-shortcuts.spec.ts, responsive.spec.ts
      
      **Verify:** Start dev server (`npm run dev`), then `npm run test:e2e` passes all scenarios

- [ ] **8. Write accessibility tests with axe-core**
      
      Create e2e/accessibility.spec.ts:
      
      - Run axe on boot screen: no critical violations
      - Run axe on login screen: no critical violations
      - Run axe on desktop: no critical violations
      - Run axe on window (About app): no critical violations
      - Test keyboard navigation: Tab through interactive elements, focus visible
      - Test keyboard-only interaction: Open app with Enter, close with Escape
      - Verify aria-labels on icon buttons, windows, modals
      
      Document known limitations: "Full WCAG validation requires manual testing with screen readers (NVDA, JAWS, VoiceOver). Automated tests cover ~30% of WCAG criteria."
      
      **Files:** e2e/accessibility.spec.ts
      
      **Verify:** `npm run test:e2e e2e/accessibility.spec.ts` passes with no critical violations

- [ ] **9. Create TESTING.md documentation**
      
      Document:
      - Testing philosophy (why we test, what we test)
      - Running tests:
        - `npm test` - run unit tests
        - `npm run test:watch` - watch mode
        - `npm run test:coverage` - coverage report
        - `npm run test:e2e` - E2E tests
        - `npm run test:e2e:ui` - Playwright UI mode
      - Writing tests:
        - Component test example with renderWithProviders
        - Hook test example with renderHook
        - Utility test example
        - E2E test example with page object pattern
      - Mocking strategies:
        - Firebase mocks (Firestore, Auth)
        - API mocks (fetch, Gemini)
        - Browser API mocks (matchMedia, online/offline)
      - CI integration (GitHub Actions workflow)
      - Troubleshooting:
        - Flaky tests
        - Timeout errors
        - Browser issues in E2E
      
      **Files:** TESTING.md
      
      **Verify:** Read through TESTING.md, follow instructions to run tests

- [ ] **10. Create GitHub Actions CI workflow**
      
      Create .github/workflows/ci.yml:
      
      Trigger: push and pull_request on main branch
      
      Jobs:
      1. **test**: 
         - Checkout code
         - Setup Node.js 18
         - Install dependencies (npm ci)
         - Run type-check (npm run type-check)
         - Run lint (npm run lint)
         - Run unit tests with coverage (npm run test:coverage)
         - Upload coverage to Codecov (optional) or as artifact
         - Fail if coverage < 60%
      
      2. **e2e**:
         - Checkout code
         - Setup Node.js 18
         - Install dependencies (npm ci)
         - Install Playwright browsers (npx playwright install --with-deps)
         - Build project (npm run build)
         - Start preview server (npm run preview &)
         - Wait for server to be ready
         - Run E2E tests (npm run test:e2e)
         - Upload Playwright report on failure
      
      Add status badge to README.md: `![CI](https://github.com/username/repo/workflows/ci.yml/badge.svg)`
      
      **Files:** .github/workflows/ci.yml, README.md (badge)
      
      **Verify:** Push to GitHub, check Actions tab, workflow runs and passes

---

### Phase 7: Production Documentation (FEAT-002)

- [ ] **11. Rewrite README.md with comprehensive content**
      
      Structure:
      
      ```markdown
      # SAHIL OS - Cyberpunk Developer Portfolio
      
      [Banner/Hero Image]
      
      > An interactive desktop OS-themed portfolio built with React 19, TypeScript, and Firebase
      
      [Badges: CI status, License, Version]
      
      ## ✨ Features
      - Interactive desktop OS with 24+ apps
      - Real-time AI chatbot (Gemini)
      - Cyberpunk glassmorphism UI
      - Full responsive design
      - Contact & feedback forms
      - Terminal emulator
      - Blog, portfolio, resume
      - Keyboard shortcuts
      - Performance optimized
      
      ## 🛠 Tech Stack
      - React 19 + TypeScript
      - Vite 6
      - Firebase Firestore
      - Gemini AI
      - Motion (Framer Motion)
      - Zustand state management
      - Tailwind CSS
      - Vercel hosting
      
      ## 🚀 Getting Started
      
      ### Prerequisites
      - Node.js 18+
      - npm or yarn
      - Firebase account
      - Gemini API key
      
      ### Installation
      1. Clone: `git clone ...`
      2. Install: `npm install`
      3. Configure: Copy `.env.local.example` to `.env.local`, add API keys
      4. Run: `npm run dev`
      
      ### Environment Variables
      - GEMINI_API_KEY
      - KV_REST_API_URL (Upstash Redis)
      - KV_REST_API_TOKEN
      - Firebase config in firebase-applet-config.json
      
      ### Build & Deploy
      - Build: `npm run build`
      - Preview: `npm run preview`
      - Deploy: See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)
      
      ## 📁 Project Structure
      ```
      src/
      ├── components/      # React components
      │   ├── apps/       # Application windows
      │   ├── os/         # OS UI (Desktop, Window, Taskbar)
      │   ├── ui/         # Reusable UI components
      │   └── effects/    # Visual effects
      ├── hooks/          # Custom React hooks
      ├── lib/            # Utilities
      ├── store/          # Zustand stores
      ├── pages/          # Page components
      └── styles/         # Global styles
      
      api/
      └── lib/            # API utilities
      ```
      
      ## 🧪 Testing
      - Unit tests: `npm test`
      - E2E tests: `npm run test:e2e`
      - Coverage: `npm run test:coverage`
      - See [TESTING.md](TESTING.md)
      
      ## 📖 Documentation
      - [API Documentation](API.md)
      - [Architecture](ARCHITECTURE.md)
      - [Deployment Guide](DEPLOYMENT_GUIDE.md)
      - [Contributing](CONTRIBUTING.md)
      
      ## 📸 Screenshots
      [Add screenshots or demo GIF]
      
      ## 🤝 Contributing
      See [CONTRIBUTING.md](CONTRIBUTING.md)
      
      ## 📄 License
      MIT License - see LICENSE
      
      ## 👤 Contact
      - Portfolio: [link]
      - GitHub: [link]
      - LinkedIn: [link]
      ```
      
      **Files:** README.md
      
      **Verify:** View on GitHub, all links work, images load

- [ ] **12. Create API.md documenting all backend endpoints**
      
      Structure:
      
      ```markdown
      # API Documentation
      
      ## Overview
      Backend API routes deployed as Vercel serverless functions.
      
      ## Authentication & Security
      - CSRF token required for POST requests
      - Rate limiting: 10 requests/min per IP
      - Input sanitization on all endpoints
      
      ## Endpoints
      
      ### POST /api/chat
      AI chatbot endpoint using Gemini API
      
      **Headers:**
      - Content-Type: application/json
      - X-CSRF-Token: [token from /api/csrf-token]
      
      **Request Body:**
      ```json
      {
        "message": "Hello, what can you do?",
        "conversationHistory": [
          {"role": "user", "content": "Hi"},
          {"role": "assistant", "content": "Hello!"}
        ]
      }
      ```
      
      **Response (200 OK):**
      ```json
      {
        "response": "I can help you learn about Sahil...",
        "timestamp": "2024-01-01T12:00:00.000Z"
      }
      ```
      
      **Error Responses:**
      - 400: Invalid request (bad message format)
      - 403: Invalid CSRF token
      - 429: Rate limit exceeded (retryAfter in seconds)
      - 500: Internal server error
      
      **Rate Limit:** 10 requests per minute
      
      ### GET /api/csrf-token
      Get CSRF token for authenticated requests
      
      **Response:**
      ```json
      {
        "token": "abc123..."
      }
      ```
      
      ## Firebase Collections
      
      ### contacts
      Contact form submissions
      ```typescript
      {
        name: string;
        email: string;
        subject: string;
        message: string;
        timestamp: Timestamp;
      }
      ```
      
      ### feedback
      User feedback submissions
      ```typescript
      {
        rating: number;
        message: string;
        timestamp: Timestamp;
      }
      ```
      
      ### blog (future)
      Blog posts
      
      ## Environment Variables
      - GEMINI_API_KEY: Google Gemini API key
      - KV_REST_API_URL: Upstash Redis URL
      - KV_REST_API_TOKEN: Upstash Redis token
      
      ## Example Usage
      
      ### JavaScript Fetch
      ```javascript
      // Get CSRF token
      const tokenRes = await fetch('/api/csrf-token');
      const { token } = await tokenRes.json();
      
      // Send chat message
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': token
        },
        body: JSON.stringify({
          message: 'Tell me about Sahil',
          conversationHistory: []
        })
      });
      const data = await response.json();
      console.log(data.response);
      ```
      
      ### cURL
      ```bash
      # Get CSRF token
      TOKEN=$(curl -s https://your-domain.com/api/csrf-token | jq -r .token)
      
      # Send chat message
      curl -X POST https://your-domain.com/api/chat \
        -H "Content-Type: application/json" \
        -H "X-CSRF-Token: $TOKEN" \
        -d '{"message":"Hello","conversationHistory":[]}'
      ```
      ```
      
      **Files:** API.md
      
      **Verify:** Test each endpoint with curl or Postman, compare with documentation

- [ ] **13. Create DEPLOYMENT_GUIDE.md for Vercel deployment**
      
      Step-by-step guide:
      
      ```markdown
      # Deployment Guide
      
      ## Prerequisites
      - Vercel account
      - GitHub repository
      - Firebase project
      - Gemini API key
      - Upstash Redis account
      
      ## Step 1: Prepare Firebase
      1. Create Firebase project: https://console.firebase.google.com
      2. Enable Firestore Database
      3. Create collections: contacts, feedback
      4. Update firebase-applet-config.json with your config
      5. Set Firestore rules (see below)
      
      **Firestore Rules:**
      ```
      rules_version = '2';
      service cloud.firestore {
        match /databases/{database}/documents {
          match /contacts/{document} {
            allow create: if request.auth != null || true;
            allow read: if request.auth != null;
          }
          match /feedback/{document} {
            allow create: if request.auth != null || true;
            allow read: if request.auth != null;
          }
        }
      }
      ```
      
      ## Step 2: Get API Keys
      
      ### Gemini API
      1. Go to https://makersuite.google.com/app/apikey
      2. Create API key
      3. Save for Vercel env vars
      
      ### Upstash Redis
      1. Create account: https://upstash.com
      2. Create database
      3. Copy REST API URL and Token
      
      ## Step 3: Deploy to Vercel
      
      1. **Import Repository**
         - Go to https://vercel.com/new
         - Import your GitHub repository
         - Select main branch
      
      2. **Configure Build Settings**
         - Framework Preset: Vite
         - Build Command: `npm run build`
         - Output Directory: `dist`
         - Install Command: `npm install`
      
      3. **Add Environment Variables**
         Go to Project Settings → Environment Variables:
         
         - `GEMINI_API_KEY`: [your Gemini key]
         - `KV_REST_API_URL`: [Upstash Redis URL]
         - `KV_REST_API_TOKEN`: [Upstash token]
         
         Add to: Production, Preview, Development
      
      4. **Deploy**
         Click "Deploy" button
         Wait for build to complete (2-3 minutes)
      
      ## Step 4: Post-Deployment Verification
      
      ### Test Functionality
      - [ ] Site loads at Vercel URL
      - [ ] Boot screen → Login → Desktop works
      - [ ] Open apps (About, Terminal, Contact)
      - [ ] AI chatbot responds (test /api/chat)
      - [ ] Contact form submits successfully
      - [ ] Feedback form works
      - [ ] Check Firebase Firestore for new entries
      
      ### Test API Routes
      ```bash
      # Test CSRF token
      curl https://your-domain.vercel.app/api/csrf-token
      
      # Test chat (should return 403 without valid token)
      curl -X POST https://your-domain.vercel.app/api/chat \
        -H "Content-Type: application/json" \
        -d '{"message":"test"}'
      ```
      
      ### Test Rate Limiting
      - Send 15 requests rapidly to /api/chat
      - Should get 429 error after 10 requests
      
      ### Check Analytics
      - Vercel Analytics should show traffic
      - Firebase usage dashboard shows operations
      
      ## Troubleshooting
      
      ### Build Fails
      - Check Node version (requires 18+)
      - Verify all dependencies in package.json
      - Run `npm run build` locally first
      
      ### API Errors (500)
      - Check Vercel function logs
      - Verify environment variables are set
      - Check GEMINI_API_KEY is valid
      
      ### Firebase Connection Issues
      - Verify firebase-applet-config.json is correct
      - Check Firestore rules allow writes
      - Check Firebase quota not exceeded
      
      ### Rate Limiting Not Working
      - Verify KV_REST_API_URL and KV_REST_API_TOKEN are set
      - Check Upstash Redis dashboard for connections
      - Rate limiter fails open (allows requests) if Redis unavailable
      
      ### CORS Errors
      - Check allowed origins in api/chat.ts match your domain
      - Add new domains to allowedOrigins array
      
      ## Custom Domain (Optional)
      1. Go to Project Settings → Domains
      2. Add custom domain
      3. Configure DNS records (A/CNAME)
      4. Wait for SSL certificate (auto)
      
      ## Continuous Deployment
      - Pushing to main branch auto-deploys
      - Pull requests create preview deployments
      - View deployments in Vercel dashboard
      
      ## Monitoring
      - Vercel Analytics: User traffic, page views
      - Vercel Logs: Function logs, errors
      - Firebase Console: Database operations, quota
      - Upstash Console: Redis operations, rate limits
      ```
      
      **Files:** DEPLOYMENT_GUIDE.md
      
      **Verify:** Follow guide step-by-step on a fresh Vercel deployment

- [ ] **14. Create CONTRIBUTING.md for contribution guidelines**
      
      ```markdown
      # Contributing to SAHIL OS
      
      Thank you for considering contributing! This document outlines the development workflow and guidelines.
      
      ## 🌟 Ways to Contribute
      - Report bugs
      - Suggest features
      - Submit pull requests
      - Improve documentation
      - Write tests
      
      ## 🚀 Development Workflow
      
      ### 1. Fork and Clone
      ```bash
      # Fork on GitHub, then:
      git clone https://github.com/YOUR_USERNAME/sahil-os-portfolio.git
      cd sahil-os-portfolio
      npm install
      ```
      
      ### 2. Create a Branch
      ```bash
      git checkout -b feature/my-feature
      # or
      git checkout -b fix/bug-description
      ```
      
      Branch naming:
      - `feature/` - New features
      - `fix/` - Bug fixes
      - `docs/` - Documentation
      - `test/` - Test improvements
      - `refactor/` - Code refactoring
      
      ### 3. Make Changes
      - Write clean, readable code
      - Follow existing code style
      - Add comments for complex logic
      - Write tests for new features
      
      ### 4. Test Your Changes
      ```bash
      npm run type-check    # TypeScript errors
      npm run lint          # ESLint warnings
      npm test              # Unit tests
      npm run test:e2e      # E2E tests (requires dev server)
      npm run build         # Production build
      ```
      
      All must pass before submitting PR.
      
      ### 5. Commit
      ```bash
      git add .
      git commit -m "feat: add new feature description"
      ```
      
      Commit message format (Conventional Commits):
      - `feat:` - New feature
      - `fix:` - Bug fix
      - `docs:` - Documentation
      - `test:` - Tests
      - `refactor:` - Code refactoring
      - `style:` - Formatting
      - `chore:` - Build/config
      
      ### 6. Push and Create PR
      ```bash
      git push origin feature/my-feature
      ```
      Then create Pull Request on GitHub.
      
      ## 📝 Code Style
      
      ### TypeScript
      - Use TypeScript strict mode
      - Define interfaces for props and state
      - Avoid `any` type
      - Use meaningful variable names
      
      ### React
      - Functional components with hooks
      - Use React 19 patterns
      - Memoize expensive computations (useMemo, useCallback)
      - Avoid unnecessary re-renders
      
      ### State Management
      - Use Zustand stores for global state
      - Use local useState for component state
      - Keep stores organized by domain (osStore, portfolioStore)
      
      ### Styling
      - Tailwind CSS utility classes
      - Follow cyberpunk theme design tokens
      - Use CSS variables for animations
      - Responsive design (mobile-first)
      
      ### File Organization
      ```
      src/
      ├── components/
      │   ├── apps/           # App window components
      │   ├── os/             # OS UI components
      │   ├── ui/             # Reusable UI components
      │   └── effects/        # Visual effects
      ├── hooks/              # Custom hooks
      ├── lib/                # Utilities
      ├── store/              # Zustand stores
      └── __tests__/          # Tests
      ```
      
      ## 🧪 Testing Requirements
      
      ### Writing Tests
      - Write tests for new features
      - Maintain 60%+ code coverage
      - Test edge cases and error states
      - Use meaningful test descriptions
      
      ### Test Structure
      ```typescript
      describe('Component/Function Name', () => {
        it('should do something', () => {
          // Arrange
          // Act
          // Assert
        });
      });
      ```
      
      ### Mocking
      - Mock external APIs (Firebase, Gemini)
      - Mock browser APIs (matchMedia, online/offline)
      - Use setup.ts utilities
      
      ## 🔍 Pull Request Process
      
      ### PR Checklist
      - [ ] Code follows style guidelines
      - [ ] All tests pass
      - [ ] TypeScript compiles without errors
      - [ ] ESLint shows no warnings
      - [ ] Coverage maintained or improved
      - [ ] Documentation updated (if needed)
      - [ ] Commit messages follow convention
      
      ### PR Title
      Use Conventional Commits format:
      - `feat: Add new terminal command`
      - `fix: Resolve window drag bug`
      - `docs: Update API documentation`
      
      ### PR Description
      Include:
      - What changed and why
      - Related issue (if any)
      - Screenshots (for UI changes)
      - Testing done
      
      ### Review Process
      - Maintainer will review within 1-3 days
      - Address feedback and push changes
      - Approve + merge when ready
      
      ## 🐛 Reporting Bugs
      
      Create GitHub issue with:
      - Clear title
      - Steps to reproduce
      - Expected vs actual behavior
      - Screenshots/videos (if applicable)
      - Browser and OS version
      - Console errors (if any)
      
      ## 💡 Feature Requests
      
      Create GitHub issue with:
      - Feature description
      - Use case / motivation
      - Proposed implementation (optional)
      - Mockups/examples (optional)
      
      ## 📄 Documentation
      
      Improve documentation:
      - Fix typos
      - Add examples
      - Clarify confusing sections
      - Translate (future)
      
      ## 🤝 Code of Conduct
      
      - Be respectful and inclusive
      - Provide constructive feedback
      - Focus on the code, not the person
      - Help others learn and grow
      
      ## 📞 Questions?
      
      - Open a GitHub Discussion
      - Comment on related issues
      - Contact maintainer
      
      ---
      
      Thank you for contributing! 🎉
      ```
      
      **Files:** CONTRIBUTING.md
      
      **Verify:** Read through, follow workflow on a test branch

- [ ] **15. Create LAUNCH_CHECKLIST.md for pre-deployment verification**
      
      Comprehensive checklist covering all aspects:
      
      ```markdown
      # Launch Checklist
      
      Complete before production deployment.
      
      ## ✅ Code Quality
      
      - [ ] `npm run type-check` - No TypeScript errors
      - [ ] `npm run lint` - No ESLint warnings
      - [ ] `npm run build` - Build succeeds
      - [ ] `npm test` - All unit tests pass
      - [ ] `npm run test:e2e` - All E2E tests pass
      - [ ] Code coverage ≥ 60%
      - [ ] No `console.log` in production code (or removed by terser)
      - [ ] No hardcoded API keys or secrets
      
      ## ✅ Functionality
      
      ### Boot & Login
      - [ ] Boot screen animation plays
      - [ ] Progress bar fills to 100%
      - [ ] Login screen appears
      - [ ] Enter name works
      - [ ] Desktop loads after login
      
      ### Desktop Environment
      - [ ] All app icons render
      - [ ] Icons respond to hover
      - [ ] Double-click opens apps (desktop)
      - [ ] Single-click opens apps (mobile)
      - [ ] App drawer works (mobile)
      - [ ] External links work (LinkedIn, GitHub, WhatsApp)
      
      ### Window Management
      - [ ] Windows open with animation
      - [ ] Drag to move works (desktop)
      - [ ] Minimize button works
      - [ ] Maximize button works
      - [ ] Close button works
      - [ ] Focus management (click brings to front)
      - [ ] Multiple windows can open
      
      ### Applications
      - [ ] About app shows information
      - [ ] AI chatbot sends/receives messages
      - [ ] Contact form validates and submits
      - [ ] Feedback form submits
      - [ ] Terminal commands work (help, clear, about, etc.)
      - [ ] Resume app displays resume
      - [ ] Blog app shows blog posts (if implemented)
      - [ ] Calculator calculates
      - [ ] Clock shows current time
      - [ ] Calendar displays correctly
      - [ ] Weather app works (if API connected)
      - [ ] Music player controls work
      - [ ] Notes app saves notes
      
      ### Keyboard Shortcuts
      - [ ] Ctrl/Cmd+K opens command palette
      - [ ] Ctrl/Cmd+W closes active window
      - [ ] Ctrl+Shift+T opens terminal
      - [ ] Ctrl+Shift+I opens AI chat
      - [ ] Escape closes modals
      - [ ] Tab navigation works
      
      ### Backend & APIs
      - [ ] /api/chat responds
      - [ ] /api/csrf-token generates token
      - [ ] Rate limiting works (429 after 10 requests)
      - [ ] CSRF validation works (403 without token)
      - [ ] Firebase writes succeed (contact, feedback)
      - [ ] Gemini AI responds correctly
      
      ## ✅ Performance
      
      ### Lighthouse Scores (Desktop)
      - [ ] Performance: ≥ 90
      - [ ] Accessibility: ≥ 90
      - [ ] Best Practices: ≥ 90
      - [ ] SEO: ≥ 90
      
      ### Lighthouse Scores (Mobile)
      - [ ] Performance: ≥ 80
      - [ ] Accessibility: ≥ 90
      - [ ] Best Practices: ≥ 90
      - [ ] SEO: ≥ 90
      
      ### Runtime Performance
      - [ ] Desktop FPS: ≥ 55 (with animations)
      - [ ] Mobile FPS: ≥ 50
      - [ ] No memory leaks (stable over 5 minutes)
      - [ ] Smooth scrolling
      - [ ] No janky animations
      
      ### Bundle Size
      - [ ] Total bundle < 1MB gzipped
      - [ ] Largest chunk < 500KB
      - [ ] Code splitting configured
      - [ ] Lazy loading for heavy components
      
      ## ✅ SEO
      
      - [ ] Title tag present and descriptive
      - [ ] Meta description present (< 160 chars)
      - [ ] Meta keywords (optional)
      - [ ] Open Graph tags (og:title, og:description, og:image)
      - [ ] Twitter Card tags
      - [ ] Canonical URL set
      - [ ] sitemap.xml exists
      - [ ] robots.txt exists
      - [ ] Structured data (JSON-LD) for portfolio
      - [ ] Favicon present (all sizes)
      - [ ] Apple touch icon
      
      ## ✅ Security
      
      ### Environment Variables
      - [ ] No secrets in code
      - [ ] All env vars set in Vercel
      - [ ] firebase-applet-config.json not exposed (or public read-only)
      - [ ] API keys have appropriate restrictions
      
      ### Input Validation
      - [ ] Contact form sanitizes input
      - [ ] Feedback form sanitizes input
      - [ ] Chat messages sanitized
      - [ ] No XSS vulnerabilities
      - [ ] SQL injection N/A (Firestore)
      
      ### API Security
      - [ ] Rate limiting active (10 req/min)
      - [ ] CSRF protection enabled
      - [ ] CORS configured correctly
      - [ ] Error messages don't leak sensitive info
      
      ### Firebase Security
      - [ ] Firestore rules set (allow write, auth read)
      - [ ] No public admin access
      - [ ] Quota alerts configured
      
      ## ✅ Accessibility
      
      ### Keyboard Navigation
      - [ ] Tab through all interactive elements
      - [ ] Focus visible on all elements
      - [ ] Escape closes modals
      - [ ] Enter activates buttons
      - [ ] Arrow keys in command palette
      
      ### Screen Reader Support
      - [ ] All images have alt text
      - [ ] Buttons have aria-labels
      - [ ] Icons have aria-hidden or labels
      - [ ] Modals have aria-modal
      - [ ] Headings in logical order (h1 → h2 → h3)
      
      ### WCAG AA Compliance
      - [ ] Color contrast ≥ 4.5:1 (text)
      - [ ] Color contrast ≥ 3:1 (UI elements)
      - [ ] No color-only information
      - [ ] Text resizable to 200%
      - [ ] No keyboard traps
      - [ ] Touch targets ≥ 44x44px
      
      ### Axe-core Tests
      - [ ] No critical violations
      - [ ] No serious violations
      - [ ] Document known moderate violations
      
      ## ✅ Cross-Browser Testing
      
      ### Desktop Browsers
      - [ ] Chrome (latest)
      - [ ] Firefox (latest)
      - [ ] Safari (latest)
      - [ ] Edge (latest)
      
      ### Mobile Browsers
      - [ ] Chrome Mobile (Android)
      - [ ] Safari Mobile (iOS)
      
      ## ✅ Responsive Design
      
      ### Breakpoints
      - [ ] Mobile (320px - 767px)
      - [ ] Tablet (768px - 1023px)
      - [ ] Desktop (1024px+)
      - [ ] Large desktop (1920px+)
      
      ### Mobile Specific
      - [ ] Touch targets ≥ 44x44px
      - [ ] No horizontal scroll
      - [ ] Text readable without zoom
      - [ ] Forms usable on small screens
      - [ ] App drawer works
      - [ ] Windows scale appropriately
      
      ## ✅ Analytics & Monitoring
      
      - [ ] Vercel Analytics configured
      - [ ] Google Analytics (optional)
      - [ ] Error tracking configured (Sentry optional)
      - [ ] Console errors monitored
      - [ ] Performance monitoring (Web Vitals)
      
      ## ✅ Documentation
      
      - [ ] README.md complete
      - [ ] API.md documents endpoints
      - [ ] ARCHITECTURE.md up to date
      - [ ] TESTING.md explains testing
      - [ ] DEPLOYMENT_GUIDE.md accurate
      - [ ] CONTRIBUTING.md clear
      - [ ] CHANGELOG.md updated
      
      ## ✅ Post-Launch Verification
      
      ### Immediate (5 minutes after deploy)
      - [ ] Site loads at production URL
      - [ ] No 404 errors in console
      - [ ] All assets load (images, fonts)
      - [ ] API routes respond
      - [ ] Test contact form submission
      
      ### First Hour
      - [ ] Monitor Vercel logs for errors
      - [ ] Check Firebase usage
      - [ ] Check Upstash Redis operations
      - [ ] Test from different devices
      - [ ] Test from different networks
      
      ### First Day
      - [ ] Review analytics (page views, bounce rate)
      - [ ] Check for error spikes
      - [ ] Monitor performance metrics
      - [ ] Read user feedback
      - [ ] Check SEO indexing (Google Search Console)
      
      ### First Week
      - [ ] Analyze user behavior
      - [ ] Identify popular features
      - [ ] Check conversion rates (contact form)
      - [ ] Review performance trends
      - [ ] Plan improvements
      
      ---
      
      ## 🚀 Ready to Launch?
      
      If all items checked: **GO!** 🎉
      
      If any critical items unchecked: **HOLD** ⚠️
      - Fix issues
      - Re-test
      - Re-check
      
      ---
      
      **Launch Date:** ___________  
      **Launched By:** ___________  
      **Production URL:** ___________
      ```
      
      **Files:** LAUNCH_CHECKLIST.md
      
      **Verify:** Go through checklist manually, check each item

- [ ] **16. Enhance ARCHITECTURE.md with testing, deployment, security sections**
      
      Add to existing ARCHITECTURE.md:
      
      ```markdown
      ## TESTING STRATEGY
      
      ### Unit Testing (Vitest)
      - **Framework:** Vitest with @testing-library/react
      - **Coverage Target:** 60%+ lines, 60%+ statements
      - **Test Files:** src/__tests__/**/*.test.ts(x)
      - **Mocking:** Firebase, Gemini API, Redis, browser APIs
      
      **Test Categories:**
      - Component tests: Desktop, Window, Taskbar, ErrorBoundary
      - Hook tests: useOnlineStatus
      - Utility tests: keyboardShortcuts, retry, sanitize, firebase-utils
      - API tests: chat endpoint, validation, rate limiting
      
      ### E2E Testing (Playwright)
      - **Framework:** Playwright
      - **Browsers:** Chromium, Firefox, WebKit
      - **Test Files:** e2e/**/*.spec.ts
      
      **Test Scenarios:**
      - Boot & login flow
      - Desktop navigation & app launching
      - Window management (open, close, minimize, maximize, drag)
      - Contact & feedback form submission
      - AI chatbot interaction
      - Terminal commands
      - Keyboard shortcuts
      - Responsive design (mobile app drawer)
      
      ### Accessibility Testing
      - **Tool:** axe-core via @axe-core/playwright
      - **Standard:** WCAG 2.1 Level AA
      - **Coverage:** ~30% automated, rest manual
      
      **Automated Checks:**
      - Color contrast
      - ARIA labels
      - Keyboard navigation
      - Focus management
      - Semantic HTML
      
      ### CI/CD
      - **Platform:** GitHub Actions
      - **Trigger:** Push/PR to main
      - **Jobs:** type-check, lint, unit tests, E2E tests
      - **Coverage:** Upload to Codecov (optional)
      
      ---
      
      ## DEPLOYMENT ARCHITECTURE
      
      ### Hosting
      - **Platform:** Vercel
      - **Region:** Auto (edge network)
      - **Framework:** Vite (detected automatically)
      - **Build:** `npm run build` → dist/
      
      ### Serverless Functions (API Routes)
      - **Runtime:** Node.js 18
      - **Location:** api/**/*.ts
      - **Deployment:** Vercel Edge Functions
      - **Cold start:** < 100ms
      
      **Endpoints:**
      - POST /api/chat - AI chatbot
      - GET /api/csrf-token - CSRF token generation
      
      ### Database (Firebase Firestore)
      - **Collections:**
        - contacts - Contact form submissions
        - feedback - User feedback
        - blog - Blog posts (future)
      - **Region:** us-central1
      - **Rules:** Public write (rate limited), auth read
      
      ### Caching & Rate Limiting (Upstash Redis)
      - **Provider:** Upstash
      - **Region:** Global
      - **Use Cases:**
        - Rate limiting (sliding window)
        - API response caching (future)
      - **Fail Mode:** Open (allows requests if Redis down)
      
      ### AI Service (Gemini API)
      - **Provider:** Google AI
      - **Model:** gemini-1.5-flash
      - **Timeout:** 10s
      - **Rate Limit:** Via Redis (10 req/min per IP)
      
      ### CDN & Assets
      - **Static Assets:** Vercel CDN
      - **Images:** Lazy loaded via native loading="lazy"
      - **Fonts:** Self-hosted (Rajdhani, Orbitron, Roboto Mono)
      - **Cache:** Browser + Vercel edge cache
      
      ### Environment Variables
      - GEMINI_API_KEY (Gemini AI)
      - KV_REST_API_URL (Upstash Redis)
      - KV_REST_API_TOKEN (Upstash Redis)
      - Firebase config in firebase-applet-config.json
      
      ---
      
      ## SECURITY ARCHITECTURE
      
      ### Input Validation & Sanitization
      - **Library:** DOMPurify, Zod
      - **Locations:**
        - Contact form: sanitizeText on name, subject, message
        - Feedback form: sanitizeText on message
        - AI chat: sanitizeText on user messages
        - API: validateChatRequest, validateContactForm
      
      **XSS Prevention:**
      - All user input sanitized before storage
      - Markdown rendering uses rehype-sanitize
      - No dangerouslySetInnerHTML without sanitization
      
      ### CSRF Protection
      - **Mechanism:** Token-based
      - **Generation:** api/csrf-token.ts (sessionId from IP + user-agent)
      - **Validation:** X-CSRF-Token header required on POST
      - **Expiry:** Session-based (not time-based yet)
      
      ### Rate Limiting
      - **Strategy:** Sliding window (Redis)
      - **Limit:** 10 requests per 60 seconds per IP
      - **Endpoints:** /api/chat
      - **Response:** 429 with retryAfter
      - **Bypass:** None (applies to all IPs)
      
      ### CORS
      - **Allowed Origins:**
        - https://sahil-goyal.runs-on.dev
        - https://sahil-os-portfolio.vercel.app
        - http://localhost:5173 (dev)
      - **Methods:** POST, OPTIONS
      - **Headers:** Content-Type, X-CSRF-Token
      - **Credentials:** true
      
      ### Firebase Security
      - **Firestore Rules:**
        - contacts: allow create (public), read (auth)
        - feedback: allow create (public), read (auth)
      - **API Keys:** Public (domain restricted)
      - **Admin SDK:** Server-side only (not exposed)
      
      ### Secret Management
      - **Environment Variables:** Vercel dashboard
      - **Never in code:** Use process.env
      - **Git:** .env.local in .gitignore
      - **Rotation:** Manual (every 90 days recommended)
      
      ### Error Handling
      - **User-Facing:** Generic messages ("Something went wrong")
      - **Logging:** Detailed errors to Vercel logs
      - **No Leaks:** Never expose stack traces or secrets
      
      ---
      
      ## PERFORMANCE OPTIMIZATIONS
      
      ### Code Splitting
      - **Lazy Loading:** PortfolioLanding, DesktopOS pages
      - **Dynamic Imports:** Heavy components loaded on demand
      - **Route-based:** React.lazy() + Suspense
      
      ### Bundle Optimization
      - **Build Tool:** Vite with Terser minification
      - **Manual Chunks:**
        - react-vendor (React, React DOM)
        - firebase-vendor (Firebase app, Firestore, Auth)
        - motion-vendor (Motion/Framer Motion)
        - zustand-vendor (Zustand)
        - icons-vendor (Lucide React)
        - markdown-vendor (react-markdown, rehype, remark)
        - charts-vendor (Recharts)
      - **Tree Shaking:** Automatic (ESM)
      - **Dead Code Elimination:** Terser
      
      **Bundle Sizes (Target):**
      - Total: < 1MB gzipped
      - Main chunk: < 200KB
      - Vendor chunks: < 150KB each
      
      ### Motion Performance
      - **Library:** Motion (Framer Motion)
      - **Hardware Acceleration:** transform, opacity only
      - **Reduced Motion:** Respects prefers-reduced-motion
      - **Will-change:** Avoid overuse
      - **GPU Compositing:** Use translateZ(0) sparingly
      
      **Animation Optimizations:**
      - Use `useSpring` for smooth physics-based animations
      - Debounce mouse move events (window tilt effects)
      - Limit particle count (40 max)
      - Disable particles on low-end devices (optional)
      
      ### Image Optimization
      - **Lazy Loading:** loading="lazy" on all images
      - **Formats:** WebP with PNG fallback
      - **Responsive:** srcset for different screen sizes
      - **Compression:** Sharp (build time)
      - **CDN:** Vercel edge network
      
      ### State Management
      - **Library:** Zustand
      - **Persistence:** localStorage (osStore, portfolioStore)
      - **Selectors:** Use shallow equality checks
      - **Memoization:** useMemo, useCallback where needed
      
      ### Network Optimization
      - **Retry Logic:** Exponential backoff (src/lib/retry.ts)
      - **Timeouts:** 10s for Firebase, 10s for Gemini API
      - **Debouncing:** Search inputs, form validation
      - **Caching:** Browser cache + future Redis cache
      
      ### Monitoring
      - **Core Web Vitals:**
        - LCP (Largest Contentful Paint): < 2.5s
        - FID (First Input Delay): < 100ms
        - CLS (Cumulative Layout Shift): < 0.1
      - **Custom Metrics:**
        - Boot screen duration: ~3s
        - Login to desktop transition: ~1s
        - Window open animation: ~300ms
      - **Tool:** Vercel Analytics, Web Vitals library
      ```
      
      Keep all existing content in ARCHITECTURE.md, append new sections.
      
      **Files:** ARCHITECTURE.md
      
      **Verify:** Read enhanced ARCHITECTURE.md, verify accuracy

- [ ] **17. Create FINAL_PROJECT_SUMMARY.md retrospective**
      
      ```markdown
      # SAHIL OS Portfolio - Final Project Summary
      
      **Project Name:** SAHIL OS - Cyberpunk Developer Portfolio  
      **Duration:** [Start Date] - [End Date]  
      **Version:** 2.0.0  
      **Status:** ✅ Production Ready
      
      ---
      
      ## 🎯 Project Overview
      
      SAHIL OS is an interactive, cyberpunk-themed developer portfolio built as a desktop operating system simulator. It showcases technical skills through an immersive, gamified experience with 24+ functional applications, real-time AI chatbot, glassmorphism UI, and full responsive design.
      
      **Goals Achieved:**
      - ✅ Create unique, memorable portfolio experience
      - ✅ Demonstrate advanced React & TypeScript skills
      - ✅ Integrate modern technologies (Firebase, AI, Motion animations)
      - ✅ Build production-ready, performant application
      - ✅ Implement comprehensive testing (60%+ coverage)
      - ✅ Document thoroughly for maintainability
      
      ---
      
      ## 📅 Timeline & Phases
      
      ### Phase 0: Security Fixes (Initial)
      - Fixed critical security vulnerabilities
      - Implemented input sanitization (DOMPurify)
      - Added CSRF protection
      - Enhanced error handling
      
      ### Phase 1: Network Resilience
      - Added retry logic with exponential backoff
      - Implemented Firebase timeout protection
      - Created online/offline status detection
      - Enhanced error boundaries
      
      ### Phase 2: Security Hardening
      - Implemented rate limiting (Upstash Redis)
      - Enhanced CSRF token generation
      - Added request validation (Zod schemas)
      - Configured CORS properly
      - Set up Firebase security rules
      
      ### Phase 3: Performance Optimization
      - Code splitting (React.lazy)
      - Bundle optimization (manual chunks)
      - Motion animation optimizations
      - Image lazy loading
      - Reduced bundle size to < 1MB
      - Achieved 90+ Lighthouse scores
      
      ### Phase 4: SEO & Production Readiness
      - Added meta tags (title, description, OG, Twitter)
      - Created sitemap.xml and robots.txt
      - Implemented structured data (JSON-LD)
      - Configured Vercel Analytics
      - Optimized for search engines
      
      ### Phase 5: Cyberpunk UI Enhancement
      - Refined glassmorphism effects
      - Enhanced 3D tilt animations
      - Improved particle system performance
      - Added interactive command palette
      - Polished keyboard shortcuts
      - Refined color palette and gradients
      
      ### Phase 6: Automated Testing ⚡
      - Installed Vitest + Playwright
      - Wrote 60%+ test coverage (unit + integration)
      - Created 8+ E2E test scenarios
      - Implemented accessibility tests (axe-core)
      - Set up CI/CD (GitHub Actions)
      - Documented testing strategy
      
      ### Phase 7: Final Documentation 📚
      - Rewrote comprehensive README.md
      - Created API documentation
      - Wrote deployment guide
      - Established contributing guidelines
      - Built launch checklist
      - Enhanced architecture documentation
      - Completed project retrospective
      
      ---
      
      ## 📊 Key Metrics
      
      ### Codebase
      - **Total Components:** 50+ (24 apps, 20+ UI, 6 OS components)
      - **Custom Hooks:** 5+
      - **Utility Modules:** 15+
      - **API Routes:** 4
      - **Lines of Code:** ~15,000+
      - **Files:** 100+
      
      ### Testing
      - **Unit Tests:** 40+
      - **E2E Tests:** 9+
      - **Code Coverage:** 60%+ (lines & statements)
      - **Test Execution Time:** < 2 min (unit), < 5 min (E2E)
      
      ### Performance
      - **Lighthouse Score (Desktop):** 90+
      - **Lighthouse Score (Mobile):** 80+
      - **Bundle Size:** < 1MB gzipped
      - **FPS:** 55+ (desktop), 50+ (mobile)
      - **LCP:** < 2.5s
      - **FID:** < 100ms
      - **CLS:** < 0.1
      
      ### Documentation
      - **Documentation Files:** 15+
      - **API Endpoints Documented:** 2
      - **Deployment Steps:** 20+
      - **Code Examples:** 30+
      
      ---
      
      ## 🏆 Technical Highlights
      
      ### React 19 Adoption
      - Migrated from React 18 to 19
      - Leveraged new features (RSC-ready patterns)
      - Used modern hooks (useMemo, useCallback optimization)
      - Implemented proper error boundaries
      
      ### Motion Animations
      - 50+ animated components
      - Spring physics for natural movement
      - 3D tilt effects on mouse interaction
      - Glassmorphism with backdrop-blur
      - Particle system (40 particles, 60 FPS)
      - Reduced motion support
      
      ### Firebase Integration
      - Firestore for data persistence
      - Contact form submissions
      - Feedback collection
      - Real-time queries (future)
      - Security rules configured
      
      ### Gemini AI Chatbot
      - Google Gemini API integration
      - Conversation history context
      - Portfolio-aware responses
      - Rate limiting (10 req/min)
      - Timeout protection (10s)
      - Error handling with retry
      
      ### Zustand State Management
      - Two stores: osStore, portfolioStore
      - localStorage persistence
      - Window state management (open, close, minimize, maximize)
      - User preferences (theme, sound)
      - Custom apps configuration
      
      ### TypeScript Strict Mode
      - 100% TypeScript coverage
      - Strict null checks
      - No implicit any
      - Comprehensive type definitions
      - Type-safe API schemas (Zod)
      
      ---
      
      ## 💡 Challenges Overcome
      
      ### Network Resilience
      **Challenge:** Firebase and Gemini API calls could hang or fail.  
      **Solution:** Implemented retry logic with exponential backoff, timeout wrappers, and fail-gracefully error handling.
      
      ### Rate Limiting
      **Challenge:** Prevent API abuse without blocking legitimate users.  
      **Solution:** Upstash Redis sliding window algorithm, 10 req/min per IP, fails open if Redis unavailable.
      
      ### CSRF Protection
      **Challenge:** Secure API endpoints without user authentication.  
      **Solution:** Session-based CSRF tokens generated from IP + user-agent, validated on POST requests.
      
      ### Performance Optimization
      **Challenge:** 3D animations and particles caused FPS drops.  
      **Solution:** Debounced mouse events, limited particle count, used GPU-accelerated properties (transform, opacity), lazy loaded heavy components.
      
      ### Accessibility
      **Challenge:** Heavy visual effects conflicted with accessibility.  
      **Solution:** Respected prefers-reduced-motion, added ARIA labels, implemented keyboard navigation, tested with axe-core.
      
      ### Testing Complex UI
      **Challenge:** Testing 3D animations, window management, state.  
      **Solution:** Mocked browser APIs, used @testing-library/react user-event, Playwright for E2E, comprehensive test utilities.
      
      ---
      
      ## 📚 Lessons Learned
      
      ### Architecture
      - **Component composition** > monolithic components
      - **Zustand** is excellent for simple, performant state management
      - **Code splitting** is essential for large SPAs
      - **TypeScript strict mode** catches bugs early
      
      ### Testing
      - **Write tests early** - easier to test as you build
      - **E2E tests** catch integration issues unit tests miss
      - **Mock external APIs** for fast, reliable tests
      - **Accessibility tests** prevent regressions
      
      ### Performance
      - **Motion animations** need careful optimization
      - **Debouncing mouse events** is critical for 60 FPS
      - **Lazy loading** reduces initial bundle size significantly
      - **Bundle analysis** reveals optimization opportunities
      
      ### Deployment
      - **Vercel** makes deployment effortless
      - **Environment variables** must be set correctly in Vercel
      - **Serverless functions** cold start is acceptable (< 100ms)
      - **Firebase rules** must be configured for production
      
      ### Documentation
      - **Document as you build** - easier than retroactive docs
      - **Code examples** in docs are invaluable
      - **Deployment guide** saves hours of debugging
      - **Contributing guide** welcomes collaborators
      
      ---
      
      ## 🚀 Future Roadmap
      
      ### Short Term (Next 3 months)
      - [ ] Add more apps (File Manager, Code Editor, Games)
      - [ ] Implement user authentication (Firebase Auth)
      - [ ] Add blog CMS (admin panel)
      - [ ] Enhance AI chatbot (longer context, memory)
      - [ ] Add PWA support (service worker, offline mode)
      
      ### Medium Term (3-6 months)
      - [ ] Multi-language support (i18n)
      - [ ] User customization (themes, layouts)
      - [ ] Real-time collaboration (Firebase real-time DB)
      - [ ] Analytics dashboard (user behavior)
      - [ ] Social features (share projects, like, comment)
      
      ### Long Term (6+ months)
      - [ ] Mobile app (React Native)
      - [ ] Desktop app (Electron)
      - [ ] Plugin system (community apps)
      - [ ] Marketplace (buy/sell themes, apps)
      - [ ] API for third-party integrations
      
      ---
      
      ## 🙏 Acknowledgments
      
      ### Technologies
      - **React** - UI framework
      - **TypeScript** - Type safety
      - **Vite** - Lightning-fast build tool
      - **Firebase** - Backend & database
      - **Gemini AI** - AI chatbot
      - **Motion** - Animations
      - **Zustand** - State management
      - **Tailwind CSS** - Styling
      - **Vercel** - Hosting
      - **Vitest** - Testing
      - **Playwright** - E2E testing
      - **Upstash Redis** - Rate limiting
      
      ### Inspiration
      - Windows 11 UI design
      - Cyberpunk 2077 aesthetic
      - macOS window management
      - Terminal emulators
      
      ### Resources
      - React documentation
      - Tailwind CSS documentation
      - Firebase guides
      - Motion (Framer Motion) examples
      - Testing Library best practices
      
      ---
      
      ## 📞 Contact
      
      - **Portfolio:** [https://sahil-goyal.runs-on.dev](https://sahil-goyal.runs-on.dev)
      - **GitHub:** [https://github.com/yourusername](https://github.com/yourusername)
      - **LinkedIn:** [https://linkedin.com/in/yourprofile](https://linkedin.com/in/yourprofile)
      - **Email:** your@email.com
      
      ---
      
      **Status:** ✅ Production Ready  
      **Final Build Date:** [Date]  
      **Launch Date:** [Date]  
      **Built with ❤️ and ☕**
      ```
      
      **Files:** FINAL_PROJECT_SUMMARY.md
      
      **Verify:** Read through, update metrics with actual values after implementation

---

## Verification Summary

After completing all items:

1. **Testing Verification:**
   - Run `npm test -- --coverage` → 60%+ coverage achieved
   - Run `npm run test:e2e` → All scenarios pass
   - Run `npm run build && npm run type-check` → No errors
   - Start dev server, manually test critical flows → No regressions

2. **Documentation Verification:**
   - Review each doc file for completeness
   - Follow README getting started on fresh clone
   - Follow DEPLOYMENT_GUIDE to deploy staging
   - Verify API.md matches actual implementation
   - Go through LAUNCH_CHECKLIST manually

3. **CI/CD Verification:**
   - Push to GitHub
   - Check GitHub Actions workflow runs
   - Verify all jobs pass (type-check, lint, test, e2e)
   - Review test reports and coverage

---

## Digest: Files, Tests, and Verification

### FEAT-001 Testing Files

**New Files Created:**
- `vitest.config.ts` - Vitest configuration (jsdom, coverage thresholds, path aliases)
- `src/__tests__/setup.ts` - Test utilities, mocks (Firebase, Gemini, Redis, browser APIs)
- `src/__tests__/components/Desktop.test.tsx` - Desktop component tests (icon grid, app launching, mobile drawer)
- `src/__tests__/components/Window.test.tsx` - Window tests (open/close/minimize/maximize, drag, focus)
- `src/__tests__/components/Taskbar.test.tsx` - Taskbar tests (icons, click handlers, active indicators)
- `src/__tests__/components/ErrorBoundary.test.tsx` - ErrorBoundary tests (error catching, retry, network errors)
- `src/__tests__/hooks/useOnlineStatus.test.ts` - useOnlineStatus hook tests (online/offline, events)
- `src/__tests__/lib/keyboardShortcuts.test.ts` - Keyboard shortcuts tests (register, trigger, modifiers)
- `src/__tests__/lib/retry.test.ts` - Retry logic tests (exponential backoff, retryable errors)
- `src/__tests__/lib/sanitize.test.ts` - Sanitization tests (XSS prevention, URL validation)
- `src/__tests__/lib/firebase-utils.test.ts` - Firebase utils tests (timeout wrapper)
- `src/__tests__/lib/utils.test.ts` - Utils tests (cn function)
- `api/__tests__/chat.test.ts` - Chat API tests (rate limit, CSRF, validation)
- `api/__tests__/validation.test.ts` - Validation tests (schema validation, sanitization)
- `api/__tests__/rateLimit.test.ts` - Rate limit tests (sliding window, Redis, fail-open)
- `playwright.config.ts` - Playwright configuration (browsers, baseURL, retries)
- `e2e/boot-login.spec.ts` - Boot & login E2E test
- `e2e/desktop-navigation.spec.ts` - Desktop navigation E2E test
- `e2e/contact-form.spec.ts` - Contact form E2E test
- `e2e/feedback-form.spec.ts` - Feedback form E2E test
- `e2e/ai-chat.spec.ts` - AI chat E2E test
- `e2e/terminal.spec.ts` - Terminal E2E test
- `e2e/window-management.spec.ts` - Window management E2E test
- `e2e/keyboard-shortcuts.spec.ts` - Keyboard shortcuts E2E test
- `e2e/responsive.spec.ts` - Responsive design E2E test
- `e2e/accessibility.spec.ts` - Accessibility tests (axe-core, keyboard nav)
- `TESTING.md` - Testing documentation
- `.github/workflows/ci.yml` - GitHub Actions CI workflow

**Modified Files:**
- `package.json` - Added test scripts, test dependencies

**Tests Cover:**
- Desktop.tsx (90 lines) - icon rendering, app launching, mobile drawer
- Window.tsx (200+ lines) - window lifecycle, drag, focus, maximize
- Taskbar.tsx (120+ lines) - app icons, active indicators, click handlers
- ErrorBoundary.tsx (220 lines) - error catching, retry logic, network errors
- useOnlineStatus.ts (40 lines) - online/offline detection, event listeners
- keyboardShortcuts.ts (200+ lines) - shortcut registration, key handling
- retry.ts (100+ lines) - exponential backoff, retryable error detection
- sanitize.ts (40 lines) - XSS prevention, URL sanitization
- firebase-utils.ts (40 lines) - timeout wrapper
- utils.ts (cn function)
- api/chat.ts (100+ lines) - rate limiting, CSRF, validation, Gemini API
- api/lib/validation.ts (80+ lines) - schema validation, input sanitization
- api/lib/rateLimit.ts (80+ lines) - sliding window, Redis operations

**Build/Test Commands Verified:**
- `npm run build` - TypeScript compilation + Vite build
- `npm run type-check` - TypeScript errors check
- `npm test` - Vitest unit tests
- `npm run test:coverage` - Coverage report (60%+ target)
- `npm run test:e2e` - Playwright E2E tests

### FEAT-002 Documentation Files

**New Files Created:**
- `README.md` (rewritten) - Comprehensive project documentation with hero, features, tech stack, getting started
- `API.md` - API endpoint documentation with schemas, examples
- `DEPLOYMENT_GUIDE.md` - Step-by-step Vercel deployment guide
- `CONTRIBUTING.md` - Contribution guidelines, workflow, code style
- `LAUNCH_CHECKLIST.md` - Pre-deployment verification checklist
- `FINAL_PROJECT_SUMMARY.md` - Project retrospective, timeline, metrics

**Modified Files:**
- `ARCHITECTURE.md` - Enhanced with Testing Strategy, Deployment Architecture, Security Architecture, Performance Optimizations sections

**Documentation Covers:**
- Getting started (installation, env vars, run, build)
- API endpoints (POST /api/chat, GET /api/csrf-token)
- Firebase collections (contacts, feedback, blog)
- Deployment to Vercel (step-by-step)
- Environment variables setup
- Contributing workflow (fork, branch, PR)
- Pre-launch verification (code quality, functionality, performance, SEO, security, accessibility)
- Architecture (testing, deployment, security, performance)
- Project summary (timeline, metrics, challenges, lessons, roadmap)

**Verification Commands:**
- Follow README instructions on fresh clone
- Follow DEPLOYMENT_GUIDE to deploy staging
- Review API.md against actual endpoints
- Go through LAUNCH_CHECKLIST manually
- Read enhanced ARCHITECTURE.md for accuracy

---

**Plan Complete.** Ready for FEAT-based implementation.
