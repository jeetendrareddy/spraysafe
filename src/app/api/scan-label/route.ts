import { NextRequest, NextResponse } from "next/server";
import { isGeminiAvailable, scanBottleLabelWithGemini } from "@/lib/gemini";
import { findPesticide } from "@/lib/pesticide-matcher";
import { buildTemplateResponse } from "@/lib/response-builder";
import type { SupportedLanguage } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const imageBase64: string = body?.imageBase64 || "";
    const mimeType: string = body?.mimeType || "image/jpeg";
    const language: SupportedLanguage = body?.language || "en-IN";
    const overrideGeminiKey = request.headers.get("x-gemini-key");

    if (!imageBase64) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    if (!isGeminiAvailable(overrideGeminiKey)) {
      return NextResponse.json({
        keyNotSet: true,
        found: false,
        message:
          "Key not set: AI bottle label OCR requires GEMINI_API_KEY. Use voice retry or select a label color below.",
      });
    }

    const ocr = await scanBottleLabelWithGemini(
      imageBase64,
      mimeType,
      overrideGeminiKey
    );

    const probeText = [ocr.chemicalName, ocr.brandName, ocr.detectedText]
      .filter(Boolean)
      .join(" ");

    const matched = findPesticide(probeText);

    if (matched.match) {
      const tank = {
        tankLitres: 15,
        isCustomTank: false,
        scaledDilution: matched.match.dilution_ml_per_15L,
      };
      return NextResponse.json({
        keyNotSet: false,
        found: true,
        pesticide: matched.match,
        detectedText: ocr.detectedText,
        responseText: buildTemplateResponse(matched.match, tank, language),
      });
    }

    return NextResponse.json({
      keyNotSet: false,
      found: false,
      detectedText: ocr.detectedText,
      message: "Could not match a known pesticide from the bottle photo.",
    });
  } catch (error) {
    console.error("Scan label error:", error);
    return NextResponse.json(
      { error: "Failed to scan bottle label" },
      { status: 500 }
    );
  }
}
