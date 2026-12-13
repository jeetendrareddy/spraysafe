"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, ArrowRight, Sparkles } from "lucide-react";
import { SUPPORTED_LANGUAGES, UI_STRINGS } from "@/lib/i18n";
import type { SupportedLanguage } from "@/lib/types";
import MicButton from "./MicButton";

interface VoiceStageCardProps {
  language: SupportedLanguage;
  isListening: boolean;
  isWisprListening: boolean;
  isMobileKeyboardOpen?: boolean;
  isProcessing: boolean;
  transcript: string;
  errorMessage: string | null;
  onMicClick: () => void;
  onCancelListening: () => void;
  onStartWisprMode: () => void;
  onOpenMobileWisprKeyboard: () => void;
  onWisprTextChange: (text: string) => void;
  onWisprSubmitNow: () => void;
  onTryQuery: (queryText: string) => void;
  onTypedSubmit?: (text: string) => void;
}

export default function VoiceStageCard({
  language,
  isListening,
  isWisprListening,
  isMobileKeyboardOpen = false,
  isProcessing,
  transcript,
  errorMessage,
  onMicClick,
  onCancelListening,
  onStartWisprMode,
  onOpenMobileWisprKeyboard,
  onWisprTextChange,
  onWisprSubmitNow,
  onTryQuery,
  onTypedSubmit,
}: VoiceStageCardProps) {
  const t = UI_STRINGS[language];
  const langName =
    SUPPORTED_LANGUAGES.find((l) => l.code === language)?.pillLabel ?? "English";

  const wisprInputRef = useRef<HTMLInputElement | null>(null);
  const [typedQuery, setTypedQuery] = useState("");

  const handleStartWisprClick = () => {
    wisprInputRef.current?.focus({ preventScroll: true });
    onStartWisprMode();
  };

  const handleOpenMobileKeyboardClick = () => {
    wisprInputRef.current?.focus({ preventScroll: true });
    onOpenMobileWisprKeyboard();
  };

  useEffect(() => {
    if (!isWisprListening && !isMobileKeyboardOpen) return;
    const focusInput = () => wisprInputRef.current?.focus();
    focusInput();
    const t1 = setTimeout(focusInput, 120);
    const t2 = setTimeout(focusInput, 350);
    const onPointerUp = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("button, a, input, textarea")) return;
      setTimeout(focusInput, 40);
    };
    window.addEventListener("focus", focusInput);
    window.addEventListener("wispr-refocus", focusInput);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("focus", focusInput);
      window.removeEventListener("wispr-refocus", focusInput);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [isMobileKeyboardOpen, isWisprListening]);

  return (
    <div className="w-full rounded-none bg-transparent px-2 py-4 md:rounded-3xl md:border md:border-gray-200/80 md:bg-white md:p-8 md:shadow-lg md:shadow-gray-900/5">
      {/* Desktop status pill */}
      <div className="mb-4 hidden items-center justify-between md:flex">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ${
            isListening
              ? "bg-danger-tint text-danger"
              : "bg-brand-tint text-brand"
          }`}
        >
          {isWisprListening && <Sparkles className="h-3 w-3" />}
          {isListening
            ? isWisprListening
              ? "Wispr Flow Listening"
              : t.listeningBadge
            : t.readyBadge}
        </span>

        {!isListening && (
          <button
            type="button"
            onClick={handleStartWisprClick}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/70 px-3 py-1 text-[11px] font-semibold text-brand transition hover:bg-emerald-100"
          >
            <Sparkles className="h-3 w-3" />
            <span>Wispr Flow · Hotkey or UI</span>
          </button>
        )}
      </div>

      {/* Inline Error Toast */}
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
        <div className={isMobileKeyboardOpen && !isListening ? "hidden md:block" : ""}>
          <MicButton
            isListening={isListening}
            isProcessing={isProcessing}
            onClick={onMicClick}
            size="lg"
            ariaLabel={isListening ? "Stop listening" : "Tap to speak"}
          />
        </div>

        {isListening ? (
          <>
            <h3 className="mt-6 text-xl font-bold text-danger">
              {isWisprListening ? "Listening via Wispr Flow..." : t.listeningTitle}
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              {isWisprListening ? (
                <>
                  <span className="hidden md:inline">
                    Speak into Wispr Flow (hotkey or floating mic) — auto-submits when done
                  </span>
                  <span className="md:hidden">
                    Tap the Wispr Flow mic on your keyboard, speak, then tap ✓
                  </span>
                </>
              ) : (
                t.listeningSubtitle
              )}
            </p>

            {/* Live Transcript Box for standard browser/server voice */}
            {!isWisprListening && (
              <div className="mt-6 w-full rounded-2xl bg-[#EAECE8] px-4 py-3.5 text-left">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-medium text-gray-500">
                    {t.youAreSaying}
                  </p>
                  <button
                    type="button"
                    onClick={onCancelListening}
                    className="text-xs font-semibold text-gray-600 underline hover:text-gray-900"
                  >
                    Cancel
                  </button>
                </div>
                <p className="mt-1 min-h-[24px] text-sm font-semibold text-gray-900">
                  {transcript || "..."}
                </p>
              </div>
            )}
          </>
        ) : (
          <>
            {isMobileKeyboardOpen && (
              <div className="mb-1 flex flex-col items-center md:hidden">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-brand">
                  <Sparkles className="h-3.5 w-3.5" />
                  Wispr Flow Keyboard Ready
                </span>
                <p className="mt-2 text-xs text-gray-500">
                  Tap the mic on your keyboard, speak, then tap ✓
                </p>
              </div>
            )}
            <h3
              className={`mt-6 text-xl font-bold text-gray-900 ${
                isMobileKeyboardOpen ? "hidden md:block" : ""
              }`}
            >
              {t.sayPesticide}
            </h3>
            <p
              className={`mt-1.5 text-sm text-gray-500 md:hidden ${
                isMobileKeyboardOpen ? "hidden" : ""
              }`}
            >
              {t.mobileSubhead}
            </p>
            <p className="mt-1.5 hidden text-sm text-gray-500 md:block">
              {t.desktopSubhead}
            </p>
            <p className="mt-1 hidden text-xs text-gray-400 md:block">
              {t.tapMicAndSpeak}
            </p>

            {/* Suggestion chips (hidden on mobile while keyboard is open so the input stays above the keyboard) */}
            <div
              className={`mt-5 flex-wrap items-center justify-center gap-2.5 md:hidden ${
                isMobileKeyboardOpen ? "hidden" : "flex"
              }`}
            >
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

            {/* Visible text / Wispr Flow input box */}
            {onTypedSubmit && !isMobileKeyboardOpen && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const val = typedQuery.trim();
                  if (!val) return;
                  setTypedQuery("");
                  onTypedSubmit(val);
                }}
                className="mt-4 flex w-full max-w-md items-center gap-2 rounded-2xl border border-emerald-900/15 bg-[#FAFBF7] px-3.5 py-2 shadow-inner focus-within:border-[#16A34A] focus-within:bg-white"
              >
                <input
                  type="text"
                  value={typedQuery}
                  onChange={(e) => setTypedQuery(e.target.value)}
                  placeholder="Type or dictate with Wispr Flow..."
                  aria-label="Type or dictate pesticide query"
                  className="min-w-0 flex-1 bg-transparent text-base text-gray-900 placeholder:text-gray-400 focus:outline-none md:text-sm"
                />
                <button
                  type="submit"
                  aria-label="Submit query"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#166534] text-white transition hover:bg-[#16A34A] disabled:opacity-40"
                  disabled={!typedQuery.trim()}
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}

            {/* Interactive Wispr Flow Indication Pill (Desktop: enters Wispr listening; Mobile: opens keyboard only) */}
            <button
              type="button"
              onClick={handleStartWisprClick}
              className="mt-4 hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/70 px-4 py-1.5 text-xs font-semibold text-brand transition hover:bg-emerald-100 md:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                Or press{" "}
                <kbd className="rounded bg-white px-1.5 py-0.5 text-[11px] font-bold text-gray-800 shadow-sm">
                  Option + W
                </kbd>{" "}
                to speak with Wispr Flow
              </span>
            </button>
            <button
              type="button"
              onClick={handleOpenMobileKeyboardClick}
              className={`mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/70 px-4 py-1.5 text-xs font-semibold text-brand transition hover:bg-emerald-100 md:hidden ${
                isMobileKeyboardOpen ? "hidden" : ""
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Tap to open keyboard &amp; use Wispr Flow mic</span>
            </button>

            <p
              className={`mt-5 text-xs font-medium text-gray-400 md:hidden ${
                isMobileKeyboardOpen ? "hidden" : ""
              }`}
            >
              {t.mobileFooterTag}
            </p>
            <p className="mt-5 hidden text-xs font-bold text-brand md:block">
              {language === "en-IN"
                ? t.instantGuidance
                : `${langName} • ${t.instantGuidance}`}
            </p>
          </>
        )}

        {/* Persistent Wispr Flow input: kept mounted so mobile tap-to-focus opens the keyboard immediately */}
        <div
          className={
            (isListening && isWisprListening) || isMobileKeyboardOpen
              ? "mt-4 w-full rounded-2xl bg-[#EAECE8] px-4 py-3.5 text-left md:mt-6"
              : "pointer-events-none fixed left-0 top-0 h-4 w-4 overflow-hidden opacity-0"
          }
          aria-hidden={!((isListening && isWisprListening) || isMobileKeyboardOpen)}
        >
          {((isListening && isWisprListening) || isMobileKeyboardOpen) && (
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-medium text-gray-500">
                {isListening && isWisprListening
                  ? t.youAreSaying
                  : "Keyboard ready — tap Wispr Flow mic"}
              </p>
              <button
                type="button"
                onClick={onCancelListening}
                className="text-xs font-semibold text-gray-600 underline hover:text-gray-900"
              >
                Cancel
              </button>
            </div>
          )}
          <input
            ref={wisprInputRef}
            type="text"
            data-wispr-input="true"
            tabIndex={(isListening && isWisprListening) || isMobileKeyboardOpen ? 0 : -1}
            value={transcript}
            onChange={(e) => onWisprTextChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && transcript.trim()) {
                onWisprSubmitNow();
              }
            }}
            placeholder={
              isListening && isWisprListening
                ? "Listening for Wispr Flow voice text..."
                : "Tap the Wispr Flow mic on your keyboard..."
            }
            className="mt-1 w-full bg-transparent text-base font-semibold text-gray-900 placeholder:text-gray-400 focus:outline-none md:text-sm"
          />
        </div>
      </div>
    </div>
  );
}
