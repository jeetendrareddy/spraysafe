# ZehreenSe Bacho — Voice-First Pesticide Safety Guard

**ZehreenSe Bacho** (*"Stay Safe from Poison"*) is a voice-first safety companion built for Indian smallholder farmers. Farmers tap one microphone button, speak a pesticide name or local slang in **English, Hindi, Marathi, Telugu, or Punjabi**, and immediately hear safe dilution ratios, protective gear (PPE), re-entry intervals, harvest wait times (PHI), and life-saving emergency antidote instructions.

## Quick Start with Docker (Zero API Keys Required)

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000).

- **No `.env` or secret keys are required.**
- Out of the box, the app runs using **Browser Web Speech API + Indic Phonetic Transliteration + Local Fuzzy Matching** against a curated 50-pesticide Indian agricultural database.
- Optional AI upgrades (`GEMINI_API_KEY` and `WISPR_API_KEY`) can be configured via `.env` (see `.env.example`) or entered at runtime inside the Settings modal.

## Local Development (Node 20+)

```bash
npm install
npm run dev
```

Run tests:

```bash
npm test
```

## Architecture

- **Frontend**: Next.js 15 (App Router, TypeScript), Tailwind CSS, `lucide-react`, responsive Mobile (`390px`) & Desktop (`1440px`) layouts across 5 languages.
- **Voice Input**: Browser Web Speech API (`en-IN`, `hi-IN`, `mr-IN`, `te-IN`, `pa-IN`) with optional **Wispr Flow API** (`/api/transcribe` preloaded with 50 pesticide names in `dictionary_context`) and **Gemini 2.5 Flash** audio fallback.
- **Safety Engine**: Multi-script emergency symptom detection, dynamic tank dilution scaling (`15L`, `30L`, `200L`), Indic-to-Latin phonetic transliteration, fuzzy Levenshtein matching, and India-banned chemical alerts.
- **Bottle Photo Fallback**: Camera/image upload on Not Found state via `/api/scan-label` (Gemini Vision OCR when keyed, or clear `"Key not set"` notice + visual triangle color fallback).
