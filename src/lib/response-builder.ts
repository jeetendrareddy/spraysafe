import { UI_STRINGS } from "./i18n";
import type {
  Pesticide,
  QueryIntent,
  SupportedLanguage,
  TankCalculation,
  TankMixResult,
} from "./types";

/**
 * Detects the farmer's primary question intent from transcript keywords across 6 languages.
 */
export function detectIntent(transcript: string): QueryIntent {
  const lower = transcript.toLowerCase();
  if (/harvest|phi|katai|kaat|कटाई|कापणी|కోత|ਕਟਾਈ|ಕೊಯ್ಲು/.test(lower)) {
    return "phi";
  }
  if (
    /re-?entry|enter|kab jaa|ghante|hours|वापस|खेत में|प्रवेश|పొలంలోకి|ਖੇਤ ਵਿੱਚ|ಹೊಲ|ಗಂಟೆ/.test(
      lower
    )
  ) {
    return "reentry";
  }
  if (
    /ppe|glove|mask|boot|goggle|apron|pehen|pehn|wear|gear|kapd|सुरक्षा|हातमोजे|మాస్క్|ਦਸਤਾਨੇ|ಕೈಗವಸು|ಮಾಸ್ಕ್/.test(
      lower
    )
  ) {
    return "safety_gear";
  }
  if (
    /kitna|dose|dosage|ml|litre|liter|tank|daal|dal|mix|प्रमाण|मात्रा|మోతాదు|ਮਾਤਰਾ|ಎಷ್ಟು|ಪ್ರಮಾಣ|ಟ್ಯಾಂಕ್|ಲೀಟರ್/.test(
      lower
    )
  ) {
    return "dosage";
  }
  return "general";
}

function buildPhiSentence(pesticide: Pesticide, lang: SupportedLanguage): string {
  switch (lang) {
    case "hi-IN":
      return `${pesticide.name}: कटाई कम से कम ${pesticide.phi_days} दिन बाद करें। छिड़काव के ${pesticide.reentry_hours} घंटे बाद ही खेत में जाएँ।`;
    case "mr-IN":
      return `${pesticide.name}: ${pesticide.phi_days} दिवस पीक कापू नका. फवारणीनंतर ${pesticide.reentry_hours} तासांनी शेतात जा.`;
    case "te-IN":
      return `${pesticide.name}: ${pesticide.phi_days} రోజుల ముందు పంట కోయకండి. స్ప్రే చేసిన ${pesticide.reentry_hours} గంటల తర్వాత పొలంలోకి వెళ్ళండి.`;
    case "pa-IN":
      return `${pesticide.name}: ${pesticide.phi_days} ਦਿਨ ਪਹਿਲਾਂ ਫ਼ਸਲ ਨਾ ਕੱਟੋ। ਸਪਰੇਅ ਤੋਂ ${pesticide.reentry_hours} ਘੰਟੇ ਬਾਅਦ ਹੀ ਖੇਤ ਵਿੱਚ ਜਾਓ।`;
    case "kn-IN":
      return `${pesticide.name}: ${pesticide.phi_days} ದಿನಗಳ ಮೊದಲು ಕೊಯ್ಲು ಮಾಡಬೇಡಿ. ಸಿಂಪಡಿಸಿದ ${pesticide.reentry_hours} ಗಂಟೆಗಳ ನಂತರವೇ ಹೊಲಕ್ಕೆ ಪ್ರವೇಶಿಸಿ.`;
    default:
      return `${pesticide.name}: Wait ${pesticide.phi_days} days before harvest, and re-enter the field only after ${pesticide.reentry_hours} hours.`;
  }
}

function buildSafetyGearSentence(
  pesticide: Pesticide,
  ppeText: string,
  lang: SupportedLanguage
): string {
  switch (lang) {
    case "hi-IN":
      return `${pesticide.name} छिड़कते समय ${ppeText} ज़रूर पहनें। ${pesticide.reentry_hours} घंटे बाद ही खेत में जाएँ।`;
    case "mr-IN":
      return `${pesticide.name} फवारताना ${ppeText} नक्की वापरा. ${pesticide.reentry_hours} तासांनी शेतात जा.`;
    case "te-IN":
      return `${pesticide.name} స్ప్రే చేసేటప్పుడు ${ppeText} తప్పకుండా ధరించండి. ${pesticide.reentry_hours} గంటల తర్వాత పొలంలోకి వెళ్ళండి.`;
    case "pa-IN":
      return `${pesticide.name} ਸਪਰੇਅ ਕਰਦੇ ਸਮੇਂ ${ppeText} ਜ਼ਰੂਰ ਪਹਿਨੋ। ${pesticide.reentry_hours} ਘੰਟੇ ਬਾਅਦ ਹੀ ਖੇਤ ਵਿੱਚ ਜਾਓ।`;
    case "kn-IN":
      return `${pesticide.name} ಸಿಂಪಡಿಸುವಾಗ ${ppeText} ತಪ್ಪದೇ ಧರಿಸಿ. ${pesticide.reentry_hours} ಗಂಟೆಗಳ ನಂತರವೇ ಹೊಲಕ್ಕೆ ಪ್ರವೇಶಿಸಿ.`;
    default:
      return `When spraying ${pesticide.name}, wear ${ppeText}. Re-enter the field after ${pesticide.reentry_hours} hours.`;
  }
}

function buildReentrySentence(
  pesticide: Pesticide,
  lang: SupportedLanguage
): string {
  switch (lang) {
    case "hi-IN":
      return `${pesticide.name} छिड़काव के ${pesticide.reentry_hours} घंटे बाद ही खेत में जाएँ। कटाई ${pesticide.phi_days} दिन बाद करें।`;
    case "mr-IN":
      return `${pesticide.name} फवारणीनंतर ${pesticide.reentry_hours} तासांनी शेतात जा. ${pesticide.phi_days} दिवस पीक कापू नका.`;
    case "te-IN":
      return `${pesticide.name} స్ప్రే చేసిన ${pesticide.reentry_hours} గంటల తర్వాత మాత్రమే పొలంలోకి వెళ్ళండి. ${pesticide.phi_days} రోజుల ముందు కోయకండి.`;
    case "pa-IN":
      return `${pesticide.name} ਸਪਰੇਅ ਤੋਂ ${pesticide.reentry_hours} ਘੰਟੇ ਬਾਅਦ ਹੀ ਖੇਤ ਵਿੱਚ ਜਾਓ। ${pesticide.phi_days} ਦਿਨ ਪਹਿਲਾਂ ਫ਼ਸਲ ਨਾ ਕੱਟੋ।`;
    case "kn-IN":
      return `${pesticide.name} ಸಿಂಪಡಿಸಿದ ${pesticide.reentry_hours} ಗಂಟೆಗಳ ನಂತರವೇ ಹೊಲಕ್ಕೆ ಪ್ರವೇಶಿಸಿ. ${pesticide.phi_days} ದಿನಗಳ ಮೊದಲು ಕೊಯ್ಲು ಮಾಡಬೇಡಿ.`;
    default:
      return `Re-enter the field ${pesticide.reentry_hours} hours after spraying ${pesticide.name}. Wait ${pesticide.phi_days} days before harvest.`;
  }
}

/**
 * Generates a deterministic, intent-focused spoken & readable safety response
 * in the active language using verified pesticides.json data.
 */
export function buildTemplateResponse(
  pesticide: Pesticide,
  tank: TankCalculation,
  lang: SupportedLanguage,
  intent: QueryIntent = "general"
): string {
  const t = UI_STRINGS[lang];
  const ppeText = pesticide.ppe_required.map((k) => t.ppeNames[k]).join(", ");
  const hazardText = t.labelColors[pesticide.label_color];

  if (pesticide.banned) {
    switch (lang) {
      case "hi-IN":
        return `सावधान! ${pesticide.name} भारत में प्रतिबंधित है। इसका उपयोग बिल्कुल न करें। डॉक्टर को बताएं: ${pesticide.antidote}।`;
      case "mr-IN":
        return `सावधान! ${pesticide.name} भारतात बंदी आहे. याचा वापर करू नका. डॉक्टरांना सांगा: ${pesticide.antidote}.`;
      case "te-IN":
        return `జాగ్రత్త! ${pesticide.name} భారతదేశంలో నిషేధించబడింది. దీనిని ఉపయోగించవద్దు. డాక్టర్‌కు చెప్పండి: ${pesticide.antidote}.`;
      case "pa-IN":
        return `ਸਾਵਧਾਨ! ${pesticide.name} ਭਾਰਤ ਵਿੱਚ ਪਾਬੰਦੀਸ਼ੁਦਾ ਹੈ। ਇਸ ਦੀ ਵਰਤੋਂ ਨਾ ਕਰੋ। ਡਾਕਟਰ ਨੂੰ ਦੱਸੋ: ${pesticide.antidote}।`;
      case "kn-IN":
        return `ಎಚ್ಚರಿಕೆ! ${pesticide.name} ಭಾರತದಲ್ಲಿ ನಿಷೇಧಿಸಲಾಗಿದೆ. ಇದನ್ನು ಬಳಸಬೇಡಿ. ವೈದ್ಯರಿಗೆ ತಿಳಿಸಿ: ${pesticide.antidote}.`;
      default:
        return `Warning! ${pesticide.name} is banned in India. Do not use it. Antidote: ${pesticide.antidote}.`;
    }
  }

  if (intent === "phi") {
    return buildPhiSentence(pesticide, lang);
  }
  if (intent === "safety_gear") {
    return buildSafetyGearSentence(pesticide, ppeText, lang);
  }
  if (intent === "reentry") {
    return buildReentrySentence(pesticide, lang);
  }

  switch (lang) {
    case "hi-IN":
      return `${pesticide.name} — ${hazardText}। ${tank.tankLitres} लीटर टैंक में ${tank.scaledDilution} डालें। ${ppeText} ज़रूर पहनें। छिड़काव के ${pesticide.reentry_hours} घंटे बाद ही खेत में जाएँ। कटाई ${pesticide.phi_days} दिन बाद करें। गलती से निगलने पर उल्टी न कराएँ, डॉक्टर को बोलें ${pesticide.antidote} दें।`;
    case "mr-IN":
      return `${pesticide.name} — ${hazardText}. ${tank.tankLitres} लिटर टाकीत ${tank.scaledDilution} टाका. ${ppeText} नक्की वापरा. फवारणीनंतर ${pesticide.reentry_hours} तासांनी शेतात जा. ${pesticide.phi_days} दिवस पीक कापू नका. चुकून गिळल्यास उलटी करू नका, डॉक्टरांना ${pesticide.antidote} द्यायला सांगा.`;
    case "te-IN":
      return `${pesticide.name} — ${hazardText}. ${tank.tankLitres} లీటర్ల ట్యాంక్‌లో ${tank.scaledDilution} కలపండి. ${ppeText} తప్పకుండా ధరించండి. స్ప్రే చేసిన ${pesticide.reentry_hours} గంటల తర్వాత పొలంలోకి వెళ్ళండి. ${pesticide.phi_days} రోజుల ముందు కోయకండి. పొరపాటున మింగితే వాంతి చేయించవద్దు, డాక్టర్‌కు ${pesticide.antidote} చెప్పండి.`;
    case "pa-IN":
      return `${pesticide.name} — ${hazardText}। ${tank.tankLitres} ਲੀਟਰ ਟੈਂਕ ਵਿੱਚ ${tank.scaledDilution} ਪਾਓ। ${ppeText} ਜ਼ਰੂਰ ਪਹਿਨੋ। ਸਪਰੇਅ ਤੋਂ ${pesticide.reentry_hours} ਘੰਟੇ ਬਾਅਦ ਹੀ ਖੇਤ ਵਿੱਚ ਜਾਓ। ${pesticide.phi_days} ਦਿਨ ਪਹਿਲਾਂ ਫ਼ਸਲ ਨਾ ਕੱਟੋ। ਗਲਤੀ ਨਾਲ ਨਿਗਲਣ 'ਤੇ ਉਲਟੀ ਨਾ ਕਰਵਾਓ, ਡਾਕਟਰ ਨੂੰ ${pesticide.antidote} ਦੱਸੋ।`;
    case "kn-IN":
      return `${pesticide.name} — ${hazardText}. ${tank.tankLitres} ಲೀಟರ್ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ${tank.scaledDilution} ಬೆರೆಸಿ. ${ppeText} ತಪ್ಪದೇ ಧರಿಸಿ. ಸಿಂಪಡಿಸಿದ ${pesticide.reentry_hours} ಗಂಟೆಗಳ ನಂತರವೇ ಹೊಲಕ್ಕೆ ಪ್ರವೇಶಿಸಿ. ${pesticide.phi_days} ದಿನಗಳ ಮೊದಲು ಕೊಯ್ಲು ಮಾಡಬೇಡಿ. ಆಕಸ್ಮಿಕವಾಗಿ ನುಂಗಿದರೆ ವಾಂತಿ ಮಾಡಿಸಬೇಡಿ, ವೈದ್ಯರಿಗೆ ${pesticide.antidote} ನೀಡಲು ತಿಳಿಸಿ.`;
    default:
      return `${pesticide.name} — ${hazardText}. Mix ${tank.scaledDilution} in a ${tank.tankLitres} litre tank. Wear ${ppeText}. Re-enter the field after ${pesticide.reentry_hours} hours, and wait ${pesticide.phi_days} days before harvest. If swallowed, do not induce vomiting — tell the doctor: ${pesticide.antidote}.`;
  }
}

export function buildTankMixResponse(
  tankMix: TankMixResult,
  primary: Pesticide,
  tank: TankCalculation,
  lang: SupportedLanguage
): string {
  const verdictPrefix =
    tankMix.status === "danger"
      ? `${tankMix.title}: ${tankMix.chemicals[0]} + ${tankMix.chemicals[1]}. ${tankMix.reason}`
      : `${tankMix.title}: ${tankMix.chemicals[0]} + ${tankMix.chemicals[1]}. ${tankMix.reason}`;
  const detail = buildTemplateResponse(primary, tank, lang, "dosage");
  return `${verdictPrefix} ${detail}`;
}

export function buildEmergencyResponse(
  pesticide: Pesticide | null,
  lang: SupportedLanguage
): string {
  const t = UI_STRINGS[lang];
  const steps = t.emergencySteps.join(". ");
  const antidote = pesticide?.antidote ?? "Show bottle to doctor";
  const chem = pesticide ? `${pesticide.name}. ` : "";

  switch (lang) {
    case "hi-IN":
      return `${t.dangerTitle} ${chem}${steps}. डॉक्टर को बोलें: ${antidote}। अभी 108 पर कॉल करें।`;
    case "mr-IN":
      return `${t.dangerTitle} ${chem}${steps}. डॉक्टरांना सांगा: ${antidote}. आत्ताच 108 वर कॉल करा.`;
    case "te-IN":
      return `${t.dangerTitle} ${chem}${steps}. డాక్టర్‌కు చెప్పండి: ${antidote}. వెంటనే 108 కు కాల్ చేయండి.`;
    case "pa-IN":
      return `${t.dangerTitle} ${chem}${steps}. ਡਾਕਟਰ ਨੂੰ ਦੱਸੋ: ${antidote}. ਹੁਣੇ 108 'ਤੇ ਕਾਲ ਕਰੋ।`;
    case "kn-IN":
      return `${t.dangerTitle} ${chem}${steps}. ವೈದ್ಯರಿಗೆ ತಿಳಿಸಿ: ${antidote}. ತಕ್ಷಣ 108 ಕ್ಕೆ ಕರೆ ಮಾಡಿ.`;
    default:
      return `${t.dangerTitle} ${chem}${steps}. Tell the doctor: ${antidote}. Call 108 immediately.`;
  }
}

export function buildDisambiguationResponse(
  alternatives: Pesticide[],
  lang: SupportedLanguage
): string {
  const names = alternatives.map((a) => a.name).join(" or ");
  switch (lang) {
    case "hi-IN":
      return `क्या आपका मतलब ${alternatives.map((a) => a.name).join(" या ")} है? कृपया सही नाम चुनें।`;
    case "mr-IN":
      return `तुम्हाला ${alternatives.map((a) => a.name).join(" किंवा ")} म्हणायचे आहे का? कृपया निवडा.`;
    case "te-IN":
      return `మీరు ${alternatives.map((a) => a.name).join(" లేదా ")} గురించి అడిగారా? దయచేసి ఎంచుకోండి.`;
    case "pa-IN":
      return `ਕੀ ਤੁਹਾਡਾ ਮਤਲਬ ${alternatives.map((a) => a.name).join(" ਜਾਂ ")} ਹੈ? ਕਿਰਪਾ ਕਰਕੇ ਚੁਣੋ।`;
    case "kn-IN":
      return `ನೀವು ${alternatives.map((a) => a.name).join(" ಅಥವಾ ")} ಬಗ್ಗೆ ಕೇಳುತ್ತಿದ್ದೀರಾ? ದಯವಿಟ್ಟು ಸರಿಯಾದುದನ್ನು ಆಯ್ಕೆಮಾಡಿ.`;
    default:
      return `Did you mean ${names}? Please tap or say the exact name.`;
  }
}

export function buildNotFoundResponse(lang: SupportedLanguage): string {
  const t = UI_STRINGS[lang];
  return `${t.notFoundTitle}. ${t.notFoundSubtitle}.`;
}
