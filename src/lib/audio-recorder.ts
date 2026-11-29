/**
 * Records 16kHz mono PCM WAV audio in the browser for Wispr Flow & Gemini Audio APIs,
 * with live RMS volume monitoring and automatic silence detection.
 */
export interface RecorderCallbacks {
  onLevel?: (level: number, heardSpeech: boolean) => void;
  onAutoStop?: () => void;
}

export class WavAudioRecorder {
  private stream: MediaStream | null = null;
  private audioCtx: AudioContext | null = null;
  private processor: ScriptProcessorNode | null = null;
  private chunks: Float32Array[] = [];
  private maxPeak = 0;
  private stopped = false;

  async start(callbacks?: RecorderCallbacks): Promise<void> {
    this.chunks = [];
    this.maxPeak = 0;
    this.stopped = false;

    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.audioCtx = new AudioContext({ sampleRate: 16000 });
    const source = this.audioCtx.createMediaStreamSource(this.stream);
    this.processor = this.audioCtx.createScriptProcessor(4096, 1, 1);

    let heardSpeech = false;
    let lastSpeechAt = Date.now();
    const startedAt = Date.now();

    this.processor.onaudioprocess = (e) => {
      if (this.stopped) return;
      const input = e.inputBuffer.getChannelData(0);
      this.chunks.push(new Float32Array(input));

      // Compute RMS & peak volume
      let sumSq = 0;
      for (let i = 0; i < input.length; i++) {
        const s = Math.abs(input[i]);
        if (s > this.maxPeak) this.maxPeak = s;
        sumSq += input[i] * input[i];
      }
      const rms = Math.sqrt(sumSq / input.length);
      const level = Math.min(1, rms * 10);

      if (rms > 0.015) {
        heardSpeech = true;
        lastSpeechAt = Date.now();
      }

      callbacks?.onLevel?.(level, heardSpeech);

      const now = Date.now();
      // Auto-stop 1.6s after speech ends, or max 12s safety cap
      if (
        (heardSpeech && now - lastSpeechAt > 1600) ||
        now - startedAt > 12000
      ) {
        this.stopped = true;
        callbacks?.onAutoStop?.();
      }
    };

    source.connect(this.processor);
    this.processor.connect(this.audioCtx.destination);
  }

  getHeardSound(): boolean {
    return this.maxPeak > 0.008;
  }

  async stopAndGetBase64Wav(): Promise<string> {
    this.stopped = true;
    const sampleRate = this.audioCtx?.sampleRate ?? 16000;
    this.processor?.disconnect();
    this.stream?.getTracks().forEach((t) => t.stop());
    await this.audioCtx?.close();

    const totalLen = this.chunks.reduce((sum, c) => sum + c.length, 0);
    const merged = new Float32Array(totalLen);
    let offset = 0;
    for (const c of this.chunks) {
      merged.set(c, offset);
      offset += c.length;
    }

    const wavBuffer = encodeWav(merged, sampleRate);
    return arrayBufferToBase64(wavBuffer);
  }
}

function encodeWav(samples: Float32Array, sampleRate: number): ArrayBuffer {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  writeString(view, 0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  writeString(view, 8, "WAVE");
  writeString(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(view, 36, "data");
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++, offset += 2) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }

  return buffer;
}

function writeString(view: DataView, offset: number, str: string) {
  for (let i = 0; i < str.length; i++) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}
