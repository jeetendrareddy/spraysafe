import { describe, expect, it } from "vitest";
import { findPesticide } from "@/lib/pesticide-matcher";
import { detectEmergency } from "@/lib/emergency-detector";
import { calculateTankDosage } from "@/lib/tank-calculator";

describe("pesticide-matcher", () => {
  it("matches exact English pesticide name", () => {
    const res = findPesticide("How much Monocrotophos for a 15 L tank?");
    expect(res.match?.name).toBe("Monocrotophos");
    expect(res.confidence).toBe("high");
  });

  it("matches Devanagari Hindi transcript", () => {
    const res = findPesticide("मोनोक्रोटोफोस 15 लीटर टैंक में कितना डालें");
    expect(res.match?.name).toBe("Monocrotophos");
  });

  it("matches Telugu transcript", () => {
    const res = findPesticide("మోనోక్రోటోఫాస్ ఎంత కలపాలి");
    expect(res.match?.name).toBe("Monocrotophos");
  });

  it("matches Punjabi Gurmukhi transcript", () => {
    const res = findPesticide("ਮੋਨੋਕਰੋਟੋਫਾਸ ਕਿੰਨਾ ਪਾਉਣਾ ਹੈ");
    expect(res.match?.name).toBe("Monocrotophos");
  });

  it("matches Kannada transcript", () => {
    const res = findPesticide("ಮೋನೋಕ್ರೋಟೋಫಾಸ್ ಎಷ್ಟು ಹಾಕಬೇಕು");
    expect(res.match?.name).toBe("Monocrotophos");
  });

  it("matches Indian local slang alias", () => {
    const res = findPesticide("lal dawai kitna daalu");
    expect(res.match?.name).toBe("Monocrotophos");
  });

  it("fuzzy matches common typos", () => {
    const res = findPesticide("monokrotofos 15 litre");
    expect(res.match?.name).toBe("Monocrotophos");
  });
});

describe("emergency-detector", () => {
  it("detects Hindi/Hinglish dizziness and vomiting", () => {
    const res = detectEmergency("Spray ke baad chakkar aa raha hai aur ulti ho rahi hai");
    expect(res.isEmergency).toBe(true);
    expect(res.detectedSymptoms).toContain("dizziness");
    expect(res.detectedSymptoms).toContain("vomiting");
  });

  it("detects Devanagari symptoms", () => {
    const res = detectEmergency("दवाई छिड़कने के बाद चक्कर आ रहा है");
    expect(res.isEmergency).toBe(true);
  });

  it("detects Kannada symptoms", () => {
    const res = detectEmergency("ಸಿಂಪಡಿಸಿದ ನಂತರ ತಲೆ ಸುತ್ತು ಮತ್ತು ವಾಂತಿ ಬರುತ್ತಿದೆ");
    expect(res.isEmergency).toBe(true);
    expect(res.detectedSymptoms).toContain("dizziness");
    expect(res.detectedSymptoms).toContain("vomiting");
  });

  it("does not trigger on normal dosage question", () => {
    const res = detectEmergency("Monocrotophos 15 litre tank mein kitna daalu");
    expect(res.isEmergency).toBe(false);
  });
});

describe("tank-calculator", () => {
  it("scales dosage dynamically for 30 litre tank", () => {
    const res = findPesticide("Monocrotophos");
    expect(res.match).not.toBeNull();
    const calc = calculateTankDosage(res.match!, "Monocrotophos 30 litre tank");
    expect(calc.tankLitres).toBe(30);
    expect(calc.isCustomTank).toBe(true);
    expect(calc.scaledDilution).toContain("30");
  });
});
