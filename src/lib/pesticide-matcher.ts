import pesticidesData from "@/data/pesticides.json";
import type { Pesticide } from "./types";
import { normalizePhoneticAscii, transliterateToPhonetic } from "./transliterate";

const pesticides: Pesticide[] = pesticidesData.pesticides as Pesticide[];

export interface MatchResult {
  match: Pesticide | null;
  confidence: "high" | "low" | "ambiguous";
  alternatives: Pesticide[];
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

/**
 * Matches a spoken transcript (English, Hinglish, Hindi, Marathi, Telugu, or Punjabi)
 * against the 50-pesticide database without requiring any API keys.
 */
export function findPesticide(transcript: string): MatchResult {
  const rawLower = transcript.toLowerCase().trim();
  const phoneticTranscript = transliterateToPhonetic(transcript);
  const compactTranscript = phoneticTranscript.replace(/\s+/g, "");

  if (!rawLower) {
    return { match: null, confidence: "low", alternatives: [] };
  }

  // 1. Exact substring match against official name or any native/English alias
  for (const p of pesticides) {
    const names = [p.name, ...p.aliases];
    for (const candidate of names) {
      const cLower = candidate.toLowerCase().trim();
      if (cLower.length >= 3 && rawLower.includes(cLower)) {
        return { match: p, confidence: "high", alternatives: [] };
      }
    }
  }

  // 2. Phonetic transliterated substring match (catches Indic spelling variations)
  for (const p of pesticides) {
    const names = [p.name, ...p.aliases];
    for (const candidate of names) {
      const cPhonetic = transliterateToPhonetic(candidate);
      const cCompact = cPhonetic.replace(/\s+/g, "");
      if (
        cPhonetic.length >= 4 &&
        (phoneticTranscript.includes(cPhonetic) ||
          compactTranscript.includes(cCompact))
      ) {
        return { match: p, confidence: "high", alternatives: [] };
      }
    }
  }

  // 3. Fuzzy Levenshtein matching across 1-word, 2-word, and 3-word probes
  const tokens = phoneticTranscript.split(/\s+/).filter((t) => t.length >= 2);
  const probes = [...tokens.filter((t) => t.length >= 3)];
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
      .filter((t) => t.length >= 4);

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

    if (bestRatio <= 0.38 && bestDist <= 4) {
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
