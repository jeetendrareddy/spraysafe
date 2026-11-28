"use client";

import { Settings, ShieldCheck, X } from "lucide-react";
import { SUPPORTED_LANGUAGES, UI_STRINGS } from "@/lib/i18n";
import type { SupportedLanguage } from "@/lib/types";

interface HeaderProps {
  language: SupportedLanguage;
  onSelectLanguage: (lang: SupportedLanguage) => void;
  onOpenSettings: () => void;
  variant?: "default" | "emergency";
  onBackFromEmergency?: () => void;
}

export default function Header({
  language,
  onSelectLanguage,
  onOpenSettings,
  variant = "default",
  onBackFromEmergency,
}: HeaderProps) {
  const t = UI_STRINGS[language];
  const isEmergency = variant === "emergency";

  if (isEmergency) {
    return (
      <header className="w-full border-b border-white/20 bg-transparent px-4 py-3 md:px-10 md:py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="hidden items-center gap-3 md:flex">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/40 bg-white/10">
              <ShieldCheck className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-lg font-bold leading-tight text-white">
                {t.brandName}
              </p>
              <p className="text-xs text-white/80">{t.tagline}</p>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-end gap-3">
            <div className="hidden flex-col items-end gap-1 md:flex">
              <span className="text-[11px] font-medium text-white/80">
                {t.voiceLanguageLabel}
              </span>
              <div className="flex items-center gap-2">
                {SUPPORTED_LANGUAGES.map((opt) => {
                  const active = opt.code === language;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => onSelectLanguage(opt.code)}
                      className={`min-h-[36px] rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                        active
                          ? "bg-[#166534] text-white shadow-sm"
                          : opt.code === "hi-IN"
                            ? "bg-white text-gray-900 hover:bg-white/90"
                            : "border border-white/60 bg-transparent text-white hover:bg-white/15"
                      }`}
                    >
                      {opt.pillLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {onBackFromEmergency && (
              <button
                type="button"
                onClick={onBackFromEmergency}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-white hover:bg-white/15"
              >
                <X className="h-4 w-4" />
                <span>{t.backBtn}</span>
              </button>
            )}
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-20 w-full border-b border-gray-200/80 bg-canvas/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-3 md:px-10 md:py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50">
              <ShieldCheck className="h-6 w-6 text-brand-cta" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight text-gray-900 md:text-xl">
                {t.brandName}
              </h1>
              <p className="text-xs text-gray-500">{t.tagline}</p>
            </div>
          </div>

          {/* Desktop language pills + gear */}
          <div className="flex items-center gap-3">
            <div className="hidden flex-col items-end gap-1 md:flex">
              <span className="text-[11px] font-medium text-gray-500">
                {t.voiceLanguageLabel}
              </span>
              <div className="flex items-center gap-2">
                {SUPPORTED_LANGUAGES.map((opt) => {
                  const active = opt.code === language;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => onSelectLanguage(opt.code)}
                      className={`min-h-[36px] rounded-full px-4 py-1 text-xs font-semibold transition ${
                        active
                          ? "bg-brand text-white shadow-sm"
                          : "border border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      {opt.pillLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="Settings"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-transparent text-gray-700 transition hover:border-gray-200 hover:bg-white"
            >
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile language pills */}
        <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 md:hidden">
          {SUPPORTED_LANGUAGES.map((opt) => {
            const active = opt.code === language;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => onSelectLanguage(opt.code)}
                className={`min-h-[38px] shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-brand text-white shadow-sm"
                    : "border border-gray-200 bg-white text-gray-700"
                }`}
              >
                {opt.pillLabel}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
