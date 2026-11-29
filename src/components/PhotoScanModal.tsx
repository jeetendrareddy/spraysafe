"use client";

import { useRef, useState } from "react";
import { AlertCircle, Camera, Loader2, Upload, X } from "lucide-react";
import type { Pesticide, SupportedLanguage } from "@/lib/types";

interface PhotoScanModalProps {
  language: SupportedLanguage;
  geminiOverrideKey: string;
  onClose: () => void;
  onPesticideFound: (pesticide: Pesticide) => void;
}

const QUICK_COLOR_FALLBACKS: {
  label: string;
  colorClass: string;
  sampleName: string;
}[] = [
  {
    label: "Red Label (Monocrotophos)",
    colorClass: "bg-red-600 text-white",
    sampleName: "Monocrotophos",
  },
  {
    label: "Yellow Label (Chlorpyrifos)",
    colorClass: "bg-amber-400 text-gray-950",
    sampleName: "Chlorpyrifos",
  },
  {
    label: "Blue Label (Imidacloprid)",
    colorClass: "bg-blue-600 text-white",
    sampleName: "Imidacloprid",
  },
  {
    label: "Green Label (Glyphosate)",
    colorClass: "bg-emerald-600 text-white",
    sampleName: "Glyphosate",
  },
];

export default function PhotoScanModal({
  language,
  geminiOverrideKey,
  onClose,
  onPesticideFound,
}: PhotoScanModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const compressImage = (dataUrl: string): Promise<string> =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1024;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(dataUrl.split(",")[1]);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL("image/jpeg", 0.8);
        resolve(compressed.split(",")[1]);
      };
      img.onerror = () => resolve(dataUrl.split(",")[1]);
      img.src = dataUrl;
    });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      setPreviewUrl(dataUrl);
      const base64 = await compressImage(dataUrl);
      setScanning(true);
      setStatusMessage(null);

      try {
        const headers: Record<string, string> = {
          "Content-Type": "application/json",
        };
        if (geminiOverrideKey.trim()) {
          headers["x-gemini-key"] = geminiOverrideKey.trim();
        }

        const res = await fetch("/api/scan-label", {
          method: "POST",
          headers,
          body: JSON.stringify({
            imageBase64: base64,
            mimeType: "image/jpeg",
            language,
          }),
        });
        const data = await res.json();
        if (data.found && data.pesticide) {
          onPesticideFound(data.pesticide);
          onClose();
          return;
        }
        setStatusMessage(
          data.message || "Could not identify bottle label from image."
        );
      } catch {
        setStatusMessage("Failed to analyze image. Try speaking again.");
      } finally {
        setScanning(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleQuickSelect = async (name: string) => {
    setScanning(true);
    try {
      const res = await fetch("/api/process-query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: name, language }),
      });
      const data = await res.json();
      if (data.pesticide) {
        onPesticideFound(data.pesticide);
        onClose();
      }
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Camera className="h-5 w-5 text-[#2563EB]" />
            <h3 className="text-lg font-bold text-gray-900">
              Bottle Label Scanner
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

        <p className="mt-1 text-xs text-gray-500">
          Capture or upload a clear photo of the pesticide bottle label.
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="mt-4">
          {previewUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewUrl}
              alt="Bottle label preview"
              className="mb-3 h-40 w-full rounded-xl object-cover"
            />
          )}

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={scanning}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#2563EB] bg-blue-50/50 px-4 py-3 text-sm font-semibold text-[#2563EB] hover:bg-blue-50"
          >
            {scanning ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Reading bottle label...</span>
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" />
                <span>Choose Photo / Open Camera</span>
              </>
            )}
          </button>
        </div>

        {statusMessage && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        <div className="mt-5 border-t border-gray-100 pt-4">
          <p className="text-xs font-semibold text-gray-500">
            Or tap the bottle warning triangle color:
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {QUICK_COLOR_FALLBACKS.map((item) => (
              <button
                key={item.sampleName}
                type="button"
                onClick={() => handleQuickSelect(item.sampleName)}
                className={`rounded-lg px-3 py-2 text-xs font-bold shadow-sm transition hover:opacity-90 ${item.colorClass}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
