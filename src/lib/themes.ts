import type { CardFigure, Theme } from './types';

const figureModules = import.meta.glob<string>('../assets/figures/*.webp', {
  eager: true,
  import: 'default',
});

const FIGURE_URLS: Record<string, string> = {};
for (const [path, url] of Object.entries(figureModules)) {
  const match = path.match(/\/([^/]+)\.webp$/);
  if (match) FIGURE_URLS[match[1]] = url;
}

const figure = (
  id: string,
  label: string,
  tint: string,
  tier: 1 | 2,
  group: string,
): CardFigure => ({
  id,
  label,
  art: FIGURE_URLS[id] ?? '',
  tint,
  tier,
  group,
});

const ANIMAL_TINT = '#dcf3d1';
const VEHICLE_TINT = '#cfeaff';
const FOOD_TINT = '#ffe3cf';
const NATURE_TINT = '#e9f7c9';
const OBJECT_TINT = '#e7e0ff';

/**
 * Starter set: familiar subjects redrawn as original full-figure/SVG artwork.
 * Tier 1 (18) fills every board up to 36 cards; tier 2 extends the set to 54.
 */
export const THEMES: Theme[] = [
  {
    id: 'mondo',
    label: 'Il mio mondo',
    icon: '★',
    accent: '#ffb703',
    figures: [
      figure('elefante', 'Elefante', ANIMAL_TINT, 1, 'big-animal'),
      figure('giraffa', 'Giraffa', ANIMAL_TINT, 1, 'long-neck'),
      figure('tartaruga', 'Tartaruga', ANIMAL_TINT, 1, 'shell'),
      figure('pinguino', 'Pinguino', ANIMAL_TINT, 1, 'flightless-bird'),
      figure('farfalla', 'Farfalla', ANIMAL_TINT, 1, 'insect'),
      figure('aereo', 'Aereo', VEHICLE_TINT, 1, 'air'),
      figure('autobus', 'Autobus', VEHICLE_TINT, 1, 'land-bus'),
      figure('barca', 'Barca', VEHICLE_TINT, 1, 'water'),
      figure('banana', 'Banana', FOOD_TINT, 1, 'fruit-yellow'),
      figure('fragola', 'Fragola', FOOD_TINT, 1, 'fruit-red'),
      figure('casa', 'Casa', OBJECT_TINT, 1, 'home'),
      figure('albero', 'Albero', NATURE_TINT, 1, 'plant-tree'),
      figure('fiore', 'Fiore', NATURE_TINT, 1, 'plant-flower'),
      figure('sole', 'Sole', '#fff3b3', 1, 'sky-sun'),
      figure('arcobaleno', 'Arcobaleno', VEHICLE_TINT, 1, 'sky-rainbow'),
      figure('ombrello', 'Ombrello', OBJECT_TINT, 1, 'object-umbrella'),
      figure('chiave', 'Chiave', '#fff3b3', 1, 'object-key'),
      figure('libro', 'Libro', OBJECT_TINT, 1, 'object-book'),
      figure('treno', 'Treno', VEHICLE_TINT, 2, 'land-train'),
      figure('pesce', 'Pesce', VEHICLE_TINT, 2, 'fish'),
      figure('gelato', 'Gelato', FOOD_TINT, 2, 'food-icecream'),
      figure('carota', 'Carota', FOOD_TINT, 2, 'food-carrot'),
      figure('fungo', 'Fungo', NATURE_TINT, 2, 'plant-mushroom'),
      figure('nuvola', 'Nuvola', VEHICLE_TINT, 2, 'sky-cloud'),
      figure('luna', 'Luna', '#fff3b3', 2, 'sky-moon'),
      figure('pallone', 'Pallone', OBJECT_TINT, 2, 'object-ball'),
      figure('cappello', 'Cappello', OBJECT_TINT, 2, 'object-hat'),
      figure('mela', 'Mela', FOOD_TINT, 2, 'fruit-apple'),
      figure('camion', 'Camion', VEHICLE_TINT, 2, 'land-truck'),
      figure('moto', 'Moto', VEHICLE_TINT, 2, 'two-wheels'),
      figure('pizza', 'Pizza', FOOD_TINT, 2, 'food-pizza'),
      figure('bicicletta', 'Bicicletta', VEHICLE_TINT, 2, 'bike'),
      figure('elicottero', 'Elicottero', VEHICLE_TINT, 2, 'air-heli'),
      figure('lampada', 'Lampada', OBJECT_TINT, 2, 'object-lamp'),
      figure('sedia', 'Sedia', OBJECT_TINT, 2, 'object-chair'),
      figure('orologio', 'Orologio', OBJECT_TINT, 2, 'object-clock'),
    ],
  },
];

export function getTheme(themeId: string): Theme {
  return THEMES.find((theme) => theme.id === themeId) ?? THEMES[0];
}
