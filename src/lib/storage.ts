import type { GameRecord, Settings } from './types';

const SETTINGS_KEY = 'memory-coppie.settings.v1';
const HISTORY_KEY = 'memory-coppie.history.v1';
const MAX_HISTORY = 50;

export const DEFAULT_SETTINGS: Settings = {
  sound: true,
  ambient: true,
  vibration: true,
  effects: 'full',
  boardSize: 36,
  themeId: 'mondo',
  sceneTheme: 'toy',
  season: 'auto',
  homeLighting: 'auto',
  mode: 'libero',
  perfectGoal: false,
};

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<Settings>;
    const settings = { ...DEFAULT_SETTINGS, ...parsed };
    if (settings.themeId === 'animali') settings.themeId = 'mondo';
    return settings;
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: Settings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Storage can be unavailable in some WebViews; the game must keep working.
  }
}

export function loadHistory(): GameRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? (JSON.parse(raw) as GameRecord[]) : [];
  } catch {
    return [];
  }
}

export function appendRecord(record: GameRecord): void {
  try {
    const history = loadHistory();
    history.unshift(record);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, MAX_HISTORY)));
  } catch {
    // Non-blocking by design.
  }
}

export function clearProgress(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Non-blocking by design.
  }
}
