import type { SceneThemeId, Settings } from './types';
import ambientHomeUrl from '../assets/ambient-home.mp3';
import ambientRoomUrl from '../assets/ambient-room.mp3';
import ambientArcadeUrl from '../assets/ambient-arcade.mp3';
import ambientPizzeriaUrl from '../assets/ambient-pizzeria.mp3';
import ambientXmasUrl from '../assets/ambient-xmas.mp3';

export type AmbientScene = 'home' | SceneThemeId;

const AMBIENT_TRACKS: Record<AmbientScene, { url: string; volume: number }> = {
  home: { url: ambientHomeUrl, volume: 0.3 },
  toy: { url: ambientRoomUrl, volume: 0.32 },
  neon: { url: ambientArcadeUrl, volume: 0.28 },
  pizzeria: { url: ambientPizzeriaUrl, volume: 0.32 },
  natale: { url: ambientXmasUrl, volume: 0.32 },
};

/**
 * Real looping MP3 ambient soundscapes for Home and all 4 themed rooms.
 * Attempts immediate playback (supported on Android WebView) and pauses in background.
 */
export class AmbientAudio {
  private mediaEl: HTMLAudioElement | null = null;
  private fadeTimer = 0;
  private currentScene: AmbientScene | null = null;
  private enabled: boolean;

  constructor(settings: Settings) {
    this.enabled = settings.sound && settings.ambient;
    document.addEventListener('visibilitychange', this.onVisibilityChange);
  }

  private onVisibilityChange = (): void => {
    if (document.hidden) {
      window.clearInterval(this.fadeTimer);
      try {
        this.mediaEl?.pause();
      } catch {
        // Ignore.
      }
    } else if (this.enabled && this.currentScene) {
      this.activateScene(this.currentScene);
    }
  };

  unlock(): void {
    if (!this.enabled || document.hidden || !this.currentScene) return;
    if (this.mediaEl && this.mediaEl.paused) {
      void this.mediaEl.play().catch(() => {});
    } else if (!this.mediaEl) {
      this.activateScene(this.currentScene);
    }
  }

  updateSettings(settings: Settings): void {
    const next = settings.sound && settings.ambient;
    if (next === this.enabled) return;
    this.enabled = next;
    if (!this.enabled) {
      this.stopMedia();
      return;
    }
    if (this.currentScene && !document.hidden) {
      this.activateScene(this.currentScene);
    }
  }

  setScene(scene: AmbientScene, _winter = false): void {
    if (scene === this.currentScene && this.mediaEl) {
      if (this.enabled && !document.hidden && this.mediaEl.paused) {
        void this.mediaEl.play().catch(() => {});
      }
      return;
    }
    this.currentScene = scene;
    if (!this.enabled || document.hidden) return;
    this.activateScene(scene);
  }

  private stopMedia(): void {
    window.clearInterval(this.fadeTimer);
    const old = this.mediaEl;
    this.mediaEl = null;
    if (!old) return;
    try {
      old.pause();
      old.src = '';
      old.load();
    } catch {
      // Ignore.
    }
  }

  private fadeInMedia(el: HTMLAudioElement, targetVolume: number): void {
    window.clearInterval(this.fadeTimer);
    el.volume = 0;
    const steps = 16;
    let step = 0;
    this.fadeTimer = window.setInterval(() => {
      step += 1;
      if (this.mediaEl !== el || step >= steps) {
        if (this.mediaEl === el) el.volume = targetVolume;
        window.clearInterval(this.fadeTimer);
        return;
      }
      el.volume = (targetVolume * step) / steps;
    }, 45);
  }

  private activateScene(scene: AmbientScene): void {
    const track = AMBIENT_TRACKS[scene];
    if (this.mediaEl && this.mediaEl.dataset.scene === scene) {
      if (this.mediaEl.paused) void this.mediaEl.play().catch(() => {});
      this.fadeInMedia(this.mediaEl, track.volume);
      return;
    }
    this.stopMedia();
    const el = new Audio(track.url);
    el.loop = true;
    el.preload = 'auto';
    el.dataset.scene = scene;
    el.volume = 0;
    this.mediaEl = el;
    void el.play()
      .then(() => {
        if (this.mediaEl === el && this.enabled && !document.hidden) {
          this.fadeInMedia(el, track.volume);
        }
      })
      .catch(() => {
        // Will resume on next user gesture.
      });
  }
}
