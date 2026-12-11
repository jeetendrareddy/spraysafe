import pesticidesData from "@/data/pesticides.json";
import type { Pesticide, SupportedLanguage } from "./types";

export function resolveWisprKey(overrideKey?: string | null): string | null {
  const candidate = overrideKey?.trim() || process.env.WISPR_API_KEY?.trim();
  if (!candidate || candidate === "your_wispr_api_key_here") return null;
  return candidate;
}

export function isWisprAvailable(overrideKey?: string | null): boolean {
  return resolveWisprKey(overrideKey) !== null;
}

function toIso639(lang: SupportedLanguage): string[] {
  switch (lang) {
    case "hi-IN":
      return ["hi", "en"];
    case "mr-IN":
      return ["mr", "en"];
    case "te-IN":
      return ["te", "en"];
    case "pa-IN":
      return ["pa", "en"];
    case "kn-IN":
      return ["kn", "en"];
    default:
      return ["en"];
  }
}

/**
 * Calls Wispr Flow REST API with domain-specific dictionary_context
 * preloaded with 50 Indian pesticide names and common farmer slang.
 */
export async function transcribeWithWispr(
  base64WavAudio: string,
  language: SupportedLanguage,
  overrideKey?: string | null
): Promise<string> {
  const apiKey = resolveWisprKey(overrideKey);
  if (!apiKey) {
    throw new Error("WISPR_API_KEY not configured");
  }

  const pesticides = pesticidesData.pesticides as Pesticide[];
  const dictionaryContext = Array.from(
    new Set([
      ...pesticides.map((p) => p.name),
      "lal dawai",
      "peeli dawai",
      "neeli dawai",
      "kharpatwar",
      "chakkar",
      "ulti",
      "Atropine Sulphate",
    ])
  ).slice(0, 60);

  const res = await fetch("https://api.wisprflow.ai/api", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      audio: base64WavAudio,
      language: toIso639(language),
      context: {
        app: {
          name: "SpraySafe",
          type: "ai",
        },
        dictionary_context: dictionaryContext,
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`Wispr Flow HTTP ${res.status}`);
  }

  const data = await res.json();
  return (data?.text ?? data?.transcript ?? "").trim();
}
