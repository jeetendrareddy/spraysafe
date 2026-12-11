# SpraySafe — Voice-First Pesticide Safety Guard

**SpraySafe** is a voice-first agricultural safety companion designed for Indian smallholder farmers. Farmers speak a pesticide name, local brand, slang alias, or poisoning symptom in **English, Hindi (हिन्दी), Marathi (मराठी), Telugu (తెలుగు), Kannada (ಕನ್ನಡ), or Punjabi (ਪੰਜਾਬੀ)** and immediately receive spoken and visual guidance on tank dilution ratios, protective gear (PPE), re-entry intervals, pre-harvest wait times (PHI), India-ban warnings, and emergency antidote instructions.

SpraySafe works **out of the box with zero API keys** via Browser Web Speech + Indic phonetic transliteration + local fuzzy matching, and optionally upgrades to **Wispr Flow** (domain-tuned STT) and **Google Gemini** (multilingual NLU, audio fallback, and bottle label OCR).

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
        WisprHook["Wispr Flow Integration (Option+W / Win+Ctrl / Mobile Keyboard)"]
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

### 2. Multi-Script Phonetic Transliteration & Dynamic Tank Calculator
- **`src/lib/transliterate.ts`**: Converts **Devanagari**, **Telugu**, **Kannada**, and **Gurmukhi** transcripts into normalized phonetic ASCII so browser STT outputs match chemical names offline with zero API keys.
- **`src/lib/tank-calculator.ts`**: Extracts spoken tank sizes in English and Indic numerals/units (e.g., `15L`, `30 litre`, `200 లీటర్ల`) and scales dosage dynamically from per-litre min/max rates.

### 3. Deterministic Emergency Triage
- **`src/lib/emergency-detector.ts`** runs **before** AI/local matching on every query.
- Detecting poisoning or acute exposure terms (e.g., dizziness, vomiting, burning, breathing difficulty, unconsciousness, ingestion) across English, Hinglish, Hindi/Marathi, Telugu, Kannada, and Punjabi immediately opens **`EmergencyScreen`** with first-aid steps, chemical-specific antidote guidance, and a direct **`108` emergency call** action.

### 4. Wispr Flow Desktop & Mobile Integration
- **Desktop**: Press `Option + W` on Mac (including global-hotkey-safe `Option` detection) or `Win + Ctrl` on Windows, or click the Wispr Flow pill to capture dictated text.
- **Mobile**: Tapping `"Tap to open keyboard & use Wispr Flow mic"` synchronously focuses a persistent input with `16px` font sizing (preventing iOS Safari zoom) and opens a compact **"Wispr Flow Keyboard Ready"** box directly above the mobile keyboard, automatically submitting once Wispr Flow inserts text.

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
│   │   └── page.tsx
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
│       ├── gemini.ts              # Gemini NLU, audio transcription & Vision OCR client
│       ├── i18n.ts                # Full UI strings for en-IN, hi-IN, mr-IN, te-IN, kn-IN, pa-IN
│       ├── pesticide-matcher.ts   # Exact + phonetic + Levenshtein fuzzy matcher
│       ├── response-builder.ts    # Multilingual template response generator & intent detector
│       ├── speech-recognition.ts  # Browser Web Speech API wrapper
│       ├── speech-synthesis.ts    # Browser TTS wrapper with mobile unlock
│       ├── tank-calculator.ts     # Multilingual tank volume extraction & dosage scaling
│       ├── transliterate.ts       # Devanagari, Telugu, Kannada, Gurmukhi → ASCII phonetic mapper
│       ├── types.ts               # Shared TypeScript interfaces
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
