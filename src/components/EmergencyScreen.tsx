"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AlertTriangle, Phone, Volume2, X } from "lucide-react";
import { UI_STRINGS } from "@/lib/i18n";
import type { Pesticide, SupportedLanguage } from "@/lib/types";
import Header from "./Header";

interface EmergencyScreenProps {
  language: SupportedLanguage;
  pesticide: Pesticide | null;
  onSelectLanguage: (lang: SupportedLanguage) => void;
  onBack: () => void;
  onReplayVoice: () => void;
}

export default function EmergencyScreen({
  language,
  pesticide,
  onSelectLanguage,
  onBack,
  onReplayVoice,
}: EmergencyScreenProps) {
  const t = UI_STRINGS[language];
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const content = (
    <div className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-[#D92020] text-white">
      {/* Desktop Header (matches Figma Desktop Emergency Screen) */}
      <div className="hidden md:block">
        <Header
          language={language}
          onSelectLanguage={onSelectLanguage}
          onOpenSettings={() => {}}
          variant="emergency"
          onBackFromEmergency={onBack}
        />
      </div>

      {/* Mobile Top Bar */}
      <div className="flex items-center justify-end px-4 pt-4 md:hidden">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-white hover:bg-white/15"
        >
          <X className="h-4 w-4" />
          <span>{t.backBtn}</span>
        </button>
      </div>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-4 md:px-10 md:py-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-center md:gap-12">
          {/* Left Column: Warning + 4 Numbered Steps */}
          <div className="space-y-5">
            <AlertTriangle className="h-14 w-14 text-white/95" strokeWidth={1.5} />

            <div>
              <h2 className="text-3xl font-bold leading-tight md:text-4xl">
                {t.dangerTitle}
              </h2>
              <p className="mt-2 text-base font-medium text-white/90">
                {pesticide
                  ? `${pesticide.name} · ${pesticide.label_color} label`
                  : t.takeBottle}
              </p>
            </div>

            <ol className="space-y-3.5 pt-2">
              {t.emergencySteps.map((step, i) => (
                <li key={step} className="flex items-center gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/25 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-base font-medium leading-snug text-white">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Column: Doctor Antidote Card + Call 108 */}
          <div className="space-y-4">
            <div className="rounded-2xl bg-white p-6 text-gray-900 shadow-xl md:p-7">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-gray-700">{t.tellDoctor}</p>
                <button
                  type="button"
                  onClick={onReplayVoice}
                  className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700 hover:bg-gray-200"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>{t.repeatBtn}</span>
                </button>
              </div>
              <p className="mt-3 text-2xl font-bold leading-tight text-gray-950 md:text-3xl">
                {pesticide?.antidote ?? "Show Pesticide Bottle / Label"}
              </p>
              <p className="mt-3 text-xs font-semibold text-danger">
                {t.doctorSupervision}
              </p>
            </div>

            <a
              href="tel:108"
              className="flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-xl bg-brand-cta px-6 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-emerald-700 active:scale-[0.99]"
            >
              <Phone className="h-5 w-5" />
              <span>{t.call108}</span>
            </a>

            <p className="text-center text-xs font-medium text-white/90 md:text-left">
              {t.takeBottle}
            </p>
          </div>
        </div>
      </main>

      <footer className="mx-auto hidden w-full max-w-6xl px-10 pb-6 text-xs font-semibold text-white/90 md:block">
        {t.desktopEmergencyFooter}
      </footer>
    </div>
  );

  if (!mounted) return content;
  return createPortal(content, document.body);
}
