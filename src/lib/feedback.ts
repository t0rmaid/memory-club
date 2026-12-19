import type { SceneThemeId, Settings } from './types';
import cardFlipUrl from '../assets/card-flip.mp3';
import selectSoundUrl from '../assets/select.mp3';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  rotation: number;
  velocityRotation: number;
  star: boolean;
}

interface AmbientParticle {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  phase: number;
  color: string;
}

interface Shockwave {
  x: number;
  y: number;
  startedAt: number;
  duration: number;
  maxRadius: number;
  color: string;
}

const COLORS = ['#ffc93c', '#ff5ea8', '#14b8a6', '#ff6b6b', '#58b368', '#4fc3f7'];
const MAX_PARTICLES = 130;
const MAX_SHOCKWAVES = 6;

const AMBIENT_COLORS: Record<SceneThemeId, string[]> = {
  toy: ['#ffd76a', '#ffffff', '#8be9ff', '#ffb3c8'],
  neon: ['#62f5ff', '#ffd76a', '#ff7ae3', '#ffffff'],
  pizzeria: ['#ffd76a', '#fff4dc', '#ff9f68', '#9be7a8'],
  natale: ['#ffffff', '#ffe082', '#ff8a80', '#b9f6ca'],
};

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export class Feedback {
  private settings: Settings;
  private audioContext: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private flipBuffer: AudioBuffer | null = null;
  private flipBufferPromise: Promise<void> | null = null;
  private selectBuffer: AudioBuffer | null = null;
  private selectBufferPromise: Promise<void> | null = null;
  private canvas: HTMLCanvasElement;
  private context: CanvasRenderingContext2D;
  private particles: Particle[] = [];
  private ambientParticles: AmbientParticle[] = [];
  private shockwaves: Shockwave[] = [];
  private sceneTheme: SceneThemeId = 'toy';
  private ambientActive = true;
  private animationFrame = 0;

  constructor(canvas: HTMLCanvasElement, settings: Settings) {
    this.canvas = canvas;
    this.settings = settings;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas 2D non disponibile');
    this.context = context;
    this.resize();
    window.addEventListener('resize', this.resize);
    this.seedAmbient();
    this.startLoop();
    this.preloadFlipSound();
    this.preloadSelectSound();
  }

  private preloadSelectSound(): void {
    if (this.selectBuffer || this.selectBufferPromise) return;
    this.selectBufferPromise = (async () => {
      try {
        this.audioContext ??= new AudioContext();
        const response = await fetch(selectSoundUrl);
        if (!response.ok) return;
        const data = await response.arrayBuffer();
        this.selectBuffer = await this.audioContext.decodeAudioData(data);
      } catch {
        // Fallback to synthesized pop if decoding fails.
      }
    })();
  }

  private preloadFlipSound(): void {
    if (this.flipBuffer || this.flipBufferPromise) return;
    this.flipBufferPromise = (async () => {
      try {
        this.audioContext ??= new AudioContext();
        const response = await fetch(cardFlipUrl);
        if (!response.ok) return;
        const data = await response.arrayBuffer();
        this.flipBuffer = await this.audioContext.decodeAudioData(data);
      } catch {
        // Fallback to synthesized card flip if decoding fails.
      }
    })();
  }

  updateSettings(settings: Settings): void {
    const effectsChanged = settings.effects !== this.settings.effects;
    this.settings = settings;
    if (effectsChanged) {
      this.seedAmbient();
      this.startLoop();
    }
  }

  setSceneTheme(theme: SceneThemeId): void {
    if (theme === this.sceneTheme && this.ambientParticles.length) return;
    this.sceneTheme = theme;
    this.seedAmbient();
    this.startLoop();
  }

  setAmbientActive(active: boolean): void {
    this.ambientActive = active;
    if (active) {
      this.seedAmbient();
      this.startLoop();
    } else {
      this.ambientParticles = [];
    }
  }

  private seedAmbient(): void {
    // Keep canvas loop strictly on-demand (bursts, shockwaves, win rain) to prevent phone heating.
    this.ambientParticles = [];
  }

  private resize = (): void => {
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    this.canvas.width = Math.floor(window.innerWidth * scale);
    this.canvas.height = Math.floor(window.innerHeight * scale);
    this.context.setTransform(scale, 0, 0, scale, 0, 0);
  };

  vibrate(pattern: number | number[]): void {
    if (!this.settings.vibration) return;
    try {
      navigator.vibrate?.(pattern);
    } catch {
      // Haptics are optional everywhere.
    }
  }

  private tone(frequency: number, duration = 0.16, delay = 0, type: OscillatorType = 'sine', gain = 0.12): void {
    if (!this.settings.sound) return;
    try {
      this.audioContext ??= new AudioContext();
      const ctx = this.audioContext;
      void ctx.resume();
      const start = ctx.currentTime + delay;
      const oscillator = ctx.createOscillator();
      const envelope = ctx.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, start);
      envelope.gain.setValueAtTime(0.0001, start);
      envelope.gain.exponentialRampToValueAtTime(gain, start + 0.02);
      envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      oscillator.connect(envelope).connect(ctx.destination);
      oscillator.start(start);
      oscillator.stop(start + duration + 0.05);
    } catch {
      // Audio must never break a child's game.
    }
  }

  pop(): void {
    if (!this.settings.sound) return;
    try {
      this.audioContext ??= new AudioContext();
      const ctx = this.audioContext;
      void ctx.resume();
      if (this.selectBuffer) {
        const source = ctx.createBufferSource();
        source.buffer = this.selectBuffer;
        source.playbackRate.value = 0.96 + Math.random() * 0.08;
        const gain = ctx.createGain();
        gain.gain.value = 0.48;
        source.connect(gain).connect(ctx.destination);
        source.start(ctx.currentTime);
        return;
      }
      this.preloadSelectSound();
    } catch {
      // Fallback below.
    }
    this.tone(680, 0.09, 0, 'triangle', 0.08);
  }

  /** Plays the real card flip sample with subtle pitch variation; falls back to synth. */
  flip(): void {
    if (!this.settings.sound) return;
    try {
      this.audioContext ??= new AudioContext();
      const ctx = this.audioContext;
      void ctx.resume();
      if (this.flipBuffer) {
        const source = ctx.createBufferSource();
        source.buffer = this.flipBuffer;
        source.playbackRate.value = 0.94 + Math.random() * 0.14;
        const gain = ctx.createGain();
        gain.gain.value = 0.34;
        source.connect(gain).connect(ctx.destination);
        source.start(ctx.currentTime);
        return;
      }
      this.preloadFlipSound();
      if (!this.noiseBuffer) {
        const length = Math.floor(ctx.sampleRate * 0.22);
        this.noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
        const data = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
      }
      const start = ctx.currentTime;
      const source = ctx.createBufferSource();
      source.buffer = this.noiseBuffer;
      source.playbackRate.value = 0.92 + Math.random() * 0.24;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = 1.1;
      filter.frequency.setValueAtTime(820 * (0.92 + Math.random() * 0.18), start);
      filter.frequency.exponentialRampToValueAtTime(2500, start + 0.1);
      filter.frequency.exponentialRampToValueAtTime(1100, start + 0.19);
      const envelope = ctx.createGain();
      envelope.gain.setValueAtTime(0.0001, start);
      envelope.gain.exponentialRampToValueAtTime(0.2, start + 0.018);
      envelope.gain.exponentialRampToValueAtTime(0.0001, start + 0.19);
      source.connect(filter).connect(envelope).connect(ctx.destination);
      source.start(start);
      source.stop(start + 0.22);
      this.tone(190, 0.06, 0.02, 'sine', 0.03);
    } catch {
      // Audio must never break a child's game.
    }
  }

  match(combo: number): void {
    const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    const base = notes[Math.min(combo, notes.length - 1)];
    this.tone(base, 0.16, 0, 'sine', 0.13);
    this.tone(base * 1.335, 0.2, 0.07, 'sine', 0.11);
    this.vibrate(combo > 1 ? [25, 35, 45] : 35);
  }

  wrong(): void {
    this.tone(300, 0.18, 0, 'sine', 0.07);
    this.tone(196, 0.22, 0.1, 'sine', 0.06);
    this.vibrate(18);
  }

  win(stars: 1 | 2 | 3 = 3): void {
    const fanfare =
      stars === 3
        ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
        : stars === 2
          ? [523.25, 659.25, 783.99, 1046.5]
          : [523.25, 659.25, 783.99];
    fanfare.forEach((note, i) => this.tone(note, stars === 3 ? 0.34 : 0.28, i * 0.095, 'triangle', 0.125));
    if (stars === 3) {
      this.tone(1046.5, 0.45, 0.48, 'sine', 0.09);
      this.tone(1567.98, 0.45, 0.54, 'sine', 0.07);
    }
    this.vibrate(stars === 3 ? [50, 50, 50, 50, 120] : stars === 2 ? [40, 60, 40, 60, 90] : [35, 50, 55]);
  }

  starChime(index: number): void {
    const notes = [659.25, 880, 1174.66];
    const freq = notes[Math.min(index, notes.length - 1)];
    this.tone(freq, 0.26, 0, 'triangle', 0.13);
    this.tone(freq * 1.5, 0.3, 0.05, 'sine', 0.07);
    this.vibrate(index === 2 ? 45 : 22);
  }

  burst(x: number, y: number, multiplier = 1): void {
    if (this.settings.effects === 'off') return;
    const base = this.settings.effects === 'reduced' ? 12 : 22;
    const count = Math.round(base * multiplier);
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (75 + Math.random() * 235) * Math.min(1.4, 0.85 + multiplier * 0.22);
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 95,
        life: 0,
        maxLife: 620 + Math.random() * 420,
        size: 5.5 + Math.random() * 8.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI,
        velocityRotation: (Math.random() - 0.5) * 9,
        star: Math.random() > 0.42,
      });
    }
    if (this.particles.length > MAX_PARTICLES) {
      this.particles.splice(0, this.particles.length - MAX_PARTICLES);
    }
    this.startLoop();
  }

  shockwave(x: number, y: number, maxRadius = 92): void {
    if (this.settings.effects === 'off') return;
    this.shockwaves.push({
      x,
      y,
      startedAt: performance.now(),
      duration: this.settings.effects === 'reduced' ? 380 : 540,
      maxRadius: this.settings.effects === 'reduced' ? maxRadius * 0.78 : maxRadius,
      color: '#ffd23e',
    });
    if (this.shockwaves.length > MAX_SHOCKWAVES) {
      this.shockwaves.splice(0, this.shockwaves.length - MAX_SHOCKWAVES);
    }
    this.startLoop();
  }

  rain(multiplier = 1): void {
    if (this.settings.effects === 'off') return;
    const base = this.settings.effects === 'reduced' ? 45 : 110;
    const count = Math.round(base * multiplier);
    for (let i = 0; i < count; i += 1) {
      this.particles.push({
        x: Math.random() * window.innerWidth,
        y: -30 - Math.random() * window.innerHeight * 0.45,
        vx: (Math.random() - 0.5) * 70,
        vy: 100 + Math.random() * 185,
        life: 0,
        maxLife: 2400 + Math.random() * 1800,
        size: 6 + Math.random() * 9,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI,
        velocityRotation: (Math.random() - 0.5) * 7,
        star: Math.random() > 0.6,
      });
    }
    this.startLoop();
  }

  /** Escalating celebratory FX burst scaled to 1, 2, or 3 stars. */
  celebrate(stars: 1 | 2 | 3, signal?: AbortSignal): void {
    if (this.settings.effects === 'off' || prefersReducedMotion()) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const schedule = (fn: () => void, ms: number): void => {
      const id = window.setTimeout(() => {
        if (!signal?.aborted) fn();
      }, ms);
      signal?.addEventListener('abort', () => window.clearTimeout(id), { once: true });
    };

    if (stars === 1) {
      this.rain(0.7);
      this.burst(w * 0.5, h * 0.38, 1.0);
      this.shockwave(w * 0.5, h * 0.42, 130);
      return;
    }

    if (stars === 2) {
      this.rain(1.2);
      this.burst(w * 0.25, h * 0.36, 1.2);
      this.burst(w * 0.75, h * 0.36, 1.2);
      this.shockwave(w * 0.5, h * 0.44, 175);
      schedule(() => {
        this.burst(w * 0.5, h * 0.26, 1.3);
        this.shockwave(w * 0.5, h * 0.26, 150);
      }, 360);
      return;
    }

    // 3 stars: full champion fireworks!
    this.rain(1.7);
    this.burst(w * 0.5, h * 0.4, 1.8);
    this.shockwave(w * 0.5, h * 0.4, 220);
    schedule(() => {
      this.burst(w * 0.18, h * 0.32, 1.5);
      this.burst(w * 0.82, h * 0.32, 1.5);
      this.shockwave(w * 0.18, h * 0.32, 150);
      this.shockwave(w * 0.82, h * 0.32, 150);
    }, 240);
    schedule(() => {
      this.burst(w * 0.5, h * 0.24, 1.7);
      this.shockwave(w * 0.5, h * 0.24, 190);
      this.rain(1.0);
    }, 560);
    schedule(() => {
      this.burst(w * 0.32, h * 0.58, 1.2);
      this.burst(w * 0.68, h * 0.58, 1.2);
    }, 920);
  }

  private startLoop(): void {
    if (this.animationFrame) return;
    let last = performance.now();
    const tick = (now: number): void => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      this.context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (this.ambientParticles.length) {
        this.context.save();
        this.context.globalCompositeOperation = 'lighter';
        for (const particle of this.ambientParticles) {
          particle.y -= particle.speed * dt;
          particle.x += Math.sin(now / 1600 + particle.phase) * particle.drift * dt;
          if (particle.y < -12) {
            particle.y = window.innerHeight + 12;
            particle.x = Math.random() * window.innerWidth;
          }
          if (particle.x < -12) particle.x = window.innerWidth + 12;
          if (particle.x > window.innerWidth + 12) particle.x = -12;
          const twinkle = 0.32 + 0.28 * (0.5 + 0.5 * Math.sin(now / 700 + particle.phase));
          this.context.globalAlpha = twinkle;
          this.context.fillStyle = particle.color;
          this.context.beginPath();
          this.context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          this.context.fill();
          if (particle.size > 3.1) {
            this.context.strokeStyle = particle.color;
            this.context.lineWidth = 1.2;
            this.context.beginPath();
            this.context.moveTo(particle.x - particle.size * 2.2, particle.y);
            this.context.lineTo(particle.x + particle.size * 2.2, particle.y);
            this.context.moveTo(particle.x, particle.y - particle.size * 2.2);
            this.context.lineTo(particle.x, particle.y + particle.size * 2.2);
            this.context.stroke();
          }
        }
        this.context.restore();
      }

      if (this.shockwaves.length) {
        this.context.save();
        this.shockwaves = this.shockwaves.filter((wave) => {
          const progress = (now - wave.startedAt) / wave.duration;
          if (progress >= 1) return false;
          const eased = 1 - (1 - progress) ** 3;
          this.context.globalAlpha = (1 - progress) * 0.85;
          this.context.strokeStyle = wave.color;
          this.context.lineWidth = 7 * (1 - progress) + 1.5;
          this.context.beginPath();
          this.context.arc(wave.x, wave.y, 8 + eased * wave.maxRadius, 0, Math.PI * 2);
          this.context.stroke();
          return true;
        });
        this.context.restore();
      }

      this.particles = this.particles.filter((particle) => {
        particle.life += dt * 1000;
        if (particle.life >= particle.maxLife) return false;
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        particle.vy += 260 * dt;
        particle.rotation += particle.velocityRotation * dt;
        const alpha = 1 - particle.life / particle.maxLife;
        this.context.save();
        this.context.globalAlpha = Math.max(alpha, 0);
        this.context.translate(particle.x, particle.y);
        this.context.rotate(particle.rotation);
        this.context.fillStyle = particle.color;
        if (particle.star) {
          this.drawStar(particle.size);
        } else {
          this.context.fillRect(-particle.size / 2, -particle.size / 3, particle.size, particle.size * 0.66);
        }
        this.context.restore();
        return true;
      });
      if (this.particles.length || this.shockwaves.length || this.ambientParticles.length) {
        this.animationFrame = requestAnimationFrame(tick);
      } else {
        this.animationFrame = 0;
        this.context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };
    this.animationFrame = requestAnimationFrame(tick);
  }

  private drawStar(size: number): void {
    const outer = size;
    const inner = size * 0.48;
    this.context.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const radius = i % 2 === 0 ? outer : inner;
      const angle = (Math.PI / 5) * i - Math.PI / 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) this.context.moveTo(x, y);
      else this.context.lineTo(x, y);
    }
    this.context.closePath();
    this.context.fill();
  }
}
