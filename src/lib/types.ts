export type BoardSize = 12 | 16 | 20 | 24 | 28 | 30 | 36 | 42 | 48 | 54;
export type GameMode = 'libero' | 'sfida';
export type EffectsLevel = 'full' | 'reduced' | 'off';
export type SceneThemeId = 'toy' | 'neon' | 'pizzeria' | 'natale';
export type SeasonSetting = 'auto' | 'natale' | 'classico';
export type HomeLighting = 'auto' | 'day' | 'sunset' | 'night';

export interface Settings {
  sound: boolean;
  ambient: boolean;
  vibration: boolean;
  effects: EffectsLevel;
  boardSize: BoardSize;
  themeId: string;
  sceneTheme: SceneThemeId;
  season: SeasonSetting;
  homeLighting: HomeLighting;
  mode: GameMode;
  perfectGoal: boolean;
}

export interface GameRecord {
  date: string;
  boardSize: BoardSize;
  themeId: string;
  mode: GameMode;
  moves: number;
  errors: number;
  seenMisses: number;
  durationMs: number;
  completed: boolean;
  perfect: boolean;
}

export interface CardFigure {
  id: string;
  label: string;
  /** Inline SVG artwork key in FIGURE_ART. */
  art: string;
  tint: string;
  /** Tier 1 figures form every board up to 36 cards; tier 2 extends to 54. */
  tier: 1 | 2;
  /** Similarity group used to avoid near-duplicate figures in the same deck. */
  group: string;
}

export interface Theme {
  id: string;
  label: string;
  icon: string;
  accent: string;
  figures: CardFigure[];
}

export type CardState = 'down' | 'up' | 'matched' | 'wrong';

export interface MemoryCard {
  instanceId: number;
  figureId: string;
  state: CardState;
}
