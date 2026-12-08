# 🔐 Deployment Credentials - Manual Setup

This repository does not store credentials. Configure secrets in the provider's dashboard or local environment.

## Required setup

### Gemini API

Set `GEMINI_API_KEY` in Vercel environment variables:

- Environments: Production, Preview, and Development
- Rotate the previous key before deployment
- Redeploy after updating the value

### Firebase Admin SDK

Create a Firebase service-account key locally only and store it outside source control, or set `FIREBASE_ADMIN_SDK_JSON` as a protected server environment variable.

Required service-account fields:

```json
{
  "type": "service_account",
  "project_id": "<firebase-project-id>",
  "private_key_id": "<private-key-id>",
  "private_key": "<private-key>",
  "client_email": "<service-account-email>",
  "client_id": "<client-id>",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "<certificate-url>"
}
```

Never paste private keys into documentation or commit them to Git.

## Verification

- [ ] Previous Gemini key revoked and replaced
- [ ] Firebase web API key restrictions reviewed
- [ ] Firebase Admin service-account key rotated if previously exposed
- [ ] Secret files ignored and absent from Git tracking
- [ ] Vercel redeployed
- [ ] Firestore rules deployed
