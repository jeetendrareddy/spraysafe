"use client";

import { HelpCircle } from "lucide-react";
import { UI_STRINGS } from "@/lib/i18n";
import type { Pesticide, SupportedLanguage } from "@/lib/types";
import MicButton from "./MicButton";

interface DisambiguationCardProps {
  language: SupportedLanguage;
  alternatives: Pesticide[];
  onSelectPesticide: (pesticide: Pesticide) => void;
  onRetryMic: () => void;
}

export default function DisambiguationCard({
  language,
  alternatives,
  onSelectPesticide,
  onRetryMic,
}: DisambiguationCardProps) {
  const t = UI_STRINGS[language];

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-6 px-4 py-8">
      <div className="w-full rounded-2xl border border-amber-200 bg-white p-6 text-center shadow-md">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <HelpCircle className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-gray-900">
          {t.disambiguationTitle}
        </h2>
        <p className="mt-1 text-sm text-gray-500">{t.disambiguationSubtitle}</p>

        <div className="mt-5 grid gap-3">
          {alternatives.map((alt) => (
            <button
              key={alt.id}
              type="button"
              onClick={() => onSelectPesticide(alt)}
              className="flex min-h-[52px] w-full items-center justify-between rounded-xl border border-gray-200 bg-subtle px-4 py-3 text-left transition hover:border-brand-cta hover:bg-brand-tint/40"
            >
              <div>
                <p className="font-bold text-gray-900">{alt.name}</p>
                <p className="text-xs text-gray-500">
                  {t.labelColors[alt.label_color]}
                </p>
              </div>
              <span className="rounded-full bg-brand-tint px-3 py-1 text-xs font-semibold text-brand">
                Select
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-2">
        <MicButton isListening={false} onClick={onRetryMic} size="md" />
        <span className="text-xs font-semibold text-gray-700">
          {t.tapToTryAgain}
        </span>
      </div>
    </div>
  );
}
