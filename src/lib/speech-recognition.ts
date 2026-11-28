import type { SupportedLanguage } from "./types";

interface BrowserSpeechRecognitionEvent {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [index: number]: {
        transcript: string;
        confidence: number;
      };
    };
  };
}

interface BrowserSpeechRecognitionErrorEvent {
  error: string;
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

export function isBrowserSpeechSupported(): boolean {
  if (typeof window === "undefined") return false;
  const w = window as unknown as {
    SpeechRecognition?: unknown;
    webkitSpeechRecognition?: unknown;
  };
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export class VoiceRecognition {
  private recognition: BrowserSpeechRecognition | null = null;

  constructor(lang: SupportedLanguage = "en-IN") {
    if (typeof window === "undefined") return;
    const w = window as unknown as {
      SpeechRecognition?: new () => BrowserSpeechRecognition;
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
    };
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) {
      throw new Error("Browser speech recognition is not supported");
    }
    this.recognition = new Ctor();
    this.recognition.lang = lang;
    this.recognition.continuous = false;
    this.recognition.interimResults = true;
    this.recognition.maxAlternatives = 3;
  }

  setLang(lang: SupportedLanguage) {
    if (this.recognition) {
      this.recognition.lang = lang;
    }
  }

  start(
    onResult: (transcript: string, isFinal: boolean, confidence: number) => void,
    onError: (errorCode: string) => void,
    onEnd: () => void
  ) {
    if (!this.recognition) return;

    this.recognition.onresult = (event) => {
      let combined = "";
      let isFinal = false;
      let confidence = 1;

      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        combined += res[0].transcript;
        if (res.isFinal) {
          isFinal = true;
          confidence = res[0].confidence || 1;
        }
      }
      onResult(combined.trim(), isFinal, confidence);
    };

    this.recognition.onerror = (event) => {
      onError(event.error);
    };

    this.recognition.onend = () => {
      onEnd();
    };

    this.recognition.start();
  }

  stop() {
    this.recognition?.stop();
  }

  abort() {
    this.recognition?.abort();
  }
}
