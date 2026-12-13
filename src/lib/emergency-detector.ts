/**
 * Detects poisoning & acute exposure symptoms across English, Hinglish,
 * Hindi/Marathi (Devanagari), Telugu, and Punjabi (Gurmukhi).
 */

const EMERGENCY_KEYWORDS: { pattern: string; label: string }[] = [
  // English
  { pattern: "dizzy", label: "dizziness" },
  { pattern: "dizziness", label: "dizziness" },
  { pattern: "vomit", label: "vomiting" },
  { pattern: "vomiting", label: "vomiting" },
  { pattern: "nausea", label: "nausea" },
  { pattern: "burning", label: "burning" },
  { pattern: "breathing", label: "breathing difficulty" },
  { pattern: "faint", label: "fainting" },
  { pattern: "unconscious", label: "unconscious" },
  { pattern: "swallowed", label: "ingestion" },
  { pattern: "swallow", label: "ingestion" },
  { pattern: "into mouth", label: "ingestion" },
  { pattern: "into my mouth", label: "ingestion" },
  { pattern: "in mouth", label: "ingestion" },
  { pattern: "in my mouth", label: "ingestion" },
  { pattern: "went in mouth", label: "ingestion" },
  { pattern: "drank", label: "ingestion" },
  { pattern: "inhaled", label: "inhalation" },
  { pattern: "breathed in", label: "inhalation" },
  { pattern: "into eyes", label: "eye exposure" },
  { pattern: "in eyes", label: "eye exposure" },
  { pattern: "in my eye", label: "eye exposure" },
  { pattern: "giddy", label: "dizziness" },
  { pattern: "head spinning", label: "dizziness" },
  { pattern: "poison", label: "poisoning" },
  { pattern: "emergency", label: "emergency" },
  { pattern: "sick", label: "feeling sick" },

  // Hinglish / Romanized Indic
  { pattern: "chakkar", label: "dizziness" },
  { pattern: "ulti", label: "vomiting" },
  { pattern: "jalan", label: "burning" },
  { pattern: "saans", label: "breathing difficulty" },
  { pattern: "sans", label: "breathing difficulty" },
  { pattern: "behosh", label: "unconscious" },
  { pattern: "kha liya", label: "ingestion" },
  { pattern: "pee liya", label: "ingestion" },
  { pattern: "pi liya", label: "ingestion" },
  { pattern: "muh mein", label: "ingestion" },
  { pattern: "mooh mein", label: "ingestion" },
  { pattern: "ankh mein", label: "eye exposure" },
  { pattern: "aankh mein", label: "eye exposure" },
  { pattern: "zeher", label: "poisoning" },
  { pattern: "zahar", label: "poisoning" },
  { pattern: "tabiyat kharab", label: "feeling sick" },
  { pattern: "ghabrahat", label: "distress" },
  { pattern: "bhoval", label: "dizziness" },
  { pattern: "malmal", label: "nausea" },

  // Hindi & Marathi Devanagari
  { pattern: "चक्कर", label: "dizziness" },
  { pattern: "उल्टी", label: "vomiting" },
  { pattern: "उलटी", label: "vomiting" },
  { pattern: "जलन", label: "burning" },
  { pattern: "जळजळ", label: "burning" },
  { pattern: "सांस", label: "breathing difficulty" },
  { pattern: "श्वास", label: "breathing difficulty" },
  { pattern: "बेहोश", label: "unconscious" },
  { pattern: "खा लिया", label: "ingestion" },
  { pattern: "पी लिया", label: "ingestion" },
  { pattern: "मुंह में", label: "ingestion" },
  { pattern: "मुँह में", label: "ingestion" },
  { pattern: "गिळले", label: "ingestion" },
  { pattern: "जहर", label: "poisoning" },
  { pattern: "ज़हर", label: "poisoning" },
  { pattern: "विष", label: "poisoning" },
  { pattern: "तबियत खराब", label: "feeling sick" },
  { pattern: "तबीयत खराब", label: "feeling sick" },
  { pattern: "भोवळ", label: "dizziness" },
  { pattern: "मळमळ", label: "nausea" },
  { pattern: "आँख में", label: "eye exposure" },
  { pattern: "आंख में", label: "eye exposure" },

  // Telugu
  { pattern: "తలతిరుగు", label: "dizziness" },
  { pattern: "తల తిరుగు", label: "dizziness" },
  { pattern: "వాంతులు", label: "vomiting" },
  { pattern: "వాంతి", label: "vomiting" },
  { pattern: "మంట", label: "burning" },
  { pattern: "శ్వాస", label: "breathing difficulty" },
  { pattern: "స్పృహ", label: "unconscious" },
  { pattern: "మింగాను", label: "ingestion" },
  { pattern: "నోట్లో", label: "ingestion" },
  { pattern: "తాగాను", label: "ingestion" },
  { pattern: "విషం", label: "poisoning" },

  // Punjabi (Gurmukhi)
  { pattern: "ਚੱਕਰ", label: "dizziness" },
  { pattern: "ਉਲਟੀ", label: "vomiting" },
  { pattern: "ਜਲਨ", label: "burning" },
  { pattern: "ਸਾਹ", label: "breathing difficulty" },
  { pattern: "ਬੇਹੋਸ਼", label: "unconscious" },
  { pattern: "ਜ਼ਹਿਰ", label: "poisoning" },
  { pattern: "ਪੀ ਲਿਆ", label: "ingestion" },
  { pattern: "ਖਾ ਲਿਆ", label: "ingestion" },
  { pattern: "ਮੂੰਹ ਵਿੱਚ", label: "ingestion" },

  // Kannada
  { pattern: "ತಲೆ ಸುತ್ತು", label: "dizziness" },
  { pattern: "ತಲೆತಿರುಗುವಿಕೆ", label: "dizziness" },
  { pattern: "ವಾಂತಿ", label: "vomiting" },
  { pattern: "ಉರಿ", label: "burning" },
  { pattern: "ಉಸಿರಾಟ", label: "breathing difficulty" },
  { pattern: "ಪ್ರಜ್ಞೆ", label: "unconscious" },
  { pattern: "ವಿಷ", label: "poisoning" },
  { pattern: "ಕುಡಿದ", label: "ingestion" },
  { pattern: "ನುಂಗಿ", label: "ingestion" },
  { pattern: "ಬಾಯಿಗೆ", label: "ingestion" },
  { pattern: "ಬಾಯಲ್ಲಿ", label: "ingestion" },
];

export function detectEmergency(transcript: string): {
  isEmergency: boolean;
  detectedSymptoms: string[];
} {
  const normalized = transcript.toLowerCase();
  const labels = new Set<string>();

  for (const item of EMERGENCY_KEYWORDS) {
    if (normalized.includes(item.pattern.toLowerCase())) {
      labels.add(item.label);
    }
  }

  return {
    isEmergency: labels.size > 0,
    detectedSymptoms: Array.from(labels),
  };
}
