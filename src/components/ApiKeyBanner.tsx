"use client";

import { Sparkles, X } from "lucide-react";
import { SUPPORTED_LANGUAGES, UI_STRINGS } from "@/lib/i18n";
import type { SupportedLanguage } from "@/lib/types";

interface ApiKeyBannerProps {
  language: SupportedLanguage;
  hasAiKey: boolean;
  isOfflineFallback?: boolean;
  dismissed: boolean;
  onDismiss: () => void;
  showFooter?: boolean;
}

export default function ApiKeyBanner({
  language,
  hasAiKey,
  isOfflineFallback = false,
  dismissed,
  onDismiss,
  showFooter = true,
}: ApiKeyBannerProps) {
  const t = UI_STRINGS[language];
  const langName =
    SUPPORTED_LANGUAGES.find((l) => l.code === language)?.pillLabel ?? "English";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-4 md:px-10 md:pb-6">
      {!dismissed && (
        <div
          className={`flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-xs font-medium shadow-sm ${
            hasAiKey
              ? "border border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border border-amber-200 bg-[#FEF3C7] text-[#78350F]"
          }`}
        >
          <div className="flex items-center gap-2">
            {(hasAiKey || isOfflineFallback) && (
              <Sparkles className="h-4 w-4 shrink-0 text-brand-cta" />
            )}
            <span>
              {isOfflineFallback
                ? "Offline Field Engine Active · Works Without Internet"
                : hasAiKey
                  ? t.aiBannerText
                  : t.browserBannerText}
            </span>
          </div>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notice"
            className="rounded-full p-1 opacity-70 transition hover:bg-black/5 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {showFooter && (
        <footer className="mt-4 hidden items-center justify-between text-xs text-gray-500 md:flex">
          <span>{t.footerLeft}</span>
          <span>
            {language === "en-IN"
              ? t.footerRight
              : `${langName} • ${t.mobileFooterTag}`}
          </span>
        </footer>
      )}
    </div>
  );
}
