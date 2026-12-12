import pesticidesData from "@/data/pesticides.json";
import type { Pesticide } from "./types";
import { normalizePhoneticAscii, transliterateToPhonetic } from "./transliterate";

const pesticides: Pesticide[] = pesticidesData.pesticides as Pesticide[];

export interface MatchResult {
  match: Pesticide | null;
  confidence: "high" | "low" | "ambiguous";
  alternatives: Pesticide[];
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function isPureLatin(str: string): boolean {
  return /^[a-z0-9\s.,+\-/]+$/i.test(str);
}

function matchBoundary(haystack: string, needle: string): { matched: boolean; start: number; end: number } {
  if (isPureLatin(needle)) {
    const escaped = escapeRegex(needle);
    const regex = new RegExp(`(?<![a-z0-9])${escaped}(?![a-z0-9])`, "i");
    const m = regex.exec(haystack);
    if (m) {
      return { matched: true, start: m.index, end: m.index + m[0].length };
    }
    return { matched: false, start: -1, end: -1 };
  }
  const idx = haystack.indexOf(needle);
  if (idx !== -1) {
    return { matched: true, start: idx, end: idx + needle.length };
  }
  return { matched: false, start: -1, end: -1 };
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    Array(n + 1).fill(0)
  );
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }
  return dp[m][n];
}

interface CandidateHit {
  pesticide: Pesticide;
  aliasLength: number;
  start: number;
  end: number;
  layer: "raw" | "phonetic";
}

function collectExactAndPhoneticHits(transcript: string): CandidateHit[] {
  const rawLower = transcript.toLowerCase().trim();
  const phoneticTranscript = transliterateToPhonetic(transcript);
  const compactTranscript = phoneticTranscript.replace(/\s+/g, "");
  const hits: CandidateHit[] = [];

  // 1. Raw substring / word-boundary matches across all 50 pesticides
  for (const p of pesticides) {
    const names = [p.name, ...p.aliases];
    for (const candidate of names) {
      const cLower = candidate.toLowerCase().trim();
      if (cLower.length < 3) continue;
      const res = matchBoundary(rawLower, cLower);
      if (res.matched) {
        hits.push({
          pesticide: p,
          aliasLength: cLower.length,
          start: res.start,
          end: res.end,
          layer: "raw",
        });
      }
    }
  }

  // 2. Phonetic transliterated matches across all 50 pesticides
  for (const p of pesticides) {
    const names = [p.name, ...p.aliases];
    for (const candidate of names) {
      const cPhonetic = transliterateToPhonetic(candidate).trim();
      const cCompact = cPhonetic.replace(/\s+/g, "");
      if (cPhonetic.length < 4) continue;

      if (isPureLatin(candidate)) {
        const res = matchBoundary(phoneticTranscript, cPhonetic);
        if (res.matched) {
          hits.push({
            pesticide: p,
            aliasLength: cPhonetic.length,
            start: res.start,
            end: res.end,
            layer: "phonetic",
          });
        }
      } else if (
        phoneticTranscript.includes(cPhonetic) ||
        compactTranscript.includes(cCompact)
      ) {
        const idx = phoneticTranscript.indexOf(cPhonetic);
        hits.push({
          pesticide: p,
          aliasLength: cPhonetic.length,
          start: idx >= 0 ? idx : 0,
          end: idx >= 0 ? idx + cPhonetic.length : cPhonetic.length,
          layer: "phonetic",
        });
      }
    }
  }

  // Sort by longest matching alias first, preferring raw exact matches on tie
  hits.sort(
    (a, b) =>
      b.aliasLength - a.aliasLength ||
      (a.layer === b.layer ? 0 : a.layer === "raw" ? -1 : 1)
  );

  return hits;
}

/**
 * Returns up to 2 distinct pesticides matched in the transcript, sorted by longest match first
 * while avoiding compound-alias self-shadowing (e.g. "Metalaxyl + Mancozeb" won't also yield "Mancozeb").
 */
export function findAllPesticides(transcript: string): Pesticide[] {
  const hits = collectExactAndPhoneticHits(transcript);
  if (hits.length === 0) {
    const single = findPesticide(transcript);
    return single.match ? [single.match] : [];
  }

  const selected: Pesticide[] = [];
  const rawSpans: { start: number; end: number }[] = [];

  for (const hit of hits) {
    if (selected.some((p) => p.id === hit.pesticide.id)) continue;

    // Skip if this hit is shadowed inside an already-selected longer raw span (e.g. "Mancozeb" inside "Metalaxyl + Mancozeb")
    if (hit.layer === "raw") {
      const overlapsLonger = rawSpans.some(
        (s) => hit.start >= s.start && hit.end <= s.end
      );
      if (overlapsLonger) continue;
      rawSpans.push({ start: hit.start, end: hit.end });
    } else if (selected.length > 0) {
      const overlapsName = selected.some((p) =>
        p.name.toLowerCase().includes(hit.pesticide.name.toLowerCase())
      );
      if (overlapsName) continue;
    }

    selected.push(hit.pesticide);
    if (selected.length >= 2) break;
  }

  return selected;
}

/**
 * Matches a spoken transcript (English, Hinglish, Hindi, Marathi, Telugu, Kannada, or Punjabi)
 * against the 50-pesticide database without requiring any API keys.
 */
export function findPesticide(transcript: string): MatchResult {
  const rawLower = transcript.toLowerCase().trim();
  const phoneticTranscript = transliterateToPhonetic(transcript);

  if (!rawLower) {
    return { match: null, confidence: "low", alternatives: [] };
  }

  const hits = collectExactAndPhoneticHits(transcript);
  if (hits.length > 0) {
    return { match: hits[0].pesticide, confidence: "high", alternatives: [] };
  }

  // 3. Fuzzy Levenshtein matching across 1-word, 2-word, and 3-word probes
  const tokens = phoneticTranscript.split(/\s+/).filter((t) => t.length >= 2);
  const probes = [...tokens.filter((t) => t.length >= 5)];
  for (let i = 0; i < tokens.length - 1; i++) {
    probes.push(tokens[i] + tokens[i + 1]);
  }
  for (let i = 0; i < tokens.length - 2; i++) {
    probes.push(tokens[i] + tokens[i + 1] + tokens[i + 2]);
  }

  const scored: { pesticide: Pesticide; ratio: number; distance: number }[] = [];

  for (const p of pesticides) {
    const targets = [p.name, ...p.aliases]
      .map((a) => normalizePhoneticAscii(transliterateToPhonetic(a)).replace(/\s+/g, ""))
      .filter((t) => t.length >= 5);

    let bestRatio = Infinity;
    let bestDist = Infinity;

    for (const target of targets) {
      for (const probe of probes) {
        // Prefix stem match for long chemical names (e.g. "monokroto" -> "monokrotofos")
        if (probe.length >= 6 && target.startsWith(probe)) {
          bestRatio = Math.min(bestRatio, 0.12);
          bestDist = Math.min(bestDist, 1);
          continue;
        }
        if (Math.abs(probe.length - target.length) > 5) continue;
        const dist = levenshtein(probe, target);
        const ratio = dist / Math.max(target.length, probe.length);
        if (ratio < bestRatio) {
          bestRatio = ratio;
          bestDist = dist;
        }
      }
    }

    if (bestRatio <= 0.3 && bestDist <= 3) {
      scored.push({ pesticide: p, ratio: bestRatio, distance: bestDist });
    }
  }

  if (scored.length === 0) {
    return { match: null, confidence: "low", alternatives: [] };
  }

  scored.sort((a, b) => a.ratio - b.ratio || a.distance - b.distance);

  if (
    scored.length >= 2 &&
    scored[1].pesticide.id !== scored[0].pesticide.id &&
    Math.abs(scored[1].ratio - scored[0].ratio) <= 0.08
  ) {
    return {
      match: scored[0].pesticide,
      confidence: "ambiguous",
      alternatives: [scored[0].pesticide, scored[1].pesticide],
    };
  }

  return {
    match: scored[0].pesticide,
    confidence: scored[0].ratio <= 0.16 ? "high" : "low",
    alternatives: [],
  };
}

/**
 * Returns true ONLY when the transcript explicitly asks a follow-up attribute
 * (tank/litre, PPE/gloves, harvest/PHI, re-entry/hours, antidote/first aid, or emergency)
 * AND does not appear to name a different unrecognized chemical.
 */
export function isFollowUpQuery(transcript: string): boolean {
  const trimmed = transcript.trim();
  if (!trimmed) return false;

  // Reject queries naming an unrecognized subject after of/for/about/on/with (e.g. "dosage of DDT?", "What about DDT?")
  if (
    /\b(?:of|for|about|on|with)\s+(?!this\b|it\b|that\b|the\b|a\b|an\b|my\b|our\b|spray\b|spraying\b|field\b|crop\b|crops\b|harvest\b|re-?entry\b|tank\b|\d+\b|ten\b|fifteen\b|twenty\b|thirty\b|fifty\b|hundred\b)[a-z][a-z0-9-]{2,}/i.test(
      trimmed
    )
  ) {
    return false;
  }

  // Reject queries starting with "how much <unknown_word>" (e.g. "How much Urea for a 15L tank?")
  if (
    /^how\s+much\s+(?!is\b|for\b|in\b|to\b|do\b|should\b|water\b|tank\b|ml\b|time\b|wait\b|dose\b|dosage\b|can\b|does\b|it\b|this\b|that\b)[a-z][a-z0-9-]{2,}/i.test(
      trimmed
    )
  ) {
    return false;
  }

  const lower = trimmed.toLowerCase();
  const hasFollowUpAttribute =
    /(?:tank|litre|liter|ltr|\d+\s*l\b|dose|dosage|kitna|daal|dal|mix|ಪ್ರಮಾಣ|ಎಷ್ಟು|ಟ್ಯಾಂಕ್|ಲೀಟರ್|लीटर|टंकी|टैंक|లీటర్|ట్యాంక్|ਲੀਟਰ|ਟੈਂਕ|ppe|glove|mask|boot|goggle|apron|wear|pehen|pehn|gear|kapd|सुरक्षा|हातमोजे|ಕೈಗವಸು|ಮಾಸ್ಕ್|మాస్క్|ਦਸਤਾਨੇ|harvest|phi|katai|kaat|कटाई|कापणी|కోత|ਕਟਾਈ|ಕೊಯ್ಲು|re-?entry|reentry|enter|ghante|hours|वापस|प्रवेश|ಗಂಟೆ|ಹೊಲ|పొలంలోకి|ਖੇਤ|antidote|first\s*aid|swallow|drank|poison|vomit|dizzy|chakkar|ulti|जहर|उल्टी|चक्कर|ವಾಂತಿ|ತಲೆ|విషం)/i.test(
      lower
    );

  return hasFollowUpAttribute;
}

export function getAllPesticides(): Pesticide[] {
  return pesticides;
}

export function findPesticideById(id: number): Pesticide | null {
  return pesticides.find((p) => p.id === id) ?? null;
}

export function findPesticideByName(name: string): Pesticide | null {
  const lower = name.toLowerCase().trim();
  return (
    pesticides.find((p) => p.name.toLowerCase() === lower) ??
    pesticides.find((p) =>
      p.aliases.some((a) => a.toLowerCase() === lower)
    ) ??
    null
  );
}
