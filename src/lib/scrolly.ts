import { writable } from 'svelte/store';
import { browser } from '$app/environment';

/**
 * Utilitários de scrollytelling (porte de /tmp/kyc-preview/flagship/shared/scrolly.js
 * para TypeScript estrito). Tudo é SSR-safe: importar durante o prerender não toca
 * em window/document; as factories só registram listeners quando há navegador.
 */

export const clamp = (v: number, min: number, max: number): number =>
  v < min ? min : v > max ? max : v;

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const easeInOut = (t: number): number => {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1), 0, 1);
  return t * t * (3 - 2 * t);
};

export const band = (p: number, start: number, end: number): number =>
  clamp((p - start) / (end - start || 1), 0, 1);

/* ------------------------------------------------------------------ */
/* Canvas HiDPI                                                        */
/* ------------------------------------------------------------------ */

export interface HiDPISize {
  ctx: CanvasRenderingContext2D | null;
  width: number;
  height: number;
  dpr: number;
}

export interface HiDPIHandle {
  readonly ctx: CanvasRenderingContext2D | null;
  readonly width: number;
  readonly height: number;
  readonly dpr: number;
  resize: () => void;
  destroy: () => void;
}

/**
 * Configura um Canvas HTML5 com escala HiDPI (devicePixelRatio até 2x)
 * e reage a mudanças de tamanho sem distorção ou vazamento de memória.
 * SSR-safe: sem browser (ou sem ctx 2d) devolve um handle inerte.
 */
export function setupHiDPICanvas(
  canvas: HTMLCanvasElement | null,
  onResize?: (size: HiDPISize) => void
): HiDPIHandle {
  if (!browser || !canvas) {
    return {
      ctx: null,
      width: 0,
      height: 0,
      dpr: 1,
      resize: () => {},
      destroy: () => {}
    };
  }
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = 1;

  const resize = (): void => {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (
      w !== width ||
      h !== height ||
      canvas.width !== Math.round(w * dpr) ||
      canvas.height !== Math.round(h * dpr)
    ) {
      width = w;
      height = h;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (onResize) onResize({ ctx, width, height, dpr });
    }
  };

  let ro: ResizeObserver | null = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
  }
  window.addEventListener('resize', resize, { passive: true });
  resize();

  return {
    get ctx() {
      return ctx;
    },
    get width() {
      return width;
    },
    get height() {
      return height;
    },
    get dpr() {
      return dpr;
    },
    resize,
    destroy() {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', resize);
    }
  };
}

/* ------------------------------------------------------------------ */
/* Coreógrafo de scroll                                                */
/* ------------------------------------------------------------------ */

export interface ScrollFrame {
  /** Progresso contínuo suavizado 0..1 ao longo do track. */
  progress: number;
  /** Progresso bruto (sem suavização) 0..1. */
  targetProgress: number;
  activeStep: number;
  stepProgress: number;
  /** Segundos desde a navegação (performance.now()/1000). */
  time: number;
  dt: number;
  stepCount: number;
}

export interface ScrollChoreographerOptions {
  trackEl: HTMLElement | null;
  stepSelector: string;
  onFrame: (frame: ScrollFrame) => void;
}

export interface ScrollChoreographer {
  jumpToStep: (index: number) => void;
  getState: () => {
    progress: number;
    targetProgress: number;
    activeStep: number;
    stepProgress: number;
    stepCount: number;
  };
  destroy: () => void;
}

/**
 * Coreógrafo contínuo de scroll (sem sequestrar o scroll nativo).
 * Calcula progresso contínuo 0..1 ao longo do trackEl com suavização
 * independente de framerate e dispara onFrame com activeStep/stepProgress.
 * SSR-safe: sem browser devolve um coreógrafo inerte.
 */
export function createScrollChoreographer(
  opts: ScrollChoreographerOptions
): ScrollChoreographer {
  const { trackEl, stepSelector, onFrame } = opts;
  if (!browser || typeof window === 'undefined') {
    return {
      jumpToStep: () => {},
      getState: () => ({ progress: 0, targetProgress: 0, activeStep: 0, stepProgress: 0, stepCount: 0 }),
      destroy: () => {}
    };
  }
  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let steps: HTMLElement[] = trackEl
    ? Array.from(trackEl.querySelectorAll<HTMLElement>(stepSelector))
    : [];
  let targetProgress = 0;
  let currentProgress = 0;
  let activeStep = 0;
  let stepProgressVal = 0;
  let rafId = 0;
  let destroyed = false;
  let lastTime = performance.now();

  const refreshSteps = (): HTMLElement[] => {
    steps = trackEl ? Array.from(trackEl.querySelectorAll<HTMLElement>(stepSelector)) : [];
    return steps;
  };

  const computeMetrics = (): { raw: number; active: number; sProg: number } => {
    if (!trackEl) return { raw: 0, active: 0, sProg: 0 };
    refreshSteps();
    const vh = window.innerHeight || 900;
    const rect = trackEl.getBoundingClientRect();
    const scrollable = Math.max(1, rect.height - vh);
    const raw = clamp(-rect.top / scrollable, 0, 1);

    let bestIdx = 0;
    let bestDist = Infinity;
    const mid = vh * 0.48;
    let activeProg = 0;

    steps.forEach((el, idx) => {
      const r = el.getBoundingClientRect();
      const center = r.top + r.height * 0.5;
      const d = Math.abs(center - mid);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = idx;
        activeProg = clamp((mid - r.top) / Math.max(1, r.height), 0, 1);
      }
    });

    steps.forEach((el, i) => {
      el.dataset.active = i === bestIdx ? 'true' : 'false';
    });

    return { raw, active: bestIdx, sProg: activeProg };
  };

  const syncTarget = (): void => {
    const m = computeMetrics();
    targetProgress = m.raw;
    activeStep = m.active;
    stepProgressVal = m.sProg;
    if (reducedMotion) currentProgress = targetProgress;
  };

  const tick = (now: number): void => {
    if (destroyed) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    syncTarget();
    if (!reducedMotion) {
      const factor = 1 - Math.exp(-14 * dt);
      currentProgress = lerp(currentProgress, targetProgress, factor);
      if (Math.abs(targetProgress - currentProgress) < 0.0002) {
        currentProgress = targetProgress;
      }
    }
    onFrame({
      progress: currentProgress,
      targetProgress,
      activeStep,
      stepProgress: stepProgressVal,
      time: now * 0.001,
      dt,
      stepCount: steps.length
    });
    rafId = requestAnimationFrame(tick);
  };

  window.addEventListener('scroll', syncTarget, { passive: true });
  window.addEventListener('resize', syncTarget, { passive: true });
  syncTarget();
  currentProgress = targetProgress;
  rafId = requestAnimationFrame(tick);

  return {
    jumpToStep(index: number) {
      refreshSteps();
      const el = steps[clamp(index, 0, Math.max(0, steps.length - 1))];
      if (!el) return;
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    },
    getState() {
      return {
        progress: currentProgress,
        targetProgress,
        activeStep,
        stepProgress: stepProgressVal,
        stepCount: steps.length
      };
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', syncTarget);
      window.removeEventListener('resize', syncTarget);
    }
  };
}

/* ------------------------------------------------------------------ */
/* Som tátil opcional + store kyc-sound                                */
/* ------------------------------------------------------------------ */

export const SOUND_KEY = 'kyc-sound';

function initialSound(): boolean {
  if (!browser) return false;
  try {
    return localStorage.getItem(SOUND_KEY) === '1';
  } catch {
    return false;
  }
}

/** Ligado/desligado do som tátil. Desligado por padrão; persiste em `kyc-sound`. */
export const soundEnabled = writable<boolean>(initialSound());

if (browser) {
  soundEnabled.subscribe((on) => {
    try {
      localStorage.setItem(SOUND_KEY, on ? '1' : '0');
    } catch {
      // storage cheio/bloqueado: ignora
    }
  });
}

export function setSoundEnabled(on: boolean): void {
  soundEnabled.set(!!on);
}

export interface Sound {
  isEnabled: () => boolean;
  setEnabled: (val: boolean) => void;
  playTick: () => void;
  playSuccess: () => void;
}

/**
 * Feedback sonoro tátil opcional via Web Audio API (desligado por padrão).
 * Estado inicial vem do store `soundEnabled` salvo em localStorage.
 */
export function createSound(initialEnabled = false): Sound {
  let enabled = !!initialEnabled;
  let audioCtx: AudioContext | null = null;

  const ensureCtx = (): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    if (!audioCtx) audioCtx = new Ctor();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  };

  const tone = (freq: number, dur = 0.04, gainVal = 0.025, type: OscillatorType = 'sine'): void => {
    if (!enabled) return;
    try {
      const ac = ensureCtx();
      if (!ac) return;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.setValueAtTime(gainVal, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + dur + 0.01);
    } catch {
      // áudio indisponível: silêncio, sem quebrar a página
    }
  };

  return {
    isEnabled: () => enabled,
    setEnabled(val: boolean) {
      enabled = !!val;
      if (enabled) tone(520, 0.035, 0.02);
    },
    playTick() {
      tone(660, 0.025, 0.018, 'triangle');
    },
    playSuccess() {
      if (!enabled) return;
      tone(523.25, 0.07, 0.025, 'sine');
      setTimeout(() => tone(659.25, 0.1, 0.025, 'sine'), 65);
    }
  };
}
