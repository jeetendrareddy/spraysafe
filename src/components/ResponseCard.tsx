"use client";

import {
  AlertTriangle,
  Ban,
  Camera,
  Clock,
  FlaskConical,
  Hand,
  Mic,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sprout,
  Volume2,
  WifiOff,
} from "lucide-react";
import { UI_STRINGS } from "@/lib/i18n";
import type {
  CaptureSource,
  LabelColor,
  QueryResult,
  SupportedLanguage,
} from "@/lib/types";
import MicButton from "./MicButton";

interface ResponseCardProps {
  language: SupportedLanguage;
  transcript: string;
  result: QueryResult;
  captureSource: CaptureSource;
  isSpeaking: boolean;
  isOfflineFallback?: boolean;
  onStartWisprMode: () => void;
  onOpenMobileWisprKeyboard: () => void;
  onOpenWisprSettings: () => void;
  onRepeatAudio: () => void;
  onTriggerEmergency: () => void;
  onAskAnother: () => void;
}

const COLOR_MAP: Record<
  LabelColor,
  { bar: string; dot: string; badge: string }
> = {
  Red: {
    bar: "bg-[#DC2626]",
    dot: "bg-[#DC2626]",
    badge: "bg-[#DC2626] text-white",
  },
  Yellow: {
    bar: "bg-[#F59E0B]",
    dot: "bg-[#F59E0B]",
    badge: "bg-[#F59E0B] text-gray-950",
  },
  Blue: {
    bar: "bg-[#2563EB]",
    dot: "bg-[#2563EB]",
    badge: "bg-[#2563EB] text-white",
  },
  Green: {
    bar: "bg-[#16A34A]",
    dot: "bg-[#16A34A]",
    badge: "bg-[#16A34A] text-white",
  },
};

export default function ResponseCard({
  language,
  transcript,
  result,
  captureSource,
  isSpeaking,
  isOfflineFallback = false,
  onStartWisprMode,
  onOpenMobileWisprKeyboard,
  onOpenWisprSettings,
  onRepeatAudio,
  onTriggerEmergency,
  onAskAnother,
}: ResponseCardProps) {
  const pesticide = result.pesticide;
  if (!pesticide) return null;

  const t = UI_STRINGS[language];
  const palette = COLOR_MAP[pesticide.label_color];
  const ppeText = pesticide.ppe_required.map((k) => t.ppeNames[k]).join(", ");

  const captureBadge =
    captureSource === "wispr"
      ? {
          label: "Wispr Flow · 50-Chemical Context",
          icon: <Sparkles className="h-3 w-3" />,
          pillClass: "bg-emerald-100 text-brand border-emerald-200",
        }
      : captureSource === "photo"
        ? {
            label: "Bottle Label Scan",
            icon: <Camera className="h-3 w-3" />,
            pillClass: "bg-amber-50 text-amber-800 border-amber-200",
          }
        : captureSource === "qr"
          ? {
              label: "Bottle QR Scan",
              icon: <QrCode className="h-3 w-3" />,
              pillClass: "bg-emerald-100 text-brand border-emerald-200",
            }
          : captureSource === "chip"
            ? {
                label: "Quick Sample",
                icon: <Sparkles className="h-3 w-3" />,
                pillClass: "bg-gray-100 text-gray-700 border-gray-200",
              }
            : {
                label: "Voice Recognition",
                icon: <Mic className="h-3 w-3" />,
                pillClass: "bg-blue-50 text-blue-700 border-blue-200",
              };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-4 md:px-10 md:py-8">
      {/* Desktop Section Heading */}
      <div className="mb-6 hidden md:block">
        <h2 className="text-3xl font-bold text-gray-900">
          {t.responseSectionTitle}
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          {t.responseSectionSubtitle}
        </p>
      </div>

      {/* Mobile Collapsed Transcript Pill */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#EAECE8] px-4 py-3 md:hidden">
        <div className="flex items-center gap-2">
          <Mic className="h-4 w-4 shrink-0 text-gray-500" />
          <p className="text-xs font-medium text-gray-700">{transcript}</p>
        </div>
        <button
          type="button"
          onClick={onOpenWisprSettings}
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${captureBadge.pillClass}`}
        >
          {captureBadge.icon}
          <span>{captureBadge.label}</span>
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-[320px_1fr] md:items-start">
        {/* Desktop Left Green Gradient Voice Panel */}
        <div className="hidden flex-col items-center justify-between rounded-3xl bg-gradient-to-b from-[#16A34A] to-[#15803D] p-6 text-center shadow-lg md:flex md:min-h-[430px]">
          <div className="w-full rounded-2xl bg-white/95 p-4 text-left shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <p className="text-[11px] font-medium text-gray-500">
                {t.youAsked}
              </p>
              <button
                type="button"
                onClick={onOpenWisprSettings}
                title="View Wispr Flow vocabulary settings"
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold transition hover:opacity-85 ${captureBadge.pillClass}`}
              >
                {captureBadge.icon}
                <span>{captureBadge.label}</span>
              </button>
            </div>
            <p className="mt-1.5 text-sm font-semibold text-gray-900">
              {transcript}
            </p>
          </div>

          <div className="my-6">
            <MicButton
              isListening={false}
              onClick={onAskAnother}
              size="white-ring"
              ariaLabel={t.needAnotherQuestion}
            />
          </div>

          <div>
            <p className="text-sm font-bold text-gray-950">
              {t.needAnotherQuestion}
            </p>
            <p className="mt-1 text-xs text-emerald-950/80">
              {t.tapMicToSpeak}
            </p>
            <button
              type="button"
              onClick={onStartWisprMode}
              className="mt-3 hidden items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-brand shadow-sm transition hover:bg-white md:inline-flex"
            >
              <Sparkles className="h-3 w-3" />
              <span>Or press Option + W (Wispr)</span>
            </button>
            <button
              type="button"
              onClick={onOpenMobileWisprKeyboard}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-brand shadow-sm transition hover:bg-white md:hidden"
            >
              <Sparkles className="h-3 w-3" />
              <span>Tap for Wispr Flow keyboard mic</span>
            </button>
          </div>
        </div>

        {/* Main Safety Card */}
        <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-lg shadow-gray-900/5">
          <div className={`h-1.5 w-full ${palette.bar}`} />

          <div className="p-5 md:p-7">
            {/* Offline Field Engine Pill */}
            {isOfflineFallback && (
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-brand">
                <WifiOff className="h-3.5 w-3.5" />
                <span>Offline Field Engine Active · Works Without Internet</span>
              </div>
            )}

            {/* Tank-Mix Compatibility Safety Banner */}
            {result.tankMix && (
              <div
                role="alert"
                className={`mb-4 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs ${
                  result.tankMix.status === "danger"
                    ? "border-red-300 bg-red-50 text-danger"
                    : "border-amber-300 bg-amber-50 text-amber-950"
                }`}
              >
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="font-bold">
                    {result.tankMix.title}: {result.tankMix.chemicals[0]} +{" "}
                    {result.tankMix.chemicals[1]}
                  </p>
                  <p className="mt-0.5 font-medium opacity-90">
                    {result.tankMix.reason}
                  </p>
                </div>
              </div>
            )}

            {/* Prominent Tap-to-Hear button for Bottle QR Scan landing */}
            {captureSource === "qr" && (
              <button
                type="button"
                onClick={onRepeatAudio}
                className="mb-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand-cta px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand"
              >
                <Volume2
                  className={`h-4 w-4 ${isSpeaking ? "animate-pulse" : ""}`}
                />
                <span>Tap to Hear Guidance</span>
              </button>
            )}

            {/* Title + Deterministic Rule Pill + Dot */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-xl font-bold text-gray-900 md:text-2xl">
                  {pesticide.name}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-brand">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>
                    {result.engineUsed === "gemini"
                      ? "AI Intent + Verified CIBRC Rule"
                      : "Verified Local Rule • Zero AI Guesswork"}
                  </span>
                </span>
              </div>
              <span className={`h-3 w-3 shrink-0 rounded-full ${palette.dot}`} />
            </div>

            {/* Hazard Pill */}
            <div
              className={`mt-3 rounded-full px-4 py-1.5 text-xs font-semibold ${palette.badge}`}
            >
              {t.labelColors[pesticide.label_color]}
            </div>

            {/* Banned / Restricted Warning */}
            {pesticide.banned && (
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-danger">
                <Ban className="h-4 w-4 shrink-0" />
                <span>
                  {t.bannedBadge}
                  {pesticide.restricted_note
                    ? ` — ${pesticide.restricted_note}`
                    : ""}
                </span>
              </div>
            )}

            {!pesticide.banned && pesticide.restricted_note && (
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900">
                {pesticide.restricted_note}
              </div>
            )}

            {/* 2x2 Safety Metrics Grid */}
            <div className="mt-5 grid grid-cols-2 gap-3 md:gap-4">
              <div className="rounded-xl bg-[#F7F7F5] p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-brand">
                  <FlaskConical className="h-4 w-4" />
                  <span>{t.dilutionLabel}</span>
                </div>
                <p className="mt-1.5 text-lg font-bold text-gray-900">
                  {result.tank.scaledDilution || pesticide.dilution_ml_per_15L}
                </p>
                <p className="text-xs text-gray-500">
                  {t.tankLabel(result.tank.tankLitres)}
                </p>
              </div>

              <div className="rounded-xl bg-[#F7F7F5] p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-brand">
                  <Hand className="h-4 w-4" />
                  <span>{t.ppeLabel}</span>
                </div>
                <p className="mt-1.5 text-sm font-bold leading-snug text-gray-900 md:text-base">
                  {ppeText}
                </p>
              </div>

              <div className="rounded-xl bg-[#F7F7F5] p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-brand">
                  <Clock className="h-4 w-4" />
                  <span>{t.reentryLabel}</span>
                </div>
                <p className="mt-1.5 text-base font-bold text-gray-900 md:text-lg">
                  {t.afterHours(pesticide.reentry_hours)}
                </p>
                <p className="text-xs text-gray-500">{t.reenterField}</p>
              </div>

              <div className="rounded-xl bg-[#F7F7F5] p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-brand">
                  <Sprout className="h-4 w-4" />
                  <span>{t.phiLabel}</span>
                </div>
                <p className="mt-1.5 text-base font-bold text-gray-900 md:text-lg">
                  {t.daysUnit(pesticide.phi_days)}
                </p>
                <p className="text-xs text-gray-500">
                  {t.noHarvestBefore(pesticide.phi_days)}
                </p>
              </div>
            </div>

            {/* First Aid & Antidote */}
            <div className="mt-5 border-t border-gray-100 pt-4 text-sm text-gray-900">
              <p className="font-semibold">
                {t.ifSwallowed}{" "}
                <span className="font-normal text-gray-700">
                  {pesticide.first_aid.ingestion}
                </span>
              </p>
              <p className="mt-2 font-semibold">
                {t.tellDoctor}{" "}
                <span className="font-bold text-gray-900">
                  {pesticide.antidote}
                </span>
              </p>
              <p className="mt-3 text-xs text-gray-400">{t.sampleDisclaimer}</p>
            </div>

            {/* 50/50 CTA Buttons */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onRepeatAudio}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-brand bg-white px-4 py-2.5 text-sm font-bold text-brand transition hover:bg-emerald-50"
              >
                <Volume2
                  className={`h-4 w-4 ${isSpeaking ? "animate-pulse" : ""}`}
                />
                <span>{t.repeatBtn}</span>
              </button>

              <button
                type="button"
                onClick={onTriggerEmergency}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-danger px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-danger-dark"
              >
                <AlertTriangle className="h-4 w-4" />
                <span>{t.emergencyBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Secondary Mic FAB */}
      <div className="mt-6 flex flex-col items-center gap-2 md:hidden">
        <MicButton
          isListening={false}
          onClick={onAskAnother}
          size="md"
          ariaLabel={t.askAnotherQuestion}
        />
        <span className="text-xs font-medium text-gray-500">
          {t.askAnotherQuestion}
        </span>
        <button
          type="button"
          onClick={onStartWisprMode}
          className="mt-1 hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-brand md:inline-flex"
        >
          <Sparkles className="h-3 w-3" />
          <span>Or press Option + W (Wispr Flow)</span>
        </button>
        <button
          type="button"
          onClick={onOpenMobileWisprKeyboard}
          className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-brand md:hidden"
        >
          <Sparkles className="h-3 w-3" />
          <span>Tap to use Wispr Flow keyboard mic</span>
        </button>
      </div>
    </div>
  );
}
