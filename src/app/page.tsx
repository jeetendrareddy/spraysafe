import LandingPage from "@/components/LandingPage";
import { isGeminiAvailable } from "@/lib/gemini";
import { isWisprAvailable } from "@/lib/wispr";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <LandingPage
      initialCapabilities={{
        geminiConfigured: isGeminiAvailable(),
        wisprConfigured: isWisprAvailable(),
      }}
    />
  );
}
