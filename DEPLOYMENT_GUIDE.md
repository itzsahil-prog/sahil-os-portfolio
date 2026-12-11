# Deployment Guide

This guide provides step-by-step instructions for deploying SAHIL OS to Vercel with all required services configured.

---

## Table of Contents

- [Prerequisites](#prerequisites)
- [Service Setup](#service-setup)
  - [1. Firebase Setup](#1-firebase-setup)
  - [2. Google Gemini API](#2-google-gemini-api)
  - [3. Upstash Redis](#3-upstash-redis)
- [Vercel Deployment](#vercel-deployment)
  - [Step 1: Import GitHub Repository](#step-1-import-github-repository)
  - [Step 2: Configure Build Settings](#step-2-configure-build-settings)
  - [Step 3: Set Environment Variables](#step-3-set-environment-variables)
  - [Step 4: Deploy](#step-4-deploy)
- [Post-Deployment Verification](#post-deployment-verification)
- [Custom Domain Setup](#custom-domain-setup)
- [Troubleshooting](#troubleshooting)
- [CI/CD Setup](#cicd-setup)

---

## Prerequisites

Before deploying, ensure you have:

- ✅ **GitHub account** with repository containing SAHIL OS code
- ✅ **Vercel account** ([Sign up free](https://vercel.com/signup))
- ✅ **Firebase project** ([Create one](https://console.firebase.google.com/))
- ✅ **Google Gemini API key** ([Get one](https://ai.google.dev/))
- ✅ **Upstash Redis account** ([Sign up free](https://upstash.com/))
- ✅ **Node.js 18+** installed locally (for testing)

---

## Service Setup

### 1. Firebase Setup

#### Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"**
3. Enter project name (e.g., `sahil-os-portfolio`)
4. Disable Google Analytics (optional for portfolios)
5. Click **"Create project"**

#### Enable Firestore Database

1. In Firebase Console, navigate to **Firestore Database**
2. Click **"Create database"**
3. Choose **Production mode** or **Test mode**
   - **Production mode:** Requires security rules (recommended)
   - **Test mode:** Open read/write for 30 days (development only)
4. Select Firestore location (choose closest to your users)
5. Click **"Enable"**

#### Configure Firestore Security Rules

For production, set secure rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Contact messages - anyone can write, only admins can read
    match /contact_messages/{messageId} {
      allow create: if request.resource.data.keys().hasAll(['name', 'email', 'message'])
                    && request.resource.data.name is string
                    && request.resource.data.email is string
                    && request.resource.data.message is string;
      allow read, update, delete: if request.auth != null && request.auth.token.admin == true;
    }
    
    // Feedback wall - anyone can read approved, anyone can create
    match /feedbacks/{feedbackId} {
      allow read: if resource.data.approved == true;
      allow create: if request.resource.data.keys().hasAll(['name', 'message'])
                    && request.resource.data.name is string
                    && request.resource.data.message is string;
      allow update, delete: if request.auth != null && request.auth.token.admin == true;
    }
    
    // Stats - anyone can read, only system can write
    match /stats/{statId} {
      allow read: if true;
      allow write: if false; // Update via Cloud Functions or Admin SDK only
    }
    
    // Blog posts (future feature) - public read, admin write
    match /blog/{postId} {
      allow read: if resource.data.published == true;
      allow write: if request.auth != null && request.auth.token.admin == true;
    }
  }
}
```

Deploy rules:
1. Go to **Firestore Database** > **Rules**
2. Paste the rules above
3. Click **"Publish"**

#### Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll to **Your apps** section
3. Click **Web app** icon (`</>`)
4. Register app with nickname (e.g., `SAHIL OS`)
5. Copy the configuration object:

```javascript
{
  "projectId": "your-project-id",
  "appId": "1:1234567890:web:abcdef123456",
  "apiKey": "AIzaSyXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXx",
  "authDomain": "your-project.firebaseapp.com",
  "storageBucket": "your-project.firebasestorage.app",
  "messagingSenderId": "1234567890",
  "measurementId": "G-XXXXXXXXXX"
}
```

6. Update `firebase-applet-config.json` in your repository with these values

#### Enable Firestore Indexes (Optional)

For better query performance:

1. Go to **Firestore Database** > **Indexes**
2. Add composite index if needed:
   - Collection: `feedbacks`
   - Fields: `approved` (Ascending), `timestamp` (Descending)

---

### 2. Google Gemini API

#### Get API Key

1. Go to [Google AI Studio](https://ai.google.dev/)
2. Click **"Get API key"**
3. Sign in with Google account
4. Click **"Create API key"** or use existing project
5. Copy the API key (starts with `AIzaSy...`)

#### Set API Quota (Optional)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to **APIs & Services** > **Gemini API**
3. Set daily quota limits if needed (free tier: 60 requests/minute)

#### Test API Key Locally

```bash
curl https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=YOUR_API_KEY \
  -H 'Content-Type: application/json' \
  -d '{"contents":[{"parts":[{"text":"Hello"}]}]}'
```

Expected response: JSON with AI-generated text

---

### 3. Upstash Redis

#### Create Redis Database

1. Go to [Upstash Console](https://console.upstash.com/)
2. Sign up/login (GitHub auth recommended)
3. Click **"Create Database"**
4. Configure:
   - **Name:** `sahil-os-ratelimit`
   - **Type:** Regional (or Global for multi-region)
   - **Region:** Choose closest to Vercel deployment region
   - **TLS:** Enabled (recommended)
5. Click **"Create"**

#### Get REST API Credentials

1. In database dashboard, go to **REST API** tab
2. Copy the following:
   - **UPSTASH_REDIS_REST_URL:** `https://your-redis.upstash.io`
   - **UPSTASH_REDIS_REST_TOKEN:** `AXXXabc123...`

#### Test Redis Connection

```bash
curl https://your-redis.upstash.io/get/test \
  -H "Authorization: Bearer YOUR_REDIS_REST_TOKEN"
```

Expected response: `{"result":null}` (key doesn't exist yet)

---

## Vercel Deployment

### Step 1: Import GitHub Repository

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New"** > **"Project"**
3. Click **"Import Git Repository"**
4. Select your GitHub repository (`sahil-os-portfolio`)
5. Click **"Import"**

### Step 2: Configure Build Settings

Vercel should auto-detect settings, but verify:

| Setting | Value |
|---------|-------|
| **Framework Preset** | Vite |
| **Root Directory** | `./` (leave empty) |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | `npm install` |
| **Node.js Version** | 18.x (or 20.x) |

**Advanced settings (optional):**
- Enable **Automatically expose System Environment Variables** (for `NODE_ENV`)

### Step 3: Set Environment Variables

Click **"Environment Variables"** and add:

#### Required Variables

| Name | Value | Environment |
|------|-------|-------------|
| `GEMINI_API_KEY` | Your Gemini API key | Production, Preview, Development |
| `KV_REST_API_URL` | Your Upstash Redis URL | Production, Preview, Development |
| `KV_REST_API_TOKEN` | Your Upstash Redis token | Production, Preview, Development |

**How to add:**
1. Enter **Key** (e.g., `GEMINI_API_KEY`)
2. Enter **Value** (paste your API key)
3. Select environments: Check **Production**, **Preview**, and **Development**
4. Click **"Add"**

#### Optional Variables

| Name | Value | Description |
|------|-------|-------------|
| `CSRF_SECRET` | 32-character random string | Custom CSRF secret (auto-generated if omitted) |
| `NODE_ENV` | `production` | Usually set automatically by Vercel |

**Generate CSRF_SECRET:**
```bash
openssl rand -hex 32
```

### Step 4: Deploy

1. Review all settings
2. Click **"Deploy"**
3. Wait for build to complete (2-5 minutes)
4. Click the generated URL to view your deployed app

**Expected output:**
```
✓ Building...
✓ Compiled successfully
✓ Deploying...
✓ Ready! Preview: https://sahil-os-portfolio-xyz123.vercel.app
```

---

## Post-Deployment Verification

### 1. Check Build Success

✅ **Vercel Dashboard:**
- Build status shows **"Ready"**
- No build errors in logs

### 2. Verify Website Loads

✅ **Open deployment URL:**
- Boot screen animation plays
- Login screen appears
- Desktop loads after login

### 3. Test Firebase Connection

✅ **Contact Form:**
1. Open Contact app
2. Fill out form and submit
3. Check Firebase Console > Firestore > `contact_messages`
4. Verify document was created

✅ **Feedback Wall:**
1. Open Feedback app
2. Submit feedback
3. Check Firestore > `feedbacks`
4. Approve feedback in Firebase Console
5. Verify it appears on the wall

### 4. Test AI Chatbot

✅ **AI Chat:**
1. Open AI Chatbot app
2. Send a message: "Hello"
3. Verify AI responds within 5 seconds
4. Check Vercel Logs for API calls

**Check logs:**
```bash
vercel logs sahil-os-portfolio --follow
```

Expected log:
```
[POST] /api/chat - 200 OK - 1.5s
```

### 5. Verify Rate Limiting

✅ **Rate Limit Test:**
1. Open browser DevTools > Network tab
2. Send 10 chat messages rapidly
3. 11th request should return `429 Too Many Requests`
4. Wait 60 seconds and try again (should work)

**Check response:**
```json
{
  "error": "Rate limit exceeded",
  "message": "Too many requests. Please try again later.",
  "retryAfter": 45
}
```

### 6. Test CSRF Protection

✅ **CSRF Test:**
1. Open `/api/csrf-token` endpoint
2. Copy token
3. Try POST to `/api/chat` without token → Should fail with 403
4. Try with valid token → Should succeed

### 7. Verify Analytics

✅ **Vercel Analytics:**
1. Go to Vercel Dashboard > Your Project > **Analytics**
2. Visit your deployed site
3. Wait 1-2 minutes
4. Check analytics dashboard shows visit

---

## Custom Domain Setup

### Add Custom Domain

1. In Vercel Dashboard, go to **Settings** > **Domains**
2. Enter your domain (e.g., `sahil-os.com`)
3. Click **"Add"**

### Configure DNS

Vercel provides DNS instructions:

**Option A: Vercel Nameservers (Recommended)**
1. Update your domain registrar nameservers to:
   ```
   ns1.vercel-dns.com
   ns2.vercel-dns.com
   ```

**Option B: A/CNAME Records**
1. Add A record:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   ```
2. Add CNAME record:
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

### Verify Domain

1. Wait for DNS propagation (5 minutes - 48 hours)
2. Vercel shows **"Valid Configuration"** when ready
3. SSL certificate is automatically provisioned

### Update Firebase + API Origins

Don't forget to update CORS origins in `api/chat.ts` and `api/csrf-token.ts`:

```typescript
const allowedOrigins = [
  'https://your-custom-domain.com',
  'https://www.your-custom-domain.com',
  'https://sahil-os-portfolio.vercel.app', // Keep Vercel domain
  'http://localhost:5173',
];
```

Redeploy after updating.

---

## Troubleshooting

### Build Failures

**Error: `Cannot find module 'vite'`**

**Solution:**
```bash
# Clean install locally and commit lockfile
rm -rf node_modules package-lock.json
npm install
git add package-lock.json
git commit -m "fix: update lockfile"
git push
```

**Error: TypeScript errors**

**Solution:**
```bash
# Fix TypeScript errors locally
npm run type-check
# Fix all errors, then push
```

---

### API Errors

**Error: `GEMINI_API_KEY is not defined`**

**Solution:**
1. Go to Vercel Dashboard > Settings > Environment Variables
2. Verify `GEMINI_API_KEY` is set
3. Click **"Redeploy"** to apply changes

**Error: `Failed to generate AI response`**

**Solution:**
1. Check Gemini API quota: [Google Cloud Console](https://console.cloud.google.com/)
2. Verify API key is valid: Test with curl (see [Google Gemini API](#2-google-gemini-api))
3. Check Vercel logs for detailed error:
   ```bash
   vercel logs --follow
   ```

---

### CORS Issues

**Error: `CORS policy: No 'Access-Control-Allow-Origin' header`**

**Solution:**
1. Verify origin is in `allowedOrigins` array in `api/chat.ts`
2. Add your domain if using custom domain
3. Redeploy

**Testing:**
```bash
curl -X OPTIONS https://your-site.vercel.app/api/chat \
  -H "Origin: https://your-domain.com" \
  -v
```

Expected: `Access-Control-Allow-Origin: https://your-domain.com`

---

### Rate Limit Not Working

**Error: Can send unlimited requests**

**Solution:**
1. Verify Upstash Redis credentials in Vercel environment variables
2. Test Redis connection:
   ```bash
   curl https://your-redis.upstash.io/ping \
     -H "Authorization: Bearer YOUR_TOKEN"
   ```
   Expected: `{"result":"PONG"}`
3. Check Vercel logs for Redis errors

---

### Firebase Connection Issues

**Error: `Firebase: Error (auth/invalid-api-key)`**

**Solution:**
1. Verify `firebase-applet-config.json` has correct credentials
2. Check Firebase project is enabled
3. Verify Firestore is enabled in Firebase Console

**Error: `Missing or insufficient permissions`**

**Solution:**
1. Update Firestore Security Rules (see [Firebase Setup](#1-firebase-setup))
2. For testing, temporarily use test mode:
   ```javascript
   allow read, write: if true;
   ```
   ⚠️ **Never use in production!**

---

### Environment Variable Not Updating

**Solution:**
1. Update variable in Vercel Dashboard
2. Go to **Deployments** tab
3. Click **three dots** on latest deployment
4. Click **"Redeploy"**
5. Wait for new deployment to complete

---

## CI/CD Setup

### GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 18
          
      - name: Install dependencies
        run: npm ci
        
      - name: Type check
        run: npm run type-check
        
      - name: Lint
        run: npm run lint
        
      - name: Run tests
        run: npm test
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

**Setup:**
1. Get Vercel token: Vercel Dashboard > Settings > Tokens > Create
2. Add GitHub secrets:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID` (from `.vercel/project.json`)
   - `VERCEL_PROJECT_ID` (from `.vercel/project.json`)

---

## Deployment Checklist

Before deploying to production:

- [ ] All environment variables set in Vercel
- [ ] Firebase Firestore enabled with security rules
- [ ] Gemini API key tested and working
- [ ] Upstash Redis created and configured
- [ ] Build succeeds locally (`npm run build`)
- [ ] TypeScript compiles without errors (`npm run type-check`)
- [ ] All tests pass (`npm test`)
- [ ] CORS origins updated for production domain
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate provisioned
- [ ] Analytics configured
- [ ] Error tracking enabled (optional: Sentry)

---

## Monitoring & Maintenance

### Vercel Dashboard

Monitor deployment health:
- **Analytics:** Page views, performance metrics
- **Logs:** Real-time function logs
- **Speed Insights:** Core Web Vitals
- **Deployments:** Deployment history

### Firebase Console

Monitor database usage:
- **Firestore Database:** Document count, storage size
- **Usage:** Read/write operations per day
- **Billing:** Check you're within free tier limits

**Free tier limits:**
- 50K reads/day
- 20K writes/day
- 1 GB storage

### Upstash Redis

Monitor Redis usage:
- **Commands:** Total commands executed
- **Storage:** Data size
- **Bandwidth:** Network usage

**Free tier limits:**
- 10K commands/day
- 256 MB storage

---

## Scaling Considerations

### When Traffic Grows

**Upgrade Vercel Plan:**
- Free tier: 100GB bandwidth/month
- Pro tier: 1TB bandwidth/month + analytics

**Upgrade Firebase Plan:**
- Spark (Free): 50K reads/day
- Blaze (Pay-as-you-go): Unlimited with per-operation pricing

**Upgrade Upstash Plan:**
- Free: 10K commands/day
- Pay-as-you-go: $0.2 per 100K commands

### Performance Optimization

- Enable Vercel Edge Network caching
- Implement CDN for static assets
- Add service worker for offline support
- Optimize images with Vercel Image Optimization

---

## Support

**Deployment issues?**
- **Vercel Docs:** [https://vercel.com/docs](https://vercel.com/docs)
- **Firebase Docs:** [https://firebase.google.com/docs](https://firebase.google.com/docs)
- **GitHub Issues:** [https://github.com/itzsahil-prog/sahil-os-portfolio/issues](https://github.com/itzsahil-prog/sahil-os-portfolio/issues)

**Need help?**
- Contact via portfolio website
- Open GitHub issue with deployment logs

---

**Last Updated:** 2024-12-20  
**Guide Version:** 1.0.0
