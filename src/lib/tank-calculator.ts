import type { Pesticide, TankCalculation } from "./types";
import { transliterateToPhonetic } from "./transliterate";

const DEFAULT_TANK_LITRES = 15;

/**
 * Extracts a spoken tank volume in litres from English or Indic transcripts.
 * Examples: "15 litre", "30 L tank", "20 लीटर", "100 liter", "200 లీటర్ల"
 */
export function extractTankVolume(transcript: string): {
  tankLitres: number;
  isCustomTank: boolean;
} {
  // Convert Indic digits to ASCII digits first
  const asciiDigits = transcript
    .replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x0966))
    .replace(/[౦-౯]/g, (d) => String(d.charCodeAt(0) - 0x0c66))
    .replace(/[੦-੯]/g, (d) => String(d.charCodeAt(0) - 0x0a66));

  const patterns = [
    /(\d+(?:\.\d+)?)\s*(?:litres?|liters?|ltrs?|l\b|लीटर|लिटर|ली|లీటర్లు|లీటర్ల|లీటర్|ਲੀਟਰ)/i,
    /(\d+(?:\.\d+)?)\s*(?:tank|टंकी|टैंक|टँकी|ట్యాంక్|ਟੈਂਕ)/i,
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
 */
export function calculateTankDosage(
  pesticide: Pesticide,
  transcript: string
): TankCalculation {
  const { tankLitres, isCustomTank } = extractTankVolume(transcript);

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
