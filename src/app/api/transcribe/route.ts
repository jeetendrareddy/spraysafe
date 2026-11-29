import { NextRequest, NextResponse } from "next/server";
import { isGeminiAvailable, transcribeAudioWithGemini } from "@/lib/gemini";
import { isWisprAvailable, transcribeWithWispr } from "@/lib/wispr";
import type { SupportedLanguage } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const audioBase64: string = body?.audioBase64 || "";
    const mimeType: string = body?.mimeType || "audio/wav";
    const language: SupportedLanguage = body?.language || "en-IN";

    const overrideWisprKey = request.headers.get("x-wispr-key");
    const overrideGeminiKey = request.headers.get("x-gemini-key");

    if (!audioBase64) {
      return NextResponse.json({ error: "No audio provided" }, { status: 400 });
    }

    // 1. Sponsor engine: Wispr Flow API with 50-pesticide dictionary_context
    if (isWisprAvailable(overrideWisprKey)) {
      try {
        const text = await transcribeWithWispr(
          audioBase64,
          language,
          overrideWisprKey
        );
        return NextResponse.json({
          transcript: text,
          provider: "wispr",
          keyNotSet: false,
        });
      } catch (err) {
        console.warn("Wispr Flow transcription failed, trying fallback:", err);
      }
    }

    // 2. Gemini Audio fallback
    if (isGeminiAvailable(overrideGeminiKey)) {
      try {
        const text = await transcribeAudioWithGemini(
          audioBase64,
          mimeType,
          language,
          overrideGeminiKey
        );
        return NextResponse.json({
          transcript: text,
          provider: "gemini",
          keyNotSet: false,
        });
      } catch (err) {
        console.warn("Gemini audio transcription failed:", err);
        return NextResponse.json({
          transcript: "",
          provider: "gemini",
          keyNotSet: false,
          message:
            "Gemini audio transcription timed out or was busy. Please speak again or tap a 'Try:' chip below.",
        });
      }
    }

    // 3. Zero-key graceful response (never fails with 500)
    return NextResponse.json({
      transcript: "",
      provider: "browser",
      keyNotSet: true,
      message: "Key not set: add WISPR_API_KEY or GEMINI_API_KEY for server STT.",
    });
  } catch (error) {
    console.error("Transcribe route error:", error);
    return NextResponse.json(
      { error: "Transcription error" },
      { status: 500 }
    );
  }
}
