# ✅ Deployment Checklist - SAHIL OS Portfolio

**Quick reference for completing the 4 configuration steps**

---

## 📋 Step 1: Vercel Environment Variable

**Goal:** Add GEMINI_API_KEY to Vercel for AI Chatbot functionality

```bash
# Option A: Via Vercel Dashboard
1. Go to: https://vercel.com/dashboard
2. Select: sahil-os-portfolio project
3. Settings → Environment Variables → Add New
4. Key: GEMINI_API_KEY
5. Value: AIzaSyAQ.Ab8RN6JjNbPxvTJ1TV3cHdZeqflcbxJaladLcO4QuRvEAlJz1Q
6. Environments: Production, Preview, Development
7. Save

# Option B: Via CLI
vercel env add GEMINI_API_KEY
# Paste value when prompted
```

**Status:** [ ] Complete

---

## 📋 Step 2: Firebase Admin SDK File

**Goal:** Download and save firebase-admin-sdk.json locally

```bash
# Steps:
1. Visit: https://console.firebase.google.com/
2. Select: portfolio-fd223 project
3. ⚙️ Project Settings → Service Accounts tab
4. Click: "Generate New Private Key" button
5. Download the JSON file
6. Rename to: firebase-admin-sdk.json
7. Move to: e:\New folder\Downloads\sahil-os-portfolio\firebase-admin-sdk.json
```

**Verify:**
```powershell
Test-Path "e:\New folder\Downloads\sahil-os-portfolio\firebase-admin-sdk.json"
# Should return: True
```

**Status:** [ ] Complete

---

## 📋 Step 3: Assign Admin Claim

**Goal:** Grant admin privileges to itzsahilg1@gmail.com

```bash
# Prerequisites:
✅ firebase-admin-sdk.json exists (Step 2)
✅ Registered at portfolio with itzsahilg1@gmail.com

# Run:
cd "e:\New folder\Downloads\sahil-os-portfolio"
node scripts/assign-admin-claim.js itzsahilg1@gmail.com
```

**Expected Output:**
```
✅ Firebase Admin SDK initialized
📧 Found user: itzsahilg1@gmail.com
✅ Admin claim successfully assigned!
```

**After Success:**
1. Sign out of portfolio
2. Sign back in
3. Admin panel should be accessible

**Status:** [ ] Complete

---

## 📋 Step 4: Deploy Firestore Rules

**Goal:** Upload security rules to Firebase

```bash
# Check Firebase CLI:
firebase --version

# If not installed:
npm install -g firebase-tools
firebase login

# Deploy rules:
cd "e:\New folder\Downloads\sahil-os-portfolio"
firebase use portfolio-fd223
firebase deploy --only firestore:rules
```

**Expected Output:**
```
✔ firestore: rules file firestore.rules compiled successfully
✔ firestore: released rules firestore.rules to cloud.firestore
✔ Deploy complete!
```

**Status:** [ ] Complete

---

## 🧪 Final Verification Tests

### Test 1: AI Chatbot (requires Step 1)
- [ ] Open deployed site
- [ ] Click AI Chatbot app
- [ ] Send message
- [ ] Verify AI responds

### Test 2: Admin Panel (requires Steps 2 & 3)
- [ ] Sign in with itzsahilg1@gmail.com
- [ ] Click Admin app (lock icon)
- [ ] Should see feedbacks/messages
- [ ] Can delete items

### Test 3: Security (requires Step 4)
- [ ] Submit feedback without signing in (should work)
- [ ] Try to view feedbacks without admin (should fail)
- [ ] Check Firebase Console rules timestamp

---

## 🎯 All Done?

When all 4 steps are complete with ✅ status:

1. **Commit configuration guide:**
```bash
git add DEPLOYMENT_CONFIGURATION_GUIDE.md DEPLOYMENT_CHECKLIST.md .env.local
git commit -m "docs: Add deployment configuration guide and update .env.local"
git push origin main
```

2. **Verify deployment:**
   - Check Vercel dashboard for successful deployment
   - Test all 3 verification tests above
   - Monitor for any errors

3. **Your portfolio is LIVE!** 🎉

---

## 🆘 Quick Troubleshooting

**AI Chatbot not working:**
- Check GEMINI_API_KEY in Vercel env vars
- Redeploy site after adding env var
- Check Vercel function logs

**Admin panel not accessible:**
- Verify admin claim: `node scripts/assign-admin-claim.js list`
- Sign out and back in (refresh auth token)
- Check Firebase Auth console for custom claims

**Firestore rules not working:**
- Re-deploy: `firebase deploy --only firestore:rules`
- Check Firebase Console → Firestore → Rules tab
- Verify rules timestamp is recent

---

**Files:**
- 📖 Full Guide: `DEPLOYMENT_CONFIGURATION_GUIDE.md`
- ✅ This Checklist: `DEPLOYMENT_CHECKLIST.md`
- 🔧 Admin Script: `scripts/assign-admin-claim.js`
- 🔒 Security Rules: `firestore.rules`

**Last Updated:** December 7, 2026
