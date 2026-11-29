# SAHIL OS - Integration Setup Guide

## Overview

This document provides step-by-step instructions for setting up all external integrations, API keys, and environment variables required for SAHIL OS to function fully. It covers Firebase, Gemini AI, analytics, and future integrations.

**Last Updated:** 2024-01-XX  
**Project Version:** v1.0.0 → v2.0.0

---

## 🔥 Firebase Integration

### Status: ✅ **FULLY CONFIGURED**

Firebase is already set up and working. This section documents the existing configuration for reference.

### Current Configuration

**Project ID:** `project-0cc498f4-af5e-454c-ad7`  
**App ID:** `1:1065116286453:web:bce7087802ce5a9cce34bc`  
**Firestore Database ID:** `ai-studio-61c79e89-1faa-4934-ab2d-2b841606ed01`

**Configuration File:** `firebase-applet-config.json`
```json
{
  "projectId": "project-0cc498f4-af5e-454c-ad7",
  "appId": "1:1065116286453:web:bce7087802ce5a9cce34bc",
  "apiKey": "AIzaSyB3rWW5lUcRJvnSUsDJTFg-fuxoWV-jxKc",
  "authDomain": "project-0cc498f4-af5e-454c-ad7.firebaseapp.com",
  "firestoreDatabaseId": "ai-studio-61c79e89-1faa-4934-ab2d-2b841606ed01",
  "storageBucket": "project-0cc498f4-af5e-454c-ad7.firebasestorage.app",
  "messagingSenderId": "1065116286453",
  "measurementId": ""
}
```

### Services Enabled

#### ✅ Firestore Database
**Collections:**
1. **feedbacks** - Public feedback wall
2. **contact_messages** - Contact form submissions
3. **stats** - Visitor counter

**Security Rules:** `firestore.rules` (lines 1-93)
- Public read/write access (no authentication required)
- Field validation enforced (string length limits)
- Delete operations allowed for admin cleanup

**Usage:**
```typescript
// src/firebase.ts
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
```

#### ⚠️ Firebase Auth (Imported but NOT Used)
- SDK imported in `src/firebase.ts`
- No authentication implementation
- Current portfolio works without login
- **Recommendation:** Keep as-is for public portfolio

#### ❌ Firebase Storage (Not Used)
- No file uploads implemented
- Not required for current features

#### ❌ Firebase Functions (Not Used)
- No backend logic required
- All operations client-side

### Deployment to Firebase Hosting

**NOT YET CONFIGURED** - Follow these steps to deploy:

#### 1. Install Firebase CLI
```bash
npm install -g firebase-tools
firebase --version  # Verify installation
```

#### 2. Login to Firebase
```bash
firebase login
# Opens browser for Google account authentication
```

#### 3. Initialize Firebase Hosting
```bash
# In project root
firebase init hosting

# Select options:
# - What do you want to use as your public directory? dist
# - Configure as a single-page app (rewrite all urls to /index.html)? Yes
# - Set up automatic builds and deploys with GitHub? No (manual for now)
# - File dist/index.html already exists. Overwrite? No
```

#### 4. Create Firebase Configuration Files

**File:** `firebase.json` (create in root)
```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ],
    "headers": [
      {
        "source": "**/*.@(jpg|jpeg|gif|png|svg|webp)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      },
      {
        "source": "**/*.@(js|css)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      }
    ]
  },
  "firestore": {
    "rules": "firestore.rules",
    "indexes": "firestore.indexes.json"
  }
}
```

**File:** `.firebaserc` (create in root)
```json
{
  "projects": {
    "default": "project-0cc498f4-af5e-454c-ad7"
  }
}
```

**File:** `firestore.indexes.json` (create in root)
```json
{
  "indexes": [
    {
      "collectionGroup": "feedbacks",
      "queryScope": "COLLECTION",
      "fields": [
        {
          "fieldPath": "createdAt",
          "order": "DESCENDING"
        }
      ]
    },
    {
      "collectionGroup": "contact_messages",
      "queryScope": "COLLECTION",
      "fields": [
        {
          "fieldPath": "createdAt",
          "order": "DESCENDING"
        }
      ]
    }
  ],
  "fieldOverrides": []
}
```

#### 5. Build and Deploy
```bash
# Build production bundle
npm run build

# Preview locally (optional)
firebase serve

# Deploy to Firebase Hosting
firebase deploy --only hosting

# Deploy Firestore rules & indexes
firebase deploy --only firestore:rules,firestore:indexes
```

#### 6. Verify Deployment
- **Hosting URL:** `https://project-0cc498f4-af5e-454c-ad7.web.app`
- **Custom Domain (optional):** Configure in Firebase Console

---

## 🤖 Gemini AI Integration

### Status: ⚠️ **REQUIRES API KEY**

Gemini AI SDK is installed but requires environment variable configuration.

### Setup Instructions

#### 1. Obtain Gemini API Key
1. Visit: https://ai.google.dev/
2. Click "Get API key in Google AI Studio"
3. Sign in with Google account
4. Create new API key
5. Copy the key (starts with `AIza...`)

#### 2. Create Environment File

**File:** `.env.local` (create in root directory)
```bash
# REQUIRED: Gemini AI API Key
GEMINI_API_KEY="AIzaSy..."  # Replace with your actual key

# OPTIONAL: Application URL (for production)
APP_URL="http://localhost:3000"
```

**⚠️ IMPORTANT:**
- `.env.local` is in `.gitignore` (never commit API keys)
- Vite automatically loads `.env.local` files
- Key is exposed to client-side code (use with caution)

#### 3. Verify Configuration

**File:** `vite.config.ts` (already configured - line 7-9)
```typescript
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    // ...
  };
});
```

#### 4. Test API Connection
```bash
npm run dev
# Open browser console
console.log(process.env.GEMINI_API_KEY)  // Should show your key
```

### Current Usage

**Package:** `@google/genai` v1.29.0

**Potential Features (Not Yet Implemented):**
- AI-powered search suggestions
- Smart project recommendations
- Natural language terminal commands
- Chatbot for portfolio questions

**Current Implementation:**
- SDK installed and ready
- No active AI features (yet)
- AITaskManagerApp uses simulated data (not AI)

### Future AI Features

#### 1. AI Chat Assistant
```typescript
// src/components/apps/AIChatApp.tsx (to be created)
import { GoogleGenerativeAI } from '@google/genai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

async function chat(message: string) {
  const result = await model.generateContent(message);
  return result.response.text();
}
```

#### 2. Smart Search
```typescript
// Enhance SearchApp with AI-powered semantic search
const enhanceQuery = async (query: string) => {
  const prompt = `Given the search query "${query}", suggest related portfolio keywords`;
  const result = await model.generateContent(prompt);
  return result.response.text();
};
```

#### 3. Project Recommender
```typescript
// Suggest projects based on user interest
const recommendProjects = async (interest: string) => {
  const prompt = `Based on interest in "${interest}", recommend relevant projects from: ${projectList}`;
  // ...
};
```

---

## 📊 Analytics Integration

### Status: ❌ **NOT CONFIGURED**

Analytics are not yet set up. Choose one of the options below.

### Option A: Google Analytics 4 (GA4)

**Pros:** Industry standard, free, detailed reports  
**Cons:** Google-owned, privacy concerns for some users

#### Setup Steps

1. **Create GA4 Property**
   - Visit: https://analytics.google.com
   - Create new property
   - Get Measurement ID (format: `G-XXXXXXXXXX`)

2. **Add Tracking Code**

**File:** `index.html` (add to `<head>`)
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

3. **Add Event Tracking**

**File:** `src/utils/analytics.ts` (create new)
```typescript
export const trackEvent = (eventName: string, eventParams?: Record<string, any>) => {
  if (typeof gtag !== 'undefined') {
    gtag('event', eventName, eventParams);
  }
};

// Usage examples
trackEvent('app_opened', { app_name: 'Terminal' });
trackEvent('keyboard_shortcut', { key: 'Cmd+K' });
trackEvent('voice_command', { command: 'show performance' });
```

4. **Privacy Compliance**
   - Add cookie consent banner
   - Update privacy policy
   - Provide opt-out option

### Option B: Plausible Analytics (Privacy-focused)

**Pros:** Privacy-first, GDPR compliant, lightweight  
**Cons:** Paid service ($9/month), less detailed than GA4

#### Setup Steps

1. **Create Plausible Account**
   - Visit: https://plausible.io
   - Add website domain

2. **Add Tracking Script**

**File:** `index.html` (add to `<head>`)
```html
<script defer data-domain="sahilos.dev" src="https://plausible.io/js/script.js"></script>
```

3. **Custom Events (Optional)**
```html
<script defer data-domain="sahilos.dev" src="https://plausible.io/js/script.tagged-events.js"></script>

<!-- Track custom events -->
<script>
  window.plausible = window.plausible || function() { 
    (window.plausible.q = window.plausible.q || []).push(arguments) 
  };
</script>
```

**File:** `src/utils/analytics.ts`
```typescript
export const trackEvent = (eventName: string, props?: Record<string, any>) => {
  if (typeof plausible !== 'undefined') {
    plausible(eventName, { props });
  }
};
```

### Recommended Analytics Events

```typescript
// App interactions
trackEvent('app_opened', { app: 'Terminal' });
trackEvent('app_closed', { app: 'Terminal' });

// Keyboard shortcuts
trackEvent('shortcut_used', { key: 'Cmd+K', action: 'Open Command Palette' });

// Voice commands
trackEvent('voice_command', { command: 'show performance', success: true });

// Background changes
trackEvent('background_changed', { type: 'mesh', mode: 'dynamic' });

// Performance
trackEvent('fps_measured', { fps: 58, device: 'desktop' });

// Contact form
trackEvent('contact_submitted', { method: 'form' });

// Feedback
trackEvent('feedback_posted', { length: message.length });
```

---

## 🔗 GitHub API Integration

### Status: ❌ **NOT IMPLEMENTED**

GitHub API can display live repository stats. Future enhancement.

### Setup Instructions (Future)

#### 1. Create GitHub Personal Access Token
1. GitHub Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Scopes: `public_repo`, `read:user`
4. Copy token

#### 2. Add to Environment

**File:** `.env.local`
```bash
GITHUB_TOKEN="ghp_your_token_here"
GITHUB_USERNAME="itzsahil-prog"
```

#### 3. Create GitHub Integration

**File:** `src/lib/github.ts` (create new)
```typescript
const GITHUB_API = 'https://api.github.com';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_USERNAME = process.env.GITHUB_USERNAME;

export async function fetchUserRepos() {
  const response = await fetch(
    `${GITHUB_API}/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`,
    {
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        Accept: 'application/vnd.github.v3+json',
      },
    }
  );
  return response.json();
}

export async function fetchRepoStats(repo: string) {
  const response = await fetch(
    `${GITHUB_API}/repos/${GITHUB_USERNAME}/${repo}`,
    {
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        Accept: 'application/vnd.github.v3+json',
      },
    }
  );
  return response.json();
}
```

#### 4. Use in GithubApp

**File:** `src/components/apps/GithubApp.tsx`
```typescript
const [repos, setRepos] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetchUserRepos().then(data => {
    setRepos(data);
    setLoading(false);
  });
}, []);

// Display: stars, forks, watchers, last updated
```

---

## 🎵 Spotify Integration

### Status: ❌ **NOT IMPLEMENTED**

Display "Now Playing" music widget. Future enhancement.

### Setup Instructions (Future)

#### 1. Create Spotify App
1. Visit: https://developer.spotify.com/dashboard
2. Create new app
3. Add Redirect URI: `http://localhost:3000/callback`
4. Copy Client ID and Client Secret

#### 2. Add to Environment

**File:** `.env.local`
```bash
SPOTIFY_CLIENT_ID="your_client_id"
SPOTIFY_CLIENT_SECRET="your_client_secret"
SPOTIFY_REFRESH_TOKEN="your_refresh_token"
```

#### 3. Create Spotify Integration

**File:** `src/lib/spotify.ts` (create new)
```typescript
const SPOTIFY_API = 'https://api.spotify.com/v1';

export async function getCurrentlyPlaying() {
  const accessToken = await getAccessToken();
  const response = await fetch(`${SPOTIFY_API}/me/player/currently-playing`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  return response.json();
}
```

#### 4. Create Now Playing Widget

**File:** `src/components/ui/NowPlaying.tsx` (create new)
```typescript
export function NowPlaying() {
  const [track, setTrack] = useState(null);
  
  useEffect(() => {
    const interval = setInterval(() => {
      getCurrentlyPlaying().then(setTrack);
    }, 10000); // Poll every 10 seconds
    
    return () => clearInterval(interval);
  }, []);
  
  if (!track?.is_playing) return null;
  
  return (
    <div className="fixed bottom-24 right-6 glass-morphism p-4">
      <img src={track.item.album.images[0].url} className="w-16 h-16" />
      <p>{track.item.name}</p>
      <p className="text-sm">{track.item.artists[0].name}</p>
    </div>
  );
}
```

---

## 🌐 Custom Domain Setup

### Status: ❌ **NOT CONFIGURED**

Configure custom domain for Firebase Hosting.

### Setup Instructions

#### Option A: Firebase Hosting Custom Domain

1. **Purchase Domain** (e.g., sahilos.dev)
   - Namecheap, Google Domains, Cloudflare, etc.

2. **Add Domain in Firebase Console**
   - Firebase Console → Hosting → Add custom domain
   - Enter domain: `sahilos.dev`
   - Follow DNS configuration instructions

3. **Update DNS Records**
   - Add `A` records pointing to Firebase IPs
   - Add `TXT` record for verification

4. **Wait for SSL Provisioning** (up to 24 hours)

5. **Update Environment**

**File:** `.env.production` (create)
```bash
APP_URL="https://sahilos.dev"
```

#### Option B: Cloudflare + Firebase

1. **Add site to Cloudflare**
2. **Configure DNS** in Cloudflare
3. **Enable Cloudflare Proxy**
4. **Update Firebase Hosting** with Cloudflare IPs

**Benefits:**
- Free SSL
- CDN acceleration
- DDoS protection
- Advanced caching

---

## 📧 Email Service Integration

### Status: ❌ **NOT IMPLEMENTED**

Email notifications for contact form submissions.

### Option A: EmailJS (Client-side, Free Tier)

1. **Create Account:** https://www.emailjs.com
2. **Add Email Service** (Gmail, Outlook, etc.)
3. **Create Email Template**
4. **Get Service ID, Template ID, Public Key**

**File:** `.env.local`
```bash
EMAILJS_SERVICE_ID="service_xxx"
EMAILJS_TEMPLATE_ID="template_xxx"
EMAILJS_PUBLIC_KEY="xxx"
```

**File:** `src/components/apps/ContactApp.tsx`
```typescript
import emailjs from '@emailjs/browser';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // Send to Firestore (existing)
  await addDoc(collection(db, 'contact_messages'), {...});
  
  // Send email notification (new)
  await emailjs.send(
    process.env.EMAILJS_SERVICE_ID,
    process.env.EMAILJS_TEMPLATE_ID,
    {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    },
    process.env.EMAILJS_PUBLIC_KEY
  );
};
```

### Option B: SendGrid (Backend, Scalable)

Requires Firebase Functions (backend logic).

---

## 🔐 Environment Variables Summary

### Required (Blocking)

```bash
# .env.local (create this file)
GEMINI_API_KEY="AIzaSy..."  # Get from: https://ai.google.dev/
```

### Optional (Future)

```bash
# Analytics
VITE_GA_MEASUREMENT_ID="G-XXXXXXXXXX"  # Google Analytics
VITE_PLAUSIBLE_DOMAIN="sahilos.dev"    # Plausible Analytics

# GitHub Integration
GITHUB_TOKEN="ghp_xxx"                  # Personal Access Token
GITHUB_USERNAME="itzsahil-prog"         # Your GitHub username

# Spotify Integration
SPOTIFY_CLIENT_ID="xxx"
SPOTIFY_CLIENT_SECRET="xxx"
SPOTIFY_REFRESH_TOKEN="xxx"

# Email Service
EMAILJS_SERVICE_ID="service_xxx"
EMAILJS_TEMPLATE_ID="template_xxx"
EMAILJS_PUBLIC_KEY="xxx"

# Production
APP_URL="https://sahilos.dev"           # Custom domain
```

### Template File

**File:** `.env.example` (already exists)
```bash
# GEMINI_API_KEY: Required for Gemini AI API calls.
GEMINI_API_KEY="MY_GEMINI_API_KEY"

# APP_URL: The URL where this applet is hosted.
APP_URL="MY_APP_URL"
```

---

## 🔒 Security Best Practices

### API Key Management

1. **Never Commit API Keys**
   - `.env.local` is in `.gitignore`
   - Use environment variables in deployment
   - Rotate keys if accidentally exposed

2. **Restrict API Key Usage**
   - Gemini API: Restrict to specific domains
   - GitHub Token: Minimum necessary scopes
   - Firebase: Security rules enforce validation

3. **Client-Side vs Server-Side**
   - **Client-side safe:** Gemini API (with domain restrictions), Plausible
   - **Server-side only:** SendGrid, Stripe, sensitive operations

### Firebase Security

**Current Rules:** Public read/write (intentional for portfolio)

**To Add Authentication:**
```javascript
// firestore.rules
match /feedbacks/{feedbackId} {
  allow read: if true;
  allow create: if request.auth != null;  // Require login
}
```

### Rate Limiting

**Client-side throttling:**
```typescript
// src/utils/rateLimit.ts
const rateLimiter = new Map<string, number>();

export function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const lastRequest = rateLimiter.get(key) || 0;
  
  if (now - lastRequest < windowMs) {
    return false; // Rate limit exceeded
  }
  
  rateLimiter.set(key, now);
  return true;
}

// Usage in ContactApp
if (!checkRateLimit('contact_form', 1, 60000)) {
  alert('Please wait 1 minute between submissions');
  return;
}
```

---

## 🧪 Testing Integrations

### Firebase Testing

```bash
# Install Firebase emulators
firebase init emulators

# Start emulators
firebase emulators:start

# Update firebase.ts to use emulator in development
if (import.meta.env.DEV) {
  connectFirestoreEmulator(db, 'localhost', 8080);
}
```

### Gemini AI Testing

```typescript
// src/lib/gemini.test.ts
import { GoogleGenerativeAI } from '@google/genai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

async function testConnection() {
  try {
    const result = await model.generateContent('Hello, Gemini!');
    console.log('✅ Gemini AI connected:', result.response.text());
  } catch (error) {
    console.error('❌ Gemini AI error:', error);
  }
}

testConnection();
```

### Analytics Testing

```typescript
// Verify events in browser console
window.addEventListener('load', () => {
  trackEvent('page_view', { page: 'desktop' });
  console.log('✅ Analytics event sent');
});
```

---

## 📋 Integration Checklist

### Phase 0: Essential Setup
- [x] Firebase configured (already done)
- [ ] `.env.local` created with GEMINI_API_KEY
- [ ] Build succeeds
- [ ] Dev server runs

### Phase 1: Production Deployment
- [ ] Firebase Hosting configured
- [ ] Custom domain set up (optional)
- [ ] SSL certificate active
- [ ] Analytics installed (GA4 or Plausible)

### Phase 2: Enhanced Features
- [ ] GitHub API integration
- [ ] Email notifications (EmailJS)
- [ ] Spotify widget (optional)
- [ ] Advanced AI features

### Phase 3: Security & Performance
- [ ] Rate limiting implemented
- [ ] API key restrictions configured
- [ ] Firestore indexes optimized
- [ ] CDN configured (Cloudflare)

---

## 🆘 Troubleshooting

### Common Issues

#### 1. "GEMINI_API_KEY is undefined"
**Solution:**
```bash
# 1. Verify .env.local exists in project root
ls -la .env.local

# 2. Verify file content
cat .env.local

# 3. Restart dev server
npm run dev
```

#### 2. "Firebase permission denied"
**Solution:**
- Check `firestore.rules` are deployed
- Verify collection names match
- Check browser console for specific error

#### 3. "Build fails with environment variables"
**Solution:**
```typescript
// vite.config.ts
define: {
  'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY || ''),
}
```

#### 4. "Analytics not tracking"
**Solution:**
- Check browser console for errors
- Verify tracking ID is correct
- Test with browser extensions disabled (ad blockers)
- Use GA4 DebugView or Plausible test mode

---

## 📞 Support Resources

- **Firebase Docs:** https://firebase.google.com/docs
- **Gemini AI Docs:** https://ai.google.dev/docs
- **Vite Environment Variables:** https://vitejs.dev/guide/env-and-mode.html
- **GitHub API Docs:** https://docs.github.com/rest
- **Plausible Docs:** https://plausible.io/docs

---

**Last Updated:** 2024-01-XX  
**Maintained By:** Sahil Goyal  
**Next Review:** After Phase 1 completion
