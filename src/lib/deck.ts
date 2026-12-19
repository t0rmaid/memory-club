import type { BoardSize, MemoryCard, Theme } from './types';

export const BOARD_SIZES: BoardSize[] = [12, 16, 20, 24, 28, 30, 36, 42, 48, 54];

/** Error budget for challenge mode: 36 cards (18 pairs) => 8 errors. Never ends the game. */
export function errorBudget(boardSize: BoardSize): number {
  return Math.max(4, Math.round((boardSize / 2) * 0.45));
}

/** Stars are judged only on errors, never on time: no pressure for children. */
export function starsForGame(boardSize: BoardSize, errors: number): 1 | 2 | 3 {
  if (errors === 0) return 3;
  return errors <= Math.ceil(errorBudget(boardSize) / 2) ? 2 : 1;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildDeck(theme: Theme, boardSize: BoardSize): MemoryCard[] {
  const pairCount = boardSize / 2;
  if (pairCount > theme.figures.length) {
    throw new Error(`Il tema ${theme.id} ha solo ${theme.figures.length} figure: massimo ${theme.figures.length * 2} carte.`);
  }

  const orderedPool = [
    ...shuffle(theme.figures.filter((figure) => figure.tier === 1)),
    ...shuffle(theme.figures.filter((figure) => figure.tier === 2)),
  ];
  const selected: typeof orderedPool = [];
  const skipped: typeof orderedPool = [];
  const usedGroups = new Set<string>();
  for (const figure of orderedPool) {
    if (selected.length >= pairCount) break;
    if (usedGroups.has(figure.group)) {
      skipped.push(figure);
      continue;
    }
    usedGroups.add(figure.group);
    selected.push(figure);
  }
  for (const figure of skipped) {
    if (selected.length >= pairCount) break;
    selected.push(figure);
  }
  const figures = selected;
  return shuffle(
    [...figures, ...figures].map((figure, index) => ({
      instanceId: index,
      figureId: figure.id,
      state: 'down' as const,
    })),
  );
}

interface GridShape {
  cols: number;
  rows: number;
}

/** Picks the factorisation whose cards are largest for the available area. */
export function bestGridShape(boardSize: BoardSize, availableWidth: number, availableHeight: number): GridShape {
  const cardAspect = 0.92; // card width / card height
  let best: GridShape = { cols: Math.ceil(Math.sqrt(boardSize)), rows: 1 };
  let bestScore = -1;

  for (let cols = 1; cols <= boardSize; cols += 1) {
    if (boardSize % cols !== 0) continue;
    const rows = boardSize / cols;
    const cellWidth = availableWidth / cols;
    const cellHeight = availableHeight / rows;
    const cardWidth = Math.min(cellWidth, cellHeight * cardAspect);
    const cardHeight = cardWidth / cardAspect;
    const score = Math.min(cardWidth, cardHeight);
    if (score > bestScore) {
      bestScore = score;
      best = { cols, rows };
    }
  }
  return best;
}
