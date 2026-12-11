"use client";

import { Camera, Search, Sparkles } from "lucide-react";
import { UI_STRINGS } from "@/lib/i18n";
import type { SupportedLanguage } from "@/lib/types";
import MicButton from "./MicButton";

interface NotFoundCardProps {
  language: SupportedLanguage;
  onRetryMic: () => void;
  onOpenPhotoScan: () => void;
  onStartWisprMode: () => void;
  onOpenMobileWisprKeyboard: () => void;
}

export default function NotFoundCard({
  language,
  onRetryMic,
  onOpenPhotoScan,
  onStartWisprMode,
  onOpenMobileWisprKeyboard,
}: NotFoundCardProps) {
  const t = UI_STRINGS[language];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-10 md:py-12">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        {/* Desktop Left Retry Column */}
        <div className="hidden flex-col items-start space-y-5 md:flex">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              {t.notFoundTitle}?
            </h2>
            <p className="mt-1 text-xl font-bold text-gray-800">
              {t.notFoundDesktopSubhead}
            </p>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-gray-500">
            {t.notFoundDesktopHelp}
          </p>

          <div className="flex flex-col items-center gap-3 pt-2">
            <MicButton
              isListening={false}
              onClick={onRetryMic}
              size="lg"
              ariaLabel={t.tapToTryAgain}
            />
            <span className="text-sm font-bold text-gray-900">
              {t.tapToTryAgain}
            </span>
            <button
              type="button"
              onClick={onStartWisprMode}
              className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-brand transition hover:bg-emerald-100"
            >
              <Sparkles className="h-3 w-3" />
              <span>Or press Option + W (Wispr Flow)</span>
            </button>
          </div>
        </div>

        {/* Fallback Card (Mobile & Desktop Right) */}
        <div className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-lg shadow-gray-900/5">
          <div className="h-1.5 w-full bg-gray-400" />
          <div className="flex flex-col items-center px-6 py-10 text-center md:py-14">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-gray-500">
              <Search className="h-7 w-7" />
            </div>

            <h3 className="mt-5 text-xl font-bold text-gray-900">
              {t.notFoundTitle}
            </h3>
            <p className="mt-2 text-sm text-gray-500">{t.notFoundSubtitle}</p>

            <button
              type="button"
              onClick={onOpenPhotoScan}
              className="mt-7 flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl border-2 border-[#2563EB] bg-white px-5 py-3 text-sm font-semibold text-[#2563EB] transition hover:bg-blue-50"
            >
              <Camera className="h-5 w-5" />
              <span className="md:hidden">{t.takePhotoMobile}</span>
              <span className="hidden md:inline">{t.takePhotoDesktop}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Retry Mic */}
      <div className="mt-8 flex flex-col items-center gap-2.5 md:hidden">
        <MicButton
          isListening={false}
          onClick={onRetryMic}
          size="md"
          ariaLabel={t.tapToTryAgain}
        />
        <span className="text-xs font-bold text-gray-900">
          {t.tapToTryAgain}
        </span>
        <button
          type="button"
          onClick={onOpenMobileWisprKeyboard}
          className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-brand transition hover:bg-emerald-100"
        >
          <Sparkles className="h-3 w-3" />
          <span>Tap to use Wispr Flow keyboard mic</span>
        </button>
      </div>
    </div>
  );
}
