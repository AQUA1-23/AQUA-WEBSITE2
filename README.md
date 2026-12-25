# AQUA Website 2

Premium mobile-first verification interface plus a Firebase Cloud Functions API scaffold.

## Hosting architecture
- Firebase Hosting serves the premium Website 2 UI.
- `/api/**` is routed to a Firebase HTTPS Cloud Function in `asia-southeast1`.
- The function currently returns `503 setup_required` intentionally. It does not write to Firebase or generate keys until the existing AQUA database schema and security rules have been audited and mapped.

## Important
Do not enable public database writes. Do not put Firebase service-account keys or private secrets in `public/`, GitHub, or the browser.
Before production key generation, implement approved database-path mapping, atomic uniqueness checks, one-time session tokens, rate limiting, and the agreed same-public-IP policy.

## Deploy
1. Install Firebase CLI in a trusted development environment.
2. Authenticate with the Firebase account that owns `key-lock-byaqua`.
3. Copy `.firebaserc.example` to `.firebaserc` (do not upload secrets).
4. From this folder run `firebase use key-lock-byaqua`.
5. Run `firebase deploy --only hosting,functions`.

This starter is not production-ready for issuing keys until the backend schema and controls are completed.
