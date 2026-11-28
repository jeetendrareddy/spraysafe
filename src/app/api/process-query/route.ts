import { NextRequest, NextResponse } from "next/server";
import { detectEmergency } from "@/lib/emergency-detector";
import { isGeminiAvailable, processWithGemini } from "@/lib/gemini";
import { findPesticide, findPesticideByName } from "@/lib/pesticide-matcher";
import {
  buildDisambiguationResponse,
  buildEmergencyResponse,
  buildNotFoundResponse,
  buildTemplateResponse,
  detectIntent,
} from "@/lib/response-builder";
import { calculateTankDosage } from "@/lib/tank-calculator";
import type { QueryResult, SupportedLanguage } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const transcript: string = typeof body?.transcript === "string" ? body.transcript : "";
    const language: SupportedLanguage = body?.language || "en-IN";
    const lastPesticideName: string | null =
      typeof body?.lastPesticideName === "string" ? body.lastPesticideName : null;

    const overrideGeminiKey = request.headers.get("x-gemini-key");

    if (!transcript.trim()) {
      return NextResponse.json({ error: "Empty transcript" }, { status: 400 });
    }

    // Always run deterministic emergency check first
    const emergency = detectEmergency(transcript);

    // Optional AI path when GEMINI_API_KEY is available
    if (isGeminiAvailable(overrideGeminiKey)) {
      try {
        const result = await processWithGemini(
          transcript,
          language,
          lastPesticideName,
          overrideGeminiKey
        );
        if (emergency.isEmergency) {
          result.isEmergency = true;
          result.emergencySymptoms = Array.from(
            new Set([...result.emergencySymptoms, ...emergency.detectedSymptoms])
          );
          const chem =
            result.pesticide ??
            (lastPesticideName ? findPesticideByName(lastPesticideName) : null);
          result.pesticide = chem;
          result.responseText = buildEmergencyResponse(chem, language);
        }
        return NextResponse.json(result);
      } catch (err) {
        console.warn("Gemini query failed, falling back to local matcher:", err);
      }
    }

    // Zero-key local matching engine
    const matchResult = findPesticide(transcript);
    const contextPesticide =
      matchResult.match ??
      (lastPesticideName ? findPesticideByName(lastPesticideName) : null);

    if (emergency.isEmergency) {
      const result: QueryResult = {
        found: Boolean(contextPesticide),
        pesticide: contextPesticide,
        alternatives: [],
        intent: "first_aid",
        isEmergency: true,
        emergencySymptoms: emergency.detectedSymptoms,
        tank: { tankLitres: 15, isCustomTank: false, scaledDilution: "" },
        responseText: buildEmergencyResponse(contextPesticide, language),
        confidence: "high",
        engineUsed: "local",
      };
      return NextResponse.json(result);
    }

    if (
      matchResult.confidence === "ambiguous" &&
      matchResult.alternatives.length >= 2
    ) {
      const result: QueryResult = {
        found: true,
        pesticide: null,
        alternatives: matchResult.alternatives,
        intent: "general",
        isEmergency: false,
        emergencySymptoms: [],
        tank: { tankLitres: 15, isCustomTank: false, scaledDilution: "" },
        responseText: buildDisambiguationResponse(
          matchResult.alternatives,
          language
        ),
        confidence: "ambiguous",
        engineUsed: "local",
      };
      return NextResponse.json(result);
    }

    if (contextPesticide) {
      const tank = calculateTankDosage(contextPesticide, transcript);
      const intent = detectIntent(transcript);
      const result: QueryResult = {
        found: true,
        pesticide: contextPesticide,
        alternatives: [],
        intent,
        isEmergency: false,
        emergencySymptoms: [],
        tank,
        responseText: buildTemplateResponse(contextPesticide, tank, language),
        confidence: matchResult.match ? matchResult.confidence : "high",
        engineUsed: "local",
      };
      return NextResponse.json(result);
    }

    const notFoundResult: QueryResult = {
      found: false,
      pesticide: null,
      alternatives: [],
      intent: "general",
      isEmergency: false,
      emergencySymptoms: [],
      tank: { tankLitres: 15, isCustomTank: false, scaledDilution: "" },
      responseText: buildNotFoundResponse(language),
      confidence: "low",
      engineUsed: "local",
    };
    return NextResponse.json(notFoundResult);
  } catch (error) {
    console.error("Process query error:", error);
    return NextResponse.json(
      { error: "Failed to process query" },
      { status: 500 }
    );
  }
}
