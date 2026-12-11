/**
 * Lightweight phonetic transliterator for Devanagari (Hindi/Marathi),
 * Telugu, and Gurmukhi (Punjabi) scripts into normalized ASCII tokens.
 * Enables zero-API-key local matching when browser STT outputs Indic script.
 */

const DEVANAGARI_MAP: Record<string, string> = {
  "अ": "a", "आ": "aa", "इ": "i", "ई": "ee", "उ": "u", "ऊ": "oo", "ऋ": "ri",
  "ए": "e", "ऐ": "ai", "ओ": "o", "औ": "au", "ऑ": "o", "ऍ": "e",
  "ा": "a", "ि": "i", "ी": "ee", "ु": "u", "ू": "oo", "ृ": "ri",
  "े": "e", "ै": "ai", "ो": "o", "ौ": "au", "ॉ": "o", "ॅ": "e",
  "ं": "n", "ँ": "n", "ः": "h", "्": "",
  "क": "k", "ख": "kh", "ग": "g", "घ": "gh", "ङ": "n",
  "च": "ch", "छ": "chh", "ज": "j", "झ": "jh", "ञ": "n",
  "ट": "t", "ठ": "th", "ड": "d", "ढ": "dh", "ण": "n",
  "त": "t", "थ": "th", "द": "d", "ध": "dh", "न": "n",
  "प": "p", "फ": "f", "ब": "b", "भ": "bh", "म": "m",
  "य": "y", "र": "r", "ल": "l", "व": "v", "श": "sh",
  "ष": "sh", "स": "s", "ह": "h", "ळ": "l",
  "क़": "k", "ख़": "kh", "ग़": "g", "ज़": "z", "ड़": "r", "ढ़": "rh", "फ़": "f",
  "०": "0", "१": "1", "२": "2", "३": "3", "४": "4",
  "५": "5", "६": "6", "७": "7", "८": "8", "९": "9",
};

const TELUGU_MAP: Record<string, string> = {
  "అ": "a", "ఆ": "aa", "ఇ": "i", "ఈ": "ee", "ఉ": "u", "ఊ": "oo", "ఋ": "ri",
  "ఎ": "e", "ఏ": "e", "ఐ": "ai", "ఒ": "o", "ఓ": "o", "ఔ": "au",
  "ా": "a", "ి": "i", "ీ": "ee", "ు": "u", "ూ": "oo", "ృ": "ri",
  "ె": "e", "ే": "e", "ై": "ai", "ొ": "o", "ో": "o", "ౌ": "au",
  "ం": "m", "ః": "h", "్": "",
  "క": "k", "ఖ": "kh", "గ": "g", "ఘ": "gh",
  "చ": "ch", "ఛ": "chh", "జ": "j", "ఝ": "jh",
  "ట": "t", "ఠ": "th", "డ": "d", "ఢ": "dh", "ణ": "n",
  "త": "t", "థ": "th", "ద": "d", "ధ": "dh", "న": "n",
  "ప": "p", "ఫ": "f", "బ": "b", "భ": "bh", "మ": "m",
  "య": "y", "ర": "r", "ల": "l", "వ": "v", "శ": "sh",
  "ష": "sh", "స": "s", "హ": "h", "ళ": "l",
  "౦": "0", "౧": "1", "౨": "2", "౩": "3", "౪": "4",
  "౫": "5", "౬": "6", "౭": "7", "౮": "8", "౯": "9",
};

const GURMUKHI_MAP: Record<string, string> = {
  "ਅ": "a", "ਆ": "aa", "ਇ": "i", "ਈ": "ee", "ਉ": "u", "ਊ": "oo",
  "ਏ": "e", "ਐ": "ai", "ਓ": "o", "ਔ": "au",
  "ਾ": "a", "ਿ": "i", "ੀ": "ee", "ੁ": "u", "ੂ": "oo",
  "ੇ": "e", "ੈ": "ai", "ੋ": "o", "ੌ": "au",
  "ਂ": "n", "ੰ": "n", "੍": "", "ੱ": "",
  "ਕ": "k", "ਖ": "kh", "ਗ": "g", "ਘ": "gh",
  "ਚ": "ch", "ਛ": "chh", "ਜ": "j", "ਝ": "jh",
  "ਟ": "t", "ਠ": "th", "ਡ": "d", "ਢ": "dh", "ਣ": "n",
  "ਤ": "t", "ਥ": "th", "ਦ": "d", "ਧ": "dh", "ਨ": "n",
  "ਪ": "p", "ਫ": "f", "ਬ": "b", "ਭ": "bh", "ਮ": "m",
  "ਯ": "y", "ਰ": "r", "ਲ": "l", "ਵ": "v", "ਸ਼": "sh",
  "ਸ": "s", "ਹ": "h", "ਫ਼": "f", "ਜ਼": "z", "ਖ਼": "kh", "ਗ਼": "g",
  "੦": "0", "੧": "1", "੨": "2", "੩": "3", "੪": "4",
  "੫": "5", "੬": "6", "੭": "7", "੮": "8", "੯": "9",
};

const KANNADA_MAP: Record<string, string> = {
  "ಅ": "a", "ಆ": "aa", "ಇ": "i", "ಈ": "ee", "ಉ": "u", "ಊ": "oo", "ಋ": "ri",
  "ಎ": "e", "ಏ": "e", "ಐ": "ai", "ಒ": "o", "ಓ": "o", "ಔ": "au",
  "ಾ": "a", "ಿ": "i", "ೀ": "ee", "ು": "u", "ೂ": "oo", "ೃ": "ri",
  "ೆ": "e", "ೇ": "e", "ೈ": "ai", "ೊ": "o", "ೋ": "o", "ೌ": "au",
  "ಂ": "m", "ಃ": "h", "್": "",
  "ಕ": "k", "ಖ": "kh", "ಗ": "g", "ಘ": "gh", "ಙ": "n",
  "ಚ": "ch", "ಛ": "chh", "ಜ": "j", "ಝ": "jh", "ಞ": "n",
  "ಟ": "t", "ಠ": "th", "ಡ": "d", "ಢ": "dh", "ಣ": "n",
  "ತ": "t", "ಥ": "th", "ದ": "d", "ಧ": "dh", "ನ": "n",
  "ಪ": "p", "ಫ": "f", "ಬ": "b", "ಭ": "bh", "ಮ": "m",
  "ಯ": "y", "ರ": "r", "ಲ": "l", "ವ": "v", "ಶ": "sh",
  "ಷ": "sh", "ಸ": "s", "ಹ": "h", "ಳ": "l",
  "೦": "0", "೧": "1", "೨": "2", "೩": "3", "೪": "4",
  "೫": "5", "೬": "6", "೭": "7", "೮": "8", "೯": "9",
};

const COMBINED_MAP: Record<string, string> = {
  ...DEVANAGARI_MAP,
  ...TELUGU_MAP,
  ...GURMUKHI_MAP,
  ...KANNADA_MAP,
};

function isIndicConsonant(ch: string): boolean {
  const code = ch.charCodeAt(0);
  // Devanagari consonants: 0x0915..0x0939
  if (code >= 0x0915 && code <= 0x0939) return true;
  // Telugu consonants: 0x0C15..0x0C39
  if (code >= 0x0c15 && code <= 0x0c39) return true;
  // Gurmukhi consonants: 0x0A15..0x0A39
  if (code >= 0x0a15 && code <= 0x0a39) return true;
  // Kannada consonants: 0x0C95..0x0CB9
  if (code >= 0x0c95 && code <= 0x0cb9) return true;
  return false;
}

function isIndicMatraOrVirama(ch: string): boolean {
  const code = ch.charCodeAt(0);
  return (
    (code >= 0x093e && code <= 0x094d) ||
    (code >= 0x0c3e && code <= 0x0c4d) ||
    (code >= 0x0a3e && code <= 0x0a4d) ||
    (code >= 0x0cbe && code <= 0x0ccd)
  );
}

/**
 * Converts Indic text (or mixed Indic + Latin) into a phonetic ASCII string.
 */
export function transliterateToPhonetic(input: string): string {
  let out = "";
  const chars = Array.from(input);

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const next = chars[i + 1];

    // Handle nukta pairs in Devanagari/Gurmukhi if present
    if (next === "़" && COMBINED_MAP[ch + next]) {
      out += COMBINED_MAP[ch + next];
      i++;
      const afterNukta = chars[i + 1];
      if (!afterNukta || (!isIndicMatraOrVirama(afterNukta) && afterNukta !== " ")) {
        out += "a";
      }
      continue;
    }

    if (COMBINED_MAP[ch] !== undefined) {
      out += COMBINED_MAP[ch];
      if (
        isIndicConsonant(ch) &&
        next &&
        !isIndicMatraOrVirama(next) &&
        next !== " " &&
        next !== "\n"
      ) {
        out += "a";
      }
    } else {
      out += ch;
    }
  }

  return normalizePhoneticAscii(out);
}

/**
 * Normalizes phonetic variations between English chemical spelling and
 * Indic transliterations (e.g. "ph" -> "f", "c" -> "k", "ee" -> "i").
 */
export function normalizePhoneticAscii(text: string): string {
  return text
    .toLowerCase()
    .replace(/ph/g, "f")
    .replace(/v/g, "w")
    .replace(/c(?=[aouklrt])/g, "k")
    .replace(/c(?=[ei])/g, "s")
    .replace(/q/g, "k")
    .replace(/z/g, "j")
    .replace(/ee/g, "i")
    .replace(/oo/g, "u")
    .replace(/aa/g, "a")
    .replace(/([a-z])\1+/g, "$1")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
