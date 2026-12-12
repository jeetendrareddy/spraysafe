import type { Pesticide, TankCalculation } from "./types";
import { transliterateToPhonetic } from "./transliterate";

const DEFAULT_TANK_LITRES = 15;

const SPOKEN_NUMBER_WORDS: [RegExp, string][] = [
  [/\btwo\s+hundred\b/gi, "200"],
  [/\btwenty[\s-]+five\b/gi, "25"],
  [/\bpachees\b/gi, "25"],
  [/\bhundred\b/gi, "100"],
  [/\bsau\b/gi, "100"],
  [/\bfifty\b/gi, "50"],
  [/\bpachas\b/gi, "50"],
  [/\bthirty\b/gi, "30"],
  [/\btees\b/gi, "30"],
  [/\btwenty\b/gi, "20"],
  [/\bbees\b/gi, "20"],
  [/\bfifteen\b/gi, "15"],
  [/\bpandrah\b/gi, "15"],
  [/\bten\b/gi, "10"],
  [/\bdas\b/gi, "10"],
];

function normalizeTankTranscript(transcript: string): string {
  // Convert Indic digits (Devanagari, Telugu, Kannada, Gurmukhi) to ASCII digits
  let normalized = transcript
    .replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x0966))
    .replace(/[౦-౯]/g, (d) => String(d.charCodeAt(0) - 0x0c66))
    .replace(/[೦-೯]/g, (d) => String(d.charCodeAt(0) - 0x0ce6))
    .replace(/[੦-੯]/g, (d) => String(d.charCodeAt(0) - 0x0a66));

  for (const [pattern, replacement] of SPOKEN_NUMBER_WORDS) {
    normalized = normalized.replace(pattern, replacement);
  }
  return normalized;
}

/**
 * Extracts a spoken tank volume in litres from English or Indic transcripts.
 * Examples: "15 litre", "30 L tank", "20 लीटर", "100 liter", "200 లీటర్ల", "20 ಲೀಟರ್"
 */
export function extractTankVolume(transcript: string): {
  tankLitres: number;
  isCustomTank: boolean;
} {
  const asciiDigits = normalizeTankTranscript(transcript);

  const patterns = [
    /(\d+(?:\.\d+)?)\s*(?:litres?|liters?|ltrs?|l\b|लीटर|लिटर|ली|లీటర్లు|లీటర్ల|లీటర్|ಲೀಟರು|ಲೀಟರ್|ਲੀਟਰ)/i,
    /(\d+(?:\.\d+)?)\s*(?:tank|टंकी|टैंक|टँकी|ట్యాంక్|ಟ್ಯಾಂಕ್|ਟੈਂਕ)/i,
  ];

  for (const regex of patterns) {
    const match = asciiDigits.match(regex);
    if (match) {
      const val = parseFloat(match[1]);
      if (!Number.isNaN(val) && val > 0 && val <= 2000) {
        return {
          tankLitres: val,
          isCustomTank: val !== DEFAULT_TANK_LITRES,
        };
      }
    }
  }

  // Fallback phonetic check (e.g. "30 leetar")
  const phonetic = transliterateToPhonetic(asciiDigits);
  const phoneticMatch = phonetic.match(/(\d+(?:\.\d+)?)\s*(?:litar|litre|liter|l\b|tank)/);
  if (phoneticMatch) {
    const val = parseFloat(phoneticMatch[1]);
    if (!Number.isNaN(val) && val > 0 && val <= 2000) {
      return {
        tankLitres: val,
        isCustomTank: val !== DEFAULT_TANK_LITRES,
      };
    }
  }

  return {
    tankLitres: DEFAULT_TANK_LITRES,
    isCustomTank: false,
  };
}

/**
 * Calculates scaled dosage string for the requested tank size.
 * Banned or non-sprayable chemicals (granules/baits) never scale numerically.
 */
export function calculateTankDosage(
  pesticide: Pesticide,
  transcript: string,
  overrideLitres?: number | null
): TankCalculation {
  if (pesticide.banned || pesticide.dilution_per_litre_max <= 0) {
    return {
      tankLitres: DEFAULT_TANK_LITRES,
      isCustomTank: false,
      scaledDilution: pesticide.dilution_ml_per_15L,
    };
  }

  const extracted = extractTankVolume(transcript);
  const useOverride =
    typeof overrideLitres === "number" &&
    !Number.isNaN(overrideLitres) &&
    overrideLitres > 0 &&
    overrideLitres <= 2000;

  const tankLitres = useOverride ? overrideLitres : extracted.tankLitres;
  const isCustomTank = tankLitres !== DEFAULT_TANK_LITRES;

  if (!isCustomTank) {
    return {
      tankLitres: DEFAULT_TANK_LITRES,
      isCustomTank: false,
      scaledDilution: pesticide.dilution_ml_per_15L,
    };
  }

  const minScaled = Math.round(pesticide.dilution_per_litre_min * tankLitres * 10) / 10;
  const maxScaled = Math.round(pesticide.dilution_per_litre_max * tankLitres * 10) / 10;

  const formatted =
    minScaled === maxScaled
      ? `${minScaled} ${pesticide.dilution_unit}`
      : `${minScaled}–${maxScaled} ${pesticide.dilution_unit}`;

  return {
    tankLitres,
    isCustomTank: true,
    scaledDilution: formatted,
  };
}
