import { describe, expect, it } from "vitest";
import { detectEmergency } from "@/lib/emergency-detector";
import { runLocalQueryEngine } from "@/lib/local-query-engine";
import { checkTankMixCompatibility } from "@/lib/mix-checker";
import {
  findAllPesticides,
  findPesticide,
  findPesticideByName,
  isFollowUpQuery,
} from "@/lib/pesticide-matcher";
import { buildTemplateResponse, detectIntent } from "@/lib/response-builder";
import { calculateTankDosage, extractTankVolume } from "@/lib/tank-calculator";
import {
  detectScriptLanguage,
  extractRequestedLanguage,
  parseVoiceCommand,
} from "@/lib/voice-commands";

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

  it("matches Kannada transcript and Kannada rural slang", () => {
    expect(findPesticide("ಮೋನೋಕ್ರೋಟೋಫಾಸ್ ಎಷ್ಟು ಹಾಕಬೇಕು").match?.name).toBe(
      "Monocrotophos"
    );
    expect(findPesticide("ಬೇವಿನ ಎಣ್ಣೆ").match?.name).toBe(
      "Neem Oil (Azadirachtin)"
    );
    expect(findPesticide("ಕೆಂಪು ಔಷಧಿ 15 ಲೀಟರ್").match?.name).toBe(
      "Monocrotophos"
    );
    expect(findPesticide("ಹಳದಿ ಔಷಧಿ").match?.name).toBe("Chlorpyrifos");
    expect(findPesticide("ನೀಲಿ ಔಷಧಿ").match?.name).toBe("Imidacloprid");
    expect(findPesticide("ಕಳೆ ನಾಶಕ").match?.name).toBe("Glyphosate");
  });

  it("matches Indian local slang alias", () => {
    const res = findPesticide("lal dawai kitna daalu");
    expect(res.match?.name).toBe("Monocrotophos");
  });

  it("fuzzy matches common typos", () => {
    const res = findPesticide("monokrotofos 15 litre");
    expect(res.match?.name).toBe("Monocrotophos");
  });

  it("rejects word-boundary substring false positives", () => {
    expect(findPesticide("coconut oil spray").match).toBeNull();
    expect(findPesticide("ugly leaf spot").match).toBeNull();
    expect(findPesticide("monopoly market").match).toBeNull();
  });

  it("prefers longest matching alias so Metalaxyl + Mancozeb is not shadowed by Mancozeb", () => {
    const res = findPesticide("Metalaxyl Mancozeb 15 litre");
    expect(res.match?.name).toBe("Metalaxyl + Mancozeb");

    const all = findAllPesticides("Metalaxyl + Mancozeb 15 litre");
    expect(all.map((p) => p.name)).toEqual(["Metalaxyl + Mancozeb"]);
  });

  it("detects two distinct chemicals for tank-mix queries", () => {
    const all = findAllPesticides(
      "Can I mix Chlorpyrifos and Copper Oxychloride?"
    );
    expect(all.map((p) => p.name)).toEqual([
      "Copper Oxychloride",
      "Chlorpyrifos",
    ]);
  });
});

describe("follow-up guard", () => {
  it("does not inherit lastPesticideName for unknown chemical or greeting", () => {
    expect(isFollowUpQuery("What about DDT?")).toBe(false);
    expect(isFollowUpQuery("hello testing")).toBe(false);

    const ddtRes = runLocalQueryEngine("What about DDT?", "en-IN", "Monocrotophos");
    expect(ddtRes.found).toBe(false);
    expect(ddtRes.pesticide).toBeNull();
  });

  it("inherits lastPesticideName for genuine attribute follow-ups", () => {
    expect(isFollowUpQuery("30 litre tank")).toBe(true);
    expect(isFollowUpQuery("when to harvest?")).toBe(true);
    expect(isFollowUpQuery("what gloves should I wear?")).toBe(true);

    const followTank = runLocalQueryEngine("30 litre tank", "en-IN", "Monocrotophos");
    expect(followTank.found).toBe(true);
    expect(followTank.pesticide?.name).toBe("Monocrotophos");
    expect(followTank.tank.tankLitres).toBe(30);

    const followPhi = runLocalQueryEngine("when to harvest?", "en-IN", "Monocrotophos");
    expect(followPhi.found).toBe(true);
    expect(followPhi.intent).toBe("phi");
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

  it("never scales banned chemicals numerically", () => {
    const endosulfan = findPesticideByName("Endosulfan")!;
    const calc = calculateTankDosage(endosulfan, "Endosulfan 30L");
    expect(calc.isCustomTank).toBe(false);
    expect(calc.scaledDilution).toBe("BANNED — Do not use");
  });

  it("never scales non-spray bait or granule chemicals numerically", () => {
    const zinc = findPesticideByName("Zinc Phosphide")!;
    const calc = calculateTankDosage(zinc, "Zinc Phosphide 20L");
    expect(calc.isCustomTank).toBe(false);
    expect(calc.scaledDilution).toBe("Bait only (do not spray)");
  });

  it("parses Kannada digits and spoken English/Hinglish tank numbers", () => {
    expect(extractTankVolume("೨೦ ಲೀಟರ್ ಟ್ಯಾಂಕ್").tankLitres).toBe(20);
    expect(extractTankVolume("thirty litre tank").tankLitres).toBe(30);
    expect(extractTankVolume("tees litre tank").tankLitres).toBe(30);
    expect(extractTankVolume("twenty five litre").tankLitres).toBe(25);
    expect(extractTankVolume("hundred litre tank").tankLitres).toBe(100);
  });
});

describe("intent detection and focused templates", () => {
  it("detects Kannada intents and builds intent-focused responses", () => {
    expect(detectIntent("ಕೊಯ್ಲು ಯಾವಾಗ?")).toBe("phi");
    expect(detectIntent("ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಬೇಕಾ?")).toBe("safety_gear");
    expect(detectIntent("ಹೊಲಕ್ಕೆ ಎಷ್ಟು ಗಂಟೆ ನಂತರ ಹೋಗಬೇಕು?")).toBe("reentry");
    expect(detectIntent("ಎಷ್ಟು ಪ್ರಮಾಣ ಹಾಕಬೇಕು?")).toBe("dosage");

    const mono = findPesticideByName("Monocrotophos")!;
    const tank = calculateTankDosage(mono, "15 litre");
    const phiReply = buildTemplateResponse(mono, tank, "en-IN", "phi");
    expect(phiReply.toLowerCase()).toContain("harvest");
    expect(phiReply.toLowerCase()).not.toContain("mix 15");
  });
});

describe("tank-mix compatibility checker", () => {
  it("flags alkaline + organophosphate as danger", () => {
    const res = runLocalQueryEngine(
      "Can I mix Chlorpyrifos and Copper Oxychloride?",
      "en-IN"
    );
    expect(res.found).toBe(true);
    expect(res.tankMix?.status).toBe("danger");
    expect(res.tankMix?.reason.toLowerCase()).toContain("alkaline");
  });

  it("flags bait/granule + liquid spray as danger", () => {
    const zinc = findPesticideByName("Zinc Phosphide")!;
    const imida = findPesticideByName("Imidacloprid")!;
    const mix = checkTankMixCompatibility(zinc, imida);
    expect(mix.status).toBe("danger");
    expect(mix.reason.toLowerCase()).toContain("phosphine");
  });

  it("flags herbicide + fungicide/insecticide as danger", () => {
    const gly = findPesticideByName("Glyphosate")!;
    const manco = findPesticideByName("Mancozeb")!;
    const mix = checkTankMixCompatibility(gly, manco);
    expect(mix.status).toBe("danger");
    expect(mix.reason.toLowerCase()).toContain("phytotoxicity");
  });

  it("flags banned chemical mix as danger", () => {
    const endo = findPesticideByName("Endosulfan")!;
    const cyper = findPesticideByName("Cypermethrin")!;
    const mix = checkTankMixCompatibility(endo, cyper);
    expect(mix.status).toBe("danger");
    expect(mix.reason.toLowerCase()).toContain("banned");
  });

  it("flags two organophosphates as caution", () => {
    const mono = findPesticideByName("Monocrotophos")!;
    const chlor = findPesticideByName("Chlorpyrifos")!;
    const mix = checkTankMixCompatibility(mono, chlor);
    expect(mix.status).toBe("caution");
    expect(mix.reason.toLowerCase()).toContain("organophosphate");
  });
});

describe("voice commands and script auto-detection", () => {
  it("detects regional scripts automatically", () => {
    expect(detectScriptLanguage("ಮೋನೋಕ್ರೋಟೋಫಾಸ್", "en-IN")).toBe("kn-IN");
    expect(detectScriptLanguage("మోనోక్రోటోఫాస్", "en-IN")).toBe("te-IN");
    expect(detectScriptLanguage("मोनोक्रोटोफोस", "en-IN")).toBe("hi-IN");
    expect(detectScriptLanguage("मोनोक्रोटोफोस", "mr-IN")).toBe("mr-IN");
    expect(detectScriptLanguage("ਮੋਨੋਕਰੋਟੋਫਾਸ", "en-IN")).toBe("pa-IN");
  });

  it("parses hands-free voice commands", () => {
    expect(parseVoiceCommand("ಕನ್ನಡದಲ್ಲಿ ಹೇಳಿ")).toEqual({
      type: "switch_language",
      language: "kn-IN",
    });
    expect(parseVoiceCommand("hindi mein bolo")).toEqual({
      type: "switch_language",
      language: "hi-IN",
    });
    expect(parseVoiceCommand("repeat")).toEqual({ type: "repeat" });
    expect(parseVoiceCommand("first")).toEqual({
      type: "select_option",
      index: 0,
    });
    expect(parseVoiceCommand("doosra")).toEqual({
      type: "select_option",
      index: 1,
    });
    expect(parseVoiceCommand("start over")).toEqual({ type: "reset" });
    expect(parseVoiceCommand("telugu lo cheppu")).toEqual({
      type: "switch_language",
      language: "te-IN",
    });
    expect(parseVoiceCommand("marathi madhe")).toEqual({
      type: "switch_language",
      language: "mr-IN",
    });
    expect(parseVoiceCommand("punjabi vich")).toEqual({
      type: "switch_language",
      language: "pa-IN",
    });
  });

  it("handles offline engine parity for banned, tank-mix, follow-up, and emergency queries", () => {
    const bannedRes = runLocalQueryEngine("Endosulfan 30L", "en-IN");
    expect(bannedRes.found).toBe(true);
    expect(bannedRes.pesticide?.banned).toBe(true);
    expect(bannedRes.tank.isCustomTank).toBe(false);
    expect(bannedRes.responseText).toContain("banned in India");

    const phorate = findPesticideByName("Phorate")!;
    expect(calculateTankDosage(phorate, "Phorate 50L").scaledDilution).toBe(
      "Granules (do not spray)"
    );

    const methylP = findPesticideByName("Methyl Parathion")!;
    expect(calculateTankDosage(methylP, "Methyl Parathion 40L").isCustomTank).toBe(
      false
    );

    const dichlorvos = findPesticideByName("Dichlorvos")!;
    expect(calculateTankDosage(dichlorvos, "Dichlorvos 25L").isCustomTank).toBe(
      false
    );

    const emergFollow = runLocalQueryEngine(
      "I am feeling dizzy after spraying",
      "en-IN",
      "Chlorpyrifos"
    );
    expect(emergFollow.isEmergency).toBe(true);
    expect(emergFollow.pesticide?.name).toBe("Chlorpyrifos");
    expect(emergFollow.responseText).toContain("108");
  });

  it("supports overrideLitres from Gemini NLU and intent-focused safety_gear/reentry templates", () => {
    const mono = findPesticideByName("Monocrotophos")!;
    const scaled = calculateTankDosage(mono, "Monocrotophos", 40);
    expect(scaled.tankLitres).toBe(40);
    expect(scaled.isCustomTank).toBe(true);
    expect(scaled.scaledDilution).toContain("40");

    const gearText = buildTemplateResponse(mono, scaled, "en-IN", "safety_gear");
    expect(gearText.toLowerCase()).toContain("wear");
    expect(gearText.toLowerCase()).not.toContain("if swallowed");

    const reentryText = buildTemplateResponse(mono, scaled, "en-IN", "reentry");
    expect(reentryText).toContain("48 hours");
    expect(reentryText.toLowerCase()).not.toContain("if swallowed");
  });

  it("returns caution jar-test verdict for generic fungicide + insecticide mix", () => {
    const imida = findPesticideByName("Imidacloprid")!;
    const manco = findPesticideByName("Mancozeb")!;
    const mix = checkTankMixCompatibility(imida, manco);
    expect(mix.status).toBe("caution");
    expect(mix.reason.toLowerCase()).toContain("jar test");
  });

  it("translates Kannada 20L tank and emergency queries end-to-end", () => {
    const knRes = runLocalQueryEngine("ಬೇವಿನ ಎಣ್ಣೆ ೨೦ ಲೀಟರ್ ಟ್ಯಾಂಕ್", "kn-IN");
    expect(knRes.found).toBe(true);
    expect(knRes.pesticide?.name).toBe("Neem Oil (Azadirachtin)");
    expect(knRes.tank.tankLitres).toBe(20);
    expect(knRes.tank.isCustomTank).toBe(true);

    const knNotFound = runLocalQueryEngine("hello testing", "kn-IN", "Monocrotophos");
    expect(knNotFound.found).toBe(false);
    expect(knNotFound.pesticide).toBeNull();
  });

  it("blocks stale follow-up hijacking on dosage of DDT and How much Urea", () => {
    const ddt = runLocalQueryEngine(
      "What is the dosage of DDT?",
      "en-IN",
      "Monocrotophos"
    );
    expect(ddt.found).toBe(false);
    expect(ddt.pesticide).toBeNull();

    const urea = runLocalQueryEngine(
      "How much Urea for a 15L tank?",
      "en-IN",
      "Monocrotophos"
    );
    expect(urea.found).toBe(false);
    expect(urea.pesticide).toBeNull();
  });

  it("distinguishes inline language request from standalone switch_language command", () => {
    expect(parseVoiceCommand("Chlorpyrifos 30 litre in Kannada")).toBeNull();
    expect(extractRequestedLanguage("Chlorpyrifos 30 litre in Kannada")).toBe(
      "kn-IN"
    );
    expect(parseVoiceCommand("Speak in Kannada")).toEqual({
      type: "switch_language",
      language: "kn-IN",
    });
  });

  it("triggers emergency on mouth/eye/inhalation exposure even with split STT words", () => {
    const res1 = runLocalQueryEngine(
      "endosulfan went into mouth during spraying",
      "en-IN"
    );
    expect(res1.isEmergency).toBe(true);
    expect(res1.found).toBe(true);
    expect(res1.pesticide?.name).toBe("Endosulfan");

    const res2 = runLocalQueryEngine("endo sulfan went into my mouth", "en-IN");
    expect(res2.isEmergency).toBe(true);
    expect(res2.pesticide?.name).toBe("Endosulfan");

    const res3 = runLocalQueryEngine("something went into mouth", "en-IN");
    expect(res3.isEmergency).toBe(true);
  });
});
