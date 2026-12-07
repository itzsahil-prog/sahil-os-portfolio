# Admin Panel Setup Guide

This guide explains how to set up admin access for SAHIL OS Portfolio after implementing Firebase Authentication security.

---

## 🔐 Overview

**Security Changes:**
- ❌ **Old:** Hardcoded admin password ("itzsahil") in LoginScreen
- ✅ **New:** Firebase Authentication with custom claims

**Admin access now requires:**
1. Firebase Authentication (email/password or Google sign-in)
2. Custom claim `admin: true` set via Firebase Admin SDK
3. Server-side verification in Firestore rules

---

## 📋 Prerequisites

Before setting up admin access, ensure you have:

1. ✅ **Firebase Project** - Already configured in `src/firebase.ts`
2. ✅ **Firebase Authentication Enabled** - Sign-in method configured
3. ✅ **Node.js Installed** - For running admin script (node --version)
4. ✅ **Firebase Admin SDK** - Service account key

---

## 🚀 Step 1: Enable Firebase Authentication

### Option A: Email/Password (Recommended for Admin)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **sahil-os-portfolio**
3. Navigate to: **Authentication > Sign-in method**
4. Enable **Email/Password** provider
5. Click **Save**

### Option B: Google Sign-In (Alternative)

1. Same navigation as above
2. Enable **Google** provider
3. Add authorized domains: `sahil-goyal.runs-on.dev`
4. Click **Save**

---

## 🔑 Step 2: Download Firebase Admin SDK Key

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click **⚙️ Settings (Gear Icon) > Project Settings**
4. Navigate to **Service Accounts** tab
5. Click **Generate New Private Key**
6. Save the JSON file as: `firebase-admin-sdk.json`
7. **Move it to your project root:** `e:\New folder\Downloads\sahil-os-portfolio\`

**⚠️ SECURITY WARNING:**
- This file contains **super-admin privileges**
- **NEVER commit it to Git** (already in .gitignore)
- Keep it secure on your local machine only

---

## 📝 Step 3: Create Your Admin Account

### Register in Firebase Auth

**Method 1: Via Firebase Console (Easiest)**

1. Go to: **Firebase Console > Authentication > Users**
2. Click **Add User**
3. Enter:
   - **Email:** `itzsahilg1@gmail.com` (your admin email)
   - **Password:** `YourSecurePassword123!`
4. Click **Add User**
5. **Copy the UID** (you'll need it)

**Method 2: Via Portfolio Login (If Auth UI is implemented)**

1. Open your deployed portfolio
2. Click Admin panel
3. Sign up with your email
4. Verify email if required

---

## 🛠️ Step 4: Assign Admin Custom Claim

### Install Firebase Admin SDK

Open **PowerShell** in your project directory:

```powershell
cd "e:\New folder\Downloads\sahil-os-portfolio"
npm install firebase-admin
```

### Run the Admin Claim Script

**Assign admin claim to your email:**

```powershell
node scripts/assign-admin-claim.js itzsahilg1@gmail.com
```

**Expected output:**

```
✅ Firebase Admin SDK initialized

📧 Found user: itzsahilg1@gmail.com
   UID: abc123xyz456
   Current claims: {}

✅ Admin claim successfully assigned!
   itzsahilg1@gmail.com is now an admin
   Updated claims: { "admin": true }

📝 Next steps:
   1. User must sign out and sign back in for claim to take effect
   2. Admin panel will be accessible after re-authentication
   3. Firestore rules will now allow admin operations
```

### Verify Admin Status

```powershell
node scripts/assign-admin-claim.js list
```

**Expected output:**

```
👥 Users with admin privileges:

   ✅ itzsahilg1@gmail.com (UID: abc123xyz456)

   Total admins: 1
```

---

## 🌐 Step 5: Configure Vercel Environment Variables

Your backend API (`/api/chat`) needs the **GEMINI_API_KEY** to work.

### Add Environment Variables to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project: **sahil-os-portfolio**
3. Navigate to: **Settings > Environment Variables**
4. Add the following:

#### Required for AI Chat:

| Key | Value | Environment |
|-----|-------|-------------|
| `GEMINI_API_KEY` | `your_actual_gemini_api_key` | Production, Preview, Development |

**Get Gemini API Key:**
- Visit: https://makersuite.google.com/app/apikey
- Create a new API key
- Copy and paste into Vercel

#### Optional (for future features):

| Key | Value | Environment |
|-----|-------|-------------|
| `FIREBASE_ADMIN_SDK_JSON` | Paste entire JSON from `firebase-admin-sdk.json` | Production only |

**Note:** Only add `FIREBASE_ADMIN_SDK_JSON` if you plan to run server-side Firebase Admin operations via Vercel functions.

---

## 🎯 Step 6: Test Admin Access

### Local Testing (Dev Mode)

1. **Start dev server:**
   ```powershell
   npm run dev
   ```

2. **Open:** http://localhost:5173

3. **Login as admin:**
   - Click **Admin** app icon
   - Sign in with: `itzsahilg1@gmail.com` and your password
   - You should now have access to:
     - Contact messages (read/delete)
     - Feedback (read/delete)
     - Portfolio settings editor

### Production Testing

1. **Deploy to Vercel:**
   ```powershell
   git add .
   git commit -m "🔒 Implement Firebase Auth security"
   git push
   ```

2. **Wait for deployment** (Vercel auto-deploys on push)

3. **Open:** https://sahil-goyal.runs-on.dev

4. **Test admin login** (same as above)

---

## 🛡️ Security Features Implemented

### Firestore Rules Protection

**Before:**
```javascript
allow read: if true;  // ❌ Anyone could read messages
allow delete: if true; // ❌ Anyone could delete data
```

**After:**
```javascript
allow read: if isAdmin();   // ✅ Only verified admins
allow delete: if isAdmin(); // ✅ Only verified admins

function isAdmin() {
  return request.auth != null && request.auth.token.admin == true;
}
```

### API Key Protection

**Before:**
```typescript
// ❌ Exposed in frontend code
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
```

**After:**
```typescript
// ✅ Secure backend API
const response = await fetch('/api/chat', { 
  method: 'POST',
  body: JSON.stringify({ message })
});
// API key stored in Vercel environment, never exposed to browser
```

### Admin Authentication

**Before:**
```typescript
// ❌ Hardcoded bypass
if (name === 'itzsahil') {
  login('Admin');
}
```

**After:**
```typescript
// ✅ Firebase Auth + Custom Claims
// Admin verified server-side via Firestore rules
// No client-side bypass possible
```

---

## 🔧 Troubleshooting

### "firebase-admin-sdk.json not found"

**Solution:**
```powershell
# Check if file exists
ls firebase-admin-sdk.json

# If not, re-download from Firebase Console:
# Project Settings > Service Accounts > Generate New Private Key
```

### "User not found"

**Solution:**
1. User must be registered in Firebase Auth first
2. Check Firebase Console > Authentication > Users
3. Create user manually or via sign-up flow

### "Admin panel still shows 'Access Denied'"

**Solutions:**
1. **Sign out and sign back in** (custom claims require re-authentication)
2. Verify claim was set:
   ```powershell
   node scripts/assign-admin-claim.js list
   ```
3. Check browser console for auth errors (F12 > Console)

### "AI Chat returns 500 error"

**Solution:**
1. Check Vercel environment variables are set
2. Verify `GEMINI_API_KEY` is correct
3. Check Vercel function logs: Dashboard > Deployments > [Latest] > Functions

### "Firestore permission denied"

**Solution:**
1. Deploy updated `firestore.rules` to Firebase:
   ```powershell
   firebase deploy --only firestore:rules
   ```
2. Or manually update in Firebase Console > Firestore Database > Rules

---

## 📚 Additional Commands

### Remove admin claim:
```powershell
node scripts/assign-admin-claim.js remove itzsahilg1@gmail.com
```

### List all admins:
```powershell
node scripts/assign-admin-claim.js list
```

### Add multiple admins:
```powershell
node scripts/assign-admin-claim.js admin1@example.com
node scripts/assign-admin-claim.js admin2@example.com
```

---

## 🎉 You're All Set!

Your admin panel is now secured with Firebase Authentication and custom claims. The hardcoded bypass has been removed, and all sensitive operations are protected server-side.

**Key Benefits:**
- 🔒 No hardcoded passwords in source code
- 🛡️ Server-side security verification
- 🔑 API keys hidden from browser
- 📊 Proper access control for admin features
- ✅ Production-ready security

For questions or issues, refer to:
- Firebase Auth Docs: https://firebase.google.com/docs/auth
- Firestore Rules: https://firebase.google.com/docs/firestore/security/get-started
- Vercel Functions: https://vercel.com/docs/functions

---

**Last Updated:** December 7, 2026  
**Security Audit Status:** ✅ Phase 1 Complete
