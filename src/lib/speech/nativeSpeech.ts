import type { BrowserSpeechRecognition } from "./webSpeech";

/**
 * Dentro de la app móvil (Capacitor) el WebView de Android no trae Web Speech.
 * Este adaptador usa el reconocimiento nativo del sistema con la misma forma
 * que la API del navegador, para que la pantalla de práctica no cambie.
 */

type Handle = { remove: () => Promise<void> | void };
type SpeechPlugin = {
  available: () => Promise<{ available: boolean }>;
  checkPermissions: () => Promise<{ speechRecognition: string }>;
  requestPermissions: () => Promise<{ speechRecognition: string }>;
  start: (opts: {
    language: string;
    partialResults: boolean;
    popup: boolean;
    maxResults: number;
  }) => Promise<unknown>;
  stop: () => Promise<void>;
  addListener: (event: string, cb: (data: never) => void) => Promise<Handle>;
};

type CapacitorGlobal = {
  isNativePlatform?: () => boolean;
  Plugins?: { SpeechRecognition?: SpeechPlugin };
};

function plugin(): SpeechPlugin | null {
  if (typeof window === "undefined") return null;
  const cap = (window as Window & { Capacitor?: CapacitorGlobal }).Capacitor;
  if (!cap?.isNativePlatform?.()) return null;
  return cap.Plugins?.SpeechRecognition ?? null;
}

/** true si la página corre dentro de la app nativa con reconocimiento de voz. */
export function isNativeSpeechAvailable(): boolean {
  return plugin() !== null;
}

function words(text: string): string[] {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/\s+/)
    .filter(Boolean);
}

/** El parcial nuevo es otra frase si no continúa la anterior y es más corto. */
export function startsNewUtterance(previous: string, next: string): boolean {
  const a = words(previous);
  const b = words(next);
  if (a.length === 0 || b.length === 0) return false;
  return b.length < a.length && a[0] !== b[0];
}

export class NativeSpeechRecognition implements BrowserSpeechRecognition {
  continuous = true;
  interimResults = true;
  lang = "es-ES";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onresult: ((event: any) => void) | null = null;
  onend: (() => void) | null = null;
  onerror: ((event: { error: string }) => void) | null = null;

  private last = "";
  private handles: Handle[] = [];
  private active = false;
  private stopping = false;

  start() {
    void this.run();
  }

  stop() {
    // La pantalla ya unió el texto parcial al detener; no se vuelve a emitir.
    this.stopping = true;
    const p = plugin();
    void (p ? p.stop() : Promise.resolve()).catch(() => {}).finally(() => this.finish());
  }

  private async run() {
    const p = plugin();
    if (!p) {
      this.onerror?.({ error: "service-not-allowed" });
      return;
    }
    try {
      let perm = await p.checkPermissions();
      if (perm.speechRecognition !== "granted") perm = await p.requestPermissions();
      if (perm.speechRecognition !== "granted") {
        this.onerror?.({ error: "not-allowed" });
        return;
      }
      this.active = true;
      this.handles.push(
        await p.addListener("partialResults", (data: { matches?: string[] }) => {
          const text = data.matches?.[0] ?? "";
          if (!text) return;
          // Tras una pausa, iOS empieza una frase nueva en el mismo reconocimiento:
          // la frase anterior se guarda como definitiva para no perderla.
          if (this.last && startsNewUtterance(this.last, text)) this.emit(this.last, true);
          this.last = text;
          this.emit(text, false);
        }),
      );
      this.handles.push(
        await p.addListener("listeningState", (data: { status?: string }) => {
          if (data.status === "stopped") this.finish();
        }),
      );
      await p.start({ language: this.lang, partialResults: true, popup: false, maxResults: 1 });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      // Silencio largo en Android: no es un error, se reinicia la escucha.
      if (!/no match|no speech|didn't understand/i.test(message)) {
        this.onerror?.({ error: "no-speech" });
      }
      this.finish();
    }
  }

  private emit(text: string, isFinal: boolean) {
    const result = Object.assign([{ transcript: text }], { isFinal });
    this.onresult?.({ resultIndex: 0, results: [result] });
  }

  private finish() {
    if (!this.active) return;
    this.active = false;
    if (this.last && !this.stopping) this.emit(this.last, true);
    this.last = "";
    const handles = this.handles;
    this.handles = [];
    handles.forEach((h) => void h.remove());
    this.onend?.();
  }
}
