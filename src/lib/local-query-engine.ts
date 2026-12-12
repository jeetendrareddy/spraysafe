import { detectEmergency } from "./emergency-detector";
import { checkTankMixCompatibility } from "./mix-checker";
import {
  findAllPesticides,
  findPesticide,
  findPesticideByName,
  isFollowUpQuery,
} from "./pesticide-matcher";
import {
  buildDisambiguationResponse,
  buildEmergencyResponse,
  buildNotFoundResponse,
  buildTankMixResponse,
  buildTemplateResponse,
  detectIntent,
} from "./response-builder";
import { calculateTankDosage } from "./tank-calculator";
import type { QueryResult, SupportedLanguage } from "./types";

/**
 * Shared deterministic local query pipeline used by both `/api/process-query`
 * (zero-key & AI fallback) and the browser offline fallback.
 */
export function runLocalQueryEngine(
  transcript: string,
  language: SupportedLanguage = "en-IN",
  lastPesticideName?: string | null
): QueryResult {
  const emergency = detectEmergency(transcript);
  const allMatched = findAllPesticides(transcript);
  const matchResult = findPesticide(transcript);

  const primaryMatched = allMatched[0] ?? matchResult.match ?? null;
  const canInheritFollowUp =
    !primaryMatched &&
    Boolean(lastPesticideName) &&
    isFollowUpQuery(transcript);

  const contextPesticide =
    primaryMatched ??
    (canInheritFollowUp && lastPesticideName
      ? findPesticideByName(lastPesticideName)
      : null);

  if (emergency.isEmergency) {
    return {
      found: Boolean(contextPesticide),
      pesticide: contextPesticide,
      alternatives: [],
      intent: "first_aid",
      isEmergency: true,
      emergencySymptoms: emergency.detectedSymptoms,
      tank: { tankLitres: 15, isCustomTank: false, scaledDilution: "" },
      tankMix: null,
      responseText: buildEmergencyResponse(contextPesticide, language),
      confidence: "high",
      engineUsed: "local",
    };
  }

  if (allMatched.length >= 2) {
    const [firstChem, secondChem] = allMatched;
    const tankMix = checkTankMixCompatibility(firstChem, secondChem);
    const tank = calculateTankDosage(firstChem, transcript);
    return {
      found: true,
      pesticide: firstChem,
      alternatives: [],
      intent: "dosage",
      isEmergency: false,
      emergencySymptoms: [],
      tank,
      tankMix,
      responseText: buildTankMixResponse(tankMix, firstChem, tank, language),
      confidence: "high",
      engineUsed: "local",
    };
  }

  if (
    matchResult.confidence === "ambiguous" &&
    matchResult.alternatives.length >= 2
  ) {
    return {
      found: true,
      pesticide: null,
      alternatives: matchResult.alternatives,
      intent: "general",
      isEmergency: false,
      emergencySymptoms: [],
      tank: { tankLitres: 15, isCustomTank: false, scaledDilution: "" },
      tankMix: null,
      responseText: buildDisambiguationResponse(
        matchResult.alternatives,
        language
      ),
      confidence: "ambiguous",
      engineUsed: "local",
    };
  }

  if (contextPesticide) {
    const tank = calculateTankDosage(contextPesticide, transcript);
    const intent = detectIntent(transcript);
    return {
      found: true,
      pesticide: contextPesticide,
      alternatives: [],
      intent,
      isEmergency: false,
      emergencySymptoms: [],
      tank,
      tankMix: null,
      responseText: buildTemplateResponse(
        contextPesticide,
        tank,
        language,
        intent
      ),
      confidence: primaryMatched ? matchResult.confidence : "high",
      engineUsed: "local",
    };
  }

  return {
    found: false,
    pesticide: null,
    alternatives: [],
    intent: "general",
    isEmergency: false,
    emergencySymptoms: [],
    tank: { tankLitres: 15, isCustomTank: false, scaledDilution: "" },
    tankMix: null,
    responseText: buildNotFoundResponse(language),
    confidence: "low",
    engineUsed: "local",
  };
}
