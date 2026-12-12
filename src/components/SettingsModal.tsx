"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  KeyRound,
  Sliders,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { WISPR_DICTIONARY_CONTEXT } from "@/lib/wispr";
import type { ServerCapabilities, SupportedLanguage } from "@/lib/types";

interface SettingsModalProps {
  language: SupportedLanguage;
  capabilities: ServerCapabilities;
  geminiOverrideKey: string;
  wisprOverrideKey: string;
  speechRate: number;
  browserSttSupported: boolean;
  onUpdateGeminiKey: (key: string) => void;
  onUpdateWisprKey: (key: string) => void;
  onUpdateSpeechRate: (rate: number) => void;
  onTestVoice: () => void;
  onClose: () => void;
}

export default function SettingsModal({
  capabilities,
  geminiOverrideKey,
  wisprOverrideKey,
  speechRate,
  browserSttSupported,
  onUpdateGeminiKey,
  onUpdateWisprKey,
  onUpdateSpeechRate,
  onTestVoice,
  onClose,
}: SettingsModalProps) {
  const [showDictionary, setShowDictionary] = useState(false);
  const geminiActive =
    capabilities.geminiConfigured || geminiOverrideKey.trim().length > 0;
  const wisprActive =
    capabilities.wisprConfigured || wisprOverrideKey.trim().length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sliders className="h-5 w-5 text-brand" />
            <h3 className="text-lg font-bold text-gray-900">
              Voice Engine Settings
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-gray-500 hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Status Summary */}
        <div className="mt-4 space-y-2 rounded-xl bg-subtle p-3.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-700">
              Zero-Key Browser Voice
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-brand">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {browserSttSupported ? "Ready" : "Audio Upload Mode"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-700">Wispr Flow STT</span>
            <span
              className={`font-bold ${
                wisprActive ? "text-brand" : "text-amber-700"
              }`}
            >
              {wisprActive ? "Active" : "Key not set (using Browser)"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-700">
              Gemini 2.5 Flash AI + OCR
            </span>
            <span
              className={`font-bold ${
                geminiActive ? "text-brand" : "text-amber-700"
              }`}
            >
              {geminiActive ? "Active" : "Key not set (using Local Matcher)"}
            </span>
          </div>
        </div>

        {/* Wispr Flow Domain Dictionary Context Preview */}
        <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
          <button
            type="button"
            onClick={() => setShowDictionary((v) => !v)}
            className="flex w-full items-center justify-between text-left text-xs font-bold text-brand"
          >
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                Wispr Flow Domain Context ({WISPR_DICTIONARY_CONTEXT.length} terms)
              </span>
            </span>
            {showDictionary ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          <p className="mt-1 text-[11px] leading-snug text-emerald-950/75">
            Preloaded into Wispr Flow&apos;s{" "}
            <code className="rounded bg-white/80 px-1 font-mono text-[10px]">
              dictionary_context
            </code>{" "}
            so IUPAC chemical names &amp; farmer slang recognize accurately.
          </p>
          {showDictionary && (
            <div className="mt-2.5 flex max-h-36 flex-wrap gap-1.5 overflow-y-auto border-t border-emerald-200/70 pt-2.5">
              {WISPR_DICTIONARY_CONTEXT.map((term) => (
                <span
                  key={term}
                  className="rounded-full border border-emerald-200 bg-white px-2 py-0.5 text-[10px] font-semibold text-gray-800"
                >
                  {term}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Speech Speed */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs font-semibold text-gray-700">
            <span>Voice Speed</span>
            <span>{speechRate.toFixed(2)}x</span>
          </div>
          <input
            type="range"
            min="0.75"
            max="1.2"
            step="0.05"
            value={speechRate}
            onChange={(e) => onUpdateSpeechRate(parseFloat(e.target.value))}
            className="mt-2 w-full accent-brand-cta"
          />
          <button
            type="button"
            onClick={onTestVoice}
            className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
          >
            <Volume2 className="h-3.5 w-3.5" />
            <span>Test Voice Playback</span>
          </button>
        </div>

        {/* Optional Runtime Keys (Session Memory Only) */}
        <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">
          <p className="flex items-center gap-1.5 text-xs font-bold text-gray-700">
            <KeyRound className="h-3.5 w-3.5" />
            <span>Optional API Keys (Session Only)</span>
          </p>

          <div>
            <label className="text-[11px] font-medium text-gray-500">
              Wispr Flow API Key (optional)
            </label>
            <input
              type="password"
              value={wisprOverrideKey}
              onChange={(e) => onUpdateWisprKey(e.target.value)}
              placeholder="Paste WISPR_API_KEY..."
              className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-xs focus:border-brand-cta focus:outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] font-medium text-gray-500">
              Gemini API Key (optional)
            </label>
            <input
              type="password"
              value={geminiOverrideKey}
              onChange={(e) => onUpdateGeminiKey(e.target.value)}
              placeholder="Paste GEMINI_API_KEY..."
              className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-xs focus:border-brand-cta focus:outline-none"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 min-h-[44px] w-full rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-900"
        >
          Done
        </button>
      </div>
    </div>
  );
}
