import { NextResponse } from "next/server";
import { isGeminiAvailable } from "@/lib/gemini";
import { isWisprAvailable } from "@/lib/wispr";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    geminiConfigured: isGeminiAvailable(),
    wisprConfigured: isWisprAvailable(),
  });
}
