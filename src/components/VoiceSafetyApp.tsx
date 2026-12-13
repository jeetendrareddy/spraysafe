"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { WavAudioRecorder } from "@/lib/audio-recorder";
import { UI_STRINGS } from "@/lib/i18n";
import { runLocalQueryEngine } from "@/lib/local-query-engine";
import {
  buildEmergencyResponse,
  buildTankMixResponse,
  buildTemplateResponse,
} from "@/lib/response-builder";
import {
  isBrowserSpeechSupported,
  VoiceRecognition,
} from "@/lib/speech-recognition";
import {
  speakText,
  stopSpeaking,
  unlockSpeechSynthesis,
} from "@/lib/speech-synthesis";
import {
  detectScriptLanguage,
  extractRequestedLanguage,
  parseVoiceCommand,
} from "@/lib/voice-commands";
import type {
  AppScreenState,
  CaptureSource,
  Pesticide,
  QueryResult,
  ServerCapabilities,
  SupportedLanguage,
} from "@/lib/types";
import ApiKeyBanner from "./ApiKeyBanner";
import DesktopIntroColumn from "./DesktopIntroColumn";
import DisambiguationCard from "./DisambiguationCard";
import EmergencyScreen from "./EmergencyScreen";
import Header from "./Header";
import NotFoundCard from "./NotFoundCard";
import PhotoScanModal from "./PhotoScanModal";
import ResponseCard from "./ResponseCard";
import SettingsModal from "./SettingsModal";
import VoiceStageCard from "./VoiceStageCard";

interface VoiceSafetyAppProps {
  initialCapabilities: ServerCapabilities;
  initialResult?: QueryResult | null;
  initialCaptureSource?: CaptureSource;
  embedded?: boolean;
  controlledLanguage?: SupportedLanguage;
  onLanguageChange?: (lang: SupportedLanguage) => void;
  speakNowSignal?: number;
  openSettingsSignal?: number;
}

export default function VoiceSafetyApp({
  initialCapabilities,
  initialResult = null,
  initialCaptureSource,
  embedded = false,
  controlledLanguage,
  onLanguageChange,
  speakNowSignal = 0,
  openSettingsSignal = 0,
}: VoiceSafetyAppProps) {
  const [language, setLanguageState] = useState<SupportedLanguage>(
    controlledLanguage ?? "en-IN"
  );
  const setLanguage = useCallback(
    (next: SupportedLanguage) => {
      setLanguageState(next);
      onLanguageChange?.(next);
    },
    [onLanguageChange]
  );

  useEffect(() => {
    if (controlledLanguage && controlledLanguage !== language) {
      setLanguageState(controlledLanguage);
    }
  }, [controlledLanguage, language]);
  const [screen, setScreen] = useState<AppScreenState>(
    initialResult?.pesticide ? "response" : "idle"
  );
  const [transcript, setTranscript] = useState(
    initialResult?.pesticide?.name ?? ""
  );
  const [result, setResult] = useState<QueryResult | null>(initialResult);
  const [lastPesticide, setLastPesticide] = useState<Pesticide | null>(
    initialResult?.pesticide ?? null
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isOfflineFallback, setIsOfflineFallback] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [captureSource, setCaptureSource] = useState<CaptureSource>(
    initialCaptureSource ?? "wispr"
  );
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [isWisprListening, setIsWisprListening] = useState(false);
  const [mobileKeyboardOpen, setMobileKeyboardOpen] = useState(false);
  const mobileKeyboardOpenRef = useRef(false);
  const mobileBlurTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [geminiOverrideKey, setGeminiOverrideKey] = useState("");
  const [wisprOverrideKey, setWisprOverrideKey] = useState("");
  const [speechRate, setSpeechRate] = useState(0.95);
  const [browserSttSupported, setBrowserSttSupported] = useState(true);

  const recognitionRef = useRef<VoiceRecognition | null>(null);
  const wavRecorderRef = useRef<WavAudioRecorder | null>(null);
  const cancelledRef = useRef(false);
  const latestTranscriptRef = useRef("");
  const errorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wisprSubmitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wisprReleaseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const optionHoldTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wisprCatcherRef = useRef<HTMLInputElement | null>(null);
  const wisprCatcherTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wisprCatcherBufferRef = useRef("");
  const lastWinCtrlAtRef = useRef<number>(0);
  const voiceCmdHandlersRef = useRef<{
    switchLanguage: (lang: SupportedLanguage) => void;
    selectPesticide: (p: Pesticide, source: CaptureSource) => void;
    resetToIdle: () => void;
  } | null>(null);

  useEffect(() => {
    setBrowserSttSupported(isBrowserSpeechSupported());
    if (
      process.env.NODE_ENV === "production" &&
      "serviceWorker" in navigator
    ) {
      void navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  const hasAiKey =
    initialCapabilities.geminiConfigured ||
    initialCapabilities.wisprConfigured ||
    geminiOverrideKey.trim().length > 0 ||
    wisprOverrideKey.trim().length > 0;

  // Use Browser Web Speech API whenever supported and Wispr REST API key isn't configured
  // (avoids trapping noisy ambient halls in 12s WAV recording when no Wispr key is active).
  const useServerStt =
    initialCapabilities.wisprConfigured ||
    wisprOverrideKey.trim().length > 0 ||
    !browserSttSupported;

  const playVoice = useCallback(
    async (text: string, langOverride?: SupportedLanguage) => {
      setIsSpeaking(true);
      try {
        await speakText(text, langOverride ?? language, speechRate);
      } finally {
        setIsSpeaking(false);
      }
    },
    [language, speechRate]
  );

  const showErrorToast = useCallback(
    (msg?: string) => {
      const t = UI_STRINGS[language];
      setErrorMessage(msg || t.voiceNotClearError);
      setScreen("idle");
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
      errorTimerRef.current = setTimeout(() => {
        setErrorMessage(null);
      }, 5000);
    },
    [language]
  );

  const submitTranscript = useCallback(
    async (
      spokenText: string,
      langOverride?: SupportedLanguage,
      sourceOverride: CaptureSource = "voice"
    ) => {
      const cleaned = spokenText.trim();
      if (!cleaned) {
        showErrorToast();
        return;
      }

      // 1. Check hands-free voice commands first
      const cmd = parseVoiceCommand(cleaned);
      if (cmd) {
        if (cmd.type === "switch_language") {
          voiceCmdHandlersRef.current?.switchLanguage(cmd.language);
          return;
        }
        if (cmd.type === "repeat") {
          const lastSpeakNowSignalRef = useRef(speakNowSignal);
  useEffect(() => {
    if (speakNowSignal > lastSpeakNowSignalRef.current) {
      lastSpeakNowSignalRef.current = speakNowSignal;
      void startListening();
    }
  }, [speakNowSignal, startListening]);

  useEffect(() => {
    if (openSettingsSignal > 0) {
      setSettingsOpen(true);
    }
  }, [openSettingsSignal]);

  if (screen === "emergency") {
            void playVoice(
              buildEmergencyResponse(
                result?.pesticide ?? lastPesticide,
                language
              ),
              language
            );
          } else if (result?.responseText) {
            void playVoice(result.responseText, language);
          }
          return;
        }
        if (
          cmd.type === "select_option" &&
          screen === "disambiguation" &&
          result?.alternatives?.[cmd.index]
        ) {
          voiceCmdHandlersRef.current?.selectPesticide(
            result.alternatives[cmd.index],
            "voice"
          );
          return;
        }
        if (cmd.type === "reset") {
          voiceCmdHandlersRef.current?.resetToIdle();
          return;
        }
      }

      // 2. Auto-detect explicit language phrase or Indic script so Wispr Flow / voice switches UI + TTS
      const baseLang = langOverride ?? language;
      const requestedPhraseLang = extractRequestedLanguage(cleaned);
      const activeLang =
        requestedPhraseLang ?? detectScriptLanguage(cleaned, baseLang);
      if (activeLang !== language) {
        setLanguage(activeLang);
      }

      setCaptureSource(sourceOverride);
      setTranscript(cleaned);
      setScreen("processing");
      setErrorMessage(null);

      const applyQueryResult = (data: QueryResult) => {
        const finalLang = data.resolvedLanguage ?? activeLang;
        if (data.resolvedLanguage && data.resolvedLanguage !== activeLang) {
          setLanguage(data.resolvedLanguage);
        }
        setResult(data);
        if (data.pesticide) {
          setLastPesticide(data.pesticide);
        }
        if (data.isEmergency) {
          setScreen("emergency");
          void playVoice(data.responseText, finalLang);
          return;
        }
        if (data.confidence === "ambiguous" && data.alternatives.length >= 2) {
          setScreen("disambiguation");
          void playVoice(data.responseText, finalLang);
          return;
        }
        if (data.found && data.pesticide) {
          setScreen("response");
          void playVoice(data.responseText, finalLang);
          return;
        }
        setScreen("not_found");
        void playVoice(data.responseText, finalLang);
      };

      try {
        const headers: Record<string, string> = {
          "Content-Type": "application/json",
        };
        if (geminiOverrideKey.trim()) {
          headers["x-gemini-key"] = geminiOverrideKey.trim();
        }

        const res = await fetch("/api/process-query", {
          method: "POST",
          headers,
          body: JSON.stringify({
            transcript: cleaned,
            language: activeLang,
            lastPesticideName: lastPesticide?.name ?? null,
          }),
          signal: AbortSignal.timeout(4500),
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data: QueryResult = await res.json();
        setIsOfflineFallback(false);
        applyQueryResult(data);
      } catch {
        // Offline / slow-network field engine fallback directly in the browser
        const offlineResult = runLocalQueryEngine(
          cleaned,
          activeLang,
          lastPesticide?.name ?? null
        );
        setIsOfflineFallback(true);
        applyQueryResult(offlineResult);
      }
    },
    [
      geminiOverrideKey,
      language,
      lastPesticide,
      playVoice,
      result,
      screen,
      showErrorToast,
    ]
  );

  const stopListening = useCallback(async () => {
    if (wavRecorderRef.current) {
      const recorder = wavRecorderRef.current;
      wavRecorderRef.current = null;
      const heardSound = recorder.getHeardSound();
      setScreen("processing");
      try {
        const base64Wav = await recorder.stopAndGetBase64Wav();
        if (!heardSound) {
          showErrorToast(
            "No sound detected from your microphone. Check your microphone input in System Sound Settings."
          );
          return;
        }
        const headers: Record<string, string> = {
          "Content-Type": "application/json",
        };
        if (wisprOverrideKey.trim()) {
          headers["x-wispr-key"] = wisprOverrideKey.trim();
        }
        if (geminiOverrideKey.trim()) {
          headers["x-gemini-key"] = geminiOverrideKey.trim();
        }
        const res = await fetch("/api/transcribe", {
          method: "POST",
          headers,
          body: JSON.stringify({
            audioBase64: base64Wav,
            mimeType: "audio/wav",
            language,
          }),
        });
        const data = await res.json();
        if (data.transcript) {
          await submitTranscript(
            data.transcript,
            undefined,
            data.provider === "wispr" ? "wispr" : "voice"
          );
        } else {
          showErrorToast(data.message);
        }
      } catch {
        showErrorToast();
      }
      return;
    }

    recognitionRef.current?.stop();
  }, [
    geminiOverrideKey,
    language,
    showErrorToast,
    submitTranscript,
    wisprOverrideKey,
  ]);

  const startServerWavRecording = useCallback(async () => {
    try {
      const recorder = new WavAudioRecorder();
      wavRecorderRef.current = recorder;
      setScreen("listening");
      await recorder.start({
        onLevel: (lvl, heard) => {
          if (heard) {
            setTranscript(
              `Hearing your voice${".".repeat(Math.max(1, Math.ceil(lvl * 3)))} (tap red button when done)`
            );
          } else {
            setTranscript("Speak now... (waiting for mic audio)");
          }
        },
        onAutoStop: () => {
          void stopListening();
        },
      });
    } catch (err) {
      wavRecorderRef.current = null;
      const msg =
        err instanceof Error && err.name === "NotAllowedError"
          ? "Microphone permission denied. Please allow mic access in your browser."
          : "Could not access microphone. Check mic connection or browser permissions.";
      showErrorToast(msg);
    }
  }, [showErrorToast, stopListening]);

  const startListening = useCallback(async () => {
    cancelledRef.current = false;
    stopSpeaking();
    unlockSpeechSynthesis();
    setErrorMessage(null);
    setTranscript("");
    latestTranscriptRef.current = "";

    if (useServerStt) {
      await startServerWavRecording();
      return;
    }

    if (!isBrowserSpeechSupported()) {
      if (hasAiKey) {
        await startServerWavRecording();
        return;
      }
      showErrorToast(
        "Browser voice recognition is not supported in this browser. Open in Google Chrome / Edge, type below, or tap a 'Try:' chip."
      );
      return;
    }

    try {
      const rec = new VoiceRecognition(language);
      recognitionRef.current = rec;
      setScreen("listening");

      let finalized = false;
      const startedAt = Date.now();

      rec.start(
        (text, isFinal, confidence) => {
          if (cancelledRef.current) return;
          latestTranscriptRef.current = text;
          setTranscript(text);

          if (isFinal && !finalized) {
            finalized = true;
            unlockSpeechSynthesis();
            if (confidence > 0 && confidence < 0.35 && text.length < 3) {
              showErrorToast();
              return;
            }
            void submitTranscript(text, undefined, "voice");
          }
        },
        (errorCode) => {
          if (cancelledRef.current) return;
          if (!finalized) {
            finalized = true;
            if (errorCode === "not-allowed" || errorCode === "service-not-allowed") {
              if (errorCode === "service-not-allowed" && hasAiKey) {
                void startServerWavRecording();
                return;
              }
              showErrorToast(
                "Microphone permission blocked. Allow mic access in your browser address bar and try again."
              );
            } else if (errorCode === "audio-capture") {
              showErrorToast(
                "No microphone found. Check your microphone input in System Sound Settings or connect a mic."
              );
            } else if (errorCode === "network") {
              if (hasAiKey) {
                void startServerWavRecording();
                return;
              }
              showErrorToast(
                "Browser speech service unreachable (common in Brave/firewalls). Type below or tap a 'Try:' chip."
              );
            } else if (errorCode === "no-speech") {
              showErrorToast(
                hasAiKey
                  ? "No speech heard. Speak closer to the mic, or type / use Wispr Flow below."
                  : undefined
              );
            } else {
              if (hasAiKey && errorCode === "aborted") {
                void startServerWavRecording();
                return;
              }
              showErrorToast(
                hasAiKey
                  ? `Mic stopped (${errorCode}). Tap the mic to try again, or type / use Wispr Flow below.`
                  : `Mic stopped (${errorCode}). Try Google Chrome, add a Gemini key in Settings, or tap a 'Try:' chip below.`
              );
            }
          }
        },
        () => {
          if (cancelledRef.current) return;
          if (!finalized) {
            finalized = true;
            if (latestTranscriptRef.current.trim()) {
              unlockSpeechSynthesis();
              void submitTranscript(latestTranscriptRef.current, undefined, "voice");
            } else if (hasAiKey && Date.now() - startedAt < 1200) {
              // Chrome SpeechRecognition aborted immediately — fall back to Gemini WAV recording
              void startServerWavRecording();
            } else {
              showErrorToast(
                hasAiKey
                  ? "No speech heard. Tap the mic and speak clearly, or type / use Wispr Flow below."
                  : "Mic ended without speech. Ensure you're in Google Chrome with mic allowed, or add a Gemini key in Settings."
              );
            }
          }
        }
      );
    } catch (err) {
      if (hasAiKey) {
        await startServerWavRecording();
        return;
      }
      const msg =
        err instanceof Error ? err.message : "Could not start microphone.";
      showErrorToast(msg);
    }
  }, [
    hasAiKey,
    language,
    showErrorToast,
    startServerWavRecording,
    submitTranscript,
    useServerStt,
  ]);

  const cancelListening = useCallback(() => {
    cancelledRef.current = true;
    if (wisprSubmitTimerRef.current) clearTimeout(wisprSubmitTimerRef.current);
    if (wisprReleaseTimerRef.current) clearTimeout(wisprReleaseTimerRef.current);
    if (mobileBlurTimerRef.current) clearTimeout(mobileBlurTimerRef.current);
    recognitionRef.current?.abort();
    recognitionRef.current = null;
    if (wavRecorderRef.current) {
      void wavRecorderRef.current.stopAndGetBase64Wav().catch(() => {});
      wavRecorderRef.current = null;
    }
    mobileKeyboardOpenRef.current = false;
    setMobileKeyboardOpen(false);
    setIsWisprListening(false);
    setTranscript("");
    latestTranscriptRef.current = "";
    setScreen("idle");
    setTimeout(() => wisprCatcherRef.current?.focus({ preventScroll: true }), 50);
  }, []);

  const startWisprListening = useCallback((focusCatcher = false) => {
    if (focusCatcher) {
      wisprCatcherRef.current?.focus({ preventScroll: true });
    }
    cancelledRef.current = false;
    stopSpeaking();
    if (wisprSubmitTimerRef.current) clearTimeout(wisprSubmitTimerRef.current);
    if (wisprReleaseTimerRef.current) clearTimeout(wisprReleaseTimerRef.current);
    if (mobileBlurTimerRef.current) clearTimeout(mobileBlurTimerRef.current);
    setErrorMessage(null);
    setTranscript("");
    latestTranscriptRef.current = "";
    mobileKeyboardOpenRef.current = false;
    setMobileKeyboardOpen(false);
    setIsWisprListening(true);
    setScreen("listening");
  }, []);

  const openMobileWisprKeyboard = useCallback((fromSubCard = false) => {
    cancelledRef.current = false;
    stopSpeaking();
    if (mobileBlurTimerRef.current) clearTimeout(mobileBlurTimerRef.current);
    setErrorMessage(null);
    setTranscript("");
    latestTranscriptRef.current = "";
    mobileKeyboardOpenRef.current = true;
    setMobileKeyboardOpen(true);
    setIsWisprListening(false);
    setScreen("idle");
    if (fromSubCard) {
      wisprCatcherRef.current?.focus({ preventScroll: true });
    }
  }, []);

  // Detect mobile Wispr Flow mic activation when the keyboard switches to Wispr Flow
  // (via window blur / tab hidden, or visualViewport resize after keyboard open settles)
  useEffect(() => {
    if (!mobileKeyboardOpen || isWisprListening) return;

    const onAppSwitch = () => {
      if (!mobileKeyboardOpenRef.current || isWisprListening) return;
      if (mobileBlurTimerRef.current) clearTimeout(mobileBlurTimerRef.current);
      startWisprListening();
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        onAppSwitch();
      }
    };

    // Wait 500ms for the initial keyboard-open animation to settle before watching viewport height changes
    let settled = false;
    let baseHeight = window.visualViewport?.height ?? window.innerHeight;
    const settleTimer = setTimeout(() => {
      settled = true;
      baseHeight = window.visualViewport?.height ?? window.innerHeight;
    }, 500);

    const onViewportResize = () => {
      if (!settled || !mobileKeyboardOpenRef.current || isWisprListening) return;
      const nextHeight = window.visualViewport?.height ?? window.innerHeight;
      // Ignore keyboard dismissal (growing back to near full window height)
      if (nextHeight >= window.innerHeight - 40) return;
      if (Math.abs(nextHeight - baseHeight) >= 12) {
        onAppSwitch();
      }
    };

    window.addEventListener("blur", onAppSwitch);
    document.addEventListener("visibilitychange", onVisibility);
    window.visualViewport?.addEventListener("resize", onViewportResize);
    return () => {
      clearTimeout(settleTimer);
      window.removeEventListener("blur", onAppSwitch);
      document.removeEventListener("visibilitychange", onVisibility);
      window.visualViewport?.removeEventListener("resize", onViewportResize);
    };
  }, [isWisprListening, mobileKeyboardOpen, startWisprListening]);

  const startWisprListeningFromCard = useCallback(
    () => startWisprListening(true),
    [startWisprListening]
  );

  // Auto-cancel Wispr listening if closed externally or idle for 30s with no text
  useEffect(() => {
    if (!isWisprListening || transcript.trim().length > 0) return;
    const t = setTimeout(() => {
      cancelListening();
    }, 30000);
    return () => clearTimeout(t);
  }, [cancelListening, isWisprListening, transcript]);

  const handleWisprSubmitNow = useCallback(() => {
    if (wisprSubmitTimerRef.current) clearTimeout(wisprSubmitTimerRef.current);
    const text = latestTranscriptRef.current.trim();
    setIsWisprListening(false);
    if (text) {
      unlockSpeechSynthesis();
      void submitTranscript(text, undefined, "wispr");
    } else {
      setScreen("idle");
    }
  }, [submitTranscript]);

  const handleWisprTextChange = useCallback(
    (text: string) => {
      latestTranscriptRef.current = text;
      setTranscript(text);
      if (wisprSubmitTimerRef.current) clearTimeout(wisprSubmitTimerRef.current);
      if (!text.trim()) return;
      if (mobileKeyboardOpenRef.current) {
        mobileKeyboardOpenRef.current = false;
        setMobileKeyboardOpen(false);
        setIsWisprListening(true);
        setScreen("listening");
      }
      wisprSubmitTimerRef.current = setTimeout(() => {
        setIsWisprListening(false);
        unlockSpeechSynthesis();
        void submitTranscript(text.trim(), undefined, "wispr");
      }, 650);
    },
    [submitTranscript]
  );

  // Global Wispr Flow listener: triggers Listening UI on Option + W (Mac) or Win + Ctrl (Windows).
  // Note: On macOS, Wispr Flow swallows the "W" keydown at the OS level, so holding Option alone
  // for >= 500ms (with no mouse click, modifier, or other key) also activates Listening mode.
  useEffect(() => {
    const clearOptionHoldTimer = () => {
      if (optionHoldTimerRef.current) {
        clearTimeout(optionHoldTimerRef.current);
        optionHoldTimerRef.current = null;
      }
    };

    const triggerWisprStart = () => {
      const now = Date.now();
      if (now - lastWinCtrlAtRef.current < 800) return;
      lastWinCtrlAtRef.current = now;
      if (wisprReleaseTimerRef.current) {
        clearTimeout(wisprReleaseTimerRef.current);
        wisprReleaseTimerRef.current = null;
      }
      if (!isWisprListening) {
        startWisprListening();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (settingsOpen || photoModalOpen || e.repeat) return;
      const isWinCtrl =
        (e.ctrlKey && e.metaKey) ||
        (e.ctrlKey && e.key === "Meta") ||
        (e.metaKey && e.key === "Control");
      const isOptionW =
        e.altKey && (e.code === "KeyW" || e.key.toLowerCase() === "w");

      if (isWinCtrl || isOptionW) {
        clearOptionHoldTimer();
        if (isOptionW) {
          e.preventDefault();
        }
        triggerWisprStart();
      } else if (
        e.key === "Alt" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.shiftKey &&
        !isWisprListening
      ) {
        clearOptionHoldTimer();
        optionHoldTimerRef.current = setTimeout(() => {
          optionHoldTimerRef.current = null;
          triggerWisprStart();
        }, 500);
      } else if (e.key === "Escape" && (isWisprListening || screen === "listening")) {
        clearOptionHoldTimer();
        cancelListening();
      } else {
        clearOptionHoldTimer();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "Alt") {
        clearOptionHoldTimer();
      }
      if (!isWisprListening) return;
      const isWinCtrlRelease = e.key === "Control" || e.key === "Meta";
      const isOptionWRelease = e.key === "Alt" || e.code === "KeyW";
      if (isWinCtrlRelease || isOptionWRelease) {
        // Re-focus input right when the hotkey is released so Wispr Flow pastes into it
        window.dispatchEvent(new Event("wispr-refocus"));
        // If Wispr Flow was cancelled/stopped without pasting, return to Ready promptly
        if (wisprReleaseTimerRef.current) clearTimeout(wisprReleaseTimerRef.current);
        wisprReleaseTimerRef.current = setTimeout(() => {
          if (!latestTranscriptRef.current.trim()) {
            cancelListening();
          }
        }, 2500);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("pointerdown", clearOptionHoldTimer);
    window.addEventListener("wheel", clearOptionHoldTimer, { passive: true });
    window.addEventListener("blur", clearOptionHoldTimer);
    return () => {
      clearOptionHoldTimer();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("pointerdown", clearOptionHoldTimer);
      window.removeEventListener("wheel", clearOptionHoldTimer);
      window.removeEventListener("blur", clearOptionHoldTimer);
    };
  }, [cancelListening, isWisprListening, photoModalOpen, screen, settingsOpen, startWisprListening]);

  // Universal Wispr Flow paste listener: always active when modals are closed
  // (including during Wispr Listening mode in case focus briefly slips off wisprInputRef).
  useEffect(() => {
    if (settingsOpen || photoModalOpen) return;

    const onPaste = (e: ClipboardEvent) => {
      const active = document.activeElement as HTMLElement | null;
      const isSettingsOrOtherInput =
        active &&
        (active.tagName === "INPUT" || active.tagName === "TEXTAREA") &&
        active !== wisprCatcherRef.current &&
        active.dataset?.wisprInput !== "true";
      if (isSettingsOrOtherInput) {
        return;
      }
      const pasted = e.clipboardData?.getData("text")?.trim();
      if (!pasted) return;
      e.preventDefault();
      if (wisprSubmitTimerRef.current) clearTimeout(wisprSubmitTimerRef.current);
      if (wisprReleaseTimerRef.current) clearTimeout(wisprReleaseTimerRef.current);
      if (wisprCatcherRef.current) wisprCatcherRef.current.value = "";
      wisprCatcherBufferRef.current = "";
      mobileKeyboardOpenRef.current = false;
      setMobileKeyboardOpen(false);
      setIsWisprListening(false);
      cancelledRef.current = false;
    stopSpeaking();
      unlockSpeechSynthesis();
      void submitTranscript(pasted, undefined, "wispr");
    };

    document.addEventListener("paste", onPaste);
    return () => {
      document.removeEventListener("paste", onPaste);
    };
  }, [photoModalOpen, settingsOpen, submitTranscript]);

  // Universal Wispr Flow catcher focus keeper: keeps a hidden focusable input active across screens
  // so clicking Wispr Flow's floating UI pill directly OR using any OS hotkey works on any laptop.
  useEffect(() => {
    if (settingsOpen || photoModalOpen || isWisprListening || mobileKeyboardOpen) return;

    const focusCatcherIfSafe = () => {
      const active = document.activeElement as HTMLElement | null;
      if (
        active &&
        active !== document.body &&
        (active.tagName === "INPUT" || active.tagName === "TEXTAREA") &&
        active.tabIndex !== -1 &&
        !active.closest('[aria-hidden="true"]')
      ) {
        return;
      }
      wisprCatcherRef.current?.focus({ preventScroll: true });
    };

    const onPointerUp = () => {
      setTimeout(focusCatcherIfSafe, 80);
    };

    const initTimer = setTimeout(focusCatcherIfSafe, 60);
    window.addEventListener("focus", focusCatcherIfSafe);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("focus", focusCatcherIfSafe);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [isWisprListening, mobileKeyboardOpen, photoModalOpen, screen, settingsOpen]);

  const handleWisprCatcherChange = useCallback(
    (rawValue: string) => {
      if (!rawValue.trim()) return;
      mobileKeyboardOpenRef.current = false;
      setMobileKeyboardOpen(false);
      wisprCatcherBufferRef.current = `${wisprCatcherBufferRef.current} ${rawValue}`.trim();
      if (wisprCatcherRef.current) {
        wisprCatcherRef.current.value = "";
      }
      setTranscript(wisprCatcherBufferRef.current);
      latestTranscriptRef.current = wisprCatcherBufferRef.current;
      if (wisprCatcherTimerRef.current) clearTimeout(wisprCatcherTimerRef.current);
      wisprCatcherTimerRef.current = setTimeout(() => {
        const text = wisprCatcherBufferRef.current.trim();
        wisprCatcherBufferRef.current = "";
        if (!text) return;
        cancelledRef.current = false;
    stopSpeaking();
        unlockSpeechSynthesis();
        void submitTranscript(text, undefined, "wispr");
      }, 350);
    },
    [submitTranscript]
  );

  const handleMicClick = useCallback(() => {
    if (isWisprListening) {
      handleWisprSubmitNow();
      return;
    }
    if (screen === "listening") {
      void stopListening();
    } else {
      void startListening();
    }
  }, [handleWisprSubmitNow, isWisprListening, screen, startListening, stopListening]);

  const handleLanguageChange = useCallback(
    (newLang: SupportedLanguage) => {
      setLanguage(newLang);
      cancelledRef.current = false;
    stopSpeaking();
      if (screen === "response" && result?.pesticide) {
        const updatedText = result.tankMix
          ? buildTankMixResponse(
              result.tankMix,
              result.pesticide,
              result.tank,
              newLang
            )
          : buildTemplateResponse(
              result.pesticide,
              result.tank,
              newLang,
              result.intent
            );
        setResult({ ...result, responseText: updatedText });
        void playVoice(updatedText, newLang);
      } else if (screen === "emergency") {
        const emergText = buildEmergencyResponse(
          result?.pesticide ?? lastPesticide,
          newLang
        );
        void playVoice(emergText, newLang);
      }
    },
    [lastPesticide, playVoice, result, screen, setLanguage]
  );

  const handleSelectPesticide = useCallback(
    (pesticide: Pesticide, source: CaptureSource = "photo") => {
      unlockSpeechSynthesis();
      const tank = {
        tankLitres: 15,
        isCustomTank: false,
        scaledDilution: pesticide.dilution_ml_per_15L,
      };
      const text = buildTemplateResponse(pesticide, tank, language);
      setCaptureSource(source);
      setLastPesticide(pesticide);
      setTranscript(pesticide.name);
      setResult({
        found: true,
        pesticide,
        alternatives: [],
        intent: "general",
        isEmergency: false,
        emergencySymptoms: [],
        tank,
        tankMix: null,
        responseText: text,
        confidence: "high",
        engineUsed: "local",
      });
      setScreen("response");
      void playVoice(text);
    },
    [language, playVoice]
  );

  voiceCmdHandlersRef.current = {
    switchLanguage: handleLanguageChange,
    selectPesticide: handleSelectPesticide,
    resetToIdle: cancelListening,
  };

  const handleTriggerEmergency = useCallback(() => {
    unlockSpeechSynthesis();
    const chem = result?.pesticide ?? lastPesticide;
    const emergText = buildEmergencyResponse(chem, language);
    setScreen("emergency");
    void playVoice(emergText);
  }, [language, lastPesticide, playVoice, result]);

  const handleTryChip = useCallback(
    (queryText: string) => {
      unlockSpeechSynthesis();
      void submitTranscript(queryText, undefined, "chip");
    },
    [submitTranscript]
  );

  const lastSpeakNowSignalRef = useRef(speakNowSignal);
  useEffect(() => {
    if (speakNowSignal > lastSpeakNowSignalRef.current) {
      lastSpeakNowSignalRef.current = speakNowSignal;
      void startListening();
    }
  }, [speakNowSignal, startListening]);

  useEffect(() => {
    if (openSettingsSignal > 0) {
      setSettingsOpen(true);
    }
  }, [openSettingsSignal]);

  if (screen === "emergency") {
    const chem = result?.pesticide ?? lastPesticide;
    return (
      <EmergencyScreen
        language={language}
        pesticide={chem}
        onSelectLanguage={handleLanguageChange}
        onBack={() => {
          cancelledRef.current = false;
    stopSpeaking();
          setScreen(
            result?.pesticide && !result.isEmergency ? "response" : "idle"
          );
        }}
        onReplayVoice={() =>
          void playVoice(buildEmergencyResponse(chem, language))
        }
      />
    );
  }

  const showIdleOrListening =
    screen === "idle" || screen === "listening" || screen === "processing";

  return (
    <div className={embedded ? "flex flex-col" : "flex min-h-screen flex-col bg-canvas"}>
      {!embedded && (
        <Header
          language={language}
          onSelectLanguage={handleLanguageChange}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      )}

      <main className="flex flex-1 flex-col justify-center">
        {showIdleOrListening && (
          <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-6 md:grid-cols-2 md:px-10 md:py-10">
            <DesktopIntroColumn language={language} />
            <VoiceStageCard
              language={language}
              isListening={screen === "listening"}
              isWisprListening={isWisprListening}
              isMobileKeyboardOpen={mobileKeyboardOpen}
              isProcessing={screen === "processing"}
              transcript={transcript}
              errorMessage={errorMessage}
              onMicClick={handleMicClick}
              onCancelListening={cancelListening}
              onStartWisprMode={() => startWisprListening(false)}
              onOpenMobileWisprKeyboard={() => openMobileWisprKeyboard(false)}
              onWisprTextChange={handleWisprTextChange}
              onWisprSubmitNow={handleWisprSubmitNow}
              onTryQuery={handleTryChip}
              onTypedSubmit={(text) => {
                unlockSpeechSynthesis();
                void submitTranscript(text, undefined, "wispr");
              }}
            />
          </div>
        )}

        {screen === "response" && result?.pesticide && (
          <ResponseCard
            language={language}
            transcript={transcript}
            result={result}
            captureSource={captureSource}
            isSpeaking={isSpeaking}
            isOfflineFallback={isOfflineFallback}
            onStartWisprMode={startWisprListeningFromCard}
            onOpenMobileWisprKeyboard={() => openMobileWisprKeyboard(true)}
            onOpenWisprSettings={() => setSettingsOpen(true)}
            onRepeatAudio={() => void playVoice(result.responseText)}
            onTriggerEmergency={handleTriggerEmergency}
            onAskAnother={() => void startListening()}
          />
        )}

        {screen === "disambiguation" && result?.alternatives && (
          <DisambiguationCard
            language={language}
            alternatives={result.alternatives}
            onSelectPesticide={(p) => handleSelectPesticide(p, "voice")}
            onRetryMic={() => void startListening()}
          />
        )}

        {screen === "not_found" && (
          <NotFoundCard
            language={language}
            onRetryMic={() => void startListening()}
            onOpenPhotoScan={() => setPhotoModalOpen(true)}
            onStartWisprMode={startWisprListeningFromCard}
            onOpenMobileWisprKeyboard={() => openMobileWisprKeyboard(true)}
          />
        )}
      </main>

      <ApiKeyBanner
        language={language}
        hasAiKey={hasAiKey}
        isOfflineFallback={isOfflineFallback}
        dismissed={bannerDismissed}
        onDismiss={() => setBannerDismissed(true)}
        showFooter={true}
      />

      {settingsOpen && (
        <SettingsModal
          language={language}
          capabilities={initialCapabilities}
          geminiOverrideKey={geminiOverrideKey}
          wisprOverrideKey={wisprOverrideKey}
          speechRate={speechRate}
          browserSttSupported={browserSttSupported}
          onUpdateGeminiKey={setGeminiOverrideKey}
          onUpdateWisprKey={setWisprOverrideKey}
          onUpdateSpeechRate={setSpeechRate}
          onTestVoice={() =>
            void playVoice(UI_STRINGS[language].sayPesticide, language)
          }
          onClose={() => setSettingsOpen(false)}
        />
      )}

      {photoModalOpen && (
        <PhotoScanModal
          language={language}
          geminiOverrideKey={geminiOverrideKey}
          onClose={() => setPhotoModalOpen(false)}
          onPesticideFound={(p) => handleSelectPesticide(p, "photo")}
        />
      )}

      {!settingsOpen && !photoModalOpen && (
        <input
          ref={wisprCatcherRef}
          type="text"
          aria-label="Wispr Flow voice input"
          tabIndex={0}
          autoComplete="off"
          onChange={(e) => handleWisprCatcherChange(e.target.value)}
          onBlur={() => {
            if (mobileBlurTimerRef.current) clearTimeout(mobileBlurTimerRef.current);
            mobileBlurTimerRef.current = setTimeout(() => {
              mobileKeyboardOpenRef.current = false;
              setMobileKeyboardOpen(false);
            }, 150);
          }}
          className="fixed bottom-1 left-1 z-10 h-6 w-36 border-0 bg-transparent text-base text-transparent caret-transparent opacity-[0.01] focus:outline-none"
        />
      )}
    </div>
  );
}
