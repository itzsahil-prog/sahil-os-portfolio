# 🚀 SAHIL OS Portfolio - Deployment Configuration Guide

**Complete these 4 steps to make your portfolio production-ready!**

---

## ✅ Step 1: Add GEMINI_API_KEY to Vercel

### Option A: Via Vercel Dashboard (Recommended)
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project: **sahil-os-portfolio**
3. Navigate to: **Settings** → **Environment Variables**
4. Click **Add New** and enter:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** `AIzaSyAQ.Ab8RN6JjNbPxvTJ1TV3cHdZeqflcbxJaladLcO4QuRvEAlJz1Q`
   - **Environment:** Select all (Production, Preview, Development)
5. Click **Save**

### Option B: Via Vercel CLI
```bash
vercel env add GEMINI_API_KEY
# When prompted, paste: AIzaSyAQ.Ab8RN6JjNbPxvTJ1TV3cHdZeqflcbxJaladLcO4QuRvEAlJz1Q
# Select: Production, Preview, Development
```

### ⚠️ Important Notes:
- **DO NOT** add `VITE_` prefix (keeps it server-side only)
- This key is used by `/api/chat.ts` for Gemini AI integration
- After adding, redeploy your site for changes to take effect

---

## ✅ Step 2: Create firebase-admin-sdk.json

### How to Get Your Firebase Admin SDK Key:

1. **Go to Firebase Console:**
   - Visit: https://console.firebase.google.com/
   - Select your project: **portfolio-fd223**

2. **Navigate to Service Accounts:**
   - Click ⚙️ **Project Settings** (top left)
   - Go to **Service Accounts** tab

3. **Generate Private Key:**
   - Scroll to **Firebase Admin SDK** section
   - Click **Generate New Private Key**
   - Confirm the download

4. **Save the File:**
   - Rename downloaded file to: `firebase-admin-sdk.json`
   - Move it to your project root: `e:\New folder\Downloads\sahil-os-portfolio\firebase-admin-sdk.json`

5. **Verify Location:**
   ```bash
   # Should be in the same directory as package.json
   dir firebase-admin-sdk.json
   ```

### ⚠️ Security Warning:
- **NEVER commit this file to Git** (already in .gitignore)
- **Keep it private** - contains full admin access to Firebase
- **Only use locally** for running admin scripts

### File Structure (for reference):
```json
{
  "type": "service_account",
  "project_id": "portfolio-fd223",
  "private_key_id": "...",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-...@portfolio-fd223.iam.gserviceaccount.com",
  "client_id": "...",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "..."
}
```

---

## ✅ Step 3: Assign Admin Claim to Your Email

### Prerequisites:
- ✅ Firebase Admin SDK installed (already done: `firebase-admin@14.5.1`)
- ✅ `firebase-admin-sdk.json` created (Step 2 above)
- ✅ You are registered in Firebase Auth at **itzsahilg1@gmail.com**

### Run the Admin Claim Script:

```bash
# Navigate to your project directory
cd "e:\New folder\Downloads\sahil-os-portfolio"

# Run the script
node scripts/assign-admin-claim.js itzsahilg1@gmail.com
```

### Expected Output:
```
✅ Firebase Admin SDK initialized

📧 Found user: itzsahilg1@gmail.com
   UID: <your-firebase-uid>
   Current claims: {}

✅ Admin claim successfully assigned!
   itzsahilg1@gmail.com is now an admin
   Updated claims: { "admin": true }

📝 Next steps:
   1. User must sign out and sign back in for claim to take effect
   2. Admin panel will be accessible after re-authentication
   3. Firestore rules will now allow admin operations
```

### ⚠️ Troubleshooting:

**Error: "Could not load firebase-admin-sdk.json"**
- Ensure the file exists at project root
- Check filename spelling (case-sensitive)
- Verify JSON is valid (no syntax errors)

**Error: "No user found with email"**
- Register at your portfolio first: https://your-site.vercel.app
- Use the same email: itzsahilg1@gmail.com
- Check Firebase Console → Authentication → Users

**Error: "Cannot find module 'firebase-admin'"**
- Run: `npm install` (should already be installed)

### Additional Commands:

```bash
# List all admins
node scripts/assign-admin-claim.js list

# Remove admin claim (if needed)
node scripts/assign-admin-claim.js remove itzsahilg1@gmail.com
```

---

## ✅ Step 4: Deploy Firestore Rules

### Prerequisites:
- ✅ Firebase CLI installed
- ✅ Logged into Firebase account
- ✅ firestore.rules file exists (already created)

### Check Firebase CLI Installation:
```bash
# Check if installed
firebase --version

# If not installed, install it:
npm install -g firebase-tools

# Login to Firebase
firebase login
```

### Initialize Firebase (if needed):
```bash
# Initialize Firebase in your project
firebase init

# Select:
# - Firestore: Configure security rules
# - Use existing project: portfolio-fd223
# - Firestore rules file: firestore.rules (already exists)
# - Don't overwrite existing files
```

### Deploy the Rules:
```bash
# Navigate to project directory
cd "e:\New folder\Downloads\sahil-os-portfolio"

# Deploy ONLY the Firestore rules
firebase deploy --only firestore:rules

# Wait for confirmation message
```

### Expected Output:
```
=== Deploying to 'portfolio-fd223'...

i  deploying firestore
i  firestore: checking firestore.rules for compilation errors...
✔  firestore: rules file firestore.rules compiled successfully

i  firestore: uploading rules firestore.rules...
✔  firestore: released rules firestore.rules to cloud.firestore

✔  Deploy complete!
```

### Verify Rules Deployment:
1. Go to Firebase Console: https://console.firebase.google.com/
2. Select project: **portfolio-fd223**
3. Navigate to: **Firestore Database** → **Rules**
4. Check that rules match your `firestore.rules` file
5. Look for timestamp: "Published: [current date/time]"

### ⚠️ Troubleshooting:

**Error: "No project active"**
```bash
firebase use portfolio-fd223
firebase deploy --only firestore:rules
```

**Error: "Not authenticated"**
```bash
firebase login
# Follow browser authentication flow
```

**Error: "Permission denied"**
- Ensure you have Owner/Editor role in Firebase project
- Check Firebase Console → Project Settings → Users and permissions

---

## 🎯 Verification Checklist

After completing all 4 steps, verify everything works:

### 1. Environment Variables (Vercel)
- [ ] `GEMINI_API_KEY` added to Vercel
- [ ] Site redeployed (auto-deploys on git push)
- [ ] AI Chatbot app works in production

### 2. Firebase Admin SDK
- [ ] `firebase-admin-sdk.json` exists locally
- [ ] File is in `.gitignore` (never committed)
- [ ] Script ran successfully

### 3. Admin Claim
- [ ] Admin claim assigned to itzsahilg1@gmail.com
- [ ] Signed out and back in to portfolio
- [ ] Admin panel accessible (lock icon in dock)
- [ ] Can view feedbacks and contact messages

### 4. Firestore Rules
- [ ] Rules deployed successfully
- [ ] Rules show correct timestamp in Firebase Console
- [ ] Public can submit feedback (test on site)
- [ ] Only admin can read messages (test in Admin panel)

---

## 🧪 Testing After Configuration

### Test AI Chatbot:
1. Open your deployed site
2. Click **AI Chatbot** app in dock
3. Send a message (e.g., "Hello")
4. Verify Gemini API responds (uses GEMINI_API_KEY from Vercel)

### Test Admin Panel:
1. Sign in with: **itzsahilg1@gmail.com**
2. Click **Admin** app (lock icon) in dock
3. Should see:
   - Total Visitors count
   - Feedbacks list
   - Contact Messages list
   - Delete buttons work
4. Try viewing without being signed in → Should show "Admin Access Required"

### Test Feedback Form:
1. Open portfolio in incognito mode (not signed in)
2. Submit feedback via Feedback app
3. Sign in as admin
4. Check Admin panel → Should see your feedback

### Test Firestore Security:
```javascript
// Try this in browser console (should fail - only admin can read)
import { db } from './src/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

const feedbacks = await getDocs(collection(db, 'feedbacks'));
// Should throw: Permission denied (unless you're admin)
```

---

## 🔒 Security Best Practices

### Local Development:
- ✅ Use `.env.local` for development (already configured)
- ✅ Never commit secrets to Git
- ✅ Keep `firebase-admin-sdk.json` private

### Production (Vercel):
- ✅ Use Vercel Environment Variables for secrets
- ✅ No `VITE_` prefix for backend-only keys
- ✅ Enable Vercel deployment protection if needed

### Firebase:
- ✅ Firestore rules enforce admin-only reads
- ✅ Admin claim verified server-side
- ✅ Public can only write (feedback/contact)
- ✅ No arbitrary data modification

---

## 📚 Additional Resources

### Firebase Admin SDK:
- [Official Docs](https://firebase.google.com/docs/admin/setup)
- [Custom Claims Guide](https://firebase.google.com/docs/auth/admin/custom-claims)

### Vercel Environment Variables:
- [Official Docs](https://vercel.com/docs/projects/environment-variables)
- [CLI Reference](https://vercel.com/docs/cli/env)

### Firestore Security Rules:
- [Official Docs](https://firebase.google.com/docs/firestore/security/get-started)
- [Rules Reference](https://firebase.google.com/docs/firestore/security/rules-structure)

---

## 🆘 Need Help?

If you encounter issues:

1. **Check logs:**
   - Vercel: Dashboard → Deployment → Functions tab
   - Firebase: Console → Firestore → Usage tab

2. **Common issues:**
   - Admin panel not accessible: Sign out + sign in
   - API not working: Check Vercel env vars + redeploy
   - Rules not applied: Re-deploy rules + check Firebase Console

3. **Files to verify:**
   - `api/chat.ts` - Uses GEMINI_API_KEY
   - `firestore.rules` - Admin access control
   - `scripts/assign-admin-claim.js` - Admin assignment

---

## ✨ You're Done!

Once all 4 steps are complete:
- 🎉 Your portfolio is **fully configured**
- 🚀 Ready for **production deployment**
- 🔒 **Secure** with proper access controls
- 🤖 **AI features** fully functional

**Next:** Push to GitHub → Auto-deploys to Vercel → Your portfolio is LIVE! 🎊

---

**Last Updated:** December 7, 2026  
**Configuration Version:** 1.0  
**Project:** SAHIL OS Portfolio
