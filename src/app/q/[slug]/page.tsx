import VoiceSafetyApp from "@/components/VoiceSafetyApp";
import { isGeminiAvailable } from "@/lib/gemini";
import { findPesticideById, findPesticideByName } from "@/lib/pesticide-matcher";
import { buildTemplateResponse } from "@/lib/response-builder";
import { calculateTankDosage } from "@/lib/tank-calculator";
import { isWisprAvailable } from "@/lib/wispr";
import type { Pesticide, QueryResult } from "@/lib/types";

export const dynamic = "force-dynamic";

function resolveSlugPesticide(slug: string): Pesticide | null {
  const decoded = decodeURIComponent(slug).trim();
  if (!decoded) return null;

  if (/^\d+$/.test(decoded)) {
    const byId = findPesticideById(parseInt(decoded, 10));
    if (byId) return byId;
  }

  const normalized = decoded.replace(/-/g, " ");
  return findPesticideByName(decoded) ?? findPesticideByName(normalized);
}

export default async function QrBottlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pesticide = resolveSlugPesticide(slug);

  let initialResult: QueryResult | null = null;
  if (pesticide) {
    const tank = calculateTankDosage(pesticide, "");
    initialResult = {
      found: true,
      pesticide,
      alternatives: [],
      intent: "general",
      isEmergency: false,
      emergencySymptoms: [],
      tank,
      tankMix: null,
      responseText: buildTemplateResponse(pesticide, tank, "en-IN", "general"),
      confidence: "high",
      engineUsed: "local",
    };
  }

  return (
    <VoiceSafetyApp
      initialCapabilities={{
        geminiConfigured: isGeminiAvailable(),
        wisprConfigured: isWisprAvailable(),
      }}
      initialResult={initialResult}
      initialCaptureSource={initialResult ? "qr" : undefined}
    />
  );
}
