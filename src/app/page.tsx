import VoiceSafetyApp from "@/components/VoiceSafetyApp";
import { isGeminiAvailable } from "@/lib/gemini";
import { isWisprAvailable } from "@/lib/wispr";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <VoiceSafetyApp
      initialCapabilities={{
        geminiConfigured: isGeminiAvailable(),
        wisprConfigured: isWisprAvailable(),
      }}
    />
  );
}
