# 🔑 Download Firebase Admin SDK - Step-by-Step Guide

**Project:** portfolio-fd223  
**Purpose:** Get private key to assign admin claims

---

## 📍 **Direct Link to Firebase Admin SDK Page:**

```
https://console.firebase.google.com/project/portfolio-fd223/settings/serviceaccounts/adminsdk
```

**Click the link above** ↑ to go directly to the right page.

---

## 🎯 **Step-by-Step Instructions:**

### **Step 1: Navigate to Service Accounts**

If you're not already there:
1. Go to: https://console.firebase.google.com/
2. Select project: **portfolio-fd223**
3. Click ⚙️ **Settings** (gear icon, top-left)
4. Click **Project settings**
5. Click **Service accounts** tab

---

### **Step 2: Locate Firebase Admin SDK Section**

You'll see a page with several sections:

```
┌─────────────────────────────────────────────┐
│ Service accounts                            │
├─────────────────────────────────────────────┤
│                                             │
│ [ Admin SDK configuration snippet ]        │
│                                             │
│   Language: [Node.js ▼]                    │
│                                             │
│   Code snippet showing:                     │
│   var admin = require("firebase-admin");    │
│   var serviceAccount = require(...);        │
│   ...                                       │
│                                             │
│   [ Generate new private key ]  <-- CLICK  │
│                                             │
└─────────────────────────────────────────────┘
```

---

### **Step 3: Click "Generate new private key"**

Look for the button that says:
```
[ Generate new private key ]
```

It's usually at the bottom of the "Firebase Admin SDK" section.

**Click it!**

---

### **Step 4: Confirm Download**

A popup will appear:

```
┌──────────────────────────────────────────┐
│  Generate new private key?               │
├──────────────────────────────────────────┤
│                                          │
│  This key will allow admin access to     │
│  your Firebase project. Keep it secure.  │
│                                          │
│  Your new private key file will be       │
│  downloaded. Keep it confidential and    │
│  never store it in a public repository.  │
│                                          │
│    [ Cancel ]    [ Generate key ]        │
│                         ↑ CLICK THIS     │
└──────────────────────────────────────────┘
```

**Click: "Generate key"**

---

### **Step 5: File Downloaded**

A JSON file will download automatically:
- Filename: `portfolio-fd223-firebase-adminsdk-xxxxx-yyyyyyy.json`
- Size: ~700 bytes
- Location: Your Downloads folder

---

### **Step 6: Rename and Move the File**

#### **Windows PowerShell:**

```powershell
# Navigate to your Downloads folder
cd $env:USERPROFILE\Downloads

# Find the downloaded file (adjust the xxxxx part to match your filename)
dir portfolio-fd223-firebase-adminsdk-*.json

# Rename it to exactly: firebase-admin-sdk.json
Rename-Item "portfolio-fd223-firebase-adminsdk-xxxxx-yyyyyyy.json" "firebase-admin-sdk.json"

# Move it to your project folder
Move-Item "firebase-admin-sdk.json" "e:\New folder\Downloads\sahil-os-portfolio\" -Force
```

#### **Or manually:**
1. Open File Explorer
2. Go to Downloads folder
3. Find file: `portfolio-fd223-firebase-adminsdk-xxxxx.json`
4. Right-click → Rename → `firebase-admin-sdk.json`
5. Cut the file (Ctrl+X)
6. Navigate to: `e:\New folder\Downloads\sahil-os-portfolio\`
7. Paste (Ctrl+V) - replace existing if prompted

---

### **Step 7: Verify File Location**

```powershell
# Check file exists
Test-Path "e:\New folder\Downloads\sahil-os-portfolio\firebase-admin-sdk.json"
# Should return: True

# Check file size (should be ~600-700 bytes)
Get-Item "e:\New folder\Downloads\sahil-os-portfolio\firebase-admin-sdk.json" | Select-Object Length
```

---

### **Step 8: Run Admin Claim Script**

Now that you have the real private key:

```powershell
cd "e:\New folder\Downloads\sahil-os-portfolio"
node scripts/assign-admin-claim.js itzsahilg1@gmail.com
```

**Expected Output:**
```
✅ Firebase Admin SDK initialized
📧 Found user: itzsahilg1@gmail.com
   UID: <your-firebase-uid>
   Current claims: {}

✅ Admin claim successfully assigned!
   itzsahilg1@gmail.com is now an admin
   Updated claims: {
     "admin": true
   }

📝 Next steps:
   1. User must sign out and sign back in for claim to take effect
   2. Admin panel will be accessible after re-authentication
   3. Firestore rules will now allow admin operations
```

---

## ✅ **Success Checklist:**

- [ ] Navigated to Firebase Console Service Accounts page
- [ ] Clicked "Generate new private key"
- [ ] Confirmed in popup to generate key
- [ ] Downloaded JSON file
- [ ] Renamed file to: `firebase-admin-sdk.json`
- [ ] Moved to: `e:\New folder\Downloads\sahil-os-portfolio\`
- [ ] Verified file location with Test-Path (returns True)
- [ ] Ran admin script successfully
- [ ] Saw "Admin claim successfully assigned!" message

---

## 🔒 **Security Reminders:**

### ✅ **Do:**
- Keep this file private
- Only use it locally or in secure CI/CD
- Verify it's in `.gitignore` (already done)

### ❌ **Don't:**
- Commit to Git
- Share publicly
- Store in cloud storage
- Email or message to anyone

The file contains a **private key** that gives full admin access to your Firebase project.

---

## 🆘 **Troubleshooting:**

### **Can't find "Generate new private key" button?**
- Make sure you're on the **Service Accounts** tab (not General)
- Look under **"Firebase Admin SDK"** section (not "Admin SDK configuration snippet")
- Scroll down if needed

### **Button is grayed out?**
- Check you have Owner/Editor permissions
- Try refreshing the page
- Try different browser

### **Download didn't start?**
- Check browser's download blocker
- Look in Downloads folder manually
- Try again in a different browser

### **File already exists error?**
- Replace the old file (it has a redacted key)
- Use `-Force` flag in PowerShell Move-Item command

---

## 📞 **Still Need Help?**

If the button isn't appearing or download fails:

**Alternative Method - Using Firebase CLI:**
```powershell
firebase login
firebase projects:list
# Should show portfolio-fd223
```

Then navigate to Firebase Console manually and look for the Service Accounts section.

---

**Last Updated:** December 7, 2026  
**Project ID:** portfolio-fd223  
**Purpose:** Admin claim assignment
