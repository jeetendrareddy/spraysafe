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
 * Parses hands-free voice commands across all 6 supported languages.
 */
export function parseVoiceCommand(transcript: string): VoiceCommand | null {
  const lower = transcript.trim().toLowerCase();
  if (!lower) return null;

  // Language switch commands
  if (
    /(?:speak|talk|say|tell|reply|answer)?\s*(?:in\s+)?kannada\b|ಕನ್ನಡದಲ್ಲಿ\s*ಹೇಳಿ|ಕನ್ನಡ\s*ಹೇಳಿ|kannada\s+(?:mein|lo|alli)/i.test(
      lower
    )
  ) {
    return { type: "switch_language", language: "kn-IN" };
  }
  if (
    /(?:speak|talk|say|tell)?\s*(?:in\s+)?hindi\b|hindi\s+mein\s+bolo|हिंदी\s+में\s+बोलो|हिन्दी\s+में/i.test(
      lower
    )
  ) {
    return { type: "switch_language", language: "hi-IN" };
  }
  if (
    /(?:speak|talk|say|tell)?\s*(?:in\s+)?telugu\b|telugu\s+lo\s+cheppu|తెలుగులో\s+చెప్పు/i.test(
      lower
    )
  ) {
    return { type: "switch_language", language: "te-IN" };
  }
  if (
    /(?:speak|talk|say|tell)?\s*(?:in\s+)?marathi\b|मराठीत\s+सांगा|marathi\s+madhe/i.test(
      lower
    )
  ) {
    return { type: "switch_language", language: "mr-IN" };
  }
  if (
    /(?:speak|talk|say|tell)?\s*(?:in\s+)?punjabi\b|ਪੰਜਾਬੀ\s+ਵਿੱਚ|punjabi\s+vich/i.test(
      lower
    )
  ) {
    return { type: "switch_language", language: "pa-IN" };
  }
  if (
    /(?:speak|talk|say|tell)?\s*(?:in\s+)?english\b|english\s+(?:mein|lo|alli)/i.test(
      lower
    )
  ) {
    return { type: "switch_language", language: "en-IN" };
  }

  // Repeat command (short phrases only so we don't hijack a full question)
  if (
    /^(?:please\s+)?(?:repeat|again|say again|phir se|fir se|फिर से|दोबारा|मళ్ళీ చెప్పు|ಮತ್ತೆ ಹೇಳಿ|ਦੁਬਾਰਾ|पुन्हा सांगा)[.!?]*$/i.test(
      lower
    ) ||
    /(?:^|\s)(?:repeat|phir se|फिर से|మళ్ళీ చెప్పు|ಮತ್ತೆ ಹೇಳಿ)(?:\s|$)/i.test(
      lower
    )
  ) {
    if (lower.split(/\s+/).length <= 4) {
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
