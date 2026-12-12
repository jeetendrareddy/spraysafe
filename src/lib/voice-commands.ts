import { findAllPesticides } from "./pesticide-matcher";
import type { SupportedLanguage } from "./types";

export type VoiceCommand =
  | { type: "switch_language"; language: SupportedLanguage }
  | { type: "repeat" }
  | { type: "select_option"; index: 0 | 1 }
  | { type: "reset" };

/**
 * Auto-detects Indic script in the transcript so speaking in Kannada, Telugu,
 * Punjabi, or Hindi/Marathi via Wispr Flow switches UI + TTS automatically.
 */
export function detectScriptLanguage(
  transcript: string,
  currentLang: SupportedLanguage
): SupportedLanguage {
  if (/[\u0C80-\u0CFF]/.test(transcript)) return "kn-IN";
  if (/[\u0C00-\u0C7F]/.test(transcript)) return "te-IN";
  if (/[\u0A00-\u0A7F]/.test(transcript)) return "pa-IN";
  if (/[\u0900-\u097F]/.test(transcript)) {
    return currentLang === "mr-IN" ? "mr-IN" : "hi-IN";
  }
  return currentLang;
}

/**
 * Extracts an explicit target language request from a spoken query
 * (e.g. "in kannada", "in hindi", "हिंदी में", "ಕನ್ನಡದಲ್ಲಿ").
 */
export function extractRequestedLanguage(
  transcript: string
): SupportedLanguage | null {
  const lower = transcript.trim().toLowerCase();
  if (!lower) return null;

  if (
    /(?:^|\s)(?:in\s+)?kannada\b|ಕನ್ನಡದಲ್ಲಿ(?:\s*ಹೇಳಿ)?|ಕನ್ನಡ\s*ಹೇಳಿ|kannada\s+(?:mein|lo|alli)/i.test(
      lower
    )
  ) {
    return "kn-IN";
  }
  if (
    /(?:^|\s)(?:in\s+)?hindi\b|hindi\s+mein(?:\s+bolo)?|हिंदी\s+में(?:\s+बोलो)?|हिन्दी\s+में/i.test(
      lower
    )
  ) {
    return "hi-IN";
  }
  if (
    /(?:^|\s)(?:in\s+)?telugu\b|telugu\s+lo(?:\s+cheppu)?|తెలుగులో(?:\s+చెప్పు)?/i.test(
      lower
    )
  ) {
    return "te-IN";
  }
  if (
    /(?:^|\s)(?:in\s+)?marathi\b|मराठीत(?:\s+सांगा)?|marathi\s+madhe/i.test(
      lower
    )
  ) {
    return "mr-IN";
  }
  if (
    /(?:^|\s)(?:in\s+)?punjabi\b|ਪੰਜਾਬੀ\s+ਵਿੱਚ|punjabi\s+vich/i.test(lower)
  ) {
    return "pa-IN";
  }
  if (
    /(?:^|\s)(?:in\s+)?english\b|english\s+(?:mein|lo|alli)/i.test(lower)
  ) {
    return "en-IN";
  }

  return null;
}

/**
 * Parses standalone hands-free voice commands across all 6 supported languages.
 */
export function parseVoiceCommand(transcript: string): VoiceCommand | null {
  const lower = transcript.trim().toLowerCase();
  if (!lower) return null;

  const words = lower.split(/\s+/).filter(Boolean);
  const hasSafetyContent =
    /(?:tank|litre|liter|ltr|\d+\s*l\b|dose|dosage|ppe|glove|mask|boot|harvest|phi|re-?entry|reentry|swallow|dizzy|vomit|chakkar|ulti|poison|spray)/i.test(
      lower
    );

  // Only treat language phrase as a standalone switch_language command when short and free of chemical/safety queries
  const requestedLang = extractRequestedLanguage(lower);
  if (
    requestedLang &&
    words.length <= 4 &&
    !hasSafetyContent &&
    findAllPesticides(transcript).length === 0
  ) {
    return { type: "switch_language", language: requestedLang };
  }

  // Repeat command (short phrases only so we don't hijack a full question)
  if (
    /^(?:please\s+)?(?:repeat|again|say again|phir se|fir se|फिर से|दोबारा|మళ్ళీ చెప్పు|ಮತ್ತೆ ಹೇಳಿ|ਦੁਬਾਰਾ|पुन्हा सांगा)[.!?]*$/i.test(
      lower
    ) ||
    /(?:^|\s)(?:repeat|phir se|फिर से|మళ్ళీ చెప్పు|ಮತ್ತೆ ಹೇಳಿ)(?:\s|$)/i.test(
      lower
    )
  ) {
    if (words.length <= 4) {
      return { type: "repeat" };
    }
  }

  // Disambiguation selection
  if (
    /^(?:the\s+)?(?:first|one|1|option\s*1|pehla|पहला|पहिला|మొదటి|ಮೊದಲ|ਪਹਿਲਾ)(?:\s+one)?[.!?]*$/i.test(
      lower
    )
  ) {
    return { type: "select_option", index: 0 };
  }
  if (
    /^(?:the\s+)?(?:second|two|2|option\s*2|doosra|dusra|दूसरा|दुसरा|రెండవ|ಎರಡನೇ|ਦੂਜਾ)(?:\s+one)?[.!?]*$/i.test(
      lower
    )
  ) {
    return { type: "select_option", index: 1 };
  }

  // Reset / Home
  if (
    /^(?:new question|start over|go back|home|reset|cancel|नया सवाल|नई शुरुआत)[.!?]*$/i.test(
      lower
    )
  ) {
    return { type: "reset" };
  }

  return null;
}
