# 🔐 Deployment Credentials - MANUAL ACTIONS REQUIRED

**Status:** Credentials provided by user, manual configuration needed

---

## ✅ Credentials Received

### 1. Gemini API Key ✅
```
AIzaSyAQ.Ab8RN6JjNbPxvTJ1TV3cHdZeqflcbxJaladLcO4QuRvEAlJz1Q
```

**Action Required:**
1. Go to: https://vercel.com/dashboard
2. Select project: **sahil-os-portfolio**
3. Navigate to: **Settings > Environment Variables**
4. Add new variable:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** `AIzaSyAQ.Ab8RN6JjNbPxvTJ1TV3cHdZeqflcbxJaladLcO4QuRvEAlJz1Q`
   - **Environment:** Production, Preview, Development (select all)
5. Click **Save**
6. **Important:** Redeploy after adding env var
   - Go to: Deployments > [...] > Redeploy

---

### 2. Firebase Admin SDK ✅

**Service Account:** firebase-adminsdk-fbsvc@portfolio-fd223.iam.gserviceaccount.com
**Project ID:** portfolio-fd223

**Action Required:**
You need to manually create `firebase-admin-sdk.json` with the full service account key you downloaded from Firebase Console.

The file structure should be:
```json
{
  "type": "service_account",
  "project_id": "portfolio-fd223",
  "private_key_id": "...",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-fbsvc@portfolio-fd223.iam.gserviceaccount.com",
  "client_id": "...",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "..."
}
```

**Location:** `e:\New folder\Downloads\sahil-os-portfolio\firebase-admin-sdk.json`

⚠️ **SECURITY:** Never commit this file to Git (already in .gitignore)

---

### 3. Assign Admin Custom Claim

After creating `firebase-admin-sdk.json`:

```powershell
cd "e:\New folder\Downloads\sahil-os-portfolio"
node scripts/assign-admin-claim.js itzsahilg1@gmail.com
```

Expected output:
```
✅ Firebase Admin SDK initialized
📧 Found user: itzsahilg1@gmail.com
✅ Admin claim successfully assigned!
```

---

### 4. Deploy Firestore Rules

```powershell
firebase deploy --only firestore:rules
```

Or manually in Firebase Console:
1. Go to: Firestore Database > Rules
2. Copy content from `firestore.rules`
3. Click **Publish**

---

## 🎯 Verification Checklist

After completing all manual actions:

- [ ] Gemini API key added to Vercel
- [ ] Vercel redeployed after adding env var
- [ ] firebase-admin-sdk.json created locally
- [ ] Admin custom claim assigned to your email
- [ ] Firestore rules deployed
- [ ] AI chat tested on production
- [ ] Admin login tested with Firebase Auth
- [ ] Contact/feedback submissions protected

---

## 📝 Next Steps

Once manual configuration is complete:
1. Test AI chat: https://sahil-goyal.runs-on.dev
2. Test admin login with Firebase Auth
3. Verify Firestore protection in Firebase Console

---

**Generated:** December 7, 2026
**Status:** ⏳ Awaiting Manual Configuration
