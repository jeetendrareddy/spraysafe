import type { LabelColor, PpeKey, SupportedLanguage } from "./types";

export interface LanguageOption {
  code: SupportedLanguage;
  pillLabel: string;
  nativeName: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "en-IN", pillLabel: "English", nativeName: "English" },
  { code: "hi-IN", pillLabel: "Hindi", nativeName: "हिन्दी" },
  { code: "mr-IN", pillLabel: "मराठी", nativeName: "मराठी" },
  { code: "te-IN", pillLabel: "తెలుగు", nativeName: "తెలుగు" },
  { code: "kn-IN", pillLabel: "ಕನ್ನಡ", nativeName: "ಕನ್ನಡ" },
  { code: "pa-IN", pillLabel: "ਪੰਜਾਬੀ", nativeName: "ਪੰਜਾਬੀ" },
];

export interface UiStrings {
  brandName: string;
  tagline: string;
  voiceLanguageLabel: string;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  steps: { title: string; desc: string }[];
  readyBadge: string;
  listeningBadge: string;
  sayPesticide: string;
  mobileSubhead: string;
  desktopSubhead: string;
  tapMicAndSpeak: string;
  tryChipsMobile: [string, string];
  tryChipsDesktop: [string, string];
  instantGuidance: string;
  mobileFooterTag: string;
  listeningTitle: string;
  listeningSubtitle: string;
  youAreSaying: string;
  youAsked: string;
  responseSectionTitle: string;
  responseSectionSubtitle: string;
  needAnotherQuestion: string;
  tapMicToSpeak: string;
  askAnotherQuestion: string;
  dilutionLabel: string;
  ppeLabel: string;
  reentryLabel: string;
  phiLabel: string;
  tankLabel: (litres: number) => string;
  afterHours: (hours: number) => string;
  reenterField: string;
  daysUnit: (days: number) => string;
  noHarvestBefore: (days: number) => string;
  ifSwallowed: string;
  tellDoctor: string;
  doctorSupervision: string;
  sampleDisclaimer: string;
  repeatBtn: string;
  emergencyBtn: string;
  bannedBadge: string;
  dangerTitle: string;
  emergencySteps: string[];
  call108: string;
  takeBottle: string;
  desktopEmergencyFooter: string;
  backBtn: string;
  notFoundTitle: string;
  notFoundDesktopSubhead: string;
  notFoundDesktopHelp: string;
  notFoundSubtitle: string;
  takePhotoMobile: string;
  takePhotoDesktop: string;
  tapToTryAgain: string;
  voiceNotClearError: string;
  browserBannerText: string;
  aiBannerText: string;
  footerLeft: string;
  footerRight: string;
  disambiguationTitle: string;
  disambiguationSubtitle: string;
  labelColors: Record<LabelColor, string>;
  ppeNames: Record<PpeKey, string>;
}

export const UI_STRINGS: Record<SupportedLanguage, UiStrings> = {
  "en-IN": {
    brandName: "SpraySafe",
    tagline: "Your safety, your voice",
    voiceLanguageLabel: "Voice language",
    eyebrow: "VOICE-FIRST PESTICIDE SAFETY",
    heroTitle: "Safety guidance, in your own voice.",
    heroSubtitle:
      "Say a pesticide name and hear safety guidance. No keyboard. One button to get started.",
    steps: [
      { title: "Tap the mic", desc: "Press the green button once to start" },
      {
        title: "Say pesticide name",
        desc: "Speak the brand or chemical name clearly",
      },
      {
        title: "Hear safety guidance",
        desc: "Get instant dilution, PPE & harvest safety",
      },
    ],
    readyBadge: "Ready",
    listeningBadge: "Listening",
    sayPesticide: "Say your pesticide name",
    mobileSubhead: "Tap the mic for dilution, PPE & harvest info",
    desktopSubhead: "Ask about dilution, PPE, or re-entry",
    tapMicAndSpeak: "Tap the mic and speak",
    tryChipsMobile: ['Try: "Monocrotophos 15L"', 'Try: "Harvest wait?"'],
    tryChipsDesktop: [
      'Try: "Monocrotophos 15 L tank"',
      'Try: "PPE for spraying?"',
    ],
    instantGuidance: "Instant English voice guidance",
    mobileFooterTag: "Safety guidance • In your language",
    listeningTitle: "Listening...",
    listeningSubtitle: "Listening... keep speaking",
    youAreSaying: "You are saying",
    youAsked: "You asked",
    responseSectionTitle: "Pesticide safety",
    responseSectionSubtitle: "Guidance for your voice question",
    needAnotherQuestion: "Need to ask something else?",
    tapMicToSpeak: "Tap the mic to speak",
    askAnotherQuestion: "Ask another question",
    dilutionLabel: "Dilution",
    ppeLabel: "PPE",
    reentryLabel: "Re-entry",
    phiLabel: "PHI (Harvest)",
    tankLabel: (l) => `${l} L tank`,
    afterHours: (h) => `After ${h} hours`,
    reenterField: "Re-enter field",
    daysUnit: (d) => `${d} days`,
    noHarvestBefore: (d) => `No harvest before ${d} days`,
    ifSwallowed: "If swallowed accidentally:",
    tellDoctor: "Tell the doctor:",
    doctorSupervision: "For use under medical supervision only",
    sampleDisclaimer: "Sample guidance · verify the product label",
    repeatBtn: "Repeat",
    emergencyBtn: "Emergency",
    bannedBadge: "BANNED IN INDIA — DO NOT USE",
    dangerTitle: "Danger! Poisoning symptoms!",
    emergencySteps: [
      "Remove contaminated clothes immediately",
      "Wash skin with soap and water",
      "Do not induce vomiting",
      "Go to the hospital immediately",
    ],
    call108: "Call 108",
    takeBottle: "Take the pesticide bottle or label with you.",
    desktopEmergencyFooter: "Get help immediately. Show the bottle to the doctor.",
    backBtn: "Back",
    notFoundTitle: "Pesticide not found",
    notFoundDesktopSubhead: "Let's try that again.",
    notFoundDesktopHelp:
      "Say the name again, slowly and clearly. You can also take a photo of the bottle label.",
    notFoundSubtitle: "Please say the name again",
    takePhotoMobile: "Take a photo",
    takePhotoDesktop: "Take a bottle photo",
    tapToTryAgain: "Tap to try again",
    voiceNotClearError:
      "Voice was not clear. Please move closer and speak again.",
    browserBannerText:
      "Browser voice active. Add API key for smarter responses.",
    aiBannerText: "AI enhanced voice active.",
    footerLeft: "Ask by voice. Stay safe.",
    footerRight: "English • No typing needed",
    disambiguationTitle: "Did you mean one of these?",
    disambiguationSubtitle: "Tap or speak the exact pesticide name",
    labelColors: {
      Red: "Extremely hazardous — Red label",
      Yellow: "Highly hazardous — Yellow label",
      Blue: "Moderately hazardous — Blue label",
      Green: "Low hazard — Green label",
    },
    ppeNames: {
      gloves: "Gloves",
      mask: "Mask",
      boots: "Boots",
      goggles: "Goggles",
      apron: "Apron",
      full_sleeves: "Full sleeves",
    },
  },
  "hi-IN": {
    brandName: "SpraySafe",
    tagline: "आपकी सुरक्षा, आपकी आवाज़",
    voiceLanguageLabel: "आवाज़ की भाषा",
    eyebrow: "आवाज़ से कीटनाशक सुरक्षा",
    heroTitle: "सुरक्षा जानकारी, आपकी अपनी आवाज़ में।",
    heroSubtitle:
      "दवाई का नाम बोलें और सही सुरक्षा जानकारी सुनें। लिखने की ज़रूरत नहीं। बस एक बटन दबाएँ।",
    steps: [
      { title: "माइक दबाएँ", desc: "शुरू करने के लिए हरा बटन दबाएँ" },
      { title: "दवाई का नाम बोलें", desc: "दवाई या ब्रांड का नाम साफ बोलें" },
      {
        title: "सुरक्षा निर्देश सुनें",
        desc: "सही मात्रा, सुरक्षा कपड़े और कटाई समय जानें",
      },
    ],
    readyBadge: "तैयार",
    listeningBadge: "सुन रहा हूँ",
    sayPesticide: "अपनी दवाई का नाम बोलिए",
    mobileSubhead: "मात्रा, सुरक्षा और कटाई समय जानने के लिए बोलें",
    desktopSubhead: "मात्रा, सुरक्षा कपड़े या खेत में जाने का समय पूछें",
    tapMicAndSpeak: "माइक दबाएँ और बोलें",
    tryChipsMobile: ['बोलें: "Monocrotophos 15L"', 'बोलें: "कटाई कब करें?"'],
    tryChipsDesktop: ['बोलें: "Monocrotophos 15 लीटर"', 'बोलें: "स्प्रे में क्या पहनें?"'],
    instantGuidance: "तुरंत हिन्दी में आवाज़ मार्गदर्शन",
    mobileFooterTag: "सुरक्षा जानकारी • आपकी भाषा में",
    listeningTitle: "सुन रहा हूँ...",
    listeningSubtitle: "सुन रहा हूँ... बोलते रहें",
    youAreSaying: "आप कह रहे हैं",
    youAsked: "आपने पूछा",
    responseSectionTitle: "दवाई की सुरक्षा जानकारी",
    responseSectionSubtitle: "आपके सवाल का जवाब",
    needAnotherQuestion: "कुछ और पूछना है?",
    tapMicToSpeak: "बोलने के लिए माइक दबाएँ",
    askAnotherQuestion: "कुछ और पूछें?",
    dilutionLabel: "मात्रा",
    ppeLabel: "सुरक्षा",
    reentryLabel: "दोबारा प्रवेश",
    phiLabel: "कटाई (PHI)",
    tankLabel: (l) => `${l} लीटर टैंक`,
    afterHours: (h) => `${h} घंटे बाद`,
    reenterField: "खेत में जाएँ",
    daysUnit: (d) => `${d} दिन पहले`,
    noHarvestBefore: (d) => `${d} दिन से पहले फसल न काटें`,
    ifSwallowed: "अगर गलती से खा लिया:",
    tellDoctor: "डॉक्टर को बोलें:",
    doctorSupervision: "केवल डॉक्टर की निगरानी में उपयोग",
    sampleDisclaimer: "नमूना जानकारी · बोतल के लेबल की पुष्टि करें",
    repeatBtn: "फिर सुनें",
    emergencyBtn: "आपात",
    bannedBadge: "भारत में प्रतिबंधित — उपयोग न करें",
    dangerTitle: "ख़तरा! ज़हर के लक्षण!",
    emergencySteps: [
      "दूषित कपड़े तुरंत उतारें",
      "साबुन और पानी से त्वचा धोएँ",
      "उल्टी न कराएँ",
      "तुरंत अस्पताल जाएँ",
    ],
    call108: "108 को कॉल करें",
    takeBottle: "दवाई की बोतल साथ ले जाएँ।",
    desktopEmergencyFooter: "तुरंत मदद लें। डॉक्टर को बोतल दिखाएँ।",
    backBtn: "वापस",
    notFoundTitle: "यह दवाई मेरे पास नहीं है",
    notFoundDesktopSubhead: "आइए फिर से कोशिश करें।",
    notFoundDesktopHelp:
      "कृपया दवाई का नाम फिर से साफ बोलें, या बोतल के लेबल की फ़ोटो खींचें।",
    notFoundSubtitle: "कृपया दवाई का नाम दोबारा बोलें",
    takePhotoMobile: "बोतल की फ़ोटो",
    takePhotoDesktop: "बोतल की फ़ोटो खींचें",
    tapToTryAgain: "दोबारा बोलने के लिए दबाएँ",
    voiceNotClearError:
      "आवाज़ साफ़ नहीं आई। थोड़ा पास आके फिर बोलिए।",
    browserBannerText:
      "ब्राउज़र आवाज़ चालू है। बेहतर जवाब के लिए API key जोड़ें।",
    aiBannerText: "AI स्मार्ट आवाज़ सक्रिय है।",
    footerLeft: "आवाज़ से पूछें। सुरक्षित रहें।",
    footerRight: "हिन्दी • टाइपिंग की ज़रूरत नहीं",
    disambiguationTitle: "क्या आपका मतलब इनमें से एक है?",
    disambiguationSubtitle: "सही दवाई चुनें या दोबारा बोलें",
    labelColors: {
      Red: "बहुत खतरनाक — लाल लेबल",
      Yellow: "खतरनाक — पीला लेबल",
      Blue: "मध्यम खतरनाक — नीला लेबल",
      Green: "कम खतरनाक — हरा लेबल",
    },
    ppeNames: {
      gloves: "दस्ताने",
      mask: "मास्क",
      boots: "बूट",
      goggles: "चश्मा",
      apron: "एप्रन",
      full_sleeves: "पूरी आस्तीन के कपड़े",
    },
  },
  "mr-IN": {
    brandName: "SpraySafe",
    tagline: "तुमची सुरक्षा, तुमचा आवाज",
    voiceLanguageLabel: "आवाजाची भाषा",
    eyebrow: "आवाजातून कीटकनाशक सुरक्षा",
    heroTitle: "सुरक्षा माहिती, तुमच्या स्वतःच्या आवाजात.",
    heroSubtitle:
      "औषधाचे नाव बोला आणि सुरक्षित वापर ऐका. टायपिंगची गरज नाही. फक्त एक बटण दाबा.",
    steps: [
      { title: "माइक दाबा", desc: "सुरू करण्यासाठी हिरवे बटण दाबा" },
      { title: "औषधाचे नाव बोला", desc: "औषध किंवा ब्रँडचे नाव स्पष्ट बोला" },
      {
        title: "सुरक्षा माहिती ऐका",
        desc: "प्रमाण, सुरक्षा साधने आणि कापणी वेळ जाणून घ्या",
      },
    ],
    readyBadge: "तयार",
    listeningBadge: "ऐकत आहे",
    sayPesticide: "औषधाचे नाव बोला",
    mobileSubhead: "प्रमाण, सुरक्षा आणि कापणी माहितीसाठी बोला",
    desktopSubhead: "प्रमाण, सुरक्षा साधने किंवा शेतात जाण्याची वेळ विचारा",
    tapMicAndSpeak: "माइक दाबा आणि बोला",
    tryChipsMobile: ['बोला: "Monocrotophos 15L"', 'बोला: "कापणी कधी करावी?"'],
    tryChipsDesktop: ['बोला: "Monocrotophos 15 लिटर"', 'बोला: "फवारणीत काय घालावे?"'],
    instantGuidance: "त्वरित मराठी आवाजात मार्गदर्शन",
    mobileFooterTag: "सुरक्षा मार्गदर्शन • तुमच्या भाषेत",
    listeningTitle: "ऐकत आहे...",
    listeningSubtitle: "ऐकत आहे... बोलत रहा",
    youAreSaying: "तुम्ही म्हणत आहात",
    youAsked: "तुम्ही विचारले",
    responseSectionTitle: "कीटकनाशक सुरक्षा",
    responseSectionSubtitle: "तुमच्या प्रश्नाचे उत्तर",
    needAnotherQuestion: "दुसरा प्रश्न विचारायचा आहे का?",
    tapMicToSpeak: "बोलण्यासाठी माइक दाबा",
    askAnotherQuestion: "दुसरा प्रश्न विचारा",
    dilutionLabel: "प्रमाण",
    ppeLabel: "सुरक्षा साधने",
    reentryLabel: "पुन्हा प्रवेश",
    phiLabel: "कापणी (PHI)",
    tankLabel: (l) => `${l} लिटर टाकी`,
    afterHours: (h) => `${h} तासांनंतर`,
    reenterField: "शेतात जा",
    daysUnit: (d) => `${d} दिवस आधी`,
    noHarvestBefore: (d) => `${d} दिवसांआधी पीक कापू नका`,
    ifSwallowed: "चुकून गिळल्यास:",
    tellDoctor: "डॉक्टरांना सांगा:",
    doctorSupervision: "केवळ डॉक्टरांच्या देखरेखीखाली",
    sampleDisclaimer: "नमुना माहिती · लेबलची खात्री करा",
    repeatBtn: "पुन्हा ऐका",
    emergencyBtn: "तातडीची",
    bannedBadge: "भारतात बंदी — वापरू नका",
    dangerTitle: "धोका! विषबाधेची लक्षणे!",
    emergencySteps: [
      "दूषित कपडे ताबडतोब काढा",
      "साबण आणि पाण्याने त्वचा धुवा",
      "उलटी करू नका",
      "ताबडतोब रुग्णालयात जा",
    ],
    call108: "108 वर कॉल करा",
    takeBottle: "औषधाची बाटली सोबत घ्या.",
    desktopEmergencyFooter: "तात्काळ मदत घ्या. डॉक्टरांना बाटली दाखवा.",
    backBtn: "मागे",
    notFoundTitle: "हे औषध सापडले नाही",
    notFoundDesktopSubhead: "पुन्हा प्रयत्न करूया.",
    notFoundDesktopHelp:
      "कृपया औषधाचे नाव पुन्हा स्पष्ट बोला, किंवा बाटलीचा फोटो काढा.",
    notFoundSubtitle: "कृपया औषधाचे नाव पुन्हा बोला",
    takePhotoMobile: "बाटलीचा फोटो घ्या",
    takePhotoDesktop: "बाटलीचा फोटो घ्या",
    tapToTryAgain: "पुन्हा बोलण्यासाठी दाबा",
    voiceNotClearError:
      "आवाज स्पष्ट आला नाही. कृपया जवळ येऊन पुन्हा बोला.",
    browserBannerText:
      "ब्राउझर आवाज सक्रिय आहे. स्मार्ट उत्तरांसाठी API key जोडा.",
    aiBannerText: "AI आवाज सक्रिय आहे.",
    footerLeft: "आवाजाने विचारा. सुरक्षित रहा.",
    footerRight: "मराठी • टायपिंगची गरज नाही",
    disambiguationTitle: "तुम्हाला यापैकी कोणते म्हणायचे आहे?",
    disambiguationSubtitle: "योग्य औषध निवडा किंवा पुन्हा बोला",
    labelColors: {
      Red: "अत्यंत धोकादायक — लाल लेबल",
      Yellow: "धोकादायक — पिवळे लेबल",
      Blue: "मध्यम धोकादायक — निळे लेबल",
      Green: "कमी धोका — हिरवे लेबल",
    },
    ppeNames: {
      gloves: "हातमोजे",
      mask: "मास्क",
      boots: "बूट",
      goggles: "चष्मा",
      apron: "एप्रन",
      full_sleeves: "पूर्ण बाह्यांचे कपडे",
    },
  },
  "te-IN": {
    brandName: "SpraySafe",
    tagline: "మీ భద్రత, మీ గొంతు",
    voiceLanguageLabel: "మాట భాష",
    eyebrow: "వాయిస్ ఆధారిత పురుగుమందు భద్రత",
    heroTitle: "భద్రతా సమాచారం, మీ స్వంత గొంతులో.",
    heroSubtitle:
      "మందు పేరు చెప్పండి, భద్రతా సూచనలు వినండి. టైప్ చేయనవసరం లేదు. ఒక బటన్ నొక్కండి.",
    steps: [
      { title: "మైక్ నొక్కండి", desc: "ప్రారంభించడానికి ఆకుపచ్చ బటన్ నొక్కండి" },
      { title: "మందు పేరు చెప్పండి", desc: "బ్రాండ్ లేదా రసాయన పేరు స్పష్టంగా చెప్పండి" },
      {
        title: "భద్రతా సూచనలు వినండి",
        desc: "మోతాదు, రక్షణ దుస్తులు మరియు కోత సమయం తెలుసుకోండి",
      },
    ],
    readyBadge: "సిద్ధం",
    listeningBadge: "వింటున్నాను",
    sayPesticide: "మీ మందు పేరు చెప్పండి",
    mobileSubhead: "మోతాదు, భద్రత మరియు కోత వివరాల కోసం మాట్లాడండి",
    desktopSubhead: "మోతాదు, రక్షణ పరికరాలు లేదా పొలంలోకి వెళ్లే సమయం అడగండి",
    tapMicAndSpeak: "మైక్ నొక్కి మాట్లాడండి",
    tryChipsMobile: ['చెప్పండి: "Monocrotophos 15L"', 'చెప్పండి: "కోత ఎప్పుడు?"'],
    tryChipsDesktop: ['చెప్పండి: "Monocrotophos 15 లీటర్లు"', 'చెప్పండి: "స్ప్రేలో ఏమి వేసుకోవాలి?"'],
    instantGuidance: "వెంటనే తెలుగులో వాయిస్ మార్గదర్శనం",
    mobileFooterTag: "భద్రతా సమాచారం • మీ భాషలో",
    listeningTitle: "వింటున్నాను...",
    listeningSubtitle: "వింటున్నాను... మాట్లాడుతూ ఉండండి",
    youAreSaying: "మీరు చెప్తున్నది",
    youAsked: "మీరు అడిగారు",
    responseSectionTitle: "పురుగుమందు భద్రత",
    responseSectionSubtitle: "మీ ప్రశ్నకు సమాధానం",
    needAnotherQuestion: "మరో ప్రశ్న అడగాలా?",
    tapMicToSpeak: "మాట్లాడటానికి మైక్ నొక్కండి",
    askAnotherQuestion: "మరో ప్రశ్న అడగండి",
    dilutionLabel: "మోతాదు",
    ppeLabel: "భద్రత",
    reentryLabel: "మళ్లీ ప్రవేశం",
    phiLabel: "కోత (PHI)",
    tankLabel: (l) => `${l} లీటర్ల ట్యాంక్`,
    afterHours: (h) => `${h} గంటల తర్వాత`,
    reenterField: "పొలంలోకి వెళ్ళండి",
    daysUnit: (d) => `${d} రోజుల ముందు`,
    noHarvestBefore: (d) => `${d} రోజుల ముందు కోయకండి`,
    ifSwallowed: "పొరపాటున మింగితే:",
    tellDoctor: "డాక్టర్‌కు చెప్పండి:",
    doctorSupervision: "డాక్టర్ పర్యవేక్షణలో మాత్రమే",
    sampleDisclaimer: "నమూనా సమాచారం · లేబుల్‌ను సరిచూసుకోండి",
    repeatBtn: "మళ్ళీ వినండి",
    emergencyBtn: "అత్యవసరం",
    bannedBadge: "భారతదేశంలో నిషేధించబడింది — వాడకండి",
    dangerTitle: "ప్రమాదం! విష లక్షణాలు!",
    emergencySteps: [
      "కలుషితమైన బట్టలు వెంటనే తీసివేయండి",
      "సబ్బు మరియు నీటితో చర్మాన్ని కడగండి",
      "వాంతి చేయించవద్దు",
      "వెంటనే ఆసుపత్రికి వెళ్ళండి",
    ],
    call108: "108 కు కాల్ చేయండి",
    takeBottle: "మందు సీసాను వెంట తీసుకెళ్ళండి.",
    desktopEmergencyFooter: "వెంటనే సహాయం తీసుకోండి. డాక్టర్‌కు సీసా చూపించండి.",
    backBtn: "వెనుకకు",
    notFoundTitle: "ఈ మందు దొరకలేదు",
    notFoundDesktopSubhead: "మళ్ళీ ప్రయత్నిద్దాం.",
    notFoundDesktopHelp:
      "దయచేసి మందు పేరు మళ్ళీ స్పష్టంగా చెప్పండి, లేదా సీసా ఫోటో తీయండి.",
    notFoundSubtitle: "దయచేసి మందు పేరు మళ్ళీ చెప్పండి",
    takePhotoMobile: "సీసా ఫోటో తీయండి",
    takePhotoDesktop: "సీసా ఫోటో తీయండి",
    tapToTryAgain: "మళ్ళీ మాట్లాడటానికి నొక్కండి",
    voiceNotClearError:
      "మాట స్పష్టంగా వినిపించలేదు. దయచేసి దగ్గరగా వచ్చి మళ్ళీ చెప్పండి.",
    browserBannerText:
      "బ్రౌజర్ వాయిస్ యాక్టివ్‌గా ఉంది. మెరుగైన సమాధానాల కోసం API key జోడించండి.",
    aiBannerText: "AI వాయిస్ యాక్టివ్‌గా ఉంది.",
    footerLeft: "మాటతో అడగండి. సురక్షితంగా ఉండండి.",
    footerRight: "తెలుగు • టైపింగ్ అవసరం లేదు",
    disambiguationTitle: "వీటిలో మీరు దేని గురించి అడిగారు?",
    disambiguationSubtitle: "సరైన మందును ఎంచుకోండి లేదా మళ్ళీ చెప్పండి",
    labelColors: {
      Red: "అత్యంత ప్రమాదకరం — ఎరుపు లేబుల్",
      Yellow: "ప్రమాదకరం — పసుపు లేబుల్",
      Blue: "మధ్యస్థ ప్రమాదం — నీలం లేబుల్",
      Green: "తక్కువ ప్రమాదం — ఆకుపచ్చ లేబుల్",
    },
    ppeNames: {
      gloves: "గ్లౌజులు",
      mask: "మాస్క్",
      boots: "బూట్లు",
      goggles: "కళ్లద్దాలు",
      apron: "ఆప్రాన్",
      full_sleeves: "పూర్తి చేతుల చొక్కా",
    },
  },
  "pa-IN": {
    brandName: "SpraySafe",
    tagline: "ਤੁਹਾਡੀ ਸੁਰੱਖਿਆ, ਤੁਹਾਡੀ ਆਵਾਜ਼",
    voiceLanguageLabel: "ਆਵਾਜ਼ ਦੀ ਭਾਸ਼ਾ",
    eyebrow: "ਆਵਾਜ਼ ਨਾਲ ਕੀਟਨਾਸ਼ਕ ਸੁਰੱਖਿਆ",
    heroTitle: "ਸੁਰੱਖਿਆ ਜਾਣਕਾਰੀ, ਤੁਹਾਡੀ ਆਪਣੀ ਆਵਾਜ਼ ਵਿੱਚ।",
    heroSubtitle:
      "ਦਵਾਈ ਦਾ ਨਾਮ ਬੋਲੋ ਅਤੇ ਸਹੀ ਸੁਰੱਖਿਆ ਜਾਣਕਾਰੀ ਸੁਣੋ। ਲਿਖਣ ਦੀ ਲੋੜ ਨਹੀਂ। ਬਸ ਇੱਕ ਬਟਨ ਦਬਾਓ।",
    steps: [
      { title: "ਮਾਈਕ ਦਬਾਓ", desc: "ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਹਰਾ ਬਟਨ ਦਬਾਓ" },
      { title: "ਦਵਾਈ ਦਾ ਨਾਮ ਬੋਲੋ", desc: "ਦਵਾਈ ਜਾਂ ਬ੍ਰਾਂਡ ਦਾ ਨਾਮ ਸਾਫ਼ ਬੋਲੋ" },
      {
        title: "ਸੁਰੱਖਿਆ ਜਾਣਕਾਰੀ ਸੁਣੋ",
        desc: "ਸਹੀ ਮਾਤਰਾ, ਸੁਰੱਖਿਆ ਕੱਪੜੇ ਅਤੇ ਕਟਾਈ ਸਮਾਂ ਜਾਣੋ",
      },
    ],
    readyBadge: "ਤਿਆਰ",
    listeningBadge: "ਸੁਣ ਰਿਹਾ ਹਾਂ",
    sayPesticide: "ਆਪਣੀ ਦਵਾਈ ਦਾ ਨਾਮ ਬੋਲੋ",
    mobileSubhead: "ਮਾਤਰਾ, ਸੁਰੱਖਿਆ ਅਤੇ ਕਟਾਈ ਜਾਣਕਾਰੀ ਲਈ ਬੋਲੋ",
    desktopSubhead: "ਮਾਤਰਾ, ਸੁਰੱਖਿਆ ਕੱਪੜੇ ਜਾਂ ਖੇਤ ਵਿੱਚ ਜਾਣ ਦਾ ਸਮਾਂ ਪੁੱਛੋ",
    tapMicAndSpeak: "ਮਾਈਕ ਦਬਾਓ ਅਤੇ ਬੋਲੋ",
    tryChipsMobile: ['ਬੋਲੋ: "Monocrotophos 15L"', 'ਬੋਲੋ: "ਕਟਾਈ ਕਦੋਂ ਕਰੀਏ?"'],
    tryChipsDesktop: ['ਬੋਲੋ: "Monocrotophos 15 ਲੀਟਰ"', 'ਬੋਲੋ: "ਸਪਰੇਅ ਵੇਲੇ ਕੀ ਪਾਈਏ?"'],
    instantGuidance: "ਤੁਰੰਤ ਪੰਜਾਬੀ ਵਿੱਚ ਆਵਾਜ਼ ਜਾਣਕਾਰੀ",
    mobileFooterTag: "ਸੁਰੱਖਿਆ ਜਾਣਕਾਰੀ • ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਵਿੱਚ",
    listeningTitle: "ਸੁਣ ਰਿਹਾ ਹਾਂ...",
    listeningSubtitle: "ਸੁਣ ਰਿਹਾ ਹਾਂ... ਬੋਲਦੇ ਰਹੋ",
    youAreSaying: "ਤੁਸੀਂ ਕਹਿ ਰਹੇ ਹੋ",
    youAsked: "ਤੁਸੀਂ ਪੁੱਛਿਆ",
    responseSectionTitle: "ਦਵਾਈ ਦੀ ਸੁਰੱਖਿਆ",
    responseSectionSubtitle: "ਤੁਹਾਡੇ ਸਵਾਲ ਦਾ ਜਵਾਬ",
    needAnotherQuestion: "ਕੁਝ ਹੋਰ ਪੁੱਛਣਾ ਹੈ?",
    tapMicToSpeak: "ਬੋਲਣ ਲਈ ਮਾਈਕ ਦਬਾਓ",
    askAnotherQuestion: "ਕੁਝ ਹੋਰ ਪੁੱਛੋ?",
    dilutionLabel: "ਮਾਤਰਾ",
    ppeLabel: "ਸੁਰੱਖਿਆ",
    reentryLabel: "ਦੁਬਾਰਾ ਪ੍ਰਵੇਸ਼",
    phiLabel: "ਕਟਾਈ (PHI)",
    tankLabel: (l) => `${l} ਲੀਟਰ ਟੈਂਕ`,
    afterHours: (h) => `${h} ਘੰਟੇ ਬਾਅਦ`,
    reenterField: "ਖੇਤ ਵਿੱਚ ਜਾਓ",
    daysUnit: (d) => `${d} ਦਿਨ ਪਹਿਲਾਂ`,
    noHarvestBefore: (d) => `${d} ਦਿਨਾਂ ਤੋਂ ਪਹਿਲਾਂ ਫ਼ਸਲ ਨਾ ਕੱਟੋ`,
    ifSwallowed: "ਜੇ ਗਲਤੀ ਨਾਲ ਨਿਗਲ ਲਈ:",
    tellDoctor: "ਡਾਕਟਰ ਨੂੰ ਦੱਸੋ:",
    doctorSupervision: "ਸਿਰਫ਼ ਡਾਕਟਰ ਦੀ ਨਿਗਰਾਨੀ ਹੇਠ",
    sampleDisclaimer: "ਨਮੂਨਾ ਜਾਣਕਾਰੀ · ਬੋਤਲ ਦੇ ਲੇਬਲ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ",
    repeatBtn: "ਦੁਬਾਰਾ ਸੁਣੋ",
    emergencyBtn: "ਐਮਰਜੈਂਸੀ",
    bannedBadge: "ਭਾਰਤ ਵਿੱਚ ਪਾਬੰਦੀਸ਼ੁਦਾ — ਨਾ ਵਰਤੋ",
    dangerTitle: "ਖ਼ਤਰਾ! ਜ਼ਹਿਰ ਦੇ ਲੱਛਣ!",
    emergencySteps: [
      "ਗੰਦੇ ਕੱਪੜੇ ਤੁਰੰਤ ਉਤਾਰੋ",
      "ਸਾਬਣ ਅਤੇ ਪਾਣੀ ਨਾਲ ਚਮੜੀ ਧੋਵੋ",
      "ਉਲਟੀ ਨਾ ਕਰਵਾਓ",
      "ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ",
    ],
    call108: "108 'ਤੇ ਕਾਲ ਕਰੋ",
    takeBottle: "ਦਵਾਈ ਦੀ ਬੋਤਲ ਨਾਲ ਲੈ ਜਾਓ।",
    desktopEmergencyFooter: "ਤੁਰੰਤ ਮਦਦ ਲਓ। ਡਾਕਟਰ ਨੂੰ ਬੋਤਲ ਦਿਖਾਓ।",
    backBtn: "ਵਾਪਸ",
    notFoundTitle: "ਇਹ ਦਵਾਈ ਨਹੀਂ ਮਿਲੀ",
    notFoundDesktopSubhead: "ਆਓ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੀਏ।",
    notFoundDesktopHelp:
      "ਕਿਰਪਾ ਕਰਕੇ ਦਵਾਈ ਦਾ ਨਾਮ ਦੁਬਾਰਾ ਸਾਫ਼ ਬੋਲੋ, ਜਾਂ ਬੋਤਲ ਦੀ ਫੋਟੋ ਖਿੱਚੋ।",
    notFoundSubtitle: "ਕਿਰਪਾ ਕਰਕੇ ਦਵਾਈ ਦਾ ਨਾਮ ਦੁਬਾਰਾ ਬੋਲੋ",
    takePhotoMobile: "ਬੋਤਲ ਦੀ ਫੋਟੋ ਲਓ",
    takePhotoDesktop: "ਬੋਤਲ ਦੀ ਫੋਟੋ ਲਓ",
    tapToTryAgain: "ਦੁਬਾਰਾ ਬੋਲਣ ਲਈ ਦਬਾਓ",
    voiceNotClearError:
      "ਆਵਾਜ਼ ਸਾਫ਼ ਨਹੀਂ ਆਈ। ਕਿਰਪਾ ਕਰਕੇ ਨੇੜੇ ਆ ਕੇ ਦੁਬਾਰਾ ਬੋਲੋ।",
    browserBannerText:
      "ਬ੍ਰਾਊਜ਼ਰ ਆਵਾਜ਼ ਚਾਲੂ ਹੈ। ਬਿਹਤਰ ਜਵਾਬ ਲਈ API key ਸ਼ਾਮਲ ਕਰੋ।",
    aiBannerText: "AI ਆਵਾਜ਼ ਚਾਲੂ ਹੈ।",
    footerLeft: "ਆਵਾਜ਼ ਨਾਲ ਪੁੱਛੋ। ਸੁਰੱਖਿਅਤ ਰਹੋ।",
    footerRight: "ਪੰਜਾਬੀ • ਟਾਈਪਿੰਗ ਦੀ ਲੋੜ ਨਹੀਂ",
    disambiguationTitle: "ਕੀ ਤੁਹਾਡਾ ਮਤਲਬ ਇਹਨਾਂ ਵਿੱਚੋਂ ਇੱਕ ਹੈ?",
    disambiguationSubtitle: "ਸਹੀ ਦਵਾਈ ਚੁਣੋ ਜਾਂ ਦੁਬਾਰਾ ਬੋਲੋ",
    labelColors: {
      Red: "ਬਹੁਤ ਖ਼ਤਰਨਾਕ — ਲਾਲ ਲੇਬਲ",
      Yellow: "ਖ਼ਤਰਨਾਕ — ਪੀਲਾ ਲੇਬਲ",
      Blue: "ਦਰਮਿਆਨਾ ਖ਼ਤਰਾ — ਨੀਲਾ ਲੇਬਲ",
      Green: "ਘੱਟ ਖ਼ਤਰਾ — ਹਰਾ ਲੇਬਲ",
    },
    ppeNames: {
      gloves: "ਦਸਤਾਨੇ",
      mask: "ਮਾਸਕ",
      boots: "ਬੂਟ",
      goggles: "ਐਨਕਾਂ",
      apron: "ਐਪਰਨ",
      full_sleeves: "ਪੂਰੀਆਂ ਬਾਹਾਂ ਦੇ ਕੱਪੜੇ",
    },
  },
  "kn-IN": {
    brandName: "SpraySafe",
    tagline: "ನಿಮ್ಮ ಸುರಕ್ಷತೆ, ನಿಮ್ಮ ಧ್ವನಿ",
    voiceLanguageLabel: "ಮಾತಿನ ಭಾಷೆ",
    eyebrow: "ಧ್ವನಿ ಆಧಾರಿತ ಕೀಟನಾಶಕ ಸುರಕ್ಷತೆ",
    heroTitle: "ಸುರಕ್ಷತಾ ಮಾಹಿತಿ, ನಿಮ್ಮದೇ ಧ್ವನಿಯಲ್ಲಿ.",
    heroSubtitle:
      "ಕೀಟನಾಶಕದ ಹೆಸರನ್ನು ಹೇಳಿ, ಸುರಕ್ಷತಾ ಸೂಚನೆಗಳನ್ನು ಕೇಳಿ. ಟೈಪ್ ಮಾಡುವ ಅಗತ್ಯವಿಲ್ಲ. ಒಂದೇ ಬಟನ್ ಒತ್ತಿ.",
    steps: [
      { title: "ಮೈಕ್ ಒತ್ತಿ", desc: "ಪ್ರಾರಂಭಿಸಲು ಹಸಿರು ಬಟನ್ ಒಮ್ಮೆ ಒತ್ತಿ" },
      { title: "ಔಷಧಿಯ ಹೆಸರು ಹೇಳಿ", desc: "ಬ್ರ್ಯಾಂಡ್ ಅಥವಾ ರಾಸಾಯನಿಕದ ಹೆಸರನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಹೇಳಿ" },
      {
        title: "ಸುರಕ್ಷತಾ ಸೂಚನೆಗಳನ್ನು ಕೇಳಿ",
        desc: "ಪ್ರಮಾಣ, ರಕ್ಷಣಾ ಕವಚ ಮತ್ತು ಕೊಯ್ಲು ಸಮಯವನ್ನು ತಿಳಿಯಿರಿ",
      },
    ],
    readyBadge: "ಸಿದ್ಧ",
    listeningBadge: "ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ",
    sayPesticide: "ನಿಮ್ಮ ಕೀಟನಾಶಕದ ಹೆಸರು ಹೇಳಿ",
    mobileSubhead: "ಪ್ರಮಾಣ, ಸುರಕ್ಷತೆ ಮತ್ತು ಕೊಯ್ಲು ಮಾಹಿತಿಗಾಗಿ ಮಾತನಾಡಿ",
    desktopSubhead: "ಪ್ರಮಾಣ, ರಕ್ಷಣಾ ಸಾಧನಗಳು ಅಥವಾ ಹೊಲಕ್ಕೆ ಪ್ರವೇಶಿಸುವ ಸಮಯ ಕೇಳಿ",
    tapMicAndSpeak: "ಮೈಕ್ ಒತ್ತಿ ಮಾತನಾಡಿ",
    tryChipsMobile: ['ಹೇಳಿ: "Monocrotophos 15L"', 'ಹೇಳಿ: "ಕೊಯ್ಲು ಯಾವಾಗ?"'],
    tryChipsDesktop: ['ಹೇಳಿ: "Monocrotophos 15 ಲೀಟರ್"', 'ಹೇಳಿ: "ಸಿಂಪಡಿಸುವಾಗ ಏನು ಧರಿಸಬೇಕು?"'],
    instantGuidance: "ತಕ್ಷಣ ಕನ್ನಡದಲ್ಲಿ ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ",
    mobileFooterTag: "ಸುರಕ್ಷತಾ ಮಾಹಿತಿ • ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ",
    listeningTitle: "ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ...",
    listeningSubtitle: "ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ... ಮಾತನಾಡುತ್ತಾ ಇರಿ",
    youAreSaying: "ನೀವು ಹೇಳುತ್ತಿರುವುದು",
    youAsked: "ನೀವು ಕೇಳಿದ್ದು",
    responseSectionTitle: "ಕೀಟನಾಶಕ ಸುರಕ್ಷತೆ",
    responseSectionSubtitle: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರ",
    needAnotherQuestion: "ಮತ್ತೊಂದು ಪ್ರಶ್ನೆ ಕೇಳಬೇಕೇ?",
    tapMicToSpeak: "ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿ",
    askAnotherQuestion: "ಮತ್ತೊಂದು ಪ್ರಶ್ನೆ ಕೇಳಿ",
    dilutionLabel: "ಪ್ರಮಾಣ",
    ppeLabel: "ಸುರಕ್ಷತೆ",
    reentryLabel: "ಮರು ಪ್ರವೇಶ",
    phiLabel: "ಕೊಯ್ಲು (PHI)",
    tankLabel: (l) => `${l} ಲೀಟರ್ ಟ್ಯಾಂಕ್`,
    afterHours: (h) => `${h} ಗಂಟೆಗಳ ನಂತರ`,
    reenterField: "ಹೊಲಕ್ಕೆ ಪ್ರವೇಶಿಸಿ",
    daysUnit: (d) => `${d} ದಿನಗಳ ಮೊದಲು`,
    noHarvestBefore: (d) => `${d} ದಿನಗಳ ಮೊದಲು ಕೊಯ್ಲು ಮಾಡಬೇಡಿ`,
    ifSwallowed: "ಆಕಸ್ಮಿಕವಾಗಿ ನುಂಗಿದರೆ:",
    tellDoctor: "ವೈದ್ಯರಿಗೆ ತಿಳಿಸಿ:",
    doctorSupervision: "ವೈದ್ಯರ ಮೇಲ್ವಿಚಾರಣೆಯಲ್ಲಿ ಮಾತ್ರ",
    sampleDisclaimer: "ಮಾದರಿ ಮಾಹಿತಿ · ಬಾಟಲಿ ಲೇಬಲ್ ಪರಿಶೀಲಿಸಿ",
    repeatBtn: "ಮತ್ತೆ ಕೇಳಿ",
    emergencyBtn: "ತುರ್ತು",
    bannedBadge: "ಭಾರತದಲ್ಲಿ ನಿಷೇಧಿಸಲಾಗಿದೆ — ಬಳಸಬೇಡಿ",
    dangerTitle: "ಅಪಾಯ! ವಿಷದ ಲಕ್ಷಣಗಳು!",
    emergencySteps: [
      "ಕಲುಷಿತವಾದ ಬಟ್ಟೆಗಳನ್ನು ತಕ್ಷಣ ತೆಗೆಯಿರಿ",
      "ಸಾಬೂನು ಮತ್ತು ನೀರಿನಿಂದ ಚರ್ಮವನ್ನು ತೊಳೆಯಿರಿ",
      "ವಾಂತಿ ಮಾಡಿಸಬೇಡಿ",
      "ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ",
    ],
    call108: "108 ಕ್ಕೆ ಕರೆ ಮಾಡಿ",
    takeBottle: "ಔಷಧಿ ಬಾಟಲಿಯನ್ನು ಜೊತೆಗೆ ತೆಗೆದುಕೊಂಡು ಹೋಗಿ.",
    desktopEmergencyFooter: "ತಕ್ಷಣ ಸಹಾಯ ಪಡೆಯಿರಿ. ವೈದ್ಯರಿಗೆ ಬಾಟಲಿ ತೋರಿಸಿ.",
    backBtn: "ಹಿಂದೆ",
    notFoundTitle: "ಈ ಔಷಧಿ ಕಂಡುಬಂದಿಲ್ಲ",
    notFoundDesktopSubhead: "ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸೋಣ.",
    notFoundDesktopHelp:
      "ದಯವಿಟ್ಟು ಕೀಟನಾಶಕದ ಹೆಸರನ್ನು ಮತ್ತೆ ಸ್ಪಷ್ಟವಾಗಿ ಹೇಳಿ, ಅಥವಾ ಬಾಟಲಿಯ ಫೋಟೋ ತೆಗೆಯಿರಿ.",
    notFoundSubtitle: "ದಯವಿಟ್ಟು ಕೀಟನಾಶಕದ ಹೆಸರನ್ನು ಮತ್ತೆ ಹೇಳಿ",
    takePhotoMobile: "ಬಾಟಲಿಯ ಫೋಟೋ ತೆಗೆಯಿರಿ",
    takePhotoDesktop: "ಬಾಟಲಿಯ ಫೋಟೋ ತೆಗೆಯಿರಿ",
    tapToTryAgain: "ಮತ್ತೆ ಮಾತನಾಡಲು ಒತ್ತಿ",
    voiceNotClearError:
      "ಧ್ವನಿ ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಹತ್ತಿರ ಬಂದು ಮತ್ತೆ ಹೇಳಿ.",
    browserBannerText:
      "ಬ್ರೌಸರ್ ಧ್ವನಿ ಸಕ್ರಿಯವಾಗಿದೆ. ಉತ್ತಮ ಉತ್ತರಗಳಿಗಾಗಿ API key ಸೇರಿಸಿ.",
    aiBannerText: "AI ಧ್ವನಿ ಸಕ್ರಿಯವಾಗಿದೆ.",
    footerLeft: "ಧ್ವನಿಯಿಂದ ಕೇಳಿ. ಸುರಕ್ಷಿತವಾಗಿರಿ.",
    footerRight: "ಕನ್ನಡ • ಟೈಪಿಂಗ್ ಅಗತ್ಯವಿಲ್ಲ",
    disambiguationTitle: "ಇವುಗಳಲ್ಲಿ ನೀವು ಯಾವುದರ ಬಗ್ಗೆ ಕೇಳಿದಿರಿ?",
    disambiguationSubtitle: "ಸರಿಯಾದ ಔಷಧಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಮತ್ತೆ ಹೇಳಿ",
    labelColors: {
      Red: "ಅತ್ಯಂತ ಅಪಾಯಕಾರಿ — ಕೆಂಪು ಲೇಬಲ್",
      Yellow: "ಅಪಾಯಕಾರಿ — ಹಳದಿ ಲೇಬಲ್",
      Blue: "ಮಧ್ಯಮ ಅಪಾಯ — ನೀಲಿ ಲೇಬಲ್",
      Green: "ಕಡಿಮೆ ಅಪಾಯ — ಹಸಿರು ಲೇಬಲ್",
    },
    ppeNames: {
      gloves: "ಕೈಗವಸುಗಳು",
      mask: "ಮಾಸ್ಕ್",
      boots: "ಬೂಟುಗಳು",
      goggles: "ಕನ್ನಡಕ",
      apron: "ಏಪ್ರನ್",
      full_sleeves: "ಪೂರ್ಣ ತೋಳಿನ ಅಂಗಿ",
    },
  },
};
