import { BOARD_SIZES, bestGridShape, buildDeck, starsForGame } from '../lib/deck';
import { getTheme } from '../lib/themes';
import { appendRecord, clearProgress, loadHistory, saveSettings } from '../lib/storage';
import { AmbientAudio } from '../lib/ambient';
import { APP_VERSION, checkForUpdate } from '../lib/updater';
import type { Feedback } from '../lib/feedback';
import type { BoardSize, HomeLighting, MemoryCard, SceneThemeId, SeasonSetting, Settings } from '../lib/types';
import mascotUrl from '../assets/mascotte.webp';
import mascotStreetWinterUrl from '../assets/mascot-street-winter.webp';
import mascotWin1Url from '../assets/mascot-win-1.webp';
import mascotWin2Url from '../assets/mascot-win-2.webp';
import mascotWin3Url from '../assets/mascot-win-3.webp';
import bgHomeUrl from '../assets/bg-home.webp';
import bgHomeXmasDayUrl from '../assets/bg-home-xmas-day.webp';
import bgHomeXmasSunsetUrl from '../assets/bg-home-xmas-sunset.webp';
import bgHomeXmasNightUrl from '../assets/bg-home-xmas-night.webp';
import bgToyUrl from '../assets/bg-toy.webp';
import bgNeonUrl from '../assets/bg-neon.webp';
import bgPizzeriaUrl from '../assets/bg-pizzeria.webp';
import bgNataleUrl from '../assets/bg-natale.webp';
import roomNataleIconUrl from '../assets/rooms/natale.webp';
import roomToyIconUrl from '../assets/rooms/toy.webp';
import roomNeonIconUrl from '../assets/rooms/neon.webp';
import roomPizzeriaIconUrl from '../assets/rooms/pizzeria.webp';

function button(className: string, content: string, ariaLabel: string): HTMLButtonElement {
  const element = document.createElement('button');
  element.type = 'button';
  element.className = className;
  element.textContent = content;
  element.setAttribute('aria-label', ariaLabel);
  return element;
}

function formatDuration(ms: number): string {
  const totalSeconds = Math.round(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

function svgButton(className: string, markup: string, ariaLabel: string): HTMLButtonElement {
  const element = button(className, '', ariaLabel);
  element.innerHTML = markup;
  return element;
}

const STAR_PATH = 'M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1l-5.6 2.9 1.1-6.2L2.9 9.4l6.3-.9z';

const ICON = {
  star: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${STAR_PATH}" fill="currentColor" stroke="rgb(0 0 0 / 0.18)" stroke-width="1.1" stroke-linejoin="round"/></svg>`,
  home: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9.1 8h-2.5v8.2c0 .9-.7 1.6-1.6 1.6h-3.4v-5.4c0-.9-.7-1.6-1.6-1.6s-1.6.7-1.6 1.6v5.4H6.9c-.9 0-1.6-.7-1.6-1.6V11H2.9z" fill="currentColor" stroke="rgb(0 0 0 / 0.2)" stroke-width="1.1" stroke-linejoin="round"/></svg>`,
  soundOn: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.2v3.6h3.1l4.7 4.4c.7.6 1.7.1 1.7-.8V6.6c0-.9-1-1.4-1.7-.8L7.1 10.2H4z" fill="currentColor"/><path d="M15.6 9.3a3.9 3.9 0 0 1 0 5.4M18.1 6.9a7.2 7.2 0 0 1 0 10.2" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`,
  soundOff: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.2v3.6h3.1l4.7 4.4c.7.6 1.7.1 1.7-.8V6.6c0-.9-1-1.4-1.7-.8L7.1 10.2H4z" fill="currentColor"/><path d="M16.2 9.4l4.6 5.4M20.8 9.4l-4.6 5.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  replay: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 12a8.2 8.2 0 1 1-2.4-5.7M20.4 3.2v4.2h-4.2" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cloud: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 18.4h9.6a4 4 0 0 0 .8-7.9 5.8 5.8 0 0 0-11.2 1.6A3.9 3.9 0 0 0 7.2 18.4z" fill="currentColor" stroke="rgb(0 0 0 / 0.16)" stroke-width="1" stroke-linejoin="round"/></svg>`,
  boltRing: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M13.2 5.8 8.7 12.4h3.1l-1.2 5.8 5.2-7h-3.2z" fill="currentColor"/></svg>`,
  pizza: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.8 5.2C8 3.7 16 3.7 20.2 5.2L12 21.4z" fill="currentColor" stroke="rgb(0 0 0 / 0.16)" stroke-width="1" stroke-linejoin="round"/><path d="M3.8 5.2C8 3.7 16 3.7 20.2 5.2l-.8 2.3c-4.7-1.3-9.1-1.3-13.8 0z" fill="rgb(255 255 255 / 0.45)"/><circle cx="10" cy="10.2" r="1.55" fill="rgb(90 20 40 / 0.55)"/><circle cx="13.8" cy="13.4" r="1.35" fill="rgb(90 20 40 / 0.55)"/></svg>`,
  gear: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.24.6.86 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.65 0-1.27.4-1.51 1z"/></g></svg>`,
  paw: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><ellipse cx="12" cy="16.4" rx="5.2" ry="4.1"/><ellipse cx="5.2" cy="10.8" rx="2" ry="2.9" transform="rotate(-22 5.2 10.8)"/><ellipse cx="9.2" cy="7.4" rx="2.1" ry="3.1" transform="rotate(-8 9.2 7.4)"/><ellipse cx="14.6" cy="7.4" rx="2.1" ry="3.1" transform="rotate(8 14.6 7.4)"/><ellipse cx="18.6" cy="10.8" rx="2" ry="2.9" transform="rotate(22 18.6 10.8)"/></g></svg>`,
  bus: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="3.8" width="17.6" height="13.4" rx="3.2" fill="currentColor"/><rect x="5.6" y="6.2" width="12.8" height="4.6" rx="1.6" fill="#fff" opacity="0.88"/><rect x="10" y="12.2" width="4" height="2" rx="1" fill="#fff" opacity="0.85"/><circle cx="7.6" cy="18.6" r="2.1" fill="#24124d"/><circle cx="16.4" cy="18.6" r="2.1" fill="#24124d"/><circle cx="7.6" cy="18.6" r="0.9" fill="#fff"/><circle cx="16.4" cy="18.6" r="0.9" fill="#fff"/></svg>`,
  apple: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7.4c.7-1.8 2.1-3 3.9-3.4.3 1.9-.9 3.8-2.7 4.5-.5.2-1.1-.4-1.2-1.1z" fill="#2fbf71" stroke="rgb(0 0 0 / 0.16)" stroke-width="0.8" stroke-linejoin="round"/><path d="M12 8.4c.8-1.2 2.2-1.9 3.8-1.7 2 .3 3.4 2.1 3.4 4.3 0 3.5-2.7 7.6-4.8 7.6-1 0-1.5-.5-2.4-.5s-1.4.5-2.4.5c-2.1 0-4.8-4.1-4.8-7.6 0-2.2 1.4-4 3.4-4.3 1.6-.2 3 .5 3.8 1.7z" fill="#ef476f" stroke="rgb(0 0 0 / 0.16)" stroke-width="0.9" stroke-linejoin="round"/><path d="M12 8.2c-.2-1.8.2-3.2 1.1-4.6" fill="none" stroke="#7a431d" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  key: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15.5" r="4.6"/><path d="M11.3 12.2 20 3.5M16.8 6.7l3 1.8M14 9.5l2.8 1.7"/></g></svg>`,
  infinity: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12c-2-2.7-4.2-4.5-6.4-4.5a4.5 4.5 0 1 0 6.4 4.5c2 2.7 4.2 4.5 6.4 4.5a4.5 4.5 0 1 0-6.4-4.5z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  target: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="13" r="8.2" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="11" cy="13" r="4.7" fill="none" stroke="currentColor" stroke-width="2.1"/><circle cx="11" cy="13" r="1.7" fill="currentColor"/><path d="M11 13 19.5 4.5M15.8 4.2h3.9v3.9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  tree: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4 16.4 9h-2.1l3.6 5.4h-2.3L19.4 20H4.6l3.8-5.6H6.1L9.7 9H7.6z" fill="currentColor" stroke="rgb(0 0 0 / 0.18)" stroke-width="0.9" stroke-linejoin="round"/><rect x="10.4" y="19.6" width="3.2" height="2.6" rx="0.7" fill="#8a5200"/><circle cx="12" cy="3.1" r="1.6" fill="#ffd23e"/></svg>`,
  teddy: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7.4" cy="7.2" r="3" fill="#c58146" stroke="#6b3e18" stroke-width="1.2"/><circle cx="16.6" cy="7.2" r="3" fill="#c58146" stroke="#6b3e18" stroke-width="1.2"/><circle cx="7.4" cy="7.2" r="1.3" fill="#f0c8a0"/><circle cx="16.6" cy="7.2" r="1.3" fill="#f0c8a0"/><ellipse cx="12" cy="17.2" rx="5.2" ry="4.4" fill="#c58146" stroke="#6b3e18" stroke-width="1.2"/><ellipse cx="12" cy="17.4" rx="2.9" ry="2.4" fill="#f0c8a0"/><circle cx="12" cy="10.6" r="5" fill="#c58146" stroke="#6b3e18" stroke-width="1.2"/><ellipse cx="12" cy="11.9" rx="2.3" ry="1.8" fill="#f0c8a0"/><circle cx="10.2" cy="9.9" r="0.85" fill="#2d1a0a"/><circle cx="13.8" cy="9.9" r="0.85" fill="#2d1a0a"/><circle cx="12" cy="11.3" r="0.8" fill="#4a2810"/></svg>`,
} as const;

const SCENE_BUTTONS: { id: SceneThemeId; label: string; iconUrl: string; special?: boolean }[] = [
  { id: 'natale', label: 'Natale', iconUrl: roomNataleIconUrl, special: true },
  { id: 'toy', label: 'Cameretta', iconUrl: roomToyIconUrl },
  { id: 'neon', label: 'Arcade', iconUrl: roomNeonIconUrl },
  { id: 'pizzeria', label: 'Pizzeria', iconUrl: roomPizzeriaIconUrl },
];

const SCENE_BG: Record<SceneThemeId, string> = {
  toy: bgToyUrl,
  neon: bgNeonUrl,
  pizzeria: bgPizzeriaUrl,
  natale: bgNataleUrl,
};

function isWinterSeason(setting: SeasonSetting): boolean {
  if (setting === 'natale') return true;
  if (setting === 'classico') return false;
  const now = new Date();
  const month = now.getMonth() + 1; // 1..12
  const day = now.getDate();
  return month === 12 || (month === 1 && day <= 6);
}

function resolveHomeLighting(setting: HomeLighting): 'day' | 'sunset' | 'night' {
  if (setting !== 'auto') return setting;
  const hour = new Date().getHours();
  if (hour >= 7 && hour < 17) return 'day';
  if (hour >= 17 && hour < 21) return 'sunset';
  return 'night';
}

function makeSnowMarkup(count = 20): string {
  return Array.from({ length: count }, (_, i) => {
    const left = (i * 37 + 11) % 100;
    const size = 4 + (i % 4) * 1.8;
    const dur = 7.5 + (i % 5) * 1.6;
    const del = -((i * 1.7) % dur);
    const drift = (i % 2 === 0 ? 1 : -1) * (14 + (i % 3) * 12);
    return `<span class="snowflake" style="left:${left}%;--sz:${size}px;--dur:${dur.toFixed(1)}s;--del:${del.toFixed(1)}s;--drift:${drift}px"></span>`;
  }).join('');
}

const XMAS_LIGHTS_SVG = `
  <svg class="xmas-string-lights" viewBox="0 0 420 58" preserveAspectRatio="none" aria-hidden="true">
    <path d="M-8 10 Q 52 38 108 14 T 216 14 T 324 14 T 428 16" fill="none" stroke="#2c3e2f" stroke-width="3"/>
    <circle class="xbulb b1" cx="28" cy="22" r="5" fill="#ffd23e"/>
    <circle class="xbulb b2" cx="68" cy="24" r="5" fill="#ff4d6d"/>
    <circle class="xbulb b3" cx="108" cy="18" r="5" fill="#5ce1e6"/>
    <circle class="xbulb b4" cx="148" cy="26" r="5" fill="#ffd23e"/>
    <circle class="xbulb b5" cx="188" cy="22" r="5" fill="#7ae582"/>
    <circle class="xbulb b6" cx="228" cy="20" r="5" fill="#ff4d6d"/>
    <circle class="xbulb b7" cx="268" cy="26" r="5" fill="#ffd23e"/>
    <circle class="xbulb b8" cx="308" cy="19" r="5" fill="#5ce1e6"/>
    <circle class="xbulb b9" cx="348" cy="25" r="5" fill="#ff4d6d"/>
    <circle class="xbulb b10" cx="388" cy="21" r="5" fill="#7ae582"/>
  </svg>`;

const MASCOT_WIN: Record<1 | 2 | 3, string> = {
  1: mascotWin1Url,
  2: mascotWin2Url,
  3: mascotWin3Url,
};

const WIN_COPY: Record<1 | 2 | 3, { title: string; message: string }> = {
  1: { title: 'Ben fatto!', message: 'Hai trovato tutte le coppie!' },
  2: { title: 'Bravissimo!', message: 'Che bella memoria!' },
  3: { title: 'CAMPIONE!', message: 'Perfetto: zero errori!' },
};

const HOME_XMAS_BG: Record<'day' | 'sunset' | 'night', string> = {
  day: bgHomeXmasDayUrl,
  sunset: bgHomeXmasSunsetUrl,
  night: bgHomeXmasNightUrl,
};

function getHomeBgUrl(winter: boolean, lighting: 'day' | 'sunset' | 'night'): string {
  return winter ? HOME_XMAS_BG[lighting] : bgHomeUrl;
}

const makeHomeSceneMarkup = (winter: boolean, lighting: 'day' | 'sunset' | 'night'): string => `
  <img class="scene-photo scene-home-photo" src="${getHomeBgUrl(winter, lighting)}" alt="" draggable="false" />
  <div class="home-time-tint"></div>
  <div class="home-clouds">
    <span class="home-cloud cloud-a"></span>
    <span class="home-cloud cloud-b"></span>
  </div>
  <div class="home-birds" aria-hidden="true">
    <span class="bird bird-a"></span>
    <span class="bird bird-b"></span>
  </div>
  <div class="home-xmas-fx" aria-hidden="true">
    <div class="snow-layer">${makeSnowMarkup(26)}</div>
  </div>
  <div class="scene-vignette home-vignette"></div>`;

const makeGameSceneMarkup = (sceneTheme: SceneThemeId): string => `
  <img class="scene-photo scene-game-photo" src="${SCENE_BG[sceneTheme]}" alt="" draggable="false" />
  <div class="scene-fx fx-toy">
    <span class="toy-sunbeam"></span>
    <span class="toy-sparkle sp-a"></span>
    <span class="toy-sparkle sp-b"></span>
    <span class="toy-sparkle sp-c"></span>
  </div>
  <div class="scene-fx fx-neon">
    <span class="neon-glow glow-cyan"></span>
    <span class="neon-glow glow-pink"></span>
    <span class="neon-sweep"></span>
  </div>
  <div class="scene-fx fx-pizzeria">
    <span class="oven-glow"></span>
    <span class="steam-wisp wisp-a"></span>
    <span class="steam-wisp wisp-b"></span>
    <span class="string-glow"></span>
  </div>
  <div class="scene-fx fx-natale">
    <span class="hearth-glow"></span>
    <span class="tree-twinkle"></span>
    <div class="snow-layer">${makeSnowMarkup(10)}</div>
  </div>
  <div class="scene-vignette"></div>`;

export function createApp(root: HTMLElement, initialSettings: Settings, feedback: Feedback): void {
  let settings = { ...initialSettings };
  const ambient = new AmbientAudio(settings);
  document.addEventListener('pointerdown', () => ambient.unlock(), { once: true, capture: true });
  // Keep the last-used difficulty pre-selected so GIOCA is always immediately ready.
  let sessionBoardSize: BoardSize = settings.boardSize;

  const persist = (): void => {
    saveSettings(settings);
    feedback.updateSettings(settings);
    ambient.updateSettings(settings);
  };

  const progressSummary = () => {
    const completed = loadHistory().filter((record) => record.completed);
    const completionsBySize = new Map<number, number>();
    for (const record of completed) {
      completionsBySize.set(record.boardSize, (completionsBySize.get(record.boardSize) ?? 0) + 1);
    }
    return {
      history: loadHistory(),
      completedGames: completed.length,
      perfectGames: completed.filter((record) => record.perfect).length,
      totalStars: completed.reduce((sum, record) => sum + starsForGame(record.boardSize, record.errors), 0),
      completionsBySize,
    };
  };

  const medalForCompletions = (completions: number): string =>
    completions >= 5 ? 'Oro' : completions >= 3 ? 'Argento' : completions >= 1 ? 'Bronzo' : '—';

  function openParentPanel(): void {
    feedback.pop();
    const summary = progressSummary();

    const overlay = document.createElement('div');
    overlay.className = 'parent-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Area genitori');

    const panel = document.createElement('div');
    panel.className = 'parent-panel';

    const header = document.createElement('div');
    header.className = 'parent-header';
    const heading = document.createElement('h2');
    heading.textContent = 'Area genitori';
    const closeButton = button('parent-close', '×', 'Chiudi area genitori');
    closeButton.addEventListener('click', () => {
      feedback.pop();
      overlay.remove();
    });
    header.append(heading, closeButton);
    panel.append(header);

    const makeToggleRow = (label: string, getValue: () => boolean, setValue: (value: boolean) => void) => {
      const row = document.createElement('div');
      row.className = 'parent-row';
      const text = document.createElement('span');
      text.textContent = label;
      const toggle = button('parent-toggle', '', `${label}: attiva o disattiva`);
      toggle.setAttribute('aria-pressed', String(getValue()));
      const knob = document.createElement('span');
      knob.className = 'parent-knob';
      toggle.append(knob);
      toggle.addEventListener('click', () => {
        const next = !getValue();
        setValue(next);
        persist();
        toggle.setAttribute('aria-pressed', String(next));
        feedback.pop();
      });
      row.append(text, toggle);
      return row;
    };

    panel.append(
      makeToggleRow('Audio', () => settings.sound, (value) => { settings = { ...settings, sound: value }; }),
      makeToggleRow('Suoni ambientali', () => settings.ambient, (value) => { settings = { ...settings, ambient: value }; }),
      makeToggleRow('Vibrazione', () => settings.vibration, (value) => { settings = { ...settings, vibration: value }; }),
    );

    const effectsRow = document.createElement('div');
    effectsRow.className = 'parent-row parent-row-effects';
    const effectsLabel = document.createElement('span');
    effectsLabel.textContent = 'Effetti';
    const segments = document.createElement('div');
    segments.className = 'parent-segments';
    segments.setAttribute('role', 'group');
    segments.setAttribute('aria-label', 'Intensità effetti');
    const segmentButtons: HTMLButtonElement[] = [];
    for (const level of [
      { id: 'full', label: 'Pieni' },
      { id: 'reduced', label: 'Ridotti' },
      { id: 'off', label: 'Spenti' },
    ] as const) {
      const segment = button('parent-segment', level.label, `Effetti ${level.label}`);
      segment.dataset.effects = level.id;
      segment.setAttribute('aria-pressed', String(settings.effects === level.id));
      segment.addEventListener('click', () => {
        settings = { ...settings, effects: level.id };
        persist();
        feedback.pop();
        for (const item of segmentButtons) {
          item.setAttribute('aria-pressed', String(item.dataset.effects === level.id));
        }
      });
      segmentButtons.push(segment);
      segments.append(segment);
    }
    effectsRow.append(effectsLabel, segments);
    panel.append(effectsRow);

    const makeSegmentRow = <T extends string>(
      label: string,
      groupLabel: string,
      options: readonly { id: T; label: string }[],
      getValue: () => T,
      setValue: (value: T) => void,
    ) => {
      const row = document.createElement('div');
      row.className = 'parent-row parent-row-effects';
      const lbl = document.createElement('span');
      lbl.textContent = label;
      const segs = document.createElement('div');
      segs.className = 'parent-segments';
      segs.setAttribute('role', 'group');
      segs.setAttribute('aria-label', groupLabel);
      const btns: HTMLButtonElement[] = [];
      for (const opt of options) {
        const b = button('parent-segment', opt.label, `${label}: ${opt.label}`);
        b.dataset.value = opt.id;
        b.setAttribute('aria-pressed', String(getValue() === opt.id));
        b.addEventListener('click', () => {
          setValue(opt.id);
          persist();
          feedback.pop();
          for (const item of btns) {
            item.setAttribute('aria-pressed', String(item.dataset.value === opt.id));
          }
          // Refresh Home behind the modal so season/lighting changes preview live.
          const homeEl = root.querySelector<HTMLElement>('.home-screen');
          if (homeEl) {
            const winter = isWinterSeason(settings.season);
            const lighting = resolveHomeLighting(settings.homeLighting);
            homeEl.dataset.season = winter ? 'natale' : 'classico';
            homeEl.dataset.time = lighting;
            homeEl.dataset.realXmas = winter ? 'true' : 'false';
            const photo = homeEl.querySelector<HTMLImageElement>('.scene-home-photo');
            if (photo) photo.src = getHomeBgUrl(winter, lighting);
            const mascotImg = homeEl.querySelector<HTMLImageElement>('.mascot-image');
            if (mascotImg) mascotImg.src = winter ? mascotStreetWinterUrl : mascotUrl;
            ambient.setScene('home', winter);
          }
        });
        btns.push(b);
        segs.append(b);
      }
      row.append(lbl, segs);
      return row;
    };

    panel.append(
      makeSegmentRow<SeasonSetting>(
        'Stagione',
        'Tema stagionale',
        [
          { id: 'auto', label: 'Auto' },
          { id: 'natale', label: 'Natale' },
          { id: 'classico', label: 'Classico' },
        ],
        () => settings.season,
        (value) => { settings = { ...settings, season: value }; },
      ),
      makeSegmentRow<HomeLighting>(
        'Luce Home',
        'Atmosfera oraria della Home',
        [
          { id: 'auto', label: 'Auto' },
          { id: 'day', label: 'Giorno' },
          { id: 'sunset', label: 'Tram.' },
          { id: 'night', label: 'Sera' },
        ],
        () => settings.homeLighting,
        (value) => { settings = { ...settings, homeLighting: value }; },
      ),
    );

    const stats = document.createElement('div');
    stats.className = 'parent-stats';
    for (const item of [
      { value: String(summary.totalStars), label: 'Stelle' },
      { value: String(summary.completedGames), label: 'Partite' },
      { value: String(summary.perfectGames), label: 'Perfette' },
    ]) {
      const stat = document.createElement('div');
      stat.className = 'parent-stat';
      const value = document.createElement('strong');
      value.textContent = item.value;
      const label = document.createElement('span');
      label.textContent = item.label;
      stat.append(value, label);
      stats.append(stat);
    }
    panel.append(stats);

    const medalsHeading = document.createElement('h3');
    medalsHeading.textContent = 'Medaglie per taglia';
    panel.append(medalsHeading);
    const medals = document.createElement('div');
    medals.className = 'parent-medals';
    for (const size of BOARD_SIZES) {
      const completions = summary.completionsBySize.get(size) ?? 0;
      const medal = medalForCompletions(completions);
      const chip = document.createElement('div');
      chip.className = `parent-medal medal-${medal.toLowerCase()}`;
      chip.textContent = `${size} · ${medal}`;
      medals.append(chip);
    }
    panel.append(medals);

    const historyHeading = document.createElement('h3');
    historyHeading.textContent = 'Ultime partite';
    panel.append(historyHeading);
    const historyList = document.createElement('div');
    historyList.className = 'parent-history';
    if (!summary.history.length) {
      const empty = document.createElement('p');
      empty.textContent = 'Nessuna partita completata.';
      historyList.append(empty);
    } else {
      for (const record of summary.history.slice(0, 8)) {
        const row = document.createElement('div');
        row.className = 'parent-history-row';
        const date = new Date(record.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' });
        row.textContent = `${date} · ${record.boardSize} carte · ${record.errors} errori · ${formatDuration(record.durationMs)}${record.perfect ? ' · Perfetta' : ''}`;
        historyList.append(row);
      }
    }
    panel.append(historyList);

    const resetButton = button('parent-reset', 'Azzera progressi', 'Azzera progressi e storico partite');
    resetButton.addEventListener('click', () => {
      if (!resetButton.classList.contains('armed')) {
        resetButton.classList.add('armed');
        resetButton.textContent = 'Tocca ancora per confermare';
        feedback.pop();
        return;
      }
      clearProgress();
      overlay.remove();
      feedback.pop();
      renderHome();
    });
    panel.append(resetButton);

    const updateRow = document.createElement('div');
    updateRow.className = 'parent-row parent-update-row';
    const versionText = document.createElement('span');
    versionText.textContent = `Versione ${APP_VERSION} · Controllo…`;
    updateRow.append(versionText);
    panel.append(updateRow);
    void checkForUpdate().then((info) => {
      if (!overlay.isConnected) return;
      if (!info) {
        versionText.textContent = `Versione ${APP_VERSION} · Aggiornata`;
        return;
      }
      versionText.textContent = `Nuova versione ${info.latestVersion}!`;
      const downloadLink = document.createElement('a');
      downloadLink.className = 'parent-update-btn';
      downloadLink.href = info.downloadUrl;
      downloadLink.target = '_blank';
      downloadLink.rel = 'noopener noreferrer';
      downloadLink.textContent = 'Scarica APK';
      updateRow.append(downloadLink);
    });

    overlay.append(panel);
    root.append(overlay);
    closeButton.focus();
  }

  function renderHome(): void {
    feedback.setAmbientActive(false);
    ambient.setScene('home', isWinterSeason(settings.season));
    root.replaceChildren();

    const winter = isWinterSeason(settings.season);
    const lighting = resolveHomeLighting(settings.homeLighting);
    const screen = document.createElement('main');
    screen.className = 'screen home-screen';
    // Dedicated neighborhood park welcome stage with seasonal & time-of-day artwork.
    screen.dataset.scene = 'home';
    screen.dataset.season = winter ? 'natale' : 'classico';
    screen.dataset.time = lighting;
    screen.dataset.realXmas = winter ? 'true' : 'false';

    const scene = document.createElement('div');
    scene.className = 'scene';
    scene.setAttribute('aria-hidden', 'true');
    scene.innerHTML = makeHomeSceneMarkup(winter, lighting);
    screen.append(scene);

    const parentButton = svgButton('icon-button parent-button', ICON.gear, 'Area genitori: tieni premuto per aprire');
    let parentPressTimer = 0;
    const cancelParentPress = (): void => {
      window.clearTimeout(parentPressTimer);
      parentButton.classList.remove('is-pressing');
    };
    parentButton.addEventListener('pointerdown', () => {
      parentButton.classList.add('is-pressing');
      parentPressTimer = window.setTimeout(() => {
        parentButton.classList.remove('is-pressing');
        openParentPanel();
      }, 650);
    });
    for (const eventName of ['pointerup', 'pointerleave', 'pointercancel'] as const) {
      parentButton.addEventListener(eventName, cancelParentPress);
    }
    parentButton.addEventListener('click', (event) => {
      cancelParentPress();
      if (event.detail === 0) openParentPanel();
      else feedback.pop();
    });

    const homeSummary = progressSummary();
    if (homeSummary.totalStars > 0) {
      const starsPill = document.createElement('div');
      starsPill.className = 'home-stars-pill';
      starsPill.setAttribute('aria-label', `${homeSummary.totalStars} stelle guadagnate`);
      starsPill.innerHTML = `${ICON.star}<span>${homeSummary.totalStars}</span>`;
      screen.append(starsPill);
    }

    const soundButton = svgButton(
      'icon-button home-sound-button',
      settings.sound ? ICON.soundOn : ICON.soundOff,
      settings.sound ? 'Disattiva audio' : 'Attiva audio',
    );
    soundButton.classList.toggle('off', !settings.sound);
    soundButton.addEventListener('click', () => {
      settings = { ...settings, sound: !settings.sound };
      persist();
      soundButton.innerHTML = settings.sound ? ICON.soundOn : ICON.soundOff;
      soundButton.setAttribute('aria-label', settings.sound ? 'Disattiva audio' : 'Attiva audio');
      soundButton.classList.toggle('off', !settings.sound);
      if (settings.sound) feedback.pop();
    });

    const hero = document.createElement('div');
    hero.className = 'mascot-stage';
    hero.setAttribute('aria-hidden', 'true');
    const halo = document.createElement('span');
    halo.className = 'mascot-halo';
    const groundShadow = document.createElement('span');
    groundShadow.className = 'mascot-shadow';
    const mascot = document.createElement('img');
    mascot.className = 'mascot-image';
    mascot.src = winter ? mascotStreetWinterUrl : mascotUrl;
    mascot.alt = '';
    mascot.draggable = false;
    hero.append(halo, groundShadow, mascot);
    for (const sparkClass of ['spark-one', 'spark-two', 'spark-three']) {
      const spark = document.createElement('span');
      spark.className = `mascot-spark ${sparkClass}`;
      spark.innerHTML = ICON.star;
      hero.append(spark);
    }

    const playRow = document.createElement('div');
    playRow.className = 'play-row';
    const playButton = button('play-button', '', 'Gioca');
    const triangle = document.createElement('span');
    triangle.className = 'play-triangle';
    triangle.setAttribute('aria-hidden', 'true');
    const playLabel = document.createElement('span');
    playLabel.className = 'play-label';
    playLabel.textContent = 'GIOCA';
    playButton.append(triangle, playLabel);
    playButton.disabled = false;
    playButton.addEventListener('click', () => {
      feedback.pop();
      renderGame();
    });
    const title = document.createElement('h1');
    title.className = 'sr-only';
    title.textContent = 'Gioca';
    playRow.append(playButton, title);

    const controls = document.createElement('section');
    controls.className = 'home-controls';
    controls.setAttribute('aria-label', 'Scelta di gioco');

    const difficultyBands = document.createElement('div');
    difficultyBands.className = 'difficulty-row';
    difficultyBands.setAttribute('role', 'group');
    difficultyBands.setAttribute('aria-label', 'Livello di difficoltà');
    const levels: BoardSize[] = [20, 30, 36, 42, 48];
    // Snap any legacy size (e.g. 12) to the closest pill for clean selection.
    const activeSize = levels.includes(sessionBoardSize)
      ? sessionBoardSize
      : levels.reduce((best, cur) =>
          Math.abs(cur - sessionBoardSize) < Math.abs(best - sessionBoardSize) ? cur : best
        );
    sessionBoardSize = activeSize;
    settings = { ...settings, boardSize: activeSize };

    const sizeButtons: HTMLButtonElement[] = [];
    for (const size of levels) {
      const sizeButton = button('size-button difficulty-pill', String(size), `${size} carte`);
      sizeButton.dataset.size = String(size);
      sizeButton.setAttribute('aria-pressed', String(size === sessionBoardSize));
      sizeButton.addEventListener('click', () => {
        sessionBoardSize = size;
        settings = { ...settings, boardSize: size };
        persist();
        feedback.pop();
        for (const item of sizeButtons) {
          item.setAttribute('aria-pressed', String(item.dataset.size === String(size)));
        }
      });
      sizeButtons.push(sizeButton);
      difficultyBands.append(sizeButton);
    }

    const roomRow = document.createElement('div');
    roomRow.className = 'home-room-switcher';
    roomRow.setAttribute('role', 'group');
    roomRow.setAttribute('aria-label', 'Scegli la stanza di gioco');
    const roomButtons: HTMLButtonElement[] = [];
    for (const roomOption of SCENE_BUTTONS) {
      // Icon-only large illustrated room icons so kids who can't read immediately recognize every room.
      const roomBtn = button(
        roomOption.special ? 'home-room-button is-special' : 'home-room-button',
        '',
        `Stanza ${roomOption.label}`,
      );
      const roomImg = document.createElement('img');
      roomImg.className = 'room-icon-img';
      roomImg.src = roomOption.iconUrl;
      roomImg.alt = '';
      roomImg.draggable = false;
      roomBtn.append(roomImg);
      roomBtn.dataset.sceneButton = roomOption.id;
      roomBtn.setAttribute('aria-pressed', String(roomOption.id === settings.sceneTheme));
      roomBtn.addEventListener('click', () => {
        settings = { ...settings, sceneTheme: roomOption.id };
        persist();
        feedback.pop();
        for (const item of roomButtons) {
          item.setAttribute('aria-pressed', String(item.dataset.sceneButton === roomOption.id));
        }
      });
      roomButtons.push(roomBtn);
      roomRow.append(roomBtn);
    }

    controls.append(difficultyBands, roomRow);
    screen.append(parentButton, soundButton, hero, controls, playRow);
    root.append(screen);
  }

  function renderGame(): void {
    root.replaceChildren();
    const theme = getTheme(settings.themeId);
    const pairCount = settings.boardSize / 2;
    const figureById = new Map(theme.figures.map((figure) => [figure.id, figure]));
    let deck: MemoryCard[] = buildDeck(theme, settings.boardSize);

    const abort = new AbortController();
    const { signal } = abort;
    const schedule = (fn: () => void, ms: number): void => {
      const id = window.setTimeout(() => {
        if (!signal.aborted) fn();
      }, ms);
      signal.addEventListener('abort', () => window.clearTimeout(id), { once: true });
    };

    const screen = document.createElement('main');
    screen.className = 'screen game-screen';
    screen.dataset.scene = settings.sceneTheme;
    feedback.setSceneTheme(settings.sceneTheme);
    feedback.setAmbientActive(false);
    ambient.setScene(settings.sceneTheme, isWinterSeason(settings.season));

    const scene = document.createElement('div');
    scene.className = 'scene';
    scene.setAttribute('aria-hidden', 'true');
    scene.innerHTML = makeGameSceneMarkup(settings.sceneTheme);
    const scenePhoto = scene.querySelector<HTMLImageElement>('.scene-game-photo');

    const hud = document.createElement('div');
    hud.className = 'hud';

    const homeButton = svgButton('icon-button home-button', ICON.home, 'Home');
    homeButton.addEventListener('click', () => {
      abort.abort();
      feedback.pop();
      renderHome();
    }, { signal });

    const progressWrap = document.createElement('div');
    progressWrap.className = 'progress-wrap';
    const progress = document.createElement('div');
    progress.className = 'progress-pill';
    progress.setAttribute('aria-live', 'polite');
    const progressStar = document.createElement('span');
    progressStar.className = 'progress-star';
    progressStar.innerHTML = ICON.star;
    const progressText = document.createElement('span');
    progress.append(progressStar, progressText);

    const comboBadge = document.createElement('div');
    comboBadge.className = 'combo-badge';
    comboBadge.setAttribute('aria-hidden', 'true');
    const comboStar = document.createElement('span');
    comboStar.innerHTML = ICON.star;
    const comboText = document.createElement('span');
    comboText.textContent = '×2';
    comboBadge.append(comboStar, comboText);
    progressWrap.append(progress, comboBadge);

    const soundButton = svgButton(
      'icon-button sound-button',
      settings.sound ? ICON.soundOn : ICON.soundOff,
      settings.sound ? 'Disattiva audio' : 'Attiva audio',
    );
    soundButton.classList.toggle('off', !settings.sound);
    soundButton.addEventListener('click', () => {
      settings = { ...settings, sound: !settings.sound };
      persist();
      soundButton.innerHTML = settings.sound ? ICON.soundOn : ICON.soundOff;
      soundButton.setAttribute('aria-label', settings.sound ? 'Disattiva audio' : 'Attiva audio');
      soundButton.classList.toggle('off', !settings.sound);
      if (settings.sound) feedback.pop();
    }, { signal });

    const stage = document.createElement('div');
    stage.className = 'board-stage';
    const tray = document.createElement('div');
    tray.className = 'board-tray is-intro';
    const board = document.createElement('div');
    board.className = 'board';
    tray.append(board);
    stage.append(tray);
    schedule(() => tray.classList.remove('is-intro'), 700);

    hud.append(homeButton, progressWrap, soundButton);
    screen.append(scene, hud, stage);
    root.append(screen);

    let firstIndex: number | null = null;
    let resolving = false;
    let pendingCloseTimer = 0;
    let pendingWrongPair: [number, number] | null = null;
    let matches = 0;

    const flushPendingWrong = (): void => {
      if (!pendingWrongPair) return;
      window.clearTimeout(pendingCloseTimer);
      pendingCloseTimer = 0;
      const [a, b] = pendingWrongPair;
      pendingWrongPair = null;
      if (deck[a] && deck[a].state === 'wrong') {
        deck[a].state = 'down';
        seenInstances.add(a);
        setCardVisual(a);
      }
      if (deck[b] && deck[b].state === 'wrong') {
        deck[b].state = 'down';
        seenInstances.add(b);
        setCardVisual(b);
      }
      firstIndex = null;
      resolving = false;
    };
    signal.addEventListener('abort', () => window.clearTimeout(pendingCloseTimer), { once: true });
    let moves = 0;
    let errors = 0;
    let seenMisses = 0;
    let combo = 0;
    let recorded = false;
    const startedAt = performance.now();
    const seenInstances = new Set<number>();

    const updateProgress = (): void => {
      progressText.textContent = `${matches} / ${pairCount}`;
    };
    updateProgress();

    const updateCombo = (): void => {
      if (combo >= 2) {
        comboText.textContent = `×${combo}`;
        comboBadge.classList.add('visible');
        comboBadge.animate(
          [
            { transform: 'translate(-50%, 0) scale(0.72) rotate(-6deg)' },
            { transform: 'translate(-50%, 0) scale(1.18) rotate(1deg)' },
            { transform: 'translate(-50%, 0) scale(1) rotate(-2deg)' },
          ],
          { duration: 280, easing: 'ease-out' },
        );
      } else {
        comboBadge.classList.remove('visible');
      }
    };

    const cardElements: HTMLButtonElement[] = [];

    const layout = (): void => {
      const rect = stage.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const stageStyle = window.getComputedStyle(stage);
      const horizontalPadding = Number.parseFloat(stageStyle.paddingLeft) + Number.parseFloat(stageStyle.paddingRight);
      const verticalPadding = Number.parseFloat(stageStyle.paddingTop) + Number.parseFloat(stageStyle.paddingBottom);
      const availableWidth = rect.width - horizontalPadding;
      const availableHeight = rect.height - verticalPadding;
      if (availableWidth < 10 || availableHeight < 10) return;

      const smallestSide = Math.min(availableWidth, availableHeight);
      const trayFrame = Math.max(9, Math.min(22, smallestSide * 0.035));
      const rugPadding = Math.max(7, Math.min(18, smallestSide * 0.028));
      const trayBorder = 6; // 3px border on each side of .board-tray
      const innerWidth = availableWidth - (trayFrame + rugPadding) * 2 - trayBorder;
      const innerHeight = availableHeight - (trayFrame + rugPadding) * 2 - trayBorder;
      if (innerWidth < 10 || innerHeight < 10) return;

      const shape = bestGridShape(settings.boardSize, innerWidth, innerHeight);
      const roughCell = Math.min(innerWidth / shape.cols, innerHeight / shape.rows);
      const gap = Math.max(5, Math.min(14, roughCell * 0.09));
      let cardWidth = (innerWidth - gap * (shape.cols - 1)) / shape.cols;
      let cardHeight = (innerHeight - gap * (shape.rows - 1)) / shape.rows;
      if (cardWidth / cardHeight > 0.92) cardWidth = cardHeight * 0.92;
      else cardHeight = cardWidth / 0.92;

      tray.style.setProperty('--tray-frame', `${trayFrame}px`);
      board.style.setProperty('--tray-pad', `${rugPadding}px`);
      board.style.setProperty('--cols', String(shape.cols));
      board.style.setProperty('--gap', `${gap}px`);
      board.style.gridTemplateColumns = `repeat(${shape.cols}, ${cardWidth}px)`;
      board.style.gridTemplateRows = `repeat(${shape.rows}, ${cardHeight}px)`;
      board.style.width = `${cardWidth * shape.cols + gap * (shape.cols - 1) + rugPadding * 2}px`;
      board.style.height = `${cardHeight * shape.rows + gap * (shape.rows - 1) + rugPadding * 2}px`;
    };

    function showWin(): void {
      const durationMs = Math.round(performance.now() - startedAt);
      const stars = starsForGame(settings.boardSize, errors);
      const perfect = errors === 0;

      if (!recorded) {
        recorded = true;
        appendRecord({
          date: new Date().toISOString(),
          boardSize: settings.boardSize,
          themeId: theme.id,
          mode: settings.mode,
          moves,
          errors,
          seenMisses,
          durationMs,
          completed: true,
          perfect,
        });
      }

      const copy = WIN_COPY[stars];
      feedback.win(stars);
      feedback.celebrate(stars, signal);

      const overlay = document.createElement('div');
      overlay.className = `win-overlay game-win-overlay win-tier-${stars}`;
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Partita completata');

      const panel = document.createElement('div');
      panel.className = 'win-panel';

      const mascotWrap = document.createElement('div');
      mascotWrap.className = 'win-mascot-wrap';
      mascotWrap.setAttribute('aria-hidden', 'true');
      if (stars === 3) {
        const rays = document.createElement('span');
        rays.className = 'win-rays';
        mascotWrap.append(rays);
      }
      const mascotImg = document.createElement('img');
      mascotImg.className = `win-mascot win-mascot-${stars}`;
      mascotImg.src = MASCOT_WIN[stars];
      mascotImg.alt = '';
      mascotImg.draggable = false;
      mascotWrap.append(mascotImg);

      const starsElement = document.createElement('div');
      starsElement.className = 'win-stars';
      const starSpans: HTMLSpanElement[] = [];
      for (let index = 0; index < 3; index += 1) {
        const starSpan = document.createElement('span');
        starSpan.className = index < stars ? 'is-earned is-pending' : 'empty';
        starSpan.innerHTML = ICON.star;
        starSpans.push(starSpan);
        starsElement.append(starSpan);
      }

      const winTitle = document.createElement('h2');
      winTitle.className = 'win-title';
      winTitle.textContent = copy.title;
      const message = document.createElement('p');
      message.className = 'win-message';
      message.textContent = copy.message;

      const actions = document.createElement('div');
      actions.className = 'win-actions';
      const replayButton = svgButton('win-button secondary', ICON.replay, 'Gioca ancora');
      replayButton.addEventListener('click', () => {
        abort.abort();
        feedback.pop();
        renderGame();
      });
      const winHomeButton = svgButton('win-button', ICON.home, 'Home');
      winHomeButton.addEventListener('click', () => {
        abort.abort();
        feedback.pop();
        renderHome();
      });
      actions.append(replayButton, winHomeButton);
      panel.append(mascotWrap, starsElement, winTitle, message, actions);
      overlay.append(panel);
      root.append(overlay);
      replayButton.focus();

      // Light up earned stars one by one with chime + sparkle burst!
      for (let i = 0; i < stars; i += 1) {
        schedule(() => {
          const span = starSpans[i];
          if (!span) return;
          span.classList.remove('is-pending');
          span.classList.add('is-lit');
          feedback.starChime(i);
          const rect = span.getBoundingClientRect();
          if (rect.width > 0) {
            feedback.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, i === 2 ? 0.9 : 0.55);
          }
        }, 260 + i * 270);
      }
    }

    function playWinWave(stars: 1 | 2 | 3): void {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || settings.effects === 'off') {
        schedule(showWin, 320);
        return;
      }
      cardElements.forEach((cardEl, idx) => {
        const delay = (idx % 6) * 45 + Math.floor(idx / 6) * 35;
        cardEl.animate(
          [
            { transform: 'scale(1)' },
            { transform: stars === 3 ? 'scale(1.1) translateY(-6px)' : 'scale(1.06) translateY(-3px)' },
            { transform: 'scale(1)' },
          ],
          { duration: 380, delay, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
        );
      });
      schedule(showWin, stars === 3 ? 680 : 540);
    }

    function renderCards(): void {
      board.replaceChildren();
      cardElements.length = 0;

      deck.forEach((card, index) => {
        const figure = figureById.get(card.figureId);
        if (!figure) return;

        const cardButton = button('memory-card', '', 'Carta coperta');
        cardButton.dataset.index = String(index);

        const inner = document.createElement('span');
        inner.className = 'card-inner';

        const back = document.createElement('span');
        back.className = 'card-face card-back';
        const emblem = document.createElement('span');
        emblem.className = 'card-back-emblem';
        emblem.setAttribute('aria-hidden', 'true');
        emblem.innerHTML = `<span class="emblem-toy">${ICON.star}</span><span class="emblem-neon">${ICON.boltRing}</span><span class="emblem-pizza">${ICON.pizza}</span><span class="emblem-natale">${ICON.star}</span>`;
        back.append(emblem);

        const front = document.createElement('span');
        front.className = 'card-face card-front';
        const disc = document.createElement('span');
        disc.className = 'figure-disc';
        disc.style.background = `radial-gradient(circle at 50% 36%, #ffffff 0%, ${figure.tint} 82%)`;
        const artwork = document.createElement('span');
        artwork.className = 'figure-art';
        const img = document.createElement('img');
        img.className = 'figure-img';
        img.src = figure.art;
        img.alt = '';
        img.draggable = false;
        artwork.append(img);
        disc.append(artwork);
        front.append(disc);

        inner.append(back, front);
        cardButton.append(inner);
        cardButton.addEventListener('click', () => flipCard(index), { signal });
        board.append(cardButton);
        cardElements[index] = cardButton;
      });
      layout();
    }

    function setCardVisual(index: number): void {
      const card = deck[index];
      const element = cardElements[index];
      if (!card || !element) return;
      const figure = figureById.get(card.figureId);
      element.classList.toggle('is-up', card.state === 'up' || card.state === 'wrong');
      element.classList.toggle('is-matched', card.state === 'matched');
      element.classList.toggle('is-wrong', card.state === 'wrong');
      element.setAttribute('aria-label', card.state === 'down' ? 'Carta coperta' : figure?.label ?? 'Carta');
    }

    function flipCard(index: number): void {
      // Instant tap-through: if a mismatched pair is still showing, close it immediately and flip the new card!
      if (pendingWrongPair) {
        flushPendingWrong();
      }
      if (resolving) return;
      const card = deck[index];
      if (!card || card.state !== 'down') return;

      card.state = 'up';
      setCardVisual(index);
      feedback.flip();
      feedback.vibrate(10);

      if (firstIndex === null) {
        firstIndex = index;
        return;
      }

      const first = firstIndex;
      const secondCard = deck[first];
      if (!secondCard) return;
      resolving = true;
      moves += 1;

      const isMatch = secondCard.figureId === card.figureId;
      const wasSeenMiss = !isMatch && (seenInstances.has(first) || seenInstances.has(index));

      schedule(() => {
        if (isMatch) {
          combo += 1;
          matches += 1;
          secondCard.state = 'matched';
          card.state = 'matched';
          seenInstances.add(first);
          seenInstances.add(index);
          setCardVisual(first);
          setCardVisual(index);
          updateProgress();
          updateCombo();
          feedback.match(combo);

          const firstRect = cardElements[first]?.getBoundingClientRect();
          const secondRect = cardElements[index]?.getBoundingClientRect();
          if (firstRect && secondRect) {
            const firstCenter = {
              x: firstRect.left + firstRect.width / 2,
              y: firstRect.top + firstRect.height / 2,
            };
            const secondCenter = {
              x: secondRect.left + secondRect.width / 2,
              y: secondRect.top + secondRect.height / 2,
            };
            feedback.shockwave(firstCenter.x, firstCenter.y, Math.max(46, firstRect.width * 1.35));
            feedback.shockwave(secondCenter.x, secondCenter.y, Math.max(46, secondRect.width * 1.35));
            feedback.burst(firstCenter.x, firstCenter.y);
            feedback.burst(secondCenter.x, secondCenter.y);
          }

          firstIndex = null;
          resolving = false;
          if (matches === pairCount) {
            const stars = starsForGame(settings.boardSize, errors);
            playWinWave(stars);
          }
        } else {
          combo = 0;
          updateCombo();
          errors += 1;
          if (wasSeenMiss) seenMisses += 1;
          secondCard.state = 'wrong';
          card.state = 'wrong';
          setCardVisual(first);
          setCardVisual(index);
          feedback.wrong();

          // Allow immediate tap-through while auto-closing after 620ms if user waits.
          pendingWrongPair = [first, index];
          resolving = false;
          firstIndex = null;
          pendingCloseTimer = window.setTimeout(() => {
            if (!signal.aborted) flushPendingWrong();
          }, 620);
        }
      }, isMatch ? 160 : 200);
    }

    renderCards();

    const resizeObserver = new ResizeObserver(layout);
    resizeObserver.observe(stage);
    signal.addEventListener('abort', () => resizeObserver.disconnect(), { once: true });
    window.addEventListener('resize', layout, { signal });
    window.addEventListener('orientationchange', layout, { signal });
  }

  renderHome();
}
