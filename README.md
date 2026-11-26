# Digital Saathi · डिजिटल साथी

**Tap. Speak. Learn. Stay Safe.**

Digital Saathi is a multilingual, voice-first digital-literacy and cyber-safety web app for people of every age who struggle to use a mobile phone and depend on others for everyday digital tasks — designed especially for senior citizens in Roorkee, Uttarakhand. It works in **English, हिन्दी, Hinglish, اردو (Urdu) and गढ़वाली (Garhwali)**, explains things step by step, reads answers aloud, helps people spot scams, and connects learners with student volunteers.

> The whole site is password-protected (default password **2029**; see [Password protection](#password-protection)).

---

## Features

| Area | What it does |
|---|---|
| **Ask Digital Saathi** (`/ask`) | Tap-to-speak (Web Speech API) or type. Detects Hindi / Hinglish / English / Urdu / Garhwali, answers with numbered steps, reads the answer aloud (SpeechSynthesis) with replay/stop, links the matching lesson, and keeps the conversation. Blocks and masks questions that contain an OTP, PIN, card or Aadhaar number. |
| **Learning centre** (`/learn`) | 6 modules, 35 lessons. Each has an intro, difficulty, duration, step-by-step instructions with illustrations, audio, an ordering practice activity, a “try it on your phone” task, a 2-question quiz and completion status. |
| **Stay Safe Online** (`/safe`) | Suspicious-message checker, 10 scam explainers, 6 interactive scam-simulator situations, and an emergency page (1930, cybercrime.gov.in, Chakshu). |
| **Message checker** (`/safe/check`) | Rule-based analysis that runs on the device (works offline) for urgency, threats, OTP/PIN requests, payment/“scan to receive” tricks, impersonation, unrealistic offers, remote-access apps, KYC, secrecy and suspicious links (links are **never opened**). Four risk levels; never says “safe”. Optional plain-language AI explanation in the chosen language. |
| **Get Help** (`/help`) | Volunteer help request (category, comfort level, language, contact preference, explicit consent before collecting a name/number), workshop request, feedback, upcoming sessions, and “My requests” with status. |
| **Volunteer desk** (`/volunteer`) | Open / assigned / resolved requests, take a request, mark in progress / resolved, completion notes, contact details visible only once assigned, and **practical assessment** recording. |
| **Digital Independence Tracker** (`/progress`) | Lessons completed, quiz average, 8 practical skills with four levels (not started → lesson completed → practised → **shown independently**). Only a volunteer’s practical assessment can mark a skill as shown independently. Weekly activity chart, progress by topic, recent quizzes. No leaderboards. |
| **Admin dashboard** (`/admin`) | Aggregate metrics (learners, volunteers, sessions, lessons, requests, resolved, workshop attendance, pre/post score improvement), date and category filters, requests by category/status, assignment of requests to volunteers, workshop table, and **anonymised CSV export** (hashed IDs, no names, numbers or free text). |
| **Languages** | Five languages across the whole app — interface, all lessons and quizzes, scam guides, simulator, tips and the offline assistant guide. Urdu switches the layout to right-to-left with the Noto Nastaliq Urdu font; Hindi and Garhwali use Noto Sans Devanagari. Voice input/output uses `ur-IN` for Urdu and Hindi voices for Garhwali (no browser has a Garhwali speech engine). |
| **Learn by Doing** (`/practice`) | Seven guided exercises on a pretend phone screen: paying a shop with UPI, spotting a fake "receive money" request, saving a contact, sending a WhatsApp message, installing the official app from the Play Store, making text bigger, and filling an online form. Each step is checked; a wrong tap gets a specific explanation and highlights the right spot. Payments are fully simulated with a clearly marked practice PIN — never a real PIN, OTP or password. Finishing marks the lesson as practised. |
| **Personalised Learning Path** (`/path`) | A 12-question check-up (self-ratings, four knowledge checks that catch common misunderstandings, and goals). Gemini turns the answers into an ordered plan with a short reason for each lesson and an encouraging message in the learner's language; safety gaps always come first and lessons the learner can already do are skipped. Works offline with a rule-based plan. Retaking it shows the improvement over the first score. |
| **Digital independence progress** | One percentage (70% lessons finished, 30% tasks practised) plus a status per area — Completed / Needs practice / In progress / Not started — on My Progress, the learning path and linked from Home. |
| **Accessibility** | 48px+ targets, four text sizes, high-contrast mode, reduced motion (app setting + OS), skip link, visible focus rings, screen-reader labels, headings focused on navigation, text labels on every icon, slow/normal speech rate. |
| **PWA / offline** | Installable; the service worker precaches the app shell and **all lessons, quizzes, illustrations and safety guides**. Offline banner; the AI is clearly marked as needing internet and falls back to the labelled built-in guide. |
| **Demo mode** (`/demo`) | Runs with fictional sample data when no backend is configured; role switcher (learner / volunteer / admin) in Settings; demo data and simulated AI answers are always labelled. |

---

## Tech stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS 4, shadcn-style components (Radix primitives + CVA), Lucide icons, React Router 7
- **Backend:** Vercel serverless functions (`/api`) + Vercel Routing Middleware (password gate)
- **AI:** Google Gemini (`gemini-3.5-flash-lite`, ~2 s answers) via `@google/genai`, with retries and a backup model; Anthropic Claude (`claude-opus-5-5`) supported as an alternative. Server-side only, structured JSON output, validated before use
- **Voice:** ElevenLabs → Gemini text-to-speech → the phone's own voice, chosen automatically
- **Data/auth:** Firebase Authentication + Cloud Firestore with role-based security rules (optional; demo mode uses on-device storage)
- **Voice:** Web Speech API (recognition) + SpeechSynthesis, behind a replaceable interface (`src/services/speech`)
- **PWA:** `vite-plugin-pwa` (Workbox)
- **Tests:** Vitest (scam rules, language detection, redaction)

### Project structure

```
api/                    Serverless functions: assistant, explain-message, health, unlock
middleware.ts           Password gate for every page, asset and API route
server/                 Server-only code: Claude client, rate limiting, validation, site gate
firestore.rules         Role-based Firestore security rules
src/
  components/           layout, ui, voice, learning, volunteer, illustrations
  pages/                Home, Assistant, Learn, Lesson, safety/*, Help, Progress, Volunteer, Admin, Settings…
  content/              Lessons (6 modules), scam explainers, simulator, safety tips, offline knowledge base
  locales/              en.ts, hi.ts, hinglish.ts (all UI strings)
  services/             ai, speech, translation, data (demo + Firestore), firebase, security (scam rules)
  context/ hooks/ types/ lib/ styles/
```

---

## Local setup

Requirements: Node.js 20+ and npm.

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Open http://localhost:5173 and enter the password **2029**. With an empty `.env.local` the app runs fully in demo mode. The dev server runs the real `/api` functions and the same password gate as production.

Other commands:

```bash
npm test
```

```bash
npm run build
```

```bash
npm run preview
```

(`npm run preview` serves the production build for checking the PWA/offline behaviour; it does not run the API or the password gate.)

---

## Environment variables

| Variable | Where | Required | Purpose |
|---|---|---|---|
| `GEMINI_API_KEY` | Server | Recommended | Gemini for the assistant, message explanations, learning paths and natural voice. |
| `ELEVENLABS_API_KEY` | Server | No | ElevenLabs natural voice (tried before Gemini voice). Free plans have a small monthly character quota; when it runs out the app switches voices automatically. |
| `ANTHROPIC_API_KEY` | Server | No | Claude as an alternative AI when no Gemini key is set. Without any AI key the app answers from the human-written built-in guide and labels answers “Simulated… (AI is not connected)”. |
| `SITE_PASSWORD` | Server | No | Site password. Defaults to `2029` when unset. |
| `SITE_GATE_SECRET` | Server | Recommended | Long random string used to salt the unlock cookie. |
| `VITE_FIREBASE_*` (6 values) | Client | No | Enables Firebase Auth + Firestore. Without them the app uses demo data. |

The Anthropic key and site password are only read on the server and are never included in the browser bundle.

---

## Password protection

Every request — pages, JS/CSS assets, and API routes — goes through `middleware.ts` (Vercel Routing Middleware). **The password is asked on every page load and every refresh.** Entering it gives a one-time ticket for the next page load plus a session cookie for that open page's scripts and API calls. API calls without it get `{"error":"locked"}`.

- The password is checked server-side by `/api/unlock` with a constant-time comparison, rate-limited to 10 attempts per 10 minutes per IP.
- On success it sets `HttpOnly`, `SameSite=Lax`, `Secure` (on HTTPS) cookies and redirects only to local paths. Because every page load needs the password, the app cannot be *opened* offline; once open, lessons and safety guides keep working if the connection drops.
- **To change the password:** set `SITE_PASSWORD` in Vercel → Project → Settings → Environment Variables and redeploy. Changing it signs everyone out.
- **To remove protection later:** delete `middleware.ts` (and optionally `api/unlock.ts`).

---

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, **Add New → Project**, import the repo. The framework is detected as Vite; `vercel.json` sets the build command, output folder, SPA rewrites and security headers.
3. Add environment variables (Settings → Environment Variables):
   - `SITE_PASSWORD` = `2029` (or leave unset to use the default)
   - `SITE_GATE_SECRET` = a long random string
   - `ANTHROPIC_API_KEY` (optional, for the AI assistant)
   - `VITE_FIREBASE_*` (optional, for a real database)
4. Deploy, then open the URL and enter the password.

Or with the CLI:

```bash
npx vercel
```

```bash
npx vercel --prod
```

Vercel also offers its own *Password Protection* for deployments on paid plans; the built-in gate here works on every plan.

---

## Firebase setup (optional)

1. Create a Firebase project and add a **Web app**; copy its config into the `VITE_FIREBASE_*` variables.
2. **Authentication → Sign-in method:** enable **Anonymous** (learners) and **Email/Password** (volunteers and admins).
3. **Firestore:** create a database, then deploy the rules:

   ```bash
   npx firebase-tools deploy --only firestore:rules
   ```

4. **Create staff accounts:** add users in Authentication → Users. Sign in once, then in Firestore set `users/{uid}.role` to `volunteer` or `admin` (only admins can change roles afterwards). For each volunteer, add `volunteers/{uid}` with `name` and `availableLanguages` (e.g. `["hi","en"]`).
5. **Workshops:** add documents to `workshops` with `location`, `date` (ISO string), `attendanceCount`, `preScoreAvg`, `postScoreAvg`, `feedbackSummary`.

Collections used: `users`, `learningProgress`, `quizResults`, `learningSessions`, `helpRequests` (+ `helpRequests/{id}/private/contact`), `volunteers`, `workshops`, `feedback`, and an optional read-only `lessons` mirror. Lesson content ships inside the app so it works offline.

Key rules: learners read/write only their own data and can never mark their own skill as demonstrated; contact details are readable only by the assigned volunteer and admins; volunteers can only take unassigned requests and update requests assigned to them; roles can only be changed by admins.

---

## Privacy and security

- Never asks for or stores UPI PINs, OTPs, bank passwords, card numbers or Aadhaar numbers; the assistant refuses to send messages containing them.
- Voice is transcribed by the browser; no recordings are stored.
- Messages pasted into the checker are not stored or logged; long numbers and emails are redacted before an AI explanation is requested; links are never fetched or opened.
- Contact details are collected only with explicit consent and stored in a restricted sub-document.
- API keys stay on the server; requests are validated (type, length, control characters) and rate-limited.
- Security headers (CSP, frame denial, permissions policy) via `vercel.json`.
- Admin exports are anonymised.

---

## Report

### 1. Features implemented
Everything in the feature table above: voice + text assistant with structured answers, three-language interface and content, 35 lessons across 6 modules, message checker, 10 scam explainers, 6-scenario simulator, emergency help, volunteer requests/workshops/feedback, volunteer desk with assessments, independence tracker, admin dashboard with filters and anonymised export, settings and accessibility controls, demo mode, Firestore integration with security rules, PWA/offline support, and the password gate.

### 2. Tested successfully
- **Automated:** 10 Vitest tests for the scam rules (English, Hindi, Hinglish), link analysis, language detection, secret detection and redaction. TypeScript build and production build pass.
- **In the browser (desktop and a 375×812 mobile viewport):** home page; English, Hindi and Hinglish rendering; assistant text questions with Hinglish detection, read-aloud and lesson linking; OTP/PIN blocking; the blocked-microphone message; lesson pages; message checker in Hindi; scam simulator; help form validation, consent rule and submission; volunteer flow (contact hidden until assigned, take request, record assessment); the assessment showing on the learner’s tracker; admin dashboard and CSV export (checked to contain no names or numbers).
- **API:** input validation, invalid JSON, secret blocking, rule-based analysis without AI, rate limiting (429 after 20 requests/minute).
- **Offline (headless Chrome, production build):** service worker active, 45 files precached; with the network off, lessons, the emergency page and scam guides load, and the offline banner shows.
- **Password gate:** pages, source files and APIs are locked; a wrong password is rejected; forged cookies are rejected; redirects to other sites are blocked; the correct password unlocks.

### 3. Not yet tested
- **Live voice recognition:** the test browser blocks the microphone, so actual speech-to-text was not exercised. Only the permission-denied path was checked. Please test in Chrome or Edge on Android and desktop. iPhone Safari support for speech recognition is limited, and typing always works.
- **Claude responses:** no API key was configured, so the AI answers and explanations were not called live. The fallback to the built-in guide was tested.
- **Firestore mode and security rules:** these are written and type-checked, but were not run against a Firebase project or the rules emulator.
- **Password gate on Vercel:** tested only through the dev server, which runs the same code. It has not been deployed to Vercel yet.
- **Real iPhone and Android devices:** layouts were checked only in a mobile-sized browser viewport.

### 4. Features using demo data
When Firebase is not configured, everything uses demo data. This covers the 46 fictional learners, 4 fictional volunteers (names end in “(demo)”), help requests with “(fictional)” contacts and 9000000xxx numbers, and 7 sample workshops whose locations are marked “(sample)”. The admin and volunteer pages show a banner saying the figures are not real community impact. The built-in guide answers are labelled “Simulated answer… (AI is not connected)”, and the checker’s sample messages are fictional.

### 5. External services needed
- **Anthropic API key** (optional) for the AI assistant and explanations.
- **Firebase project** (optional) with Anonymous and Email/Password auth, plus Firestore.
- **Vercel** for hosting the static app, the functions and the middleware.
- Speech recognition and synthesis come from the user’s browser, which needs internet for recognition in Chrome. Hindi read-aloud also needs a Hindi voice installed on the device, and the app says so when one is missing.

### 6–7. Local setup and deployment
See [Local setup](#local-setup), [Deploying to Vercel](#deploying-to-vercel) and [Firebase setup](#firebase-setup-optional).

### 8. Known limitations
- Speech recognition depends on the browser: it works in Chrome and Edge, is partial in Safari, and is missing in Firefox. Hinglish speech uses the Hindi recogniser and may come out in Devanagari. The app then still answers in Hinglish if that is the selected language.
- The AI assistant needs internet. There is no offline AI model. Offline answers come only from the 23-topic built-in guide.
- The in-memory rate limiter is per serverless instance. For strict limits, use a shared store such as Upstash Redis or Vercel KV.
- Admin statistics are computed in the browser from Firestore reads, which is fine for a community-scale programme. At larger scale, move this to a scheduled function.
- The message checker uses rules and can miss new scam wording or flag genuine messages. The interface says this clearly and never declares a message safe.
- The site cannot be opened while offline, because it asks for the password on every load.
- ElevenLabs free quota is small (10,000 characters a month); after that the Gemini voice is used. Gemini's free tier also has rate limits; the app retries, then uses a backup model, then the built-in guide or rules.
- Urdu and Garhwali translations were written with AI assistance and have not been reviewed by native speakers. Garhwali has no standard spelling and varies between areas, so some words may differ from local usage.
- Garhwali voice input and read-aloud use Hindi speech engines. Urdu voice works only if the device has an Urdu voice installed; otherwise the app says answers will be text only.
- To add another language (such as Punjabi), see `src/services/translation/index.ts`. The compiler lists every string that still needs translating.
- Lesson menu paths are written generically because Android phones differ, and the lessons say so.
