# OffPilot website setup

The website uses the Next.js 16.4.6 App Router and TypeScript. The new pages share the existing root header, footer, light and dark themes, and the Manrope and Instrument Serif typography. The standalone homepage film and its footer link were removed. The app demo on the homepage and the walkthrough on How It Works remain available. The existing Availability & Legal footer column includes all four links.

## Pages and content

| Public route | Source |
| --- | --- |
| /privacy-policy | [src/app/privacy-policy/page.tsx](src/app/privacy-policy/page.tsx) |
| /delete-account | [src/app/delete-account/page.tsx](src/app/delete-account/page.tsx) and [DeletionForm.tsx](src/app/delete-account/DeletionForm.tsx) |
| /terms | [src/app/terms/page.tsx](src/app/terms/page.tsx) |
| /contact | [src/app/contact/page.tsx](src/app/contact/page.tsx) |

The old /privacy URL permanently redirects to /privacy-policy. The footer links are in [src/data/landing-data.ts](src/data/landing-data.ts). The four pages use their own canonical HTTPS URLs and indexing metadata. The default origin is https://offlift.vercel.app, the live website named in the brief.

Update the privacy dates and the sections in the privacy page when practices change. If you change a section heading or ID, update the corresponding contents entry. Off-pilot is the operator and `official@lightnoteai.com` is the default inbox for support and privacy. The deletion page opens a ready-to-address email request. Set `OFFPILOT_SUPPORT_EMAIL` only if an environment needs a different monitored inbox. Remove the marked placeholders in the privacy policy and terms before using these pages in Play Console.

## Android closed-testing release

The developer handoff identifies Android 1.0.0 (version code 1), package `com.offpilot.app`, on `main` at `2dcd52cba1112cc2691c55287eee81b97cce4afa`. The local checkout in `/Users/test/StudioProjects/Scrolless` contains that commit. Its release Firebase project is `offpilot-app`. `FirebaseAuthRepository.kt` uses Firebase Authentication for email/password and Google sign-in, email verification, password resets and account deletion.

Firebase Authentication is the only app-managed cloud account store in this release. The pinned source has no app integration with Firestore, Realtime Database, Firebase Storage, Firebase Analytics, RevenueCat or Google Play Billing. The earlier developer HTML drafts described features beyond this build. The closed-test policy and deletion pages reflect the confirmed release. If another release adds account-linked services, verify their data scope and implement retryable cleanup before allowing self-service deletion for that release.

Profile preferences, limits, focus schedules and usage data are local Room records. Android’s in-app flow deletes Firebase Authentication and then clears four local Room tables and attempts to remove app-managed exports. The browser can remove the server account. Users can also clear local app storage and review separately saved exports and Android backups.

The app processes accessibility window content on device, downloads signed rules from `offpilot-rules.pages.dev`, and uses Google Play In-App Review. The optional exercise feature uses CameraX and Google ML Kit Pose Detection 18.0.0-beta5. ML Kit documents SDK diagnostics and internal usage of Firebase Remote Config and Firebase Installations. [ML Kit Android data disclosures](https://developers.google.com/ml-kit/android-data-disclosure)

The operator and support inbox are confirmed. The mailing address, policy effective date, minimum age, any permitted retention and the support team’s deletion turnaround still need approval. The earlier 30-day proposal is not a published commitment.

## Deletion workflow

[The Next.js API handler](src/app/api/account-deletion/route.ts) accepts same-origin JSON POST requests. [The server-only deletion module](src/lib/account-deletion.ts) implements verification and deletion.

1. The user enters their registered email and acknowledges permanent deletion. The server validates the form and issues a signed, HTTP-only, same-site cookie with a keyed email digest and random Google nonce. It expires after 15 minutes. The response does not reveal account existence. A submitted request requires the user to finish verification in that browser.
2. Password verification uses the Firebase Authentication REST sign-in endpoint and verifies the resulting Firebase ID token with the Admin SDK, including revocation and recent sign-in. The website does not persist the password or Firebase tokens. Google verification loads Google Identity Services when requested, checks the signed Google ID token, intended audience and nonce, and only accepts a Google subject already linked to an existing Firebase account. Either method must match the registered email entered on the form.
3. Verification replaces the initial cookie with a signed five-minute authorization for that Firebase UID. A separate button sends final consent. The server rechecks the account, including changes to its sign-in links, token revocation time and MFA enrollment, and removes it using Firebase Admin. It handles an already-removed verified UID as success, including concurrent submissions after a lost response. The UI displays deletion only after the server confirms it.
4. There is no pending-request database. The handler marks all responses non-cacheable and does not log emails, credentials, cookies or provider error messages. The application applies process-local limits of 30 requests per minute per source and five verification attempts per five minutes per source and registered email. Configure Vercel WAF to limit across function instances before exposing the live endpoint. Accounts enrolled in Firebase multi-factor authentication or those that have lost their original sign-in method need an identity-verified support path. Confirm whether the production project has Identity Platform blocking functions or other sign-in policies. If it does, ensure the deletion flow enforces the applicable policies before enabling it.

The endpoint requires confirmation of the deployed account data scope before accepting a live self-service request. It is ready to test against a local demo Auth emulator. Set the live scope to Auth-only solely for a release where Firebase Authentication is the complete account-linked server data scope. The email request link on the deletion page uses the confirmed inbox. Support handles identity verification before fulfilling email requests.

## Environment

### Android and iOS launch waitlist

The hero countdown uses 1 January 2027 at midnight IST (31 December 2026 at 18:30 UTC). The primary hero link opens `/waitlist`. Recognized Android and iOS devices go straight to their platform page. Desktop visitors choose between `/android-waitlist` and `/ios-waitlist`. Registrations use the same-origin `POST /api/waitlist` handler. The existing `POST /api/ios-waitlist` route continues to register iOS signups.

1. Set the server-side `GOOGLE_APPS_SCRIPT_URL` to the existing Apps Script `/exec` URL in `.env.local` and Vercel. The web app writes to the `Waitlist` tab in the private Offpilot Waitlist 2027 spreadsheet. It creates the timestamp and checks for duplicates per platform. The website forwards an explicit `utm_source` or `source` when present. Its own links identify the placement when the visitor arrives without a campaign tag.
2. Apply a Vercel Firewall rate limit for POST requests to both waitlist API routes by source IP, starting at 10 requests per minute. Each running application instance also enforces this limit. Set `OFFPILOT_SITE_URL` to the public HTTPS origin. [Vercel WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)
3. Redeploy the Next.js app and submit one clearly labeled test address on both platform pages. Confirm both platform rows and their timestamps in Google Sheets. Repeat one signup with different casing and confirm that it produces no additional row. Remove the two test rows after verification.

The prior waitlist SQL is [archived outside the active migration directory](supabase/archive/waitlist/). If a production table contains real registrations, export it read-only with a project administrator, then compare normalized email and platform pairs to the private Sheet. Import only missing pairs as raw values with their original source and timestamp. Verify the imported rows and retain the original records until the project owner reviews the migration.

Run `node --test verification/ios-waitlist.test.mjs` against a fresh local server to check routing and request validation. Set `OFFPILOT_TEST_URL` if the local server uses a port other than 3100. Run `node --conditions=react-server --experimental-strip-types --test verification/waitlist-apps-script.test.mjs verification/launch-countdown.test.mjs` to check response handling and countdown boundaries without writing to the Sheet.

### Account deletion

Install with Node.js 22 or newer and `npm ci`. Use [.env.example](.env.example) as a template for a private local `.env.local` or configure Vercel project environment variables.

| Variable | Where to obtain or set it |
| --- | --- |
| `OFFPILOT_SITE_URL` | Public HTTPS origin used for canonical URLs and the API origin check. Defaults to `https://offlift.vercel.app`. Use a separate HTTPS origin for a hosted staging environment. |
| `OFFPILOT_SUPPORT_EMAIL` | Optional override for the verified support and privacy inbox. Defaults to `official@lightnoteai.com`. |
| `FIREBASE_PROJECT_ID` | Firebase project ID for the target Android build. Verify `offpilot-app` for production. |
| `FIREBASE_WEB_API_KEY` | Firebase web API key for the same project with Identity Toolkit enabled and compatible with server-side HTTPS requests. |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | One-line JSON for a dedicated service account with Firebase Authentication user lookup and deletion permissions. The project ID in the credential must match `FIREBASE_PROJECT_ID`. Store this as a sensitive Vercel variable. |
| `OFFPILOT_GOOGLE_CLIENT_ID` | Google OAuth Web application client ID. Add the exact web origin under Authorized JavaScript Origins and configure the OAuth branding and audience. No Google OAuth client secret is used. |
| `OFFPILOT_ACCOUNT_DATA_SCOPE` | Set to `firebase-auth-only` for the confirmed Android 1.0.0 build once the live Firebase project is checked. Leave blank if another service stores account-linked data that this endpoint does not delete. The local demo Auth emulator does not require this setting. |
| `OFFPILOT_DELETION_SECRET` | Random signing secret of at least 32 bytes. Generate a separate one for each environment with `openssl rand -hex 32`. Store this as a sensitive Vercel variable. |

Keep Firebase Admin credentials and the signing secret out of Git, browser configuration and variables prefixed with `NEXT_PUBLIC_`. Use a Firebase Auth custom IAM role with `firebaseauth.users.get` and `firebaseauth.users.delete` if supported by your IAM setup. See the provider guides for [Firebase project API keys](https://firebase.google.com/docs/projects/api-keys), [Identity Toolkit permissions](https://docs.cloud.google.com/iam/docs/roles-permissions/identitytoolkit), and [Google web sign-in setup](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid).

## Local testing

For the public pages and unavailable-configuration test, leave the Firebase variables and account data scope unset. The endpoint also returns 503 if credentials are configured but the data scope is unset. Start the production build in one terminal.

```sh
npm ci
npm run build
npx tsc --noEmit
npm run start
```

Run the tests against the local server in another terminal.

```sh
node --test verification/account-deletion.test.mjs
```

For a test with real account removal, start a local Firebase Authentication emulator. Use a config with the Auth emulator bound to `127.0.0.1:9198` and use a `demo-` project such as `demo-offpilot`.

```sh
npx firebase-tools emulators:start --only auth --project demo-offpilot --config /path/to/local/firebase.json
```

Use this minimal local configuration.

```json
{"emulators":{"auth":{"host":"127.0.0.1","port":9198},"ui":{"enabled":false}}}
```

Stop the previous website process and restart it with local emulator values.

```sh
FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9198 \
FIREBASE_PROJECT_ID=demo-offpilot \
FIREBASE_WEB_API_KEY=demo-key \
OFFPILOT_GOOGLE_CLIENT_ID=example.apps.googleusercontent.com \
OFFPILOT_DELETION_SECRET="$(openssl rand -hex 32)" \
npm run start
```

```sh
FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9198 \
FIREBASE_PROJECT_ID=demo-offpilot \
node --test verification/account-deletion.test.mjs
```

The emulator suite creates disposable accounts, checks identity and origin restrictions, submits concurrent deletion attempts, checks that MFA enrollment invalidates an existing deletion approval, and verifies that the deleted account cannot sign in and that a separate account still can. It rejects an invalid Google token. Real Google verification requires a configured OAuth client and a disposable Google-linked account in an isolated staging project. See the [Firebase Authentication Emulator guide](https://firebase.google.com/docs/emulator-suite/connect_auth).

## Vercel deployment and Play Console

1. Verify the production Firebase console inventory, final Android app version, retention and provider practices. Confirm the operator mailing address, verified ownership procedure for email requests, effective date, age eligibility, data retention and deletion timing, backup handling, privacy rights procedure, and terms. The closed-testing commit is confirmed in the release notes above. Resolve all policy placeholders.
2. Configure Vercel environment variables and Node.js 22 or newer. Leave `FIREBASE_AUTH_EMULATOR_HOST` unset on Vercel. Leave the live deletion scope unset for releases with unhandled account-linked data. Add a Vercel Firewall rate-limit rule for POST requests to `/api/account-deletion` by source IP. Start with 30 requests per 60 seconds and a 429 action. Apply the rule and check that it is active. [Vercel WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)
3. Deploy to an HTTPS staging environment with its own Firebase project and Google OAuth configuration. Test email/password and Google verification with disposable accounts. Check invalid sign-in, provider mismatch, repeat deletion, failed requests and a second unrelated account. Verify that neither route requires authentication before visitors can read it or start deletion, and that credentials are absent from static client bundles.
4. Deploy to the public HTTPS origin. Confirm /privacy-policy and /delete-account open while signed out and that the deletion workflow is available there. Publish the corresponding URLs in Play Console for the Privacy Policy and Data safety account deletion questions. Keep the in-app deletion entry point accessible and verify it in the submitted Android build.
5. Review the Data safety submission against the actual Android binary, Firebase console, ML Kit disclosures and host logs. Verify the app has the required prominent AccessibilityService disclosure and consent flow, submit the AccessibilityService declaration, and document its use on the Play listing. Complete the closed-testing requirements in Play Console. [Google Play account deletion](https://support.google.com/googleplay/android-developer/answer/13327111), [Google Play User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311), [Google Play AccessibilityService policy](https://support.google.com/googleplay/android-developer/answer/10964491)

## Change inventory

**Created**

- `.env.example`
- `OFFPILOT_WEBSITE_SETUP.md`
- `src/app/api/account-deletion/route.ts`
- `src/app/contact/page.tsx`
- `src/app/delete-account/DeletionForm.tsx`
- `src/app/delete-account/page.tsx`
- `src/app/privacy-policy/page.tsx`
- `src/components/CompliancePage.module.css`
- `src/components/CompliancePage.tsx`
- `src/lib/account-deletion.ts`
- `src/lib/website-info.ts`
- `verification/account-deletion.test.mjs`

**Modified**

- `.gitignore`
- `next.config.mjs`
- `package-lock.json`
- `package.json`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/terms/page.tsx`
- `src/data/landing-data.ts`
- `src/lib/offpilot-runtime.ts`

The redirect replaces the previous `src/app/privacy/page.tsx`. The homepage film removal deletes `src/components/VideoSection.tsx`.
