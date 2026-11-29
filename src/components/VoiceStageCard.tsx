"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Sparkles } from "lucide-react";
import { SUPPORTED_LANGUAGES, UI_STRINGS } from "@/lib/i18n";
import type { SupportedLanguage } from "@/lib/types";
import MicButton from "./MicButton";

interface VoiceStageCardProps {
  language: SupportedLanguage;
  isListening: boolean;
  isProcessing: boolean;
  transcript: string;
  errorMessage: string | null;
  wisprDesktopMode: boolean;
  onToggleWisprDesktopMode: () => void;
  onMicClick: () => void;
  onTryQuery: (queryText: string) => void;
}

export default function VoiceStageCard({
  language,
  isListening,
  isProcessing,
  transcript,
  errorMessage,
  wisprDesktopMode,
  onToggleWisprDesktopMode,
  onMicClick,
  onTryQuery,
}: VoiceStageCardProps) {
  const t = UI_STRINGS[language];
  const langName =
    SUPPORTED_LANGUAGES.find((l) => l.code === language)?.pillLabel ?? "English";

  const [dictationText, setDictationText] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (wisprDesktopMode && !isListening && !isProcessing) {
      inputRef.current?.focus();
    }
  }, [wisprDesktopMode, isListening, isProcessing]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleDictationChange = (value: string) => {
    setDictationText(value);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (!value.trim()) return;

    timerRef.current = setTimeout(() => {
      const cleaned = value.trim();
      if (cleaned) {
        setDictationText("");
        onTryQuery(cleaned);
      }
    }, 700);
  };

  return (
    <div className="w-full rounded-none bg-transparent px-2 py-4 md:rounded-3xl md:border md:border-gray-200/80 md:bg-white md:p-8 md:shadow-lg md:shadow-gray-900/5">
      {/* Desktop status pill */}
      <div className="mb-4 hidden md:flex">
        <span
          className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold ${
            isListening
              ? "bg-danger-tint text-danger"
              : "bg-brand-tint text-brand"
          }`}
        >
          {isListening ? t.listeningBadge : t.readyBadge}
        </span>
      </div>

      {/* Inline Error Toast (Figma Screen 6) */}
      {errorMessage && !isListening && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3.5 text-left"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-danger" />
          <p className="text-sm font-semibold leading-snug text-danger">
            {errorMessage}
          </p>
        </div>
      )}

      {/* Center Mic Stage */}
      <div className="flex flex-col items-center py-4 text-center md:py-6">
        <MicButton
          isListening={isListening}
          isProcessing={isProcessing}
          onClick={onMicClick}
          size="lg"
          ariaLabel={isListening ? "Stop listening" : "Tap to speak"}
        />

        {isListening ? (
          <>
            <h3 className="mt-6 text-xl font-bold text-danger">
              {t.listeningTitle}
            </h3>
            <p className="mt-1 text-xs text-gray-500">{t.listeningSubtitle}</p>

            {/* Live Transcript Box */}
            <div className="mt-6 w-full rounded-2xl bg-[#EAECE8] px-4 py-3.5 text-left">
              <p className="text-[11px] font-medium text-gray-500">
                {t.youAreSaying}
              </p>
              <p className="mt-1 min-h-[24px] text-sm font-semibold text-gray-900">
                {transcript || "..."}
              </p>
            </div>
          </>
        ) : (
          <>
            <h3 className="mt-6 text-xl font-bold text-gray-900">
              {t.sayPesticide}
            </h3>
            <p className="mt-1.5 text-sm text-gray-500 md:hidden">
              {t.mobileSubhead}
            </p>
            <p className="mt-1.5 hidden text-sm text-gray-500 md:block">
              {t.desktopSubhead}
            </p>
            <p className="mt-1 hidden text-xs text-gray-400 md:block">
              {t.tapMicAndSpeak}
            </p>

            {/* Suggestion chips */}
            <>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 md:hidden">
                {t.tryChipsMobile.map((chip, idx) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() =>
                      onTryQuery(
                        idx === 0
                          ? "Monocrotophos 15 litre tank"
                          : "Monocrotophos harvest wait"
                      )
                    }
                    className="min-h-[38px] rounded-full bg-brand-tint px-3.5 py-1.5 text-xs font-semibold text-brand transition hover:bg-emerald-200/70"
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <div className="mt-5 hidden flex-wrap items-center justify-center gap-2.5 md:flex">
                {t.tryChipsDesktop.map((chip, idx) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() =>
                      onTryQuery(
                        idx === 0
                          ? "Monocrotophos 15 litre tank"
                          : "Monocrotophos PPE for spraying"
                      )
                    }
                    className="min-h-[38px] rounded-full bg-brand-tint px-3.5 py-1.5 text-xs font-semibold text-brand transition hover:bg-emerald-200/70"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </>

            {/* Wispr Flow Desktop (Win + Ctrl) Bridge */}
            <div className="mt-5 w-full max-w-md">
              <button
                type="button"
                onClick={onToggleWisprDesktopMode}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  wisprDesktopMode
                    ? "border-brand-cta bg-emerald-50 text-brand"
                    : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {wisprDesktopMode
                    ? "Wispr Flow Desktop (Win + Ctrl): ON"
                    : "Use Wispr Flow Desktop (Win + Ctrl)"}
                </span>
              </button>

              {wisprDesktopMode && (
                <div className="mt-3 rounded-2xl border-2 border-brand-cta/60 bg-emerald-50/40 p-3 text-left">
                  <label
                    htmlFor="wispr-desktop-capture"
                    className="block text-[11px] font-bold uppercase tracking-wide text-brand"
                  >
                    Press Win + Ctrl and speak (auto-submits)
                  </label>
                  <input
                    id="wispr-desktop-capture"
                    ref={inputRef}
                    type="text"
                    value={dictationText}
                    onChange={(e) => handleDictationChange(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && dictationText.trim()) {
                        if (timerRef.current) clearTimeout(timerRef.current);
                        const cleaned = dictationText.trim();
                        setDictationText("");
                        onTryQuery(cleaned);
                      }
                    }}
                    placeholder="Waiting for Wispr Flow dictation..."
                    className="mt-1.5 w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-cta focus:outline-none"
                  />
                </div>
              )}
            </div>

            <p className="mt-6 text-xs font-medium text-gray-400 md:hidden">
              {t.mobileFooterTag}
            </p>
            <p className="mt-6 hidden text-xs font-bold text-brand md:block">
              {language === "en-IN"
                ? t.instantGuidance
                : `${langName} • ${t.instantGuidance}`}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
