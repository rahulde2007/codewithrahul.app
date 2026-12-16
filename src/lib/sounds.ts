const SOUND_STORAGE_KEY = 'sound_enabled';

let soundEnabledCache: boolean | null = null;
let audioContext: AudioContext | null = null;
let unlockListenersAttached = false;
const audioElementCache = new Map<string, HTMLAudioElement>();
const lastPlayedAt = new Map<string, number>();

const readStoredSoundPreference = (): boolean => {
  if (typeof window === 'undefined') return true;
  try {
    const saved = localStorage.getItem(SOUND_STORAGE_KEY);
    if (saved === 'false') return false;
    if (saved === 'true') return true;
  } catch {
    // Ignore storage access errors
  }
  return true;
};

export const getSoundEnabled = (): boolean => {
  if (soundEnabledCache === null) {
    soundEnabledCache = readStoredSoundPreference();
  }
  return soundEnabledCache;
};

export const setSoundEnabled = (enabled: boolean): void => {
  soundEnabledCache = enabled;
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
  } catch {
    // Ignore storage access errors
  }
};

const getAudioContextConstructor = (): typeof AudioContext | null => {
  if (typeof window === 'undefined') return null;
  return (
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext ||
    null
  );
};

const attachUnlockListeners = () => {
  if (unlockListenersAttached || typeof window === 'undefined') return;
  unlockListenersAttached = true;

  const unlock = () => {
    const Ctor = getAudioContextConstructor();
    if (!Ctor) return;
    if (!audioContext) {
      audioContext = new Ctor();
    }
    if (audioContext.state === 'suspended') {
      audioContext.resume().catch(() => {});
    }
  };

  window.addEventListener('pointerdown', unlock, { once: true, passive: true });
  window.addEventListener('keydown', unlock, { once: true, passive: true });
  window.addEventListener('touchstart', unlock, { once: true, passive: true });
};

const shouldThrottle = (key: string, minIntervalMs: number): boolean => {
  const now = performance.now();
  const prev = lastPlayedAt.get(key) ?? 0;
  if (now - prev < minIntervalMs) {
    return true;
  }
  lastPlayedAt.set(key, now);
  return false;
};

const playTone = (
  key: string,
  minIntervalMs: number,
  allowResume: boolean,
  configure: (ctx: AudioContext, now: number) => void
) => {
  if (shouldThrottle(key, minIntervalMs)) return;
  if (!getSoundEnabled()) return;
  const Ctor = getAudioContextConstructor();
  if (!Ctor) return;

  attachUnlockListeners();

  if (!audioContext) {
    if (!allowResume) return;
    audioContext = new Ctor();
  }

  const run = (ctx: AudioContext) => {
    try {
      configure(ctx, ctx.currentTime);
    } catch {
      // Ignore Web Audio errors
    }
  };

  if (audioContext.state === 'running') {
    run(audioContext);
    return;
  }

  if (audioContext.state === 'suspended' && allowResume) {
    const ctx = audioContext;
    ctx
      .resume()
      .then(() => {
        if (ctx.state === 'running' && getSoundEnabled()) {
          run(ctx);
        }
      })
      .catch(() => {});
  }
};

/** Subtle micro-tick for hover interactions and sound-on feedback */
export const tinyTick = (fromClick = false): void => {
  playTone('tinyTick', 55, fromClick, (ctx, now) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(900, now + 0.022);

    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.028);
  });
};

/** Crisp synthesized mouse click for navigation and footer links */
export const mouseClick = (): void => {
  playTone('mouseClick', 40, true, (ctx, now) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.035);

    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  });
};

/** Light tactile tap for opening search / command palette */
export const searchTap = (): void => {
  playTone('searchTap', 45, true, (ctx, now) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(1180, now + 0.04);

    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  });
};

/** Crisp UI tick for theme toggle, copy actions, and filter switches */
export const loadingTick = (): void => {
  playTone('loadingTick', 40, true, (ctx, now) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1050, now);
    osc.frequency.exponentialRampToValueAtTime(700, now + 0.032);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.042);
  });
};

/** Upward chime for avatar/banner theme switch */
export const metricUp = (): void => {
  playTone('metricUp', 60, true, (ctx, now) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.075);

    gain.gain.setValueAtTime(0.065, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  });
};

/** Soft pop for accordion expand/collapse */
export const pop = (): void => {
  playTone('pop', 45, true, (ctx, now) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.045);

    gain.gain.setValueAtTime(0.065, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  });
};

/** Soft low thump for opening/closing photo lightbox */
export const softThump = (): void => {
  playTone('softThump', 50, true, (ctx, now) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.07);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.085);
  });
};

/** Pleasant warm chime for photo love/like reaction */
export const like = (): void => {
  playTone('like', 60, true, (ctx, now) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(587.33, now);
    osc.frequency.setValueAtTime(880, now + 0.045);

    gain.gain.setValueAtTime(0.065, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  });
};

/** Play a static audio file from public/Audio with caching and sound-enabled guard */
export const playAudioFile = (src: string, volume = 0.07): void => {
  if (!getSoundEnabled()) return;
  if (typeof Audio === 'undefined') return;
  if (shouldThrottle(`file:${src}`, 40)) return;

  try {
    let audio = audioElementCache.get(src);
    if (!audio) {
      audio = new Audio(src);
      audio.preload = 'auto';
      audioElementCache.set(src, audio);
    }
    audio.volume = volume;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  } catch {
    // Audio playback not supported or blocked
  }
};
