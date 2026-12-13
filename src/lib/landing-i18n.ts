import type { SupportedLanguage } from "./types";

export interface LandingCopy {
  navBrand: string;
  navTagline: string;
  navSpeakBtn: string;
  heroEyebrow: string;
  heroTitle: string;
  heroAccent: string;
  heroSubtitle: string;
  speakNowBtn: string;
  scrollHintBtn: string;
  heroNote: string;
  appSectionEyebrow: string;
  appSectionTitle: string;
  appSectionSubtitle: string;
  howEyebrow: string;
  howTitle: string;
  howSubtitle: string;
  howSteps: { num: string; title: string; desc: string }[];
  exampleEyebrow: string;
  exampleTitle: string;
  exampleSubtitle: string;
  spokenTag: string;
  spokenPhrase: string;
  morphBadge: string;
  exampleCardChem: string;
  exampleCardHazard: string;
  exampleMetrics: { label: string; value: string; sub: string }[];
  langsEyebrow: string;
  langsTitle: string;
  langsSubtitle: string;
  langsSamples: { code: SupportedLanguage; name: string; sample: string; tag: string }[];
  safetyEyebrow: string;
  safetyTitle: string;
  safetySubtitle: string;
  safetyCards: { badge: string; title: string; desc: string; accent: "red" | "yellow" | "blue" | "green" }[];
  partnersEyebrow: string;
  partnersTitle: string;
  partnersSubtitle: string;
  partnerCards: { title: string; desc: string; linkLabel: string; href: string }[];
  partnerOpenAppBtn: string;
  partnerGithubBtn: string;
  closingTitle: string;
  closingSubtitle: string;
  closingCta: string;
  footerNote: string;
}

export const LANDING_COPY: Record<SupportedLanguage, LandingCopy> = {
  "en-IN": {
    navBrand: "SpraySafe",
    navTagline: "Voice Pesticide Guard",
    navSpeakBtn: "Speak now",
    heroEyebrow: "VOICE-FIRST SAFETY FOR INDIAN FARMS",
    heroTitle: "Before you spray,",
    heroAccent: "ask in your own voice.",
    heroSubtitle:
      "Speak a pesticide name, brand, or nickname. Hear exact tank dilution, protective gear, field wait time, and emergency antidote — no typing, no login.",
    speakNowBtn: "Speak now",
    scrollHintBtn: "See how it works",
    heroNote: "Public & private • Nothing you say is saved • Best in Chrome",
    appSectionEyebrow: "LIVE VOICE APP",
    appSectionTitle: "Try SpraySafe right here.",
    appSectionSubtitle:
      "Tap the green mic, speak with Wispr Flow, or type below — answers are read aloud immediately.",
    howEyebrow: "HOW IT WORKS",
    howTitle: "Three seconds from voice to safe spraying.",
    howSubtitle:
      "Designed for muddy hands and bright sunlight — zero forms, zero reading small bottle print.",
    howSteps: [
      {
        num: "01",
        title: "Tap the mic",
        desc: "One large button at the top of the screen starts listening in your chosen language.",
      },
      {
        num: "02",
        title: "Say the pesticide name",
        desc: "Speak any chemical, brand, local nickname, tank size, or poisoning symptom.",
      },
      {
        num: "03",
        title: "Hear the guidance",
        desc: "Exact dilution, PPE, re-entry wait, harvest wait, and antidote are shown and read aloud.",
      },
    ],
    exampleEyebrow: "VOICE TO SAFETY CARD",
    exampleTitle: "One spoken sentence becomes a clear safety card.",
    exampleSubtitle:
      "Tank volume is scaled automatically from verified per-litre limits — never guessed.",
    spokenTag: "Farmer speaks",
    spokenPhrase: '"Monocrotophos 30 litre tank"',
    morphBadge: "Scaled deterministically",
    exampleCardChem: "Monocrotophos",
    exampleCardHazard: "Extremely hazardous — Red label",
    exampleMetrics: [
      { label: "Dilution", value: "30–40 ml", sub: "30 litre tank" },
      { label: "Protective Gear", value: "Gloves, Mask, Boots", sub: "Full sleeves" },
      { label: "Re-entry Wait", value: "After 48 hours", sub: "Enter field" },
      { label: "Harvest Wait (PHI)", value: "21 days", sub: "Before harvest" },
    ],
    langsEyebrow: "SIX INDIAN LANGUAGES",
    langsTitle: "Speak naturally in the language of your field.",
    langsSubtitle:
      "Tap any language card to switch the entire site and voice playback immediately.",
    langsSamples: [
      { code: "en-IN", name: "English", sample: '"Chlorpyrifos 30 litre tank"', tag: "en-IN" },
      { code: "hi-IN", name: "हिन्दी (Hindi)", sample: '"मोनोक्रोटोफोस 15 लीटर टैंक में कितना डालें"', tag: "hi-IN" },
      { code: "mr-IN", name: "मराठी (Marathi)", sample: '"क्लोरोपायरिफॉस फवारताना काय काळजी घ्यावी?"', tag: "mr-IN" },
      { code: "te-IN", name: "తెలుగు (Telugu)", sample: '"మోనోక్రోటోఫాస్ 30 లీటర్ల ట్యాంక్‌లో ఎంత కలపాలి?"', tag: "te-IN" },
      { code: "kn-IN", name: "ಕನ್ನಡ (Kannada)", sample: '"ಬೇವಿನ ಎಣ್ಣೆ 20 ಲೀಟರ್ ಟ್ಯಾಂక్ ಪ್ರಮಾಣ ಎಷ್ಟು?"', tag: "kn-IN" },
      { code: "pa-IN", name: "ਪੰਜਾਬੀ (Punjabi)", sample: '"ਮੋਨੋਕਰੋਟੋਫਾਸ 15 ਲੀਟਰ ਟੈਂਕ ਵਿੱਚ ਕਿੰਨਾ ਪਾਉਣਾ ਹੈ?"', tag: "pa-IN" },
    ],
    safetyEyebrow: "SAFETY GUARANTEES",
    safetyTitle: "Built so AI never guesses a dosage or antidote.",
    safetySubtitle:
      "Every medical and chemical number is locked to a curated 50-pesticide Indian agricultural dataset.",
    safetyCards: [
      {
        badge: "ZERO AI DOSAGE GUESSWORK",
        title: "Fixed 50-Pesticide Reference List",
        desc: "Dilution ratios, PHI days, re-entry hours, and antidotes always come strictly from verified records — never generated freehand.",
        accent: "green",
      },
      {
        badge: "EMERGENCY FIRST",
        title: "Instant Call 108 Triage",
        desc: "Words like dizzy, chakkar, ulti, vomiting, or swallowed across all 6 languages always run first and open the red Call 108 screen.",
        accent: "red",
      },
      {
        badge: "INDIA-BAN ALERTS",
        title: "Prohibited Chemical Blocks",
        desc: "Banned substances like Endosulfan, Methyl Parathion, Dichlorvos, and Phorate refuse tank scaling and display an immediate ban alert.",
        accent: "yellow",
      },
      {
        badge: "FOLLOW-UP MEMORY",
        title: "Natural Two-Step Questions",
        desc: 'Ask "harvest wait?" or "30 litre tank" right after a chemical lookup without repeating the pesticide name.',
        accent: "blue",
      },
    ],
    partnersEyebrow: "FOR DEALERS, FPOs & AGRI BRANDS",
    partnersTitle: "Put voice guidance on every bottle and counter.",
    partnersSubtitle:
      "Every pesticide has a direct QR link that opens straight onto its verified safety card — ready to tap and hear in the farmer's language.",
    partnerCards: [
      {
        title: "Chlorpyrifos Bottle QR",
        desc: "Direct deep-link for yellow-label bottles and counter display cards (/q/chlorpyrifos).",
        linkLabel: "Open /q/chlorpyrifos",
        href: "/q/chlorpyrifos",
      },
      {
        title: "Monocrotophos Alert QR",
        desc: "Direct deep-link for red-label bottles with restriction and antidote guidance (/q/monocrotophos).",
        linkLabel: "Open /q/monocrotophos",
        href: "/q/monocrotophos",
      },
      {
        title: "Endosulfan Ban QR",
        desc: "Direct deep-link showing the India-ban alert and emergency antidote (/q/endosulfan).",
        linkLabel: "Open /q/endosulfan",
        href: "/q/endosulfan",
      },
    ],
    partnerOpenAppBtn: "Open Voice App",
    partnerGithubBtn: "View Project on GitHub",
    closingTitle: "Ready to test it in your own voice?",
    closingSubtitle:
      "Tap below to open the mic, try a pesticide name or local nickname, and hear guidance in six languages.",
    closingCta: "Speak now",
    footerNote:
      "SpraySafe • Curated 50-pesticide Indian reference • Verify against bottle label before spraying.",
  },

  "hi-IN": {
    navBrand: "SpraySafe",
    navTagline: "आवाज़ से कीटनाशक सुरक्षा",
    navSpeakBtn: "अभी बोलें",
    heroEyebrow: "भारतीय किसानों के लिए आवाज़-आधारित सुरक्षा",
    heroTitle: "छिड़काव से पहले,",
    heroAccent: "अपनी भाषा में पूछें।",
    heroSubtitle:
      "दवाई का नाम, ब्रांड या देसी नाम बोलें। सही मात्रा, सुरक्षा कपड़े, खेत में लौटने का समय और ज़हर का इलाज तुरंत सुनें — बिना टाइपिंग, बिना लॉगिन।",
    speakNowBtn: "अभी बोलें",
    scrollHintBtn: "कैसे काम करता है",
    heroNote: "कोई लॉगिन नहीं • आपकी कोई बात सेव नहीं होती • Chrome में सबसे बेहतर",
    appSectionEyebrow: "लाइव वॉइस ऐप",
    appSectionTitle: "यहीं बोलकर जांचें।",
    appSectionSubtitle:
      "हरा माइक दबाएं, Wispr Flow से बोलें या नीचे लिखें — जवाब तुरंत बोलकर मिलेगा।",
    howEyebrow: "यह कैसे काम करता है",
    howTitle: "आवाज़ से सुरक्षित छिड़काव तक तीन सेकंड।",
    howSubtitle:
      "खेत में गीले हाथों और तेज़ धूप के लिए बना — छोटा प्रिंट पढ़ने की ज़रूरत नहीं।",
    howSteps: [
      {
        num: "01",
        title: "माइक दबाएं",
        desc: "स्क्रीन के ऊपर बड़ा हरा बटन दबाएं और अपनी भाषा में बोलना शुरू करें।",
      },
      {
        num: "02",
        title: "दवाई का नाम बोलें",
        desc: "रासायनिक नाम, ब्रांड, देसी नाम, टंकी का साइज़ या बीमारी के लक्षण बोलें।",
      },
      {
        num: "03",
        title: "सुरक्षा निर्देश सुनें",
        desc: "टंकी के हिसाब से मात्रा, दस्ताने-मास्क, कटाई का समय और एंटीडोट तुरंत सुनें।",
      },
    ],
    exampleEyebrow: "आवाज़ से सुरक्षा कार्ड",
    exampleTitle: "एक वाक्य बोलें, पूरा सुरक्षा कार्ड पाएं।",
    exampleSubtitle: "टंकी की मात्रा तय डेटा से अपने आप गुणा होती है — AI से अनुमान नहीं।",
    spokenTag: "किसान ने बोला",
    spokenPhrase: '"Monocrotophos 30 लीटर टंकी"',
    morphBadge: "सटीक गणना",
    exampleCardChem: "Monocrotophos",
    exampleCardHazard: "अत्यंत खतरनाक — लाल लेबल",
    exampleMetrics: [
      { label: "मात्रा", value: "30–40 ml", sub: "30 लीटर टैंक" },
      { label: "सुरक्षा कपड़े", value: "दस्ताने, मास्क, बूट", sub: "पूरी आस्तीन" },
      { label: "खेत में प्रवेश", value: "48 घंटे बाद", sub: "सुरक्षित वापसी" },
      { label: "कटाई समय (PHI)", value: "21 दिन", sub: "कटाई से पहले रुकें" },
    ],
    langsEyebrow: "छह भारतीय भाषाएँ",
    langsTitle: "अपने खेत की भाषा में बेझिझक बोलें।",
    langsSubtitle: "पूरी वेबसाइट और आवाज़ को तुरंत बदलने के लिए किसी भी भाषा पर टैप करें।",
    langsSamples: [
      { code: "en-IN", name: "English", sample: '"Chlorpyrifos 30 litre tank"', tag: "en-IN" },
      { code: "hi-IN", name: "हिन्दी (Hindi)", sample: '"मोनोक्रोटोफोस 15 लीटर टैंक में कितना डालें"', tag: "hi-IN" },
      { code: "mr-IN", name: "मराठी (Marathi)", sample: '"क्लोरोपायरिफॉस फवारताना काय काळजी घ्यावी?"', tag: "mr-IN" },
      { code: "te-IN", name: "తెలుగు (Telugu)", sample: '"మోనోక్రోటోఫాస్ 30 లీటర్ల ట్యాంక్‌లో ఎంత కలపాలి?"', tag: "te-IN" },
      { code: "kn-IN", name: "ಕನ್ನಡ (Kannada)", sample: '"ಬೇವಿನ ಎಣ್ಣೆ 20 ಲೀಟರ್ ಟ್ಯಾಂಕ್ ಪ್ರಮಾಣ ಎಷ್ಟು?"', tag: "kn-IN" },
      { code: "pa-IN", name: "ਪੰਜਾਬੀ (Punjabi)", sample: '"ਮੋਨੋਕਰੋਟੋਫਾਸ 15 ਲੀਟਰ ਟੈਂਕ ਵਿੱਚ ਕਿੰਨਾ ਪਾਉਣਾ ਹੈ?"', tag: "pa-IN" },
    ],
    safetyEyebrow: "सुरक्षा की गारंटी",
    safetyTitle: "AI कभी भी मात्रा या एंटीडोट का अंदाज़ा नहीं लगाता।",
    safetySubtitle: "हर आँकड़ा भारत के 50 कीटनाशकों की तय सूची से ही आता है।",
    safetyCards: [
      {
        badge: "शून्य AI अनुमान",
        title: "तय 50-कीटनाशक सूची",
        desc: "मात्रा, कटाई के दिन, प्रवेश समय और डॉक्टर को बताने वाला एंटीडोट हमेशा तय डेटा से आता है।",
        accent: "green",
      },
      {
        badge: "आपातकाल सबसे पहले",
        title: "तुरंत 108 कॉल स्क्रीन",
        desc: "चक्कर, उल्टी, जलन या निगलने जैसे शब्द बोलते ही पहले लाल इमरजेंसी स्क्रीन खुलती है।",
        accent: "red",
      },
      {
        badge: "प्रतिबंध चेतावनी",
        title: "बैन दवाइयों पर रोक",
        desc: "Endosulfan, Methyl Parathion, Dichlorvos और Phorate जैसी प्रतिबंधित दवाइयों पर तुरंत चेतावनी दिखती है।",
        accent: "yellow",
      },
      {
        badge: "अगला सवाल समझना",
        title: "दोबारा नाम बोले बिना पूछें",
        desc: 'एक बार दवाई पूछने के बाद सीधे पूछें — "कटाई कब करें?" या "30 लीटर टैंक"।',
        accent: "blue",
      },
    ],
    partnersEyebrow: "डीलर, FPO और कृषि ब्रांड्स के लिए",
    partnersTitle: "हर बोतल और दुकान के काउंटर पर आवाज़ से मदद।",
    partnersSubtitle:
      "हर कीटनाशक के लिए सीधा QR लिंक है जो सीधे उस दवाई के सुरक्षा कार्ड पर खुलता है।",
    partnerCards: [
      {
        title: "Chlorpyrifos बोतल QR",
        desc: "पीले लेबल की बोतल और काउंटर कार्ड के लिए सीधा लिंक (/q/chlorpyrifos)।",
        linkLabel: "/q/chlorpyrifos खोलें",
        href: "/q/chlorpyrifos",
      },
      {
        title: "Monocrotophos चेतावनी QR",
        desc: "लाल लेबल की प्रतिबंध चेतावनी और एंटीडोट के लिए सीधा लिंक (/q/monocrotophos)।",
        linkLabel: "/q/monocrotophos खोलें",
        href: "/q/monocrotophos",
      },
      {
        title: "Endosulfan बैन QR",
        desc: "भारत में प्रतिबंधित दवाई की चेतावनी दिखाने वाला सीधा लिंक (/q/endosulfan)।",
        linkLabel: "/q/endosulfan खोलें",
        href: "/q/endosulfan",
      },
    ],
    partnerOpenAppBtn: "वॉइस ऐप खोलें",
    partnerGithubBtn: "GitHub पर कोड देखें",
    closingTitle: "अपनी आवाज़ में अभी परखें?",
    closingSubtitle: "नीचे दबाएं, कोई भी कीटनाशक या देसी नाम बोलें और 6 भाषाओं में सुनें।",
    closingCta: "अभी बोलें",
    footerNote: "SpraySafe • 50 भारतीय कीटनाशकों की तय सूची • छिड़काव से पहले बोतल लेबल भी जांचें।",
  },

  "mr-IN": {
    navBrand: "SpraySafe",
    navTagline: "आवाजातून कीटकनाशक सुरक्षा",
    navSpeakBtn: "आता बोला",
    heroEyebrow: "भारतीय शेतकऱ्यांसाठी आवाज-आधारित सुरक्षा",
    heroTitle: "फवारणीपूर्वी,",
    heroAccent: "तुमच्या स्वतःच्या आवाजात विचारा.",
    heroSubtitle:
      "औषधाचे नाव, ब्रँड किंवा स्थानिक नाव बोला. अचूक प्रमाण, सुरक्षा साधने, शेतात जाण्याची वेळ आणि विषबाधेवर उपाय लगेच ऐका — टायपिंग नाही, लॉगिन नाही.",
    speakNowBtn: "आता बोला",
    scrollHintBtn: "कसे काम करते पहा",
    heroNote: "लॉगिन नाही • बोललेली माहिती साठवली जात नाही • Chrome मध्ये सर्वोत्तम",
    appSectionEyebrow: "लाइव्ह व्हॉइस अ‍ॅप",
    appSectionTitle: "येथेच बोलून तपासा.",
    appSectionSubtitle: "हिरवा माइक दाबा, Wispr Flow ने बोला किंवा खाली टाइप करा — उत्तर लगेच ऐका.",
    howEyebrow: "कार्यपद्धती",
    howTitle: "आवाजापासून सुरक्षित फवारणीपर्यंत तीन सेकंद.",
    howSubtitle: "शेतातील व्यस्त कामासाठी बनवलेले — बाटलीवरील बारीक अक्षरे वाचण्याची गरज नाही.",
    howSteps: [
      {
        num: "01",
        title: "माइक दाबा",
        desc: "स्क्रीनवरील मोठे हिरवे बटण दाबा आणि तुमच्या भाषेत बोला.",
      },
      {
        num: "02",
        title: "औषधाचे नाव सांगा",
        desc: "रासायनिक नाव, ब्रँड, स्थानिक नाव, टाकीचे माप किंवा लक्षणे सांगा.",
      },
      {
        num: "03",
        title: "मार्गदर्शन ऐका",
        desc: "प्रमाण, हातमोजे-मास्क, कापणीची वेळ आणि अँटीडोट स्क्रीनवर दिसेल व ऐकू येईल.",
      },
    ],
    exampleEyebrow: "आवाजातून सुरक्षा कार्ड",
    exampleTitle: "एक वाक्य बोला, संपूर्ण सुरक्षा कार्ड मिळवा.",
    exampleSubtitle: "टाकीच्या मापानुसार प्रमाण अचूक मोजले जाते — AI चा अंदाज नाही.",
    spokenTag: "शेतकरी बोलला",
    spokenPhrase: '"Monocrotophos 30 लिटर टाकी"',
    morphBadge: "अचूक प्रमाण",
    exampleCardChem: "Monocrotophos",
    exampleCardHazard: "अत्यंत धोकादायक — लाल लेबल",
    exampleMetrics: [
      { label: "प्रमाण", value: "30–40 ml", sub: "30 लिटर टाकी" },
      { label: "सुरक्षा साधने", value: "हातमोजे, मास्क, बूट", sub: "पूर्ण बाह्या" },
      { label: "पुनःप्रवेश", value: "48 तासांनी", sub: "शेतात जा" },
      { label: "कापणी प्रतीक्षा", value: "21 दिवस", sub: "कापणीपूर्वी थांबा" },
    ],
    langsEyebrow: "सहा भारतीय भाषा",
    langsTitle: "तुमच्या शेताच्या भाषेत मोकळेपणाने बोला.",
    langsSubtitle: "संपूर्ण पेज आणि आवाज बदलण्यासाठी कोणत्याही भाषेवर टॅप करा.",
    langsSamples: [
      { code: "en-IN", name: "English", sample: '"Chlorpyrifos 30 litre tank"', tag: "en-IN" },
      { code: "hi-IN", name: "हिन्दी (Hindi)", sample: '"मोनोक्रोटोफोस 15 लीटर टैंक में कितना डालें"', tag: "hi-IN" },
      { code: "mr-IN", name: "मराठी (Marathi)", sample: '"क्लोरोपायरिफॉस फवारताना काय काळजी घ्यावी?"', tag: "mr-IN" },
      { code: "te-IN", name: "తెలుగు (Telugu)", sample: '"మోనోక్రోటోఫాస్ 30 లీటర్ల ట్యాంక్‌లో ఎంత కలపాలి?"', tag: "te-IN" },
      { code: "kn-IN", name: "ಕನ್ನಡ (Kannada)", sample: '"ಬೇವಿನ ಎಣ್ಣೆ 20 ಲೀಟರ್ ಟ್ಯಾಂಕ್ ಪ್ರಮಾಣ ಎಷ್ಟು?"', tag: "kn-IN" },
      { code: "pa-IN", name: "ਪੰਜਾਬੀ (Punjabi)", sample: '"ਮੋਨੋਕਰੋਟੋਫਾਸ 15 ਲੀਟਰ ਟੈਂਕ ਵਿੱਚ ਕਿੰਨਾ ਪਾਉਣਾ ਹੈ?"', tag: "pa-IN" },
    ],
    safetyEyebrow: "सुरक्षेची हमी",
    safetyTitle: "AI कधीही प्रमाण किंवा उपायाचा अंदाज बांधत नाही.",
    safetySubtitle: "सर्व आकडेवारी 50 भारतीय कीटकनाशकांच्या निश्चित यादीतून येते.",
    safetyCards: [
      {
        badge: "AI अंदाज नाही",
        title: "निश्चित 50 कीटकनाशकांची यादी",
        desc: "प्रमाण, कापणीचे दिवस आणि अँटीडोट नेहमी पडताळलेल्या डेटावरूनच दाखवले जातात.",
        accent: "green",
      },
      {
        badge: "तात्काळ मदत",
        title: "तत्काळ 108 कॉल स्क्रीन",
        desc: "भोवळ, उलटी, जळजळ असे शब्द बोलताच लाल इमर्जन्सी स्क्रीन उघडते.",
        accent: "red",
      },
      {
        badge: "बंदी इशारा",
        title: "बंदी घातलेली औषधे ओळख",
        desc: "Endosulfan, Methyl Parathion, Dichlorvos आणि Phorate वर तात्काळ बंदी इशारा मिळतो.",
        accent: "yellow",
      },
      {
        badge: "पुढील प्रश्न",
        title: "नाव न घेता पुढे विचारा",
        desc: 'एकदा औषध विचारल्यानंतर थेट विचारा — "कापणी कधी?" किंवा "30 लिटर टाकी".',
        accent: "blue",
      },
    ],
    partnersEyebrow: "विक्रेते, FPO आणि कृषी ब्रँड्ससाठी",
    partnersTitle: "प्रत्येक बाटली आणि दुकानावर आवाजातून माहिती.",
    partnersSubtitle: "प्रत्येक कीटकनाशकासाठी थेट QR लिंक आहे जी थेट सुरक्षा कार्ड उघडते.",
    partnerCards: [
      {
        title: "Chlorpyrifos बाटली QR",
        desc: "पिवळ्या लेबलच्या बाटलीसाठी थेट लिंक (/q/chlorpyrifos).",
        linkLabel: "/q/chlorpyrifos उघडा",
        href: "/q/chlorpyrifos",
      },
      {
        title: "Monocrotophos इशारा QR",
        desc: "लाल लेबल आणि अँटीडोट मार्गदर्शनासाठी थेट लिंक (/q/monocrotophos).",
        linkLabel: "/q/monocrotophos उघडा",
        href: "/q/monocrotophos",
      },
      {
        title: "Endosulfan बंदी QR",
        desc: "भारतात बंदी असलेल्या औषधाचा इशारा (/q/endosulfan).",
        linkLabel: "/q/endosulfan उघडा",
        href: "/q/endosulfan",
      },
    ],
    partnerOpenAppBtn: "व्हॉइस अ‍ॅप उघडा",
    partnerGithubBtn: "GitHub वर पहा",
    closingTitle: "तुमच्या आवाजात तपासून पहायचे?",
    closingSubtitle: "खाली टॅप करा, औषधाचे नाव बोला आणि सहा भाषांमध्ये मार्गदर्शन ऐका.",
    closingCta: "आता बोला",
    footerNote: "SpraySafe • 50 भारतीय कीटकनाशकांची संदर्भ यादी • फवारणीपूर्वी लेबल तपासा.",
  },

  "te-IN": {
    navBrand: "SpraySafe",
    navTagline: "గొంతుతో పురుగుమందు భద్రత",
    navSpeakBtn: "ఇప్పుడే మాట్లాడండి",
    heroEyebrow: "భారతీయ రైతుల కోసం వాయిస్ భద్రతా కవచం",
    heroTitle: "స్ప్రే చేసే ముందు,",
    heroAccent: "మీ స్వంత గొంతులో అడగండి.",
    heroSubtitle:
      "మందు పేరు, బ్రాండ్ లేదా వాడుక పేరు చెప్పండి. ట్యాంక్ మోతాదు, రక్షణ దుస్తులు, పొలంలోకి వెళ్లే సమయం మరియు విరుగుడు మందు వివరాలు వెంటనే వినండి — టైపింగ్ లేదు, లాగిన్ లేదు.",
    speakNowBtn: "ఇప్పుడే మాట్లాడండి",
    scrollHintBtn: "ఎలా పనిచేస్తుందో చూడండి",
    heroNote: "లాగిన్ అవసరం లేదు • మీరు చెప్పినది సేవ్ చేయబడదు • Chrome లో ఉత్తమం",
    appSectionEyebrow: "లైవ్ వాయిస్ యాప్",
    appSectionTitle: "ఇక్కడే మాట్లాడి పరీక్షించండి.",
    appSectionSubtitle: "ఆకుపచ్చ మైక్ నొక్కండి, Wispr Flow తో చెప్పండి లేదా టైప్ చేయండి — వెంటనే సమాధానం వినండి.",
    howEyebrow: "ఎలా పనిచేస్తుంది",
    howTitle: "మాట నుండి సురక్షిత స్ప్రేయింగ్ వరకు మూడు సెకన్లు.",
    howSubtitle: "పొలంలో తడి చేతులు మరియు ఎండలో కూడా సులభంగా వాడేలా రూపొందించబడింది.",
    howSteps: [
      {
        num: "01",
        title: "మైక్ నొక్కండి",
        desc: "పైన ఉన్న పెద్ద ఆకుపచ్చ బటన్‌ను నొక్కి మీ భాషలో మాట్లాడండి.",
      },
      {
        num: "02",
        title: "మందు పేరు చెప్పండి",
        desc: "మందు పేరు, బ్రాండ్, వాడుక పేరు, ట్యాంక్ లీటర్లు లేదా లక్షణాలు చెప్పండి.",
      },
      {
        num: "03",
        title: "సూచనలు వినండి",
        desc: "మోతాదు, గ్లౌజులు-మాస్క్, కోత సమయం మరియు డాక్టర్ సూచన వెంటనే వినండి.",
      },
    ],
    exampleEyebrow: "మాట నుండి భద్రతా కార్డు",
    exampleTitle: "ఒక్క వాక్యం చెప్తే స్పష్టమైన భద్రతా కార్డు వస్తుంది.",
    exampleSubtitle: "ట్యాంక్ సైజు ప్రకారం మోతాదు ఖచ్చితంగా లెక్కించబడుతుంది — AI ఊహించదు.",
    spokenTag: "రైతు చెప్పారు",
    spokenPhrase: '"Monocrotophos 30 లీటర్ల ట్యాంక్"',
    morphBadge: "ఖచ్చితమైన లెక్క",
    exampleCardChem: "Monocrotophos",
    exampleCardHazard: "అత్యంత ప్రమాదకరం — ఎరుపు లేబుల్",
    exampleMetrics: [
      { label: "మోతాదు", value: "30–40 ml", sub: "30 లీటర్ల ట్యాంక్" },
      { label: "రక్షణ దుస్తులు", value: "గ్లౌజులు, మాస్క్, బూట్లు", sub: "పూర్తి చేతుల చొక్కా" },
      { label: "మళ్లీ ప్రవేశం", value: "48 గంటల తర్వాత", sub: "పొలంలోకి వెళ్ళండి" },
      { label: "కోత వేచి సమయం", value: "21 రోజులు", sub: "కోతకు ముందు ఆగండి" },
    ],
    langsEyebrow: "ఆరు భారతీయ భాషలు",
    langsTitle: "మీ ప్రాంతపు భాషలో సహజంగా మాట్లాడండి.",
    langsSubtitle: "మొత్తం పేజీ మరియు వాయిస్‌ను మార్చడానికి ఏదైనా భాష కార్డుపై నొక్కండి.",
    langsSamples: [
      { code: "en-IN", name: "English", sample: '"Chlorpyrifos 30 litre tank"', tag: "en-IN" },
      { code: "hi-IN", name: "हिन्दी (Hindi)", sample: '"मोनोक्रोटोफोस 15 लीटर टैंक में कितना डालें"', tag: "hi-IN" },
      { code: "mr-IN", name: "मराठी (Marathi)", sample: '"क्लोरोपायरिफॉस फवारताना काय काळजी घ्यावी?"', tag: "mr-IN" },
      { code: "te-IN", name: "తెలుగు (Telugu)", sample: '"మోనోక్రోటోఫాస్ 30 లీటర్ల ట్యాంక్‌లో ఎంత కలపాలి?"', tag: "te-IN" },
      { code: "kn-IN", name: "ಕನ್ನಡ (Kannada)", sample: '"ಬೇವಿನ ಎಣ್ಣೆ 20 ಲೀಟರ್ ಟ್ಯಾಂಕ್ ಪ್ರಮಾಣ ಎಷ್ಟು?"', tag: "kn-IN" },
      { code: "pa-IN", name: "ਪੰਜਾਬੀ (Punjabi)", sample: '"ਮੋਨੋਕਰੋਟੋਫਾਸ 15 ਲੀਟਰ ਟੈਂਕ ਵਿੱਚ ਕਿੰਨਾ ਪਾਉਣਾ ਹੈ?"', tag: "pa-IN" },
    ],
    safetyEyebrow: "భద్రతా హామీలు",
    safetyTitle: "AI ఎప్పుడూ మోతాదు లేదా విరుగుడు మందును ఊహించదు.",
    safetySubtitle: "ప్రతి సంఖ్య 50 భారతీయ పురుగుమందుల స్థిర జాబితా నుండే వస్తుంది.",
    safetyCards: [
      {
        badge: "AI ఊహలు లేవు",
        title: "స్థిర 50-పురుగుమందుల జాబితా",
        desc: "మోతాదు, కోత రోజులు, రీ-ఎంట్రీ గంటలు మరియు యాంటీడోట్ ఎల్లప్పుడూ ధృవీకరించబడిన డేటా నుండే వస్తాయి.",
        accent: "green",
      },
      {
        badge: "అత్యవసర రక్షణ",
        title: "తక్షణ 108 కాల్ స్క్రీన్",
        desc: "తలతిరగడం, వాంతులు, మంట వంటి లక్షణాలు చెబితే ముందుగా ఎరుపు 108 స్క్రీన్ వస్తుంది.",
        accent: "red",
      },
      {
        badge: "నిషేధ హెచ్చరిక",
        title: "నిషేధిత మందుల నిరోధం",
        desc: "Endosulfan, Methyl Parathion, Dichlorvos, Phorate వంటి మందులపై తక్షణ నిషేధ హెచ్చరిక కనిపిస్తుంది.",
        accent: "yellow",
      },
      {
        badge: "తదుపరి ప్రశ్నలు",
        title: "మళ్లీ పేరు చెప్పకుండా అడగండి",
        desc: 'ఒక మందు చూసిన తర్వాత నేరుగా "కోత ఎప్పుడు?" లేదా "30 లీటర్ల ట్యాంక్" అని అడగండి.',
        accent: "blue",
      },
    ],
    partnersEyebrow: "డీలర్లు, FPOలు & అగ్రి బ్రాండ్ల కోసం",
    partnersTitle: "ప్రతి సీసా మరియు షాపు కౌంటర్‌పై వాయిస్ మార్గదర్శనం.",
    partnersSubtitle: "ప్రతి పురుగుమందు కోసం నేరుగా భద్రతా కార్డును తెరిచే QR లింక్ ఉంది.",
    partnerCards: [
      {
        title: "Chlorpyrifos సీసా QR",
        desc: "పసుపు లేబుల్ సీసాలు మరియు కౌంటర్ కార్డుల కోసం డైరెక్ట్ లింక్ (/q/chlorpyrifos).",
        linkLabel: "/q/chlorpyrifos తెరవండి",
        href: "/q/chlorpyrifos",
      },
      {
        title: "Monocrotophos హెచ్చరిక QR",
        desc: "ఎరుపు లేబుల్ మరియు విరుగుడు మందు సమాచారం కోసం డైరెక్ట్ లింక్ (/q/monocrotophos).",
        linkLabel: "/q/monocrotophos తెరవండి",
        href: "/q/monocrotophos",
      },
      {
        title: "Endosulfan నిషేధ QR",
        desc: "భారతదేశంలో నిషేధిత మందు హెచ్చరికను చూపే లింక్ (/q/endosulfan).",
        linkLabel: "/q/endosulfan తెరవండి",
        href: "/q/endosulfan",
      },
    ],
    partnerOpenAppBtn: "వాయిస్ యాప్ తెరవండి",
    partnerGithubBtn: "GitHub లో చూడండి",
    closingTitle: "మీ స్వంత గొంతుతో ప్రయత్నించడానికి సిద్ధమా?",
    closingSubtitle: "క్రింద నొక్కి మందు పేరు చెప్పండి, ఆరు భాషల్లో మార్గదర్శనం వినండి.",
    closingCta: "ఇప్పుడే మాట్లాడండి",
    footerNote: "SpraySafe • 50 భారతీయ పురుగుమందుల డేటా • స్ప్రే చేసే ముందు లేబుల్ కూడా సరిచూసుకోండి.",
  },

  "kn-IN": {
    navBrand: "SpraySafe",
    navTagline: "ಧ್ವನಿ ಕೀಟನಾಶಕ ಸುರಕ್ಷತೆ",
    navSpeakBtn: "ಈಗ ಮಾತನಾಡಿ",
    heroEyebrow: "ಭಾರತೀಯ ರೈತರಿಗಾಗಿ ಧ್ವನಿ-ಮೊದಲ ಸುರಕ್ಷತಾ ಕವಚ",
    heroTitle: "ಸಿಂಪಡಿಸುವ ಮೊದಲು,",
    heroAccent: "ನಿಮ್ಮದೇ ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ.",
    heroSubtitle:
      "ಕೀಟನಾಶಕದ ಹೆಸರು, ಬ್ರ್ಯಾಂಡ್ ಅಥವಾ ಸ್ಥಳೀಯ ಹೆಸರು ಹೇಳಿ. ಟ್ಯಾಂಕ್ ಪ್ರಮಾಣ, ರಕ್ಷಣಾ ಕವಚ, ಹೊಲಕ್ಕೆ ಪ್ರವೇಶಿಸುವ ಸಮಯ ಮತ್ತು ಪ್ರಥಮ ಚಿಕಿತ್ಸೆಯನ್ನು ತಕ್ಷಣ ಕೇಳಿ — ಟೈಪಿಂಗ್ ಇಲ್ಲ, ಲಾಗಿನ್ ಇಲ್ಲ.",
    speakNowBtn: "ಈಗ ಮಾತನಾಡಿ",
    scrollHintBtn: "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ನೋಡಿ",
    heroNote: "ಲಾಗಿನ್ ಅಗತ್ಯವಿಲ್ಲ • ನೀವು ಹೇಳುವುದನ್ನು ಉಳಿಸಲಾಗುವುದಿಲ್ಲ • Chrome ನಲ್ಲಿ ಉತ್ತಮ",
    appSectionEyebrow: "ಲೈವ್ ಧ್ವನಿ ಆ್ಯಪ್",
    appSectionTitle: "ಇಲ್ಲಿಯೇ ಮಾತನಾಡಿ ಪರೀಕ್ಷಿಸಿ.",
    appSectionSubtitle: "ಹಸಿರು ಮೈಕ್ ಒತ್ತಿ, Wispr Flow ಮೂಲಕ ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ — ತಕ್ಷಣ ಉತ್ತರ ಕೇಳಿ.",
    howEyebrow: "ಕೆಲಸ ಮಾಡುವ ವಿಧಾನ",
    howTitle: "ಮಾತಿನಿಂದ ಸುರಕ್ಷಿತ ಸಿಂಪಡಣೆಗೆ ಮೂರು ಸೆಕೆಂಡ್.",
    howSubtitle: "ಹೊಲದ ಕೆಲಸದ ನಡುವೆಯೇ ಬಳಸಲು ಸುಲಭ — ಬಾಟಲಿಯ ಸಣ್ಣ ಅಕ್ಷರ ಓದುವ ಅಗತ್ಯವಿಲ್ಲ.",
    howSteps: [
      {
        num: "01",
        title: "ಮೈಕ್ ಒತ್ತಿ",
        desc: "ಮೇಲಿರುವ ದೊಡ್ಡ ಹಸಿರು ಬಟನ್ ಒತ್ತಿ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಿ.",
      },
      {
        num: "02",
        title: "ಔಷಧಿಯ ಹೆಸರು ಹೇಳಿ",
        desc: "ರಾಸಾಯನಿಕ, ಬ್ರ್ಯಾಂಡ್, ಸ್ಥಳೀಯ ಹೆಸರು, ಟ್ಯಾಂಕ್ ಅಳತೆ ಅಥವಾ ಲಕ್ಷಣಗಳನ್ನು ಹೇಳಿ.",
      },
      {
        num: "03",
        title: "ಸೂಚನೆಗಳನ್ನು ಕೇಳಿ",
        desc: "ಪ್ರಮಾಣ, ಕೈಗವಸು-ಮಾಸ್ಕ್, ಕೊಯ್ಲು ಸಮಯ ಮತ್ತು ವೈದ್ಯರಿಗೆ ತಿಳಿಸುವ ಮದ್ದು ತಕ್ಷಣ ಕೇಳಿ.",
      },
    ],
    exampleEyebrow: "ಧ್ವನಿಯಿಂದ ಸುರಕ್ಷತಾ ಕಾರ್ಡ್",
    exampleTitle: "ಒಂದು ಮಾತು ಸ್ಪಷ್ಟ ಸುರಕ್ಷತಾ ಕಾರ್ಡ್ ಆಗುತ್ತದೆ.",
    exampleSubtitle: "ಟ್ಯಾಂಕ್ ಅಳತೆಗೆ ತಕ್ಕಂತೆ ಪ್ರಮಾಣ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತದೆ — AI ಊಹೆ ಇಲ್ಲ.",
    spokenTag: "ರೈತರು ಹೇಳಿದ್ದು",
    spokenPhrase: '"Monocrotophos 30 ಲೀಟರ್ ಟ್ಯಾಂಕ್"',
    morphBadge: "ನಿಖರ ಲೆಕ್ಕಾಚಾರ",
    exampleCardChem: "Monocrotophos",
    exampleCardHazard: "ಅತ್ಯಂತ ಅಪಾಯಕಾರಿ — ಕೆಂಪು ಲೇಬಲ್",
    exampleMetrics: [
      { label: "ಪ್ರಮಾಣ", value: "30–40 ml", sub: "30 ಲೀಟರ್ ಟ್ಯಾಂಕ್" },
      { label: "ರಕ್ಷಣಾ ಕವಚ", value: "ಕೈಗವಸು, ಮಾಸ್ಕ್, ಬೂಟು", sub: "ಪೂರ್ಣ ತೋಳಿನ ಅಂಗಿ" },
      { label: "ಮರು ಪ್ರವೇಶ", value: "48 ಗಂಟೆಗಳ ನಂತರ", sub: "ಹೊಲಕ್ಕೆ ಪ್ರವೇಶಿಸಿ" },
      { label: "ಕೊಯ್ಲು (PHI)", value: "21 ದಿನಗಳು", sub: "ಕೊಯ್ಲು ಮೊದಲು ಕಾಯಿರಿ" },
    ],
    langsEyebrow: "ಆರು ಭಾರತೀಯ ಭಾಷೆಗಳು",
    langsTitle: "ನಿಮ್ಮ ಹೊಲದ ಭಾಷೆಯಲ್ಲಿ ಸಹಜವಾಗಿ ಮಾತನಾಡಿ.",
    langsSubtitle: "ಸಂಪೂರ್ಣ ಪುಟ ಮತ್ತು ಧ್ವನಿಯನ್ನು ಬದಲಾಯಿಸಲು ಯಾವುದೇ ಭಾಷೆಯ ಕಾರ್ಡ್ ಒತ್ತಿ.",
    langsSamples: [
      { code: "en-IN", name: "English", sample: '"Chlorpyrifos 30 litre tank"', tag: "en-IN" },
      { code: "hi-IN", name: "हिन्दी (Hindi)", sample: '"मोनोक्रोटोफोस 15 लीटर टैंक में कितना डालें"', tag: "hi-IN" },
      { code: "mr-IN", name: "मराठी (Marathi)", sample: '"क्लोरोपायरिफॉस फवारताना काय काळजी घ्यावी?"', tag: "mr-IN" },
      { code: "te-IN", name: "తెలుగు (Telugu)", sample: '"మోనోక్రోటోఫాస్ 30 లీటర్ల ట్యాంక్‌లో ఎంత కలపాలి?"', tag: "te-IN" },
      { code: "kn-IN", name: "ಕನ್ನಡ (Kannada)", sample: '"ಬೇವಿನ ಎಣ್ಣೆ 20 ಲೀಟರ್ ಟ್ಯಾಂಕ್ ಪ್ರಮಾಣ ಎಷ್ಟು?"', tag: "kn-IN" },
      { code: "pa-IN", name: "ਪੰਜਾਬੀ (Punjabi)", sample: '"ਮੋਨੋਕਰੋਟੋਫਾਸ 15 ਲੀਟਰ ਟੈਂਕ ਵਿੱਚ ਕਿੰਨਾ ਪਾਉਣਾ ਹੈ?"', tag: "pa-IN" },
    ],
    safetyEyebrow: "ಸುರಕ್ಷತಾ ಖಾತರಿ",
    safetyTitle: "AI ಎಂದಿಗೂ ಪ್ರಮಾಣ ಅಥವಾ ಮದ್ದನ್ನು ಊಹಿಸುವುದಿಲ್ಲ.",
    safetySubtitle: "ಪ್ರತಿ ಅಂಕಿ-ಅಂಶವೂ 50 ಭಾರತೀಯ ಕೀಟನಾಶಕಗಳ ನಿಶ್ಚಿತ ಪಟ್ಟಿಯಿಂದಲೇ ಬರುತ್ತದೆ.",
    safetyCards: [
      {
        badge: "AI ಊಹೆ ಇಲ್ಲ",
        title: "ನಿಶ್ಚಿತ 50-ಕೀಟನಾಶಕ ಪಟ್ಟಿ",
        desc: "ಪ್ರಮಾಣ, ಕೊಯ್ಲು ದಿನಗಳು, ಪ್ರವೇಶ ಸಮಯ ಮತ್ತು ಪ್ರತಿವಿಷ ಮಾಹಿತಿ ದೃಢೀಕೃತ ದಾಖಲೆಯಿಂದಲೇ ಬರುತ್ತದೆ.",
        accent: "green",
      },
      {
        badge: "ತುರ್ತು ಆದ್ಯತೆ",
        title: "ತಕ್ಷಣ 108 ಕರೆ ಪರದೆ",
        desc: "ತಲೆ ಸುತ್ತು, ವಾಂತಿ, ಉರಿ ಅಥವಾ ನುಂಗಿದ ಲಕ್ಷಣಗಳನ್ನು ಹೇಳಿದ ತಕ್ಷಣ ಕೆಂಪು 108 ಪರದೆ ತೆರೆಯುತ್ತದೆ.",
        accent: "red",
      },
      {
        badge: "ನಿಷೇಧ ಎಚ್ಚರಿಕೆ",
        title: "ನಿಷೇಧಿತ ಮದ್ದುಗಳ ತಡೆ",
        desc: "Endosulfan, Methyl Parathion, Dichlorvos ಮತ್ತು Phorate ಬಳಸದಂತೆ ತಕ್ಷಣ ಎಚ್ಚರಿಕೆ ನೀಡುತ್ತದೆ.",
        accent: "yellow",
      },
      {
        badge: "ಮುಂದುವರಿದ ಪ್ರಶ್ನೆಗಳು",
        title: "ಹೆಸರು ಪುನರಾವರ್ತಿಸದೆ ಕೇಳಿ",
        desc: 'ಒಮ್ಮೆ ಕೇಳಿದ ನಂತರ ನೇರವಾಗಿ "ಕೊಯ್ಲು ಯಾವಾಗ?" ಅಥವಾ "30 ಲೀಟರ್ ಟ್ಯಾಂಕ್" ಎಂದು ಕೇಳಬಹುದು.',
        accent: "blue",
      },
    ],
    partnersEyebrow: "ವ್ಯಾಪಾರಿಗಳು, FPO ಮತ್ತು ಕೃಷಿ ಬ್ರ್ಯಾಂಡ್‌ಗಳಿಗಾಗಿ",
    partnersTitle: "ಪ್ರತಿ ಬಾಟಲಿ ಮತ್ತು ಅಂಗಡಿಯ ಕೌಂಟರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ.",
    partnersSubtitle: "ಪ್ರತಿ ಕೀಟನಾಶಕಕ್ಕೂ ನೇರವಾಗಿ ಅದರ ಸುರಕ್ಷತಾ ಕಾರ್ಡ್ ತೆರೆಯುವ QR ಲಿಂಕ್ ಇದೆ.",
    partnerCards: [
      {
        title: "Chlorpyrifos ಬಾಟಲಿ QR",
        desc: "ಹಳದಿ ಲೇಬಲ್ ಬಾಟಲಿಗಳು ಮತ್ತು ಕೌಂಟರ್ ಕಾರ್ಡ್‌ಗಳಿಗೆ ನೇರ ಲಿಂಕ್ (/q/chlorpyrifos).",
        linkLabel: "/q/chlorpyrifos ತೆರೆಯಿರಿ",
        href: "/q/chlorpyrifos",
      },
      {
        title: "Monocrotophos ಎಚ್ಚರಿಕೆ QR",
        desc: "ಕೆಂಪು ಲೇಬಲ್ ನಿಯಂತ್ರಣ ಮತ್ತು ಪ್ರತಿವಿಷ ಮಾಹಿತಿಗೆ ನೇರ ಲಿಂಕ್ (/q/monocrotophos).",
        linkLabel: "/q/monocrotophos ತೆರೆಯಿರಿ",
        href: "/q/monocrotophos",
      },
      {
        title: "Endosulfan ನಿಷೇಧ QR",
        desc: "ಭಾರತದಲ್ಲಿ ನಿಷೇಧಿತ ಮದ್ದಿನ ಎಚ್ಚರಿಕೆ ತೋರಿಸುವ ಲಿಂಕ್ (/q/endosulfan).",
        linkLabel: "/q/endosulfan ತೆರೆಯಿರಿ",
        href: "/q/endosulfan",
      },
    ],
    partnerOpenAppBtn: "ಧ್ವನಿ ಆ್ಯಪ್ ತೆರೆಯಿರಿ",
    partnerGithubBtn: "GitHub ನಲ್ಲಿ ನೋಡಿ",
    closingTitle: "ನಿಮ್ಮದೇ ಧ್ವನಿಯಲ್ಲಿ ಪರೀಕ್ಷಿಸಲು ಸಿದ್ಧರೇ?",
    closingSubtitle: "ಕೆಳಗೆ ಒತ್ತಿ ಕೀಟನಾಶಕದ ಹೆಸರು ಹೇಳಿ ಮತ್ತು ಆರು ಭಾಷೆಗಳಲ್ಲಿ ಮಾರ್ಗದರ್ಶನ ಕೇಳಿ.",
    closingCta: "ಈಗ ಮಾತನಾಡಿ",
    footerNote: "SpraySafe • 50 ಭಾರತೀಯ ಕೀಟನಾಶಕಗಳ ಮಾಹಿತಿ • ಸಿಂಪಡಿಸುವ ಮೊದಲು ಬಾಟಲಿ ಲೇಬಲ್ ಪರಿಶೀಲಿಸಿ.",
  },

  "pa-IN": {
    navBrand: "SpraySafe",
    navTagline: "ਆਵਾਜ਼ ਨਾਲ ਕੀਟਨਾਸ਼ਕ ਸੁਰੱਖਿਆ",
    navSpeakBtn: "ਹੁਣੇ ਬੋਲੋ",
    heroEyebrow: "ਭਾਰਤੀ ਕਿਸਾਨਾਂ ਲਈ ਆਵਾਜ਼-ਆਧਾਰਿਤ ਸੁਰੱਖਿਆ",
    heroTitle: "ਸਪਰੇਅ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ,",
    heroAccent: "ਆਪਣੀ ਆਵਾਜ਼ ਵਿੱਚ ਪੁੱਛੋ।",
    heroSubtitle:
      "ਦਵਾਈ ਦਾ ਨਾਮ, ਬ੍ਰਾਂਡ ਜਾਂ ਦੇਸੀ ਨਾਮ ਬੋਲੋ। ਟੈਂਕ ਦੀ ਮਾਤਰਾ, ਸੁਰੱਖਿਆ ਕੱਪੜੇ, ਖੇਤ ਵਿੱਚ ਜਾਣ ਦਾ ਸਮਾਂ ਅਤੇ ਇਲਾਜ ਤੁਰੰਤ ਸੁਣੋ — ਕੋਈ ਟਾਈਪਿੰਗ ਨਹੀਂ, ਕੋਈ ਲੌਗਇਨ ਨਹੀਂ।",
    speakNowBtn: "ਹੁਣੇ ਬੋਲੋ",
    scrollHintBtn: "ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ",
    heroNote: "ਕੋਈ ਲੌਗਇਨ ਨਹੀਂ • ਤੁਹਾਡੀ ਕੋਈ ਗੱਲ ਸੇਵ ਨਹੀਂ ਹੁੰਦੀ • Chrome ਵਿੱਚ ਸਭ ਤੋਂ ਵਧੀਆ",
    appSectionEyebrow: "ਲਾਈਵ ਵਾਇਸ ਐਪ",
    appSectionTitle: "ਇੱਥੇ ਹੀ ਬੋਲ ਕੇ ਜਾਂਚ ਕਰੋ।",
    appSectionSubtitle: "ਹਰਾ ਮਾਈਕ ਦਬਾਓ, Wispr Flow ਨਾਲ ਬੋਲੋ ਜਾਂ ਟਾਈਪ ਕਰੋ — ਜਵਾਬ ਤੁਰੰਤ ਸੁਣੋ।",
    howEyebrow: "ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ",
    howTitle: "ਆਵਾਜ਼ ਤੋਂ ਸੁਰੱਖਿਅਤ ਸਪਰੇਅ ਤੱਕ ਤਿੰਨ ਸਕਿੰਟ।",
    howSubtitle: "ਖੇਤ ਵਿੱਚ ਕੰਮ ਕਰਦੇ ਸਮੇਂ ਵਰਤਣ ਲਈ ਬਣਾਇਆ — ਬੋਤਲ 'ਤੇ ਬਰੀਕ ਅੱਖਰ ਪੜ੍ਹਨ ਦੀ ਲੋੜ ਨਹੀਂ।",
    howSteps: [
      {
        num: "01",
        title: "ਮਾਈਕ ਦਬਾਓ",
        desc: "ਉੱਪਰ ਦਿੱਤਾ ਵੱਡਾ ਹਰਾ ਬਟਨ ਦਬਾਓ ਅਤੇ ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਬੋਲੋ।",
      },
      {
        num: "02",
        title: "ਦਵਾਈ ਦਾ ਨਾਮ ਬੋਲੋ",
        desc: "ਕੋਈ ਵੀ ਰਸਾਇਣ, ਬ੍ਰਾਂਡ, ਦੇਸੀ ਨਾਮ, ਟੈਂਕ ਦਾ ਸਾਈਜ਼ ਜਾਂ ਲੱਛਣ ਬੋਲੋ।",
      },
      {
        num: "03",
        title: "ਸਲਾਹ ਸੁਣੋ",
        desc: "ਮਾਤਰਾ, ਦਸਤਾਨੇ-ਮਾਸਕ, ਕਟਾਈ ਦੀ ਉਡੀਕ ਅਤੇ ਐਂਟੀਡੋਟ ਤੁਰੰਤ ਸੁਣੋ।",
      },
    ],
    exampleEyebrow: "ਆਵਾਜ਼ ਤੋਂ ਸੁਰੱਖਿਆ ਕਾਰਡ",
    exampleTitle: "ਇੱਕ ਵਾਕ ਬੋਲਣ ਨਾਲ ਪੂਰਾ ਸੁਰੱਖਿਆ ਕਾਰਡ ਬਣਦਾ ਹੈ।",
    exampleSubtitle: "ਟੈਂਕ ਦੇ ਹਿਸਾਬ ਨਾਲ ਮਾਤਰਾ ਆਪੇ ਕੱਢੀ ਜਾਂਦੀ ਹੈ — AI ਅੰਦਾਜ਼ਾ ਨਹੀਂ ਲਾਉਂਦਾ।",
    spokenTag: "ਕਿਸਾਨ ਬੋਲਿਆ",
    spokenPhrase: '"Monocrotophos 30 ਲੀਟਰ ਟੈਂਕ"',
    morphBadge: "ਸਹੀ ਗਣਨਾ",
    exampleCardChem: "Monocrotophos",
    exampleCardHazard: "ਬਹੁਤ ਖ਼ਤਰਨਾਕ — ਲਾਲ ਲੇਬਲ",
    exampleMetrics: [
      { label: "ਮਾਤਰਾ", value: "30–40 ml", sub: "30 ਲੀਟਰ ਟੈਂਕ" },
      { label: "ਸੁਰੱਖਿਆ ਕੱਪੜੇ", value: "ਦਸਤਾਨੇ, ਮਾਸਕ, ਬੂਟ", sub: "ਪੂਰੀਆਂ ਬਾਹਾਂ" },
      { label: "ਖੇਤ ਵਿੱਚ ਵਾਪਸੀ", value: "48 ਘੰਟੇ ਬਾਅਦ", sub: "ਸੁਰੱਖਿਅਤ ਦਾਖਲਾ" },
      { label: "ਕਟਾਈ ਉਡੀਕ", value: "21 ਦਿਨ", sub: "ਕਟਾਈ ਤੋਂ ਪਹਿਲਾਂ" },
    ],
    langsEyebrow: "ਛੇ ਭਾਰਤੀ ਭਾਸ਼ਾਵਾਂ",
    langsTitle: "ਆਪਣੇ ਖੇਤ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਖੁੱਲ੍ਹ ਕੇ ਬੋਲੋ।",
    langsSubtitle: "ਪੂਰੀ ਸਾਈਟ ਅਤੇ ਆਵਾਜ਼ ਬਦਲਣ ਲਈ ਕਿਸੇ ਵੀ ਭਾਸ਼ਾ ਕਾਰਡ 'ਤੇ ਟੈਪ ਕਰੋ।",
    langsSamples: [
      { code: "en-IN", name: "English", sample: '"Chlorpyrifos 30 litre tank"', tag: "en-IN" },
      { code: "hi-IN", name: "हिन्दी (Hindi)", sample: '"मोनोक्रोटोफोस 15 लीटर टैंक में कितना डालें"', tag: "hi-IN" },
      { code: "mr-IN", name: "मराठी (Marathi)", sample: '"क्लोरोपायरिफॉस फवारताना काय काळजी घ्यावी?"', tag: "mr-IN" },
      { code: "te-IN", name: "తెలుగు (Telugu)", sample: '"మోనోక్రోటోఫాస్ 30 లీటర్ల ట్యాంక్‌లో ఎంత కలపాలి?"', tag: "te-IN" },
      { code: "kn-IN", name: "ಕನ್ನಡ (Kannada)", sample: '"ಬೇವಿನ ಎಣ್ಣೆ 20 ಲೀಟರ್ ಟ್ಯಾಂಕ್ ಪ್ರಮಾಣ ಎಷ್ಟು?"', tag: "kn-IN" },
      { code: "pa-IN", name: "ਪੰਜਾਬੀ (Punjabi)", sample: '"ਮੋਨੋਕਰੋਟੋਫਾਸ 15 ਲੀਟਰ ਟੈਂਕ ਵਿੱਚ ਕਿੰਨਾ ਪਾਉਣਾ ਹੈ?"', tag: "pa-IN" },
    ],
    safetyEyebrow: "ਸੁਰੱਖਿਆ ਗਾਰੰਟੀ",
    safetyTitle: "AI ਕਦੇ ਵੀ ਮਾਤਰਾ ਜਾਂ ਐਂਟੀਡੋਟ ਦਾ ਅੰਦਾਜ਼ਾ ਨਹੀਂ ਲਗਾਉਂਦਾ।",
    safetySubtitle: "ਹਰ ਅੰਕੜਾ 50 ਭਾਰਤੀ ਕੀਟਨਾਸ਼ਕਾਂ ਦੀ ਤੈਅ ਸੂਚੀ ਵਿੱਚੋਂ ਹੀ ਆਉਂਦਾ ਹੈ।",
    safetyCards: [
      {
        badge: "ਕੋਈ AI ਅੰਦਾਜ਼ਾ ਨਹੀਂ",
        title: "ਤੈਅ 50-ਕੀਟਨਾਸ਼ਕ ਸੂਚੀ",
        desc: "ਮਾਤਰਾ, ਕਟਾਈ ਦੇ ਦਿਨ, ਦਾਖਲੇ ਦੇ ਘੰਟੇ ਅਤੇ ਐਂਟੀਡੋਟ ਹਮੇਸ਼ਾ ਪੱਕੇ ਡੇਟਾ ਤੋਂ ਆਉਂਦੇ ਹਨ।",
        accent: "green",
      },
      {
        badge: "ਐਮਰਜੈਂਸੀ ਪਹਿਲਾਂ",
        title: "ਤੁਰੰਤ 108 ਕਾਲ ਸਕ੍ਰੀਨ",
        desc: "ਚੱਕਰ, ਉਲਟੀ, ਜਲਨ ਜਾਂ ਨਿਗਲਣ ਵਰਗੇ ਸ਼ਬਦ ਬੋਲਦੇ ਹੀ ਪਹਿਲਾਂ ਲਾਲ 108 ਸਕ੍ਰੀਨ ਖੁੱਲ੍ਹਦੀ ਹੈ।",
        accent: "red",
      },
      {
        badge: "ਪਾਬੰਦੀ ਚੇਤਾਵਨੀ",
        title: "ਪਾਬੰਦੀਸ਼ੁਦਾ ਦਵਾਈਆਂ 'ਤੇ ਰੋਕ",
        desc: "Endosulfan, Methyl Parathion, Dichlorvos ਅਤੇ Phorate 'ਤੇ ਤੁਰੰਤ ਪਾਬੰਦੀ ਚੇਤਾਵਨੀ ਦਿਸਦੀ ਹੈ।",
        accent: "yellow",
      },
      {
        badge: "ਅਗਲੇ ਸਵਾਲ",
        title: "ਨਾਮ ਦੁਬਾਰਾ ਬੋਲੇ ਬਿਨਾਂ ਪੁੱਛੋ",
        desc: 'ਇੱਕ ਦਵਾਈ ਪੁੱਛਣ ਤੋਂ ਬਾਅਦ ਸਿੱਧਾ ਪੁੱਛੋ — "ਕਟਾਈ ਕਦੋਂ?" ਜਾਂ "30 ਲੀਟਰ ਟੈਂਕ"।',
        accent: "blue",
      },
    ],
    partnersEyebrow: "ਡੀਲਰਾਂ, FPO ਅਤੇ ਖੇਤੀ ਬ੍ਰਾਂਡਾਂ ਲਈ",
    partnersTitle: "ਹਰ ਬੋਤਲ ਅਤੇ ਦੁਕਾਨ ਦੇ ਕਾਊਂਟਰ 'ਤੇ ਆਵਾਜ਼ ਰਾਹੀਂ ਸਹਾਇਤਾ।",
    partnersSubtitle: "ਹਰ ਕੀਟਨਾਸ਼ਕ ਲਈ ਸਿੱਧਾ QR ਲਿੰਕ ਹੈ ਜੋ ਸਿੱਧਾ ਸੁਰੱਖਿਆ ਕਾਰਡ ਖੋਲ੍ਹਦਾ ਹੈ।",
    partnerCards: [
      {
        title: "Chlorpyrifos ਬੋਤਲ QR",
        desc: "ਪੀਲੇ ਲੇਬਲ ਵਾਲੀਆਂ ਬੋਤਲਾਂ ਲਈ ਸਿੱਧਾ ਲਿੰਕ (/q/chlorpyrifos)।",
        linkLabel: "/q/chlorpyrifos ਖੋਲ੍ਹੋ",
        href: "/q/chlorpyrifos",
      },
      {
        title: "Monocrotophos ਚੇਤਾਵਨੀ QR",
        desc: "ਲਾਲ ਲੇਬਲ ਅਤੇ ਐਂਟੀਡੋਟ ਜਾਣਕਾਰੀ ਲਈ ਸਿੱਧਾ ਲਿੰਕ (/q/monocrotophos)।",
        linkLabel: "/q/monocrotophos ਖੋਲ੍ਹੋ",
        href: "/q/monocrotophos",
      },
      {
        title: "Endosulfan ਪਾਬੰਦੀ QR",
        desc: "ਭਾਰਤ ਵਿੱਚ ਪਾਬੰਦੀਸ਼ੁਦਾ ਦਵਾਈ ਦੀ ਚੇਤਾਵਨੀ ਦਿਖਾਉਂਦਾ ਲਿੰਕ (/q/endosulfan)।",
        linkLabel: "/q/endosulfan ਖੋਲ੍ਹੋ",
        href: "/q/endosulfan",
      },
    ],
    partnerOpenAppBtn: "ਵਾਇਸ ਐਪ ਖੋਲ੍ਹੋ",
    partnerGithubBtn: "GitHub 'ਤੇ ਦੇਖੋ",
    closingTitle: "ਆਪਣੀ ਆਵਾਜ਼ ਵਿੱਚ ਪਰਖਣ ਲਈ ਤਿਆਰ ਹੋ?",
    closingSubtitle: "ਹੇਠਾਂ ਟੈਪ ਕਰੋ, ਦਵਾਈ ਦਾ ਨਾਮ ਬੋਲੋ ਅਤੇ ਛੇ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਸਲਾਹ ਸੁਣੋ।",
    closingCta: "ਹੁਣੇ ਬੋਲੋ",
    footerNote: "SpraySafe • 50 ਭਾਰਤੀ ਕੀਟਨਾਸ਼ਕਾਂ ਦੀ ਸੂਚੀ • ਸਪਰੇਅ ਤੋਂ ਪਹਿਲਾਂ ਬੋਤਲ ਦਾ ਲੇਬਲ ਵੀ ਦੇਖੋ।",
  },
};
