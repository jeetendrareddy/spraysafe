import pesticidesData from "@/data/pesticides.json";
import { checkTankMixCompatibility } from "./mix-checker";
import {
  findAllPesticides,
  findPesticide,
  findPesticideByName,
  isFollowUpQuery,
} from "./pesticide-matcher";
import {
  buildEmergencyResponse,
  buildNotFoundResponse,
  buildTankMixResponse,
  buildTemplateResponse,
} from "./response-builder";
import { calculateTankDosage } from "./tank-calculator";
import type {
  Pesticide,
  QueryIntent,
  QueryResult,
  SupportedLanguage,
  TankMixResult,
} from "./types";

const GEMINI_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-3.5-flash",
  "gemini-3.5-flash-lite",
];

const VALID_LANGUAGES = new Set<SupportedLanguage>([
  "en-IN",
  "hi-IN",
  "mr-IN",
  "te-IN",
  "kn-IN",
  "pa-IN",
]);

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

function resolveMatchedByName(name: unknown): Pesticide | null {
  if (typeof name !== "string" || !name.trim()) return null;
  return findPesticideByName(name) ?? findPesticide(name).match;
}

/**
 * Uses Gemini strictly for structured NLU extraction (pesticide names, follow-up flag,
 * tank litres, intent, symptoms, requested language).
 * Spoken & displayed safety text is ALWAYS built deterministically from verified pesticides.json data.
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

  const systemPrompt = `You are a structured NLU parser for an Indian pesticide safety app.
Previous pesticide in conversation: ${lastPesticideName || "none"}.

Extract structured fields ONLY and return valid JSON:
{
  "pesticide_name": string | null,
  "second_pesticide_name": string | null,
  "is_followup": boolean,
  "tank_litres": number | null,
  "intent": "dosage" | "safety_gear" | "reentry" | "phi" | "first_aid" | "general",
  "is_emergency": boolean,
  "symptoms": string[],
  "requested_language": "en-IN" | "hi-IN" | "mr-IN" | "te-IN" | "kn-IN" | "pa-IN" | null
}

Allowed pesticide_name / second_pesticide_name values (ONLY return exact names from this list, or null if not in list):
${pestListSummary}

Rules:
- Never invent a pesticide name outside the allowed list. If the user asks about an unlisted chemical (like DDT) or sends a greeting/random text, set pesticide_name = null and is_followup = false.
- Set is_followup = true ONLY when the user asks a follow-up attribute (tank size, PPE, harvest/PHI, re-entry, antidote, symptoms) for the previous pesticide without naming any other chemical.
- If two distinct pesticides are mentioned (e.g. tank mixing), populate both pesticide_name and second_pesticide_name.
- Extract tank_litres as a number if a tank/water volume in litres is mentioned (e.g. "tees litre" -> 30).
- If poisoning symptoms are mentioned (chakkar, dizziness, ulti, vomiting, burning, breathing trouble, swallowed), set is_emergency = true.
- If the user asks to speak in another supported language, set requested_language accordingly; otherwise null.`;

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
  const rawText: string = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
  const parsed = JSON.parse(rawText);

  const requestedLang: SupportedLanguage =
    typeof parsed.requested_language === "string" &&
    VALID_LANGUAGES.has(parsed.requested_language as SupportedLanguage)
      ? (parsed.requested_language as SupportedLanguage)
      : language;

  const localHits = findAllPesticides(transcript);
  const geminiFirst = resolveMatchedByName(parsed.pesticide_name);
  const geminiSecond = resolveMatchedByName(parsed.second_pesticide_name);

  const firstChem = geminiFirst ?? localHits[0] ?? null;
  let secondChem =
    geminiSecond && firstChem && geminiSecond.id !== firstChem.id
      ? geminiSecond
      : localHits.find((p) => firstChem && p.id !== firstChem.id) ?? null;

  if (!firstChem && localHits.length >= 2) {
    secondChem = localHits[1];
  }

  const explicitUnknownChemical = /\b(?:what|how)\s+about\s+[a-z0-9-]{2,}/i.test(
    transcript
  );
  const allowFollowUp =
    !firstChem &&
    Boolean(lastPesticideName) &&
    !explicitUnknownChemical &&
    (parsed.is_followup === true || isFollowUpQuery(transcript));

  const matched =
    firstChem ??
    (allowFollowUp && lastPesticideName
      ? findPesticideByName(lastPesticideName)
      : null);

  const overrideLitres =
    typeof parsed.tank_litres === "number" &&
    !Number.isNaN(parsed.tank_litres) &&
    parsed.tank_litres > 0 &&
    parsed.tank_litres <= 2000
      ? parsed.tank_litres
      : null;

  const tank = matched
    ? calculateTankDosage(matched, transcript, overrideLitres)
    : { tankLitres: 15, isCustomTank: false, scaledDilution: "" };

  const intent: QueryIntent = parsed.intent || "general";
  const isEmergency = Boolean(parsed.is_emergency);
  const symptoms: string[] = Array.isArray(parsed.symptoms)
    ? parsed.symptoms
    : [];

  let tankMix: TankMixResult | null = null;
  if (matched && secondChem && matched.id !== secondChem.id) {
    tankMix = checkTankMixCompatibility(matched, secondChem);
  }

  let responseText: string;
  if (isEmergency) {
    responseText = buildEmergencyResponse(matched, requestedLang);
  } else if (tankMix && matched) {
    responseText = buildTankMixResponse(tankMix, matched, tank, requestedLang);
  } else if (matched) {
    responseText = buildTemplateResponse(matched, tank, requestedLang, intent);
  } else {
    responseText = buildNotFoundResponse(requestedLang);
  }

  return {
    found: !!matched,
    pesticide: matched,
    alternatives: [],
    intent,
    isEmergency,
    emergencySymptoms: symptoms,
    tank,
    tankMix,
    responseText,
    confidence: matched ? "high" : "low",
    engineUsed: "gemini",
  };
}

/**
 * Transcribes 16kHz WAV or WebM audio via Gemini Flash multimodal input.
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
