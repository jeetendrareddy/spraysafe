"use client";

import { Loader2, Mic } from "lucide-react";

interface MicButtonProps {
  isListening: boolean;
  isProcessing?: boolean;
  onClick: () => void;
  size?: "lg" | "md" | "white-ring";
  ariaLabel?: string;
}

export default function MicButton({
  isListening,
  isProcessing = false,
  onClick,
  size = "lg",
  ariaLabel = "Speak",
}: MicButtonProps) {
  const dim =
    size === "lg"
      ? "h-32 w-32 md:h-36 md:w-36"
      : size === "white-ring"
        ? "h-24 w-24"
        : "h-16 w-16";

  const iconSize =
    size === "lg" ? "h-11 w-11" : size === "white-ring" ? "h-9 w-9" : "h-7 w-7";

  const bgClass = isListening
    ? "bg-danger shadow-lg shadow-red-500/30"
    : size === "white-ring"
      ? "bg-emerald-600 ring-8 ring-white/90 shadow-lg"
      : "bg-brand-cta hover:bg-emerald-700 shadow-lg shadow-emerald-600/25";

  return (
    <div className="relative inline-flex items-center justify-center">
      {!isListening && !isProcessing && size === "lg" && (
        <span className="pointer-events-none absolute -inset-3 rounded-full bg-emerald-200/60" />
      )}

      {isListening && (
        <>
          <span className="animate-ripple-1 pointer-events-none absolute -inset-3 rounded-full bg-red-400/35" />
          <span className="animate-ripple-2 pointer-events-none absolute -inset-3 rounded-full bg-red-400/30" />
          <span className="animate-ripple-3 pointer-events-none absolute -inset-3 rounded-full bg-red-400/25" />
        </>
      )}

      <button
        type="button"
        onClick={onClick}
        disabled={isProcessing}
        aria-label={ariaLabel}
        className={`relative z-10 flex cursor-pointer items-center justify-center rounded-full text-white transition-transform active:scale-95 ${dim} ${bgClass}`}
      >
        {isProcessing ? (
          <Loader2 className={`${iconSize} animate-spin`} />
        ) : isListening ? (
          <div className="flex h-9 items-center gap-1.5" aria-hidden="true">
            <span className="animate-wave-1 h-4 w-1.5 rounded-full bg-white" />
            <span className="animate-wave-2 h-7 w-1.5 rounded-full bg-white" />
            <span className="animate-wave-3 h-9 w-1.5 rounded-full bg-white" />
            <span className="animate-wave-4 h-7 w-1.5 rounded-full bg-white" />
            <span className="animate-wave-5 h-4 w-1.5 rounded-full bg-white" />
          </div>
        ) : (
          <Mic className={iconSize} />
        )}
      </button>
    </div>
  );
}
