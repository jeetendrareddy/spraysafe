# SpraySafe — Project Context & Conversation Log

> Persistent context document inside `/Users/abhinayreddy/Documents/spraysafe` capturing architecture decisions, implementation history, deployments, hackathon submission details, and Round 3 Finale planning. Kept updated as conversations continue.

---

## 1. Project Snapshot

- **Project Name:** SpraySafe *(originally ZehreenSe Bacho)*
- **Track / Event:** Wispr Flow × Scaler AI Hackathon — *India Runs on Voice*
- **Submitted Theme (Round 2):** `Livelihoods and small business`
- **Participant:** Jeethendra Kumar Reddy Medagam (`Working professional`, `Verizon`, `Telangana` — solo finalist)
- **GitHub Repository:** https://github.com/jeetendrareddy/spraysafe (public)
- **Live Vercel URLs:**
  - Primary: https://spraysafe-lime.vercel.app
  - Team alias: https://spraysafe-jeetendrareddy.vercel.app
  - Branch alias: https://spraysafe-git-main-jeetendrareddy.vercel.app
- **Round 2 Demo Video:** https://youtu.be/r0fGyCXnx58?si=8Dss-XvOFJ5yeoeN
- **Local Mac Workspace:** `/Users/abhinayreddy/Documents/spraysafe`
- **Current Tech Stack (verified in repo):** Next.js `15.1.6`, React `19`, TypeScript `5.7.2`, Tailwind CSS `3.4.17`, Vitest `2.1.8` (`12` tests in `src/__tests__/core.test.ts`), Docker (`node:20-alpine` multi-stage standalone), optional Wispr Flow REST (`dictionary_context`) + Gemini (`gemini-3.5-flash` / `gemini-3.5-flash-lite` / `gemini-3.8-flash`).

---

## 2. Architecture & Safety Rules (Current State)

1. **Zero-Key & Offline-Resilient Architecture:**
   - Starts and operates cleanly with **no `.env` file and no secret keys** via Browser Web Speech API (`SpeechRecognition`), multi-script phonetic transliteration (`src/lib/transliterate.ts` for Devanagari, Telugu, Kannada, Gurmukhi), Levenshtein fuzzy matching (`src/lib/pesticide-matcher.ts`), dynamic tank scaling (`src/lib/tank-calculator.ts`), and 6-language templates (`src/lib/i18n.ts`: `en-IN`, `hi-IN`, `mr-IN`, `te-IN`, `kn-IN`, `pa-IN`).
   - Curated `src/data/pesticides.json` holds **50 Indian agricultural pesticides** (`7 Red`, `20 Yellow`, `15 Blue`, `8 Green`, including `4` India-banned chemicals).
2. **Deterministic Safety Boundary ("Zero Dosage Hallucination"):**
   - `src/lib/emergency-detector.ts` always runs **first** before AI or local matching.
   - AI (Wispr Flow / Gemini) is restricted to transcription, Hinglish/dialect NLU, and bottle label OCR (`PhotoScanModal`); dosages, ban warnings, PPE, PHI days, and doctor antidotes (`Atropine Sulphate`, `Pralidoxime`, `Diazepam`, `Call 108`) come strictly from deterministic rules.
3. **Cross-Platform Wispr Flow Capture (`VoiceSafetyApp.tsx`, `VoiceStageCard.tsx`):**
   - **Desktop Hotkeys:** `Option + W` on macOS (including `180ms` `Alt` hold/tap fallback when OS swaps `W`) and `Win + Ctrl` on Windows.
   - **Universal Floating UI & Custom Shortcut Catcher:** Persistent hidden focusable input (`wisprCatcherRef`) + `window.focus` / `pointerup` refocusing + global `paste` listener so clicking Wispr Flow's floating mic button directly or using any custom OS hotkey captures dictated text.
   - **Mobile Keyboard Mode:** Synchronous focus on `16px` input + `visualViewport` / `blur` detection for *"Wispr Flow Keyboard Ready"* above the mobile keyboard.

---

## 3. Chronological Conversation & Implementation Log

### Nov 27–30, 2026 — Round 2 Build, Rebrand & Submission (Windows Workspace)
- **Wispr Flow Stability & Voice UX:** Fixed continuous toggling between Listening and Ready states, improved `Win + Ctrl` hold flow, and documented pronunciation-friendly test scenarios (`Endosulfan`, `Chlorpyrifos`, `Imidacloprid`, `Monocrotophos`) with sample bottle images.
- **English Rebrand (`ZehreenSe Bacho` → `SpraySafe`):**
  - Updated codebase (`package.json`, `layout.tsx`, `wispr.ts`, `i18n.ts`, `README.md`, `docker-compose.yml` — commit `14338fb`), GitHub repo (`jeetendrareddy/spraysafe`), and Docker Compose stack (`spraysafe-app` on `0.0.0.0:3000->3000/tcp`).
  - Removed top-level `name:` from `docker-compose.yml` (commit `37beed6`) after local Docker Compose v20 rejected it; launched via `docker compose -p spraysafe up -d`.
- **Pitch Deck PDF:** Generated 12-slide selectable-text PDF (`SpraySafe-Pitch-Deck.pdf`, `568,843` bytes) covering Problem & Solution, Addressable Market, Downstream Dependencies (with cost/outage fallbacks), and Go-To-Market plan.
- **Demo Video Conditioning (<= 3:00 Limit):**
  - Initial 8m 44s screen recording (`Recording 2026-11-30 181056.mp4`) exceeded the 3-minute form cap.
  - Created a 2m 50s highlight cut (`SpraySafe-Demo-Under3Min.mp4`), then generated a full-content **3.1×** speed version (`SpraySafe-Demo-Full-3.1x.mp4`, `2m 49s`, pitch-preserved AAC), and prepended a 4-second **0.5× viewing-tip intro card** (`SpraySafe-Demo-Final.mp4`, `2m 53s`, `1902×936`) uploaded to YouTube (`https://youtu.be/r0fGyCXnx58`).
- **Vercel Deployment (`prj_PV2ILHQKA3h1d2fWwd0BzTT0bagI`):**
  - Set encrypted `GEMINI_API_KEY`, Node.js `24.x` (`20.x` rejected by Vercel), and preview-only SSO protection so production is public.
  - Verified `https://spraysafe-lime.vercel.app` → HTTP `200` and `/api/health` → `{"status":"ok","geminiConfigured":true,"wisprConfigured":false}`.
- **Round 2 Final Verification:** Confirmed public repo, `docker-compose.yml` startup without `.env` or secret keys, `.env.example`, and `5,467` lines in `src/`.

### Dec 1, 2026 — Universal Wispr Flow Catcher Fix
- **Issue Reported:** Clicking Wispr Flow's floating UI pill directly (instead of pressing `Win + Ctrl`) failed to deliver text into SpraySafe; user also asked if Wispr Flow would work across other laptops with different shortcuts.
- **Fix Implemented (commit `f5af4fa`):**
  - Added `wisprCatcherRef` persistent hidden focusable input + global `paste` listener + `window.focus` / `pointerup` refocusing in `VoiceSafetyApp.tsx`, and updated `VoiceStageCard.tsx` pill copy to `Wispr Flow · Hotkey or UI`.
  - Verified locally via `docker compose -p spraysafe up --build -d` (`next build` succeeded, `http://localhost:3000` returned HTTP `200`) and pushed `f5af4fa` to `origin/main`.
  - *Pending check:* Vercel MCP transport returned `Unauthorized: rejected by transport` when triggering a redeploy for `f5af4fa` — verify Vercel Dashboard deploys the latest `main` before Dec 13.

### Dec 7–8, 2026 — Round 3 Finale Selection, Emails & Prep Strategy
- **Selected for Round 3 In-Person Finale:**
  - **Date & Time:** **Sunday, Dec 13, 2026**, Check-in starts **7:30 AM**, Hackathon wraps by **8:00 PM** (team-specific check-in slot emailed 1–2 days before).
  - **Venue:** **Scaler's New Campus, Electronic City, Bengaluru** (travel & stay not provided/reimbursed; breakfast, lunch, snacks provided).
  - **Scale & Stakes:** **500 shortlisted teams** competing for **Top 15 winning spots** sharing a **₹30 Lakh** prize pool (all 500 finalists get Wispr Flow Pro 12 months, Emergent AI credits, Scaler & Wispr merch, mentor feedback, interview opportunities, and chance at a sponsored Singapore trip).
  - **Rules & Packing List (FAQ Email):**
    - Team compositions locked; entry strictly for shortlisted participants.
    - Must bring: Laptop + charger, valid government-issued photo ID, copy of RSVP acknowledgement email (arriving by Wed Dec 9 EOD), and **headset/earphones with a built-in mic** (strongly recommended due to crowded/noisy venue).
    - Round 3 builds directly on Round 2 (*"From a promising start to a finished product"*), with `30+` mentors on site.
- **Jury Panel Identified (from Invite Screenshots):**
  - **VCs:** Pratik Poddar (Partner, Nexus Ventures), Dhruv Jain (AI Investor, Peak XV), Kaushik Srinivasan (AI Investor, Together Fund)
  - **Product / Consumer Ops:** Gajendra Jangid (Co-founder, CARS24), Suhas Motwani (Co-founder, The Product Folks), Amar Srivastava (CEO Online BU & Group CPO, Scaler)
  - **Engineering / Media:** Kiran Bangalore (Partner GM, Microsoft), Chandra Ranganathan (Executive Editor, MoneyControl / Network18)
- **Finale Differentiation & Pitch Playbook Agreed:**
  1. **Audio Routing Trick for Loud Halls:** Route **OS Audio Input = Headset Mic** (blocks neighbor noise in Wispr Flow) and **OS Audio Output = Laptop Speakers** (so judges hear Hindi/Telugu/Kannada spoken safety output).
  2. **Physical Table Props:** Mock pesticide bottle + scannable QR sticker pointing to `https://spraysafe-lime.vercel.app` + single work glove + 1-page printed summary card.
  3. **Core Pitch Narrative:** Lead with wet/gloved hands problem -> 3-beat live demo (Wispr Flow dilution + regional audio -> Bottle scan -> Red `Call 108` Emergency Screen) -> *"Zero AI dosage hallucination"* engineering boundary -> zero-CAC B2B2C QR distribution wedge (bottles, Krishi Kendra dealers, FPOs).
  4. **Mentor Loop on Finale Day:** Get pointed feedback from 2–3 mentors on what a Peak XV or Microsoft judge would challenge, ship a concrete fix before evening judging, and reference it in the pitch.
  5. **Candidate Pre/On-Site Round 3 Upgrades:** Offline-first PWA Service Worker caching, direct bottle QR landing route (`/q/<chemical>`), real farmer/agro-dealer field validation photo + quote, and strict <= 2:45 timed demo backed by local Docker + offline video.

### Dec 11, 2026 — Mac Workspace Sync & Context File Creation
- **README Sync:** Updated `/Users/abhinayreddy/Documents/spraysafe/README.md` with Live Demo & Repo links, Universal Wispr Flow Catcher + crowded-stage audio routing notes, Safety Guarantees & Downstream Dependency Resilience table, and Go-To-Market Wedge & Planned Roadmap.
- **Context Document Created:** Created this file (`/Users/abhinayreddy/Documents/spraysafe/contect.md`) to serve as the living conversation & planning log for future updates.
- **Pre-Departure Hyderabad -> Bengaluru Prep (Dec 11 evening):** Prepared travel packing checklist (mandatory ID/emails + Hyderabad-sourced physical bottle/glove props + printed table cards), MacBook pre-flight verification steps (Wispr Flow + audio routing + local Docker fallback + Vercel latest deploy), and Dec 13 marathon day winning strategy (`7:30 AM - 8:00 PM` across 500 teams for Top 15).
- **Generated Printable Finale Props Kit (Dec 11):**
  - Photorealistic bottle photos: `chlorpyrifos_demo_bottle_1797003759749.jpg` (Yellow `TOXIC` label) & `endosulfan_demo_bottle_1797003760107.jpg` (Red `POISON / DANGER` label).
  - 2-page A4 print-ready kit: `SpraySafe-Printable-Props.pdf` (`1,329,307` bytes) with cut-out wrap-around `Chlorpyrifos 20% EC` and `Endosulfan 35% EC` bottle labels + scannable QR codes (`https://spraysafe-lime.vercel.app`) + 1-page *"SpraySafe in 5 Seconds"* table summary card.
- **Wispr Flow Showcase Strategy & UI Implementation (Dec 11):**
  - Identified key differentiator for **Wispr Flow × Scaler** judging: showcase SpraySafe's 3-layer Wispr integration (`wispr.ts` 57-term `dictionary_context` + bilingual ISO-639 hints, `Option+W` / `Win+Ctrl` + universal `wisprCatcherRef` floating-UI catcher, and mobile `visualViewport` *"Wispr Flow Keyboard Ready"* flow).
  - Implemented live **Capture Source Badges** in `ResponseCard.tsx` (`Wispr Flow · 50-Chemical Context`, `Voice Recognition`, `Bottle Label Scan`, `Quick Sample`) + **Verified CIBRC Rule Trust Pill** (`AI Intent + Verified CIBRC Rule` / `Verified Local Rule • Zero AI Guesswork`), wired from `VoiceSafetyApp.tsx` + `types.ts` (`CaptureSource`).
  - Exported shared `WISPR_DICTIONARY_CONTEXT` from `src/lib/wispr.ts` and added an expandable **Wispr Flow Domain Context (57 terms)** viewer inside `SettingsModal.tsx` (also clickable directly from `ResponseCard`'s Wispr badge).
  - Verified in Docker (`node:20-alpine`): Vitest suite, `tsc --noEmit`, `next build`, and `docker compose up --build -d` running cleanly on `http://localhost:3000`.

### Dec 12, 2026 — Official "WELCOME TO THE FINALE!" Logistics, Schedule & Rubrics
- **Check-In Details (Sunday, Dec 13):**
  - **Slot:** `7:45–8:00 AM` | **Team Check-in Code:** `6843`
  - **Exact Location:** **Scaler's brand-new campus in Electronic City, Bengaluru (`Wipro Limited, Gate 6`)** — Main Entry Gate 6 Registration Desk; Gate 7 for own vehicle; parking + limited cloakroom available (keep valuables with you).
  - **What to Bring:** RSVP event ticket, Gov photo ID (digital copy allowed), Laptop + charger, Headphones with mic (strongly recommended).
- **Round 3 FAQ Rules & Clarifications (Dec 12 Email):**
  - **No new problem statement:** Direct continuation of Round 2; keeping building & pushing GitHub commits right up to Sunday is explicitly encouraged. Final deliverables explained during Opening Keynote.
  - **Tools & Tech Allowed:** AI coding assistants allowed; own API keys and 3rd-party STT/TTS (e.g., Gemini, Sarvam, etc.) allowed; optional `200` Emergent credits added before start. Both hosted URL and local prototype are accepted (`docker-compose` rule no longer strictly required for Finale).
  - **Crucial Wispr Flow Perk vs API Rule:** Every RSVP'd participant gets **12 months Wispr Flow Pro free** by the start of the Finale (solves weekly word limits), **but Wispr Flow REST API credits are NOT provided** — validating our decision to make Desktop (`Option+W` / `Win+Ctrl` / `wisprCatcherRef` Floating UI) + Mobile (`Wispr Flow Keyboard Ready`) first-class integrations alongside `WISPR_API_KEY` REST!
- **Schedule (6 Phases, ends `08:00 PM`):**
  1. Opening keynote
  2. **5-hour build sprint** *(can also keep building between now and Sunday!)*
  3. **Evaluation Round 1 (`100 pts`, ALL teams, by Mentors)** -> selects **Top 15**
  4. **Evaluation Round 2 (`100 pts`, Top 15 only, by Jury)**
  5. Award ceremony & close (`08:00 PM`)
- **Evaluation Round 1 Rubric (To Reach Top 15 — 70% is Tech Depth + Off-Script Reliability!):**
  - **50% Build depth:** *"The logic, data and fallbacks you built beyond the APIs"*
  - **20% Live reliability:** *"Mentors use it themselves, off-script, and it holds up"*
  - **15% Voice-first flow:** *"How much of the core task runs on voice"*
  - **15% User fit for voice:** *"A clear user, a real pain point, and why voice wins"*
- **Evaluation Round 2 Rubric (Top 15 Jury — Equal 25% Splits):**
  - **25% Problem and market opportunity** | **25% Competitive edge & adoption potential** | **25% Technical depth & relevance** | **25% Risks and challenges**
- **Confirmed Jury (7 members):** Vaishak Prashanth (VP, Nexus Ventures), Dhruv Jain (AI Investor, PeakXV), Gajendra Jangid (Co-founder, Cars24), Kaushik Srinivasan (AI Investor, Together Fund), Suhas Motwani (Co-founder, The Product Folks), Kiran Bangalore (Partner GM, Microsoft), Amar Srivastava (CEO Online BU & Group CPO, Scaler).
- **Prizes & Special Awards:** ₹30L pool (1st ₹7L + Singapore Trip, 2nd ₹5L, 3rd ₹3L, 4th–10th ₹1.5L each, 11th–15th ₹90k each) + **Best UX**, **Moonshot Award**, **Best Use of Voice** (Top 3 + Special Award winners also get **Interview Access**). Optional **200 Emergent Credits** available by Dec 13.

---

## 4. Open Action Items (As of Dec 12, 2026)

- [ ] **Check-In Ready (`6843`):** Be at **Scaler Gate 6 by 7:45 AM** on Sunday with event ticket, digital/physical gov ID, MacBook + charger, and headset with mic.
- [x] **Today / Pre-Sprint Engineering Hardening (Completed Dec 12, 2026):**
  - **Phase A (P0 Reliability & Zero-Hallucination):**
    - Enforced structured-only Gemini NLU (`gemini-2.5-flash` / `gemini-2.5-flash-lite` / `gemini-3.5-flash` / `gemini-3.5-flash-lite`) with 100% deterministic `responseText` built from `pesticides.json`.
    - Added `isFollowUpQuery()` guard so unknown queries (`"What about DDT?"`, `"hello testing"`) never inherit stale `lastPesticideName`.
    - Blocked numeric tank scaling on banned/non-spray chemicals (`Endosulfan`, `Methyl Parathion`, `Dichlorvos`, `Phorate`, `Zinc Phosphide`) and added Kannada digits/units + spoken English/Hinglish tank numbers.
    - Fixed word-boundary matching (`"coconut"`, `"ugly"`, `"monopoly"` no longer false-positive), longest-alias matching (`"Metalaxyl + Mancozeb"` beats `"Mancozeb"`), Kannada rural slang aliases across 24 pesticides + `Noto Sans Kannada` font, streaming Browser STT priority when no Wispr REST key is set, OS-neutral mic warnings, and `EmergencyScreen` back navigation.
  - **Phase B (P1 Winning Upgrades):**
    - Extracted shared `runLocalQueryEngine()` (`src/lib/local-query-engine.ts`) + `AbortSignal.timeout(4500)` browser-offline fallback + PWA (`public/manifest.json`, `public/sw.js`) with `"Offline Field Engine Active · Works Without Internet"` pill.
    - Added `src/lib/voice-commands.ts` (auto-script detection + voice commands for language switch, repeat, disambiguation selection, and reset) + intent-focused `buildTemplateResponse()`.
    - Added deterministic 2-chemical Tank-Mix Compatibility Checker (`src/lib/mix-checker.ts`) with red/amber banner on `ResponseCard`.
    - Added `/q/[slug]` QR deep-link route (`src/app/q/[slug]/page.tsx`) with `"Bottle QR Scan"` badge and `"Tap to Hear Guidance"` CTA.
    - Expanded Vitest suite (`src/__tests__/core.test.ts`) to 32 passing tests.

### Dec 13, 2026 — Official Finale Rules (`claude.ai/artifact/8BXEucbGVhE4uBtXLYVBbo`)
- **Submission Window:** **`1:30 PM – 2:30 PM`** (Google Form shared at `1:30 PM`)
  - **Deliverables:** `01` GitHub link (`https://github.com/jeetendrareddy/spraysafe`), `02` **PowerPoint presentation**, `03` Live app link *(optional, `https://spraysafe-lime.vercel.app`)*.
- **Build Window & Mentor Visits:** **`10:30 AM`** and **`12:30 PM`** table visits (first mentor tells you your 4-min Round 1 slot).
- **Evaluation Round 1 (`2:30 PM – 4:30 PM`):** `4 min` total per team (`2–3 min` live demo + `Q&A`) evaluated by a **different** mentor. Must show core task live + strongest feature + expect questions on *"what you built yourselves"*, *"what if voice/AI fails"*, and *"who your user is"*.
- **Evaluation Round 2 (`5:00 PM – 6:30 PM`):** **Top 15** announced by **`5:00 PM`**. `6 min` total on stage per team **including Q&A** (PPT + **live working demo**, recorded video not allowed).
- **Jury Rubric (4 × 25% = 100 pts):**
  1. `Problem & market opportunity` (specific user, pain frequency/cost, real user evidence, market size)
  2. `Competitive edge & adoption potential` (status quo/competitors, why voice wins, moat, **realistic adoption estimate**)
  3. `Technical depth & relevance` (what you built beyond APIs, end-to-end voice task, regional languages/Hinglish)
  4. `Risks & challenges` (API cost/accuracy/consent, fallback plan for each, **what you don't know yet**).

- [x] **Urgent Before `1:30–2:30 PM` Submission:**
  - Directly updated Jeethendra's live Google Slides presentation (`16u2gueqbO9rWEuCKyAnDOp-GwTZbpdwE-8GNLvAIJMU`) to **5 clean, low-jargon slides** (deleted 4 extra slides `p4, p6, p7, p9`; simplified text across all 4×25% Jury Rubric criteria; fixed dark-background contrast on Slide 4; exported ready-to-submit `.pptx` & `.pdf` copies to `/Users/abhinayreddy/Downloads/SpraySafe-Print-Kit/`).
  - Verified repo (`main` @ `e33932a`), `34/34` Vitest unit tests, TypeScript `tsc --noEmit`, `next build`, Docker container (`http://localhost:3000/api/health` OK), and live Vercel (`https://spraysafe-lime.vercel.app/q/chlorpyrifos` HTTP `200`).
- [ ] **Prepare Round 1 (`4 min`) + Round 2 (`6 min`) Demo & Q&A:** Showcase Voice-first end-to-end flow (Wispr Flow -> Chemical + Tank Math -> Tank-Mix Check -> `/q/[slug]` QR -> Offline PWA mode -> `Call 108` Emergency) + prepare straight answers for Round 1 & Jury Q&A.
- [ ] **Props Ready:** `SpraySafe-Printable-Props.pdf` and both demo bottle photos downloaded to `/Users/abhinayreddy/Downloads/SpraySafe-Print-Kit/` — print in color (cut Page 1 labels for an empty 500 ml bottle + keep Page 2 table card) + 1 pair of gloves.
