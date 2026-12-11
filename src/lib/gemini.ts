import pesticidesData from "@/data/pesticides.json";
import { findPesticide, findPesticideByName } from "./pesticide-matcher";
import { buildTemplateResponse } from "./response-builder";
import { calculateTankDosage } from "./tank-calculator";
import type {
  Pesticide,
  QueryIntent,
  QueryResult,
  SupportedLanguage,
} from "./types";

const GEMINI_MODELS = [
  "gemini-3.5-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.8-flash",
];

async function callGemini(body: unknown, apiKey: string) {
  let lastError = "Gemini request failed";
  for (const model of GEMINI_MODELS) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(10000),
        }
      );
      if (res.ok) {
        return res.json();
      }
      lastError = `Gemini HTTP ${res.status} (${model})`;
      if (res.status !== 404 && res.status !== 503 && res.status !== 429) {
        throw new Error(lastError);
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
    }
  }
  throw new Error(lastError);
}

export function resolveGeminiKey(overrideKey?: string | null): string | null {
  const candidate = overrideKey?.trim() || process.env.GEMINI_API_KEY?.trim();
  if (!candidate || candidate === "your_gemini_api_key_here") return null;
  return candidate;
}

export function isGeminiAvailable(overrideKey?: string | null): boolean {
  return resolveGeminiKey(overrideKey) !== null;
}

function languageName(lang: SupportedLanguage): string {
  switch (lang) {
    case "hi-IN":
      return "simple conversational Hindi (Devanagari script)";
    case "mr-IN":
      return "simple conversational Marathi (Devanagari script)";
    case "te-IN":
      return "simple conversational Telugu (Telugu script)";
    case "pa-IN":
      return "simple conversational Punjabi (Gurmukhi script)";
    case "kn-IN":
      return "simple conversational Kannada (Kannada script)";
    default:
      return "simple clear English";
  }
}

/**
 * Uses Gemini 2.5 Flash to extract pesticide name (handling Hinglish/dialects/slang),
 * detect intent and emergency symptoms, and generate a short spoken safety response.
 */
export async function processWithGemini(
  transcript: string,
  language: SupportedLanguage,
  lastPesticideName?: string | null,
  overrideKey?: string | null
): Promise<QueryResult> {
  const apiKey = resolveGeminiKey(overrideKey);
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY not configured");
  }

  const pesticides = pesticidesData.pesticides as Pesticide[];
  const pestListSummary = pesticides
    .map((p) => `${p.name} (aliases: ${p.aliases.slice(0, 5).join(", ")})`)
    .join("\n");

  const systemPrompt = `You are a pesticide safety assistant for Indian farmers.
Previous pesticide in conversation (use ONLY if the user asks a follow-up without naming a chemical): ${lastPesticideName || "none"}.

Analyze the farmer's spoken query and return valid JSON ONLY:
{
  "pesticide_name": string | null,
  "intent": "dosage" | "safety_gear" | "reentry" | "phi" | "first_aid" | "general",
  "is_emergency": boolean,
  "symptoms": string[],
  "spoken_summary": string
}

Allowed pesticide_name values (match best fit, or null if not found):
${pestListSummary}

Rules:
- If the user reports poisoning symptoms (chakkar, dizziness, ulti, vomiting, burning, breathing trouble, swallowed), set is_emergency = true.
- Write spoken_summary in ${languageName(language)}, under 70 words, warm and direct, ready to be read aloud by text-to-speech.`;

  const data = await callGemini(
    {
      contents: [{ parts: [{ text: `Farmer said: "${transcript}"` }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.1,
      },
    },
    apiKey
  );
  const rawText: string = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  const parsed = JSON.parse(rawText);

  const matched =
    (parsed.pesticide_name
      ? findPesticideByName(parsed.pesticide_name) ??
        findPesticide(parsed.pesticide_name).match
      : null) ??
    findPesticide(transcript).match ??
    (lastPesticideName ? findPesticideByName(lastPesticideName) : null);

  const tank = matched
    ? calculateTankDosage(matched, transcript)
    : { tankLitres: 15, isCustomTank: false, scaledDilution: "" };

  const intent: QueryIntent = parsed.intent || "general";
  const responseText =
    parsed.spoken_summary ||
    (matched ? buildTemplateResponse(matched, tank, language) : "");

  return {
    found: !!matched,
    pesticide: matched,
    alternatives: [],
    intent,
    isEmergency: Boolean(parsed.is_emergency),
    emergencySymptoms: Array.isArray(parsed.symptoms) ? parsed.symptoms : [],
    tank,
    responseText,
    confidence: matched ? "high" : "low",
    engineUsed: "gemini",
  };
}

/**
 * Transcribes 16kHz WAV or WebM audio via Gemini 2.5 Flash multimodal input.
 */
export async function transcribeAudioWithGemini(
  base64Audio: string,
  mimeType: string,
  language: SupportedLanguage,
  overrideKey?: string | null
): Promise<string> {
  const apiKey = resolveGeminiKey(overrideKey);
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY not configured");
  }

  const pesticides = pesticidesData.pesticides as Pesticide[];
  const chemNames = pesticides.map((p) => p.name).join(", ");

  const data = await callGemini(
    {
      contents: [
        {
          parts: [
            {
              text: `Transcribe this Indian farmer's voice query accurately in ${languageName(
                language
              )}. The speaker is likely asking about one of these Indian pesticides (snap phonetic pronunciations to the closest name if heard): ${chemNames}. Also preserve tank sizes (e.g. 15 litre) or symptoms (chakkar, ulti, dizzy). Return ONLY the transcript text.`,
            },
            {
              inlineData: {
                mimeType,
                data: base64Audio,
              },
            },
          ],
        },
      ],
      generationConfig: { temperature: 0 },
    },
    apiKey
  );
  return (data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "").trim();
}

/**
 * Extracts pesticide chemical/brand name from a bottle label photo using Gemini Vision.
 */
export async function scanBottleLabelWithGemini(
  base64Image: string,
  mimeType: string,
  overrideKey?: string | null
): Promise<{
  chemicalName: string | null;
  brandName: string | null;
  detectedText: string;
}> {
  const apiKey = resolveGeminiKey(overrideKey);
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY not configured");
  }

  const data = await callGemini(
    {
      contents: [
        {
          parts: [
            {
              text: `Read this pesticide bottle label image. Return JSON ONLY:
{
  "chemicalName": string | null,
  "brandName": string | null,
  "detectedText": string
}`,
            },
            {
              inlineData: {
                mimeType,
                data: base64Image,
              },
            },
          ],
        },
      ],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.1,
      },
    },
    apiKey
  );
  const rawText: string = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
  return JSON.parse(rawText);
}
