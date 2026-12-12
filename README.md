# SpraySafe — Voice-First Pesticide Safety Guard

**SpraySafe** is a voice-first agricultural safety companion designed for Indian smallholder farmers. Farmers speak a pesticide name, local brand, slang alias, or poisoning symptom in **English, Hindi (हिन्दी), Marathi (मराठी), Telugu (తెలుగు), Kannada (ಕನ್ನಡ), or Punjabi (ਪੰਜਾਬੀ)** and immediately receive spoken and visual guidance on tank dilution ratios, protective gear (PPE), re-entry intervals, pre-harvest wait times (PHI), India-ban warnings, and emergency antidote instructions.

SpraySafe works **out of the box with zero API keys** via Browser Web Speech + Indic phonetic transliteration + local fuzzy matching, and optionally upgrades to **Wispr Flow** (domain-tuned STT) and **Google Gemini** (multilingual NLU, audio fallback, and bottle label OCR).

- **Live Demo:** https://spraysafe-lime.vercel.app
- **Repository:** https://github.com/jeetendrareddy/spraysafe

---

## Supported Languages

| Code | Language | Script | UI Pill |
| :--- | :--- | :--- | :--- |
| `en-IN` | English | Latin | `English` |
| `hi-IN` | Hindi | Devanagari | `Hindi` |
| `mr-IN` | Marathi | Devanagari | `मराठी` |
| `te-IN` | Telugu | Telugu | `తెలుగు` |
| `kn-IN` | Kannada | Kannada | `ಕನ್ನಡ` |
| `pa-IN` | Punjabi | Gurmukhi | `ਪੰਜਾਬੀ` |

---

## System Architecture

SpraySafe follows a **layered, zero-key-first hybrid architecture** where every AI capability (Wispr Flow STT, Gemini NLU, Gemini Vision OCR) sits behind a deterministic local safety engine. If no API keys are configured—or if an external API times out or fails—the system falls back seamlessly to local multi-script processing without interrupting the farmer.

### High-Level Component Diagram

```mermaid
flowchart TD
    subgraph Client["Client Layer (Next.js App Router · React 19 · Tailwind CSS)"]
        UI["VoiceSafetyApp (State & Audio Lifecycle)"]
        Stage["VoiceStageCard (Ready / Listening / Mobile Wispr Keyboard)"]
        Cards["Result Views: ResponseCard · EmergencyScreen · DisambiguationCard · NotFoundCard"]
        Modals["Modals: PhotoScanModal · SettingsModal"]
    end

    subgraph Input["Voice & Input Capture"]
        WebSpeech["Browser Web Speech API (SpeechRecognition)"]
        WavRec["WavAudioRecorder (16 kHz Mono PCM WAV + Silence Detection)"]
        WisprHook["Wispr Flow Capture (Option+W / Win+Ctrl / Floating UI Catcher / Mobile Keyboard)"]
        ImgComp["Client Canvas Compression (JPEG max 1024px)"]
    end

    subgraph API["Next.js Route Handlers (src/app/api)"]
        Health["GET /api/health"]
        Transcribe["POST /api/transcribe"]
        Process["POST /api/process-query"]
        Scan["POST /api/scan-label"]
    end

    subgraph Engine["Safety & NLU Engine (src/lib)"]
        Emergency["emergency-detector.ts (Deterministic Multi-Script Triage)"]
        Gemini["gemini.ts (Gemini 3.5 Flash / Lite / 3.8 Flash)"]
        WisprLib["wispr.ts (50-Pesticide dictionary_context)"]
        Translit["transliterate.ts (Devanagari, Telugu, Kannada, Gurmukhi -> ASCII)"]
        Matcher["pesticide-matcher.ts (Exact + Phonetic + Levenshtein Fuzzy)"]
        Tank["tank-calculator.ts (Multilingual Litre Scaling)"]
        Builder["response-builder.ts (6-Language Templates & Intent)"]
    end

    subgraph Data["Data & Localization"]
        DB[("pesticides.json (50 Indian Pesticides)")]
        I18N["i18n.ts (en-IN, hi-IN, mr-IN, te-IN, kn-IN, pa-IN)"]
    end

    subgraph External["Optional External AI Services"]
        WisprAPI["Wispr Flow REST API"]
        GeminiAPI["Google Gemini API"]
    end

    UI --> Stage & Cards & Modals
    Stage --> WebSpeech & WavRec & WisprHook
    Modals --> ImgComp

    WavRec --> Transcribe
    WisprHook --> Process
    WebSpeech --> Process
    ImgComp --> Scan

    Transcribe --> WisprLib --> WisprAPI
    Transcribe --> Gemini
    Process --> Emergency
    Process --> Gemini --> GeminiAPI
    Process --> Translit --> Matcher --> DB
    Matcher --> Tank --> Builder --> I18N
    Scan --> Gemini --> Matcher
    UI -->|"Browser speechSynthesis (TTS)"| Cards
```

### Runtime Request & Fallback Flow

```mermaid
sequenceDiagram
    actor Farmer
    participant App as VoiceSafetyApp
    participant Transcribe as /api/transcribe
    participant Query as /api/process-query
    participant Emergency as emergency-detector
    participant AI as Wispr / Gemini APIs
    participant Local as Local Matcher + Templates

    Farmer->>App: Speaks via Mic, Wispr Flow, or Chip
    alt Server Audio Recording (WAV)
        App->>Transcribe: POST audioBase64 + language
        Transcribe->>AI: Try Wispr Flow -> fallback Gemini Audio
        AI-->>Transcribe: Transcript (or fallback notice)
        Transcribe-->>App: transcript
    end

    App->>Query: POST transcript + language + lastPesticideName
    Query->>Emergency: Deterministic symptom check (always first)
    alt GEMINI_API_KEY or x-gemini-key present
        Query->>AI: Extract pesticide, intent, tank, spoken reply
        AI-->>Query: Structured QueryResult
    else Zero-Key Mode or Gemini Error
        Query->>Local: Transliterate -> Match -> Tank Scale -> Template
        Local-->>Query: QueryResult
    end

    opt Emergency symptoms detected
        Query->>Emergency: Override to EmergencyScreen + antidote + 108
    end

    Query-->>App: QueryResult JSON
    App->>Farmer: Render Card + Speak via speechSynthesis
```

### Architectural Layers

1. **Presentation Layer (`src/components/`)**: Responsive mobile (`390px`) and desktop (`1440px`) layouts managed by `VoiceSafetyApp` across 7 screen states (`idle`, `listening`, `processing`, `response`, `disambiguation`, `emergency`, `not_found`).
2. **Voice & Capture Layer (`src/lib/speech-recognition.ts`, `audio-recorder.ts`, `speech-synthesis.ts`)**: Dual client capture supporting zero-key Browser Web Speech API, 16 kHz WAV recording with RMS silence auto-stop, cross-platform Wispr Flow keyboard/hotkey capture, and mobile-unlocked `speechSynthesis` playback.
3. **API Gateway (`src/app/api/`)**: Stateless Next.js App Router endpoints accepting either server `.env` credentials or per-request runtime header overrides (`x-gemini-key`, `x-wispr-key`) from `SettingsModal`.
4. **Safety & NLU Layer (`src/lib/`)**: Emergency triage always runs deterministically before AI or local matching. The local engine pairs Indic-to-Latin phonetic transliteration with Levenshtein distance fuzzy matching and dynamic tank scaling so safety guidance remains available offline/without keys.
5. **Data & Runtime Packaging (`src/data/pesticides.json`, `Dockerfile`, `docker-compose.yml`)**: Bundled 50-pesticide JSON dataset compiled into a 3-stage Alpine Node 20 Next.js `standalone` container (`output: "standalone"`) with a `/api/health` Docker healthcheck.

---

## Key Features

### 1. Curated 50-Pesticide Database (`src/data/pesticides.json`)
- **50 Indian agricultural pesticides** with English + native-script aliases and common farmer slang (e.g., `"lal dawai"` → `Monocrotophos`).
- **Hazard classification**: `7 Red` (Extremely Hazardous), `20 Yellow` (Highly Hazardous), `15 Blue` (Moderately Hazardous), `8 Green` (Slightly Hazardous), including **4 India-banned chemicals** that trigger immediate prohibition warnings.
- Each record includes `dilution_per_litre_min/max`, `dilution_ml_per_15L`, `ppe_required` (`gloves`, `mask`, `boots`, `goggles`, `apron`, `full_sleeves`), `reentry_hours`, `phi_days`, and `antidote`.

### 2. Multi-Script Phonetic Transliteration, Tank-Mix Checker & Dynamic Scaling
- **`src/lib/transliterate.ts`**: Converts **Devanagari**, **Telugu**, **Kannada**, and **Gurmukhi** transcripts into normalized phonetic ASCII so browser STT outputs match chemical names offline with zero API keys.
- **`src/lib/pesticide-matcher.ts`**: Enforces word boundaries on Latin aliases (preventing false positives like `"coconut"` → `"coc"`), selects the longest matching alias (preventing `"Mancozeb"` from shadowing `"Metalaxyl + Mancozeb"`), guards `lastPesticideName` against unrelated unknown queries, and exports `findAllPesticides()` for 2-chemical queries.
- **`src/lib/tank-calculator.ts`**: Extracts spoken tank sizes in English, Hinglish number words (`tees`, `pachas`, `sau`), and Indic numerals/units (including Kannada `[೦-೯]` + `ಲೀಟರ್`/`ಟ್ಯಾಂಕ್`), while strictly preventing numerical scaling on India-banned or non-spray granule/bait chemicals.
- **`src/lib/mix-checker.ts`**: Deterministic 2-chemical tank-mix compatibility checker that flags banned chemicals, lethal bait/water hazards (`Zinc Phosphide`, `Phorate`), alkaline hydrolysis (`Copper Oxychloride`/`Sulphur` + organophosphates/pyrethroids), herbicide + crop-protection mixes, and double organophosphate stacking.

### 3. Deterministic Safety, Offline Field Engine & Voice-First Flow
- **Zero AI Dosage Hallucination (`src/lib/gemini.ts`)**: Gemini extracts structured NLU fields only (`pesticide_name`, `second_pesticide_name`, `is_followup`, `tank_litres`, `intent`, `is_emergency`, `symptoms`, `requested_language`); all spoken & displayed safety guidance is deterministically rendered from `pesticides.json`.
- **Browser-Offline PWA (`src/lib/local-query-engine.ts`, `public/manifest.json`, `public/sw.js`)**: Shares the deterministic query pipeline between `/api/process-query` and the browser. If the network is offline or `/api/process-query` times out (`4.5s`), the app runs `runLocalQueryEngine()` directly in the browser and displays `"Offline Field Engine Active · Works Without Internet"`.
- **Hands-Free Voice Commands & Auto-Script Switch (`src/lib/voice-commands.ts`)**: Automatically switches UI + TTS language when regional Indic scripts are spoken, handles voice commands (`"speak in kannada"`, `"hindi mein bolo"`, `"repeat"`, `"first"`/`"second"`, `"start over"`), and speaks intent-focused responses (`phi`, `safety_gear`, `reentry`, `dosage`).
- **Direct Bottle QR Deep-Link (`/q/[slug]`)**: Opening `/q/chlorpyrifos` or `/q/endosulfan` lands directly on the verified safety card with a `"Bottle QR Scan"` badge and prominent **"Tap to Hear Guidance"** button.
- **Deterministic Emergency Triage (`src/lib/emergency-detector.ts`)**: Runs **before** AI/local matching on every query across English, Hinglish, Hindi/Marathi, Telugu, Kannada, and Punjabi, opening **`EmergencyScreen`** with first-aid steps, chemical antidote, and **`108`** call action.

### 4. Wispr Flow Desktop, Floating UI & Mobile Integration
- **Universal Catcher Across Hotkeys & Floating UI**: Keeps a persistent, hidden focusable input (`wisprCatcherRef`) active across idle, response, and disambiguation screens alongside a global `paste` listener and `window.focus` / `pointerup` refocusing. Clicking Wispr Flow's floating mic UI directly or using any custom OS hotkey on Windows/macOS works without breaking browser focus.
- **OS Shortcut Detection**: Supports `Option + W` on macOS (including `180ms` `Alt` hold/tap detection when OS-level shortcuts swallow the `W` keydown) and `Win + Ctrl` on Windows (`VoiceSafetyApp.tsx`).
- **Mobile**: Tapping `"Tap to open keyboard & use Wispr Flow mic"` synchronously focuses the persistent input with `16px` font sizing (preventing iOS Safari zoom) and uses `visualViewport` / `blur` detection to open a **"Wispr Flow Keyboard Ready"** box above the keyboard, auto-submitting `650ms` after dictation finishes.
- **Noisy-Room Stage Setup**: In crowded environments, route **Audio Input** to a headset/lapel mic (so neighboring speech doesn't enter Wispr Flow) and **Audio Output** to laptop speakers so bystanders/farmers hear spoken safety instructions clearly.

### 5. Runtime Settings & Bottle Photo Scan
- **`SettingsModal`**: Shows live engine readiness (`Browser Voice`, `Wispr Flow STT`, `Gemini AI + OCR`), allows runtime API key overrides (sent via `x-gemini-key` and `x-wispr-key` headers without restarting the server), and adjusts TTS speed (`0.75x`–`1.25x`).
- **`PhotoScanModal`**: Compresses bottle photos in-browser and extracts chemical/brand names via Gemini Vision OCR, or offers quick toxicity label-color fallbacks (`Red`, `Yellow`, `Blue`, `Green`) when no key is set.

---

## API Reference

| Endpoint | Method | Purpose | Headers / Body |
| :--- | :--- | :--- | :--- |
| `/api/health` | `GET` | Server capability status | Returns `{ status, geminiConfigured, wisprConfigured }` |
| `/api/transcribe` | `POST` | Audio-to-text (Wispr Flow → Gemini → fallback) | Body: `{ audioBase64, mimeType, language }` · Optional headers: `x-wispr-key`, `x-gemini-key` |
| `/api/process-query` | `POST` | Emergency triage, NLU/local match, tank scaling, response | Body: `{ transcript, language, lastPesticideName }` · Optional header: `x-gemini-key` |
| `/api/scan-label` | `POST` | Bottle label OCR + pesticide lookup | Body: `{ imageBase64, mimeType, language }` · Optional header: `x-gemini-key` |

---

## Quick Start

### Option A: Docker Compose (Recommended)

Runs the multi-stage Next.js `standalone` production container on port `3000` with built-in healthchecks:

```bash
docker compose up -d --build
```

Open [http://localhost:3000](http://localhost:3000) (or `http://<your-mac-lan-ip>:3000` from a phone on the same Wi-Fi).

To verify health:
```bash
curl http://localhost:3000/api/health
```

### Option B: Local Development (Node.js 20+)

```bash
npm install
npm run dev
```

Available scripts in `package.json`:
- `npm run dev` — Start Next.js development server
- `npm run build` — Create production build (`output: "standalone"`)
- `npm run start` — Start production server
- `npm run lint` — Run Next.js ESLint checks
- `npm test` — Run Vitest unit test suite

---

## Environment Configuration (Optional)

Copy `.env.example` to `.env` (already gitignored) if you want server-side AI features enabled by default:

```env
# Optional: Enables Gemini AI intent extraction, audio fallback, and bottle label OCR
GEMINI_API_KEY=your_gemini_api_key_here

# Optional: Enables Wispr Flow REST STT with 50-pesticide dictionary_context
WISPR_API_KEY=your_wispr_api_key_here
```

- **Zero-key mode**: If `.env` is omitted, the app runs completely offline/locally for matching, transliteration, emergency detection, tank math, and browser speech.
- **Runtime overrides**: Keys can also be pasted directly in the in-app **Settings** modal.

---

## Project Structure

```text
spraysafe/
├── .github/workflows/
│   └── docker-verify.yml          # CI workflow: Docker build & /api/health + /api/process-query smoke test
├── src/
│   ├── __tests__/
│   │   └── core.test.ts           # Vitest suite (matcher, multi-script transliteration, emergency, tank math)
│   ├── app/
│   │   ├── api/
│   │   │   ├── health/route.ts
│   │   │   ├── process-query/route.ts
│   │   │   ├── scan-label/route.ts
│   │   │   └── transcribe/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── q/[slug]/page.tsx      # Direct Bottle QR deep-link route
│   ├── components/
│   │   ├── ApiKeyBanner.tsx       # AI status banner & footer
│   │   ├── DesktopIntroColumn.tsx # Desktop 3-step onboarding column
│   │   ├── DisambiguationCard.tsx # Multi-match pesticide selector
│   │   ├── EmergencyScreen.tsx    # Red triage screen with 108 call & first-aid steps
│   │   ├── Header.tsx             # Top bar with 6 language pills & Settings trigger
│   │   ├── MicButton.tsx          # Primary voice trigger button
│   │   ├── NotFoundCard.tsx       # Retry mic, Wispr Flow option & bottle photo scan trigger
│   │   ├── PhotoScanModal.tsx     # Camera/upload OCR modal & label-color fallback
│   │   ├── ResponseCard.tsx       # Dilution, PPE, re-entry, PHI & antidote card
│   │   ├── SettingsModal.tsx      # Engine status, runtime keys & speech speed slider
│   │   ├── VoiceSafetyApp.tsx     # Main client orchestrator, Wispr hotkeys & audio lifecycle
│   │   └── VoiceStageCard.tsx     # Ready / Listening / Mobile Wispr Keyboard stage
│   ├── data/
│   │   └── pesticides.json        # 50 Indian pesticides dataset
│   └── lib/
│       ├── audio-recorder.ts      # 16 kHz mono PCM WAV recorder with silence detection
│       ├── emergency-detector.ts  # Multi-script symptom detector
│       ├── gemini.ts              # Gemini NLU (structured extraction only), audio STT & Vision OCR
│       ├── i18n.ts                # Full UI strings for en-IN, hi-IN, mr-IN, te-IN, kn-IN, pa-IN
│       ├── local-query-engine.ts  # Shared deterministic pipeline (API fallback + browser offline)
│       ├── mix-checker.ts         # Deterministic 2-chemical tank-mix compatibility checker
│       ├── pesticide-matcher.ts   # Word-boundary + longest-match + fuzzy matcher + follow-up guard
│       ├── response-builder.ts    # Intent-focused 6-language templates & tank-mix alerts
│       ├── speech-recognition.ts  # Browser Web Speech API wrapper
│       ├── speech-synthesis.ts    # Browser TTS wrapper with mobile unlock
│       ├── tank-calculator.ts     # Multilingual + Kannada/spoken-word tank volume & dosage scaling
│       ├── transliterate.ts       # Devanagari, Telugu, Kannada, Gurmukhi → ASCII phonetic mapper
│       ├── types.ts               # Shared TypeScript interfaces
│       ├── voice-commands.ts      # Auto-script language switch & hands-free voice commands
│       └── wispr.ts               # Wispr Flow REST API client with pesticide dictionary_context
├── .env.example
├── Dockerfile                     # 3-stage Alpine Node 20 standalone build
├── docker-compose.yml             # Port 3000 mapping + healthcheck
└── package.json
```

---

## Testing & CI Verification

- **Unit Tests**: `npm test` runs `vitest run` over `src/__tests__/core.test.ts` (12 tests covering English, Hindi Devanagari, Telugu, Kannada, Punjabi Gurmukhi, Indian slang matching, typo fuzzy matching, multi-script emergency detection, and 30L tank scaling).
- **CI Pipeline**: `.github/workflows/docker-verify.yml` verifies `docker compose up --build -d` on every push to `main` with zero API keys, checks `/api/health` and `/`, and tests `POST /api/process-query`.

---

## Safety Guarantees & Downstream Dependency Resilience

SpraySafe enforces a **strict boundary between AI parsing and safety-critical medical/dosage data**:

- **Zero Dosage Hallucination**: Wispr Flow and Gemini are only used for speech transcription, messy Hinglish/dialect intent extraction, and bottle label OCR. Every dilution rate, India-ban flag, PPE list, re-entry window, PHI day count, and doctor antidote (`Atropine Sulphate`, `Pralidoxime`, `Diazepam`, `Call 108`) is served deterministically from the curated `pesticides.json` dataset and `emergency-detector.ts`.

| Dependency | Primary Role | If Unavailable, Throttled, or Key Omitted | Marginal Cost Impact |
| :--- | :--- | :--- | :--- |
| **Wispr Flow REST / Desktop** | Domain-tuned chemical STT (`dictionary_context` for 50 chemicals + slang) | Falls back to **Gemini Audio** (if key set) or **Browser Web Speech API** (`SpeechRecognition`) | ₹0 fallback path |
| **Google Gemini API** (`3.5-flash` / `3.5-flash-lite` / `3.8-flash`) | Dialect NLU, audio fallback, bottle label Vision OCR | Falls back to **Multi-Script Transliterator + Levenshtein Fuzzy Matcher** & manual toxicity color-label selector | ₹0 offline/local path |
| **Browser `speechSynthesis`** | Local TTS playback in 6 Indic/English voices | Text cards, large `108` CTA, and color-coded hazard badges remain readable immediately | ₹0 (client-side) |

---

## Go-To-Market Wedge & Roadmap

### Target Users & Distribution Wedge
- **Primary Users**: Smallholder farmers, farm spray workers, and Krishi Kendra (agro-input) dealers across India dealing with mixed English chemical labels while wearing wet/gloved hands in the field.
- **Low-CAC B2B2C Distribution**:
  1. **Bottle & Counter QR Stickers**: Zero-install web access triggered by QR codes on pesticide bottles and dealer counters at the moment of mixing.
  2. **FPOs & Agri-Input Brands**: Partner with Farmer Producer Organizations and compliant manufacturers to sponsor safe-usage QR compliance, covering optional AI inference costs while keeping farmer access free.

### Planned Roadmap
- **Offline-First PWA Caching**: Service Worker asset + JSON precaching so `pesticides.json`, tank calculator, and `Call 108` Emergency Screen load with zero cellular signal in fields.
- **Direct Bottle QR Landing Routes**: Deep links (e.g., `/q/<chemical>`) opening pre-selected chemical safety + one-tap voice playback for instant retail counter/field scans.
- **Field Farmer & Dealer Validation Loop**: Logging mispronounced regional brand names from real Krishi Kendra trials into `pesticides.json` aliases and Wispr `dictionary_context`.
- **Poison Control & Helpline Integration**: Regional helpline presets and state agriculture extension escalation workflows.
