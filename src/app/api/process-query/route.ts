import { NextRequest, NextResponse } from "next/server";
import { detectEmergency } from "@/lib/emergency-detector";
import { isGeminiAvailable, processWithGemini } from "@/lib/gemini";
import { runLocalQueryEngine } from "@/lib/local-query-engine";
import { findPesticideByName, isFollowUpQuery } from "@/lib/pesticide-matcher";
import { buildEmergencyResponse } from "@/lib/response-builder";
import type { SupportedLanguage } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const transcript: string =
      typeof body?.transcript === "string" ? body.transcript : "";
    const language: SupportedLanguage = body?.language || "en-IN";
    const lastPesticideName: string | null =
      typeof body?.lastPesticideName === "string"
        ? body.lastPesticideName
        : null;

    const overrideGeminiKey = request.headers.get("x-gemini-key");

    if (!transcript.trim()) {
      return NextResponse.json({ error: "Empty transcript" }, { status: 400 });
    }

    // Always run deterministic emergency check first
    const emergency = detectEmergency(transcript);

    // Optional AI path when GEMINI_API_KEY is available (NLU only; responses remain 100% deterministic)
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
            new Set([
              ...result.emergencySymptoms,
              ...emergency.detectedSymptoms,
            ])
          );
          const canInherit =
            !result.pesticide &&
            Boolean(lastPesticideName) &&
            isFollowUpQuery(transcript);
          const chem =
            result.pesticide ??
            (canInherit && lastPesticideName
              ? findPesticideByName(lastPesticideName)
              : null);
          result.pesticide = chem;
          result.found = Boolean(chem);
          result.responseText = buildEmergencyResponse(chem, language);
        }
        return NextResponse.json(result);
      } catch (err) {
        console.warn("Gemini query failed, falling back to local matcher:", err);
      }
    }

    // Zero-key shared deterministic matching engine
    return NextResponse.json(
      runLocalQueryEngine(transcript, language, lastPesticideName)
    );
  } catch (error) {
    console.error("Process query error:", error);
    return NextResponse.json(
      { error: "Failed to process query" },
      { status: 500 }
    );
  }
}
