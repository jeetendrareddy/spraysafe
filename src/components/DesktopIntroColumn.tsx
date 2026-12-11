"use client";

import { UI_STRINGS } from "@/lib/i18n";
import type { SupportedLanguage } from "@/lib/types";

interface DesktopIntroColumnProps {
  language: SupportedLanguage;
}

export default function DesktopIntroColumn({
  language,
}: DesktopIntroColumnProps) {
  const t = UI_STRINGS[language];

  return (
    <div className="hidden flex-col justify-center space-y-6 pr-6 md:flex">
      <div className="space-y-4">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-cta">
          {t.eyebrow}
        </p>
        <h2 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 lg:text-[42px]">
          {t.heroTitle}
        </h2>
        <p className="max-w-md text-base leading-relaxed text-gray-600">
          {t.heroSubtitle}
        </p>
      </div>

      <ol className="space-y-4 pt-2">
        {t.steps.map((step, index) => (
          <li key={step.title} className="flex items-start gap-3.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-tint text-sm font-bold text-brand">
              {index + 1}
            </span>
            <div>
              <p className="text-sm font-semibold text-gray-900">{step.title}</p>
              <p className="text-xs text-gray-500">
                {index === 0 ? `${step.desc} — or press Option + W (Wispr Flow)` : step.desc}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
