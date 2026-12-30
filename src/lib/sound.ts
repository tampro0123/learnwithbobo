// Fast, clear, free Google Vietnamese female voice via /api/tts (MP3, disk + memory cached)
// plus warm marimba Web Audio API SFX & optional gentle lullaby background loop.

let audioCtx: AudioContext | null = null;
let musicInterval: number | null = null;
let musicStep = 0;

let currentAudio: HTMLAudioElement | null = null;
let currentAbort: AbortController | null = null;
let playGeneration = 0;
let isVoiceLoading = false;

const mp3BlobUrlCache = new Map<string, string>();
const inFlightRequests = new Map<string, Promise<{ url: string | null; error?: string }>>();

export interface VoiceNotice {
  message: string;
}

type VoiceErrorHandler = (notice: VoiceNotice) => void;
type VoiceLoadingHandler = (loading: boolean) => void;
let voiceErrorHandler: VoiceErrorHandler | null = null;
const loadingHandlers = new Set<VoiceLoadingHandler>();

export function setVoiceErrorHandler(handler: VoiceErrorHandler | null) {
  voiceErrorHandler = handler;
}

export function subscribeVoiceLoading(handler: VoiceLoadingHandler): () => void {
  loadingHandlers.add(handler);
  handler(isVoiceLoading);
  return () => {
    loadingHandlers.delete(handler);
  };
}

function setLoading(next: boolean) {
  if (isVoiceLoading === next) return;
  isVoiceLoading = next;
  loadingHandlers.forEach((fn) => fn(next));
}

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

// Warm marimba-like note with gentle harmonic overtone and soft envelope
function playMarimbaTone(
  freq: number,
  duration: number,
  volume = 0.12,
  startOffset = 0,
) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + startOffset;

  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const gain = ctx.createGain();
  const overGain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  overtone.type = 'triangle';
  overtone.frequency.setValueAtTime(freq * 2, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  overGain.gain.setValueAtTime(0.0001, now);
  overGain.gain.linearRampToValueAtTime(volume * 0.22, now + 0.01);
  overGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.45);

  osc.connect(gain);
  overtone.connect(overGain);
  overGain.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  overtone.start(now);
  osc.stop(now + duration + 0.03);
  overtone.stop(now + duration + 0.03);
}

export function playTap(enabled: boolean) {
  if (!enabled) return;
  playMarimbaTone(523.25, 0.1, 0.075);
}

export function playPop(enabled: boolean) {
  if (!enabled) return;
  playMarimbaTone(659.25, 0.14, 0.095, 0);
  playMarimbaTone(783.99, 0.12, 0.06, 0.04);
}

export function playSuccess(enabled: boolean) {
  if (!enabled) return;
  playMarimbaTone(523.25, 0.36, 0.11, 0);
  playMarimbaTone(659.25, 0.36, 0.11, 0.08);
  playMarimbaTone(783.99, 0.42, 0.11, 0.16);
  playMarimbaTone(1046.5, 0.52, 0.12, 0.24);
}

export function playStickerUnlock(enabled: boolean) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51];
  notes.forEach((n, i) => playMarimbaTone(n, 0.48, 0.12, i * 0.085));
}

export function playGentleRetry(enabled: boolean) {
  if (!enabled) return;
  playMarimbaTone(440, 0.2, 0.08, 0);
  playMarimbaTone(392, 0.26, 0.075, 0.12);
}

export function stopSpeaking() {
  playGeneration += 1;
  if (currentAbort) {
    currentAbort.abort();
    currentAbort = null;
  }
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  setLoading(false);
}

async function fetchMp3Url(
  text: string,
  signal: AbortSignal,
): Promise<{ url: string | null; error?: string }> {
  const cached = mp3BlobUrlCache.get(text);
  if (cached) return { url: cached };

  const pending = inFlightRequests.get(text);
  if (pending) return pending;

  const task = (async () => {
    const timeoutId = window.setTimeout(() => {
      if (currentAbort && !currentAbort.signal.aborted) {
        currentAbort.abort();
      }
    }, 6000);

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
        signal,
      });

      if (!response.ok) {
        const errBody = await response
          .json()
          .catch(() => ({ error: 'Không thể phát giọng đọc lúc này.' }));
        return {
          url: null,
          error:
            typeof errBody?.error === 'string'
              ? errBody.error
              : 'Chưa tải được giọng đọc tiếng Việt.',
        };
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      mp3BlobUrlCache.set(text, url);
      return { url };
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') {
        return { url: null };
      }
      return {
        url: null,
        error: 'Mất kết nối tới giọng đọc tiếng Việt.',
      };
    } finally {
      window.clearTimeout(timeoutId);
      inFlightRequests.delete(text);
    }
  })();

  inFlightRequests.set(text, task);
  return task;
}

export function speakVi(text: string, enabled: boolean, _rate = 0.95) {
  if (!enabled || typeof window === 'undefined') return;
  const clean = text.trim();
  if (!clean) return;

  stopSpeaking();
  const gen = playGeneration;

  // Instant 0ms playback from memory cache
  const cached = mp3BlobUrlCache.get(clean);
  if (cached) {
    const audio = new Audio(cached);
    audio.volume = 0.95;
    // Slightly gentler pace for a 4-year-old child without distorting pitch
    audio.playbackRate = 0.95;
    currentAudio = audio;
    audio.onended = () => {
      if (currentAudio === audio) currentAudio = null;
    };
    audio.play().catch(() => {});
    return;
  }

  const abortController = new AbortController();
  currentAbort = abortController;
  setLoading(true);

  void fetchMp3Url(clean, abortController.signal).then((result) => {
    if (gen !== playGeneration) return;
    setLoading(false);

    if (result.url) {
      const audio = new Audio(result.url);
      audio.volume = 0.95;
      audio.playbackRate = 0.95;
      currentAudio = audio;
      audio.onended = () => {
        if (currentAudio === audio) currentAudio = null;
      };
      audio.play().catch(() => {});
      return;
    }

    if (result.error && voiceErrorHandler) {
      voiceErrorHandler({ message: result.error });
    }
  });
}

// Gentle music-box lullaby loop (default OFF)
const LULLABY_NOTES = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 698.46, 880.0, 698.46,
  659.25, 783.99, 1046.5, 783.99,
  587.33, 659.25, 523.25, 0,
];

export function setBackgroundMusic(enabled: boolean) {
  if (musicInterval !== null) {
    window.clearInterval(musicInterval);
    musicInterval = null;
  }
  if (!enabled || typeof window === 'undefined') return;
  musicStep = 0;
  musicInterval = window.setInterval(() => {
    const note = LULLABY_NOTES[musicStep % LULLABY_NOTES.length];
    if (note > 0) {
      playMarimbaTone(note, 0.75, 0.025, 0);
    }
    musicStep += 1;
  }, 660);
}
