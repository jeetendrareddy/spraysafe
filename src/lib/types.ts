export type SupportedLanguage = "en-IN" | "hi-IN" | "mr-IN" | "te-IN" | "pa-IN" | "kn-IN";

export type LabelColor = "Red" | "Yellow" | "Blue" | "Green";

export type PpeKey =
  | "gloves"
  | "mask"
  | "boots"
  | "goggles"
  | "apron"
  | "full_sleeves";

export type QueryIntent =
  | "dosage"
  | "safety_gear"
  | "reentry"
  | "phi"
  | "first_aid"
  | "general";

export type CaptureSource = "wispr" | "voice" | "photo" | "chip" | "qr";

export type AppScreenState =
  | "idle"
  | "listening"
  | "processing"
  | "response"
  | "disambiguation"
  | "emergency"
  | "not_found";

export interface Pesticide {
  id: number;
  name: string;
  aliases: string[];
  toxicity_class: string;
  label_color: LabelColor;
  category: "Insecticide" | "Fungicide" | "Herbicide" | "Acaricide" | "Rodenticide";
  dilution_per_litre_min: number;
  dilution_per_litre_max: number;
  dilution_unit: "ml" | "g";
  dilution_ml_per_15L: string;
  ppe_required: PpeKey[];
  reentry_hours: number;
  phi_days: number;
  first_aid: {
    skin_contact: string;
    eye_contact: string;
    inhalation: string;
    ingestion: string;
  };
  antidote: string;
  emergency_number: string;
  banned: boolean;
  restricted_note?: string;
  common_crops: string[];
}

export interface TankCalculation {
  tankLitres: number;
  isCustomTank: boolean;
  scaledDilution: string;
}

export interface TankMixResult {
  chemicals: [string, string];
  status: "danger" | "caution" | "compatible";
  title: string;
  reason: string;
}

export interface QueryResult {
  found: boolean;
  pesticide: Pesticide | null;
  alternatives: Pesticide[];
  intent: QueryIntent;
  isEmergency: boolean;
  emergencySymptoms: string[];
  tank: TankCalculation;
  tankMix?: TankMixResult | null;
  responseText: string;
  resolvedLanguage?: SupportedLanguage;
  confidence: "high" | "low" | "ambiguous";
  engineUsed: "gemini" | "local";
}

export interface ServerCapabilities {
  geminiConfigured: boolean;
  wisprConfigured: boolean;
}
