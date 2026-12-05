// Palette "Botanical Calm" issue du design system (maquettes Stitch).
export const palettes = {
  light: {
    accent: '#C75B4B',
    primary: '#004642',
    onPrimary: '#FFFFFF',
    primaryContainer: '#1B5E5A',
    onPrimaryContainer: '#FFFFFF',
    secondary: '#A13E31',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#FFDAD4',
    onSecondaryContainer: '#621008',
    tertiary: '#5F311B',
    tertiaryContainer: '#FFDBCD',
    onTertiaryContainer: '#351001',
    error: '#BA1A1A',
    errorContainer: '#FFDAD6',
    onErrorContainer: '#93000A',
    background: '#FBF9F5',
    surface: '#FBF9F5',
    surfaceContainerLowest: '#FFFFFF',
    surfaceContainerLow: '#F5F3EF',
    surfaceContainer: '#EFEEEA',
    surfaceContainerHigh: '#EAE8E4',
    surfaceContainerHighest: '#E4E2DE',
    onSurface: '#1B1C1A',
    surfaceVariant: '#DBE4E3',
    onSurfaceVariant: '#3F4947',
    outline: '#6F7978',
    outlineVariant: '#BFC8C7',
    inverseSurface: '#30312E',
    inverseOnSurface: '#F2F0ED',
    inversePrimary: '#93D2CC',
    statusTodo: '#004642',
    statusTodoContainer: '#DBE4E3',
    onStatusTodoContainer: '#00201E',
    statusOverdue: '#9B3B2E',
    statusOverdueContainer: '#FFEDEA',
    onStatusOverdueContainer: '#621008',
    statusPostponed: '#3E5663',
    statusPostponedContainer: '#E3ECEF',
    onStatusPostponedContainer: '#1B2C35',
    statusDone: '#235D3A',
    statusDoneContainer: '#DFF0E5',
    onStatusDoneContainer: '#0D351D',
  },
  dark: {
    accent: '#C75B4B',
    primary: '#93D2CC',
    onPrimary: '#003734',
    primaryContainer: '#1B5E5A',
    onPrimaryContainer: '#AFEEE9',
    secondary: '#FFB4A8',
    onSecondary: '#621008',
    secondaryContainer: '#81271C',
    onSecondaryContainer: '#FFDAD4',
    tertiary: '#FDB698',
    tertiaryContainer: '#7B4730',
    onTertiaryContainer: '#FFDBCD',
    error: '#FFB4AB',
    errorContainer: '#93000A',
    onErrorContainer: '#FFDAD6',
    background: '#131412',
    surface: '#131412',
    surfaceContainerLowest: '#0E0E0D',
    surfaceContainerLow: '#1B1C1A',
    surfaceContainer: '#1F201E',
    surfaceContainerHigh: '#2A2A28',
    surfaceContainerHighest: '#343533',
    onSurface: '#E4E2DE',
    surfaceVariant: '#3F4947',
    onSurfaceVariant: '#BFC8C7',
    outline: '#899391',
    outlineVariant: '#3F4947',
    inverseSurface: '#E4E2DE',
    inverseOnSurface: '#30312E',
    inversePrimary: '#286864',
    statusTodo: '#93D2CC',
    statusTodoContainer: '#1B423F',
    onStatusTodoContainer: '#AFEEE9',
    statusOverdue: '#FFB4A8',
    statusOverdueContainer: '#5A211A',
    onStatusOverdueContainer: '#FFDAD4',
    statusPostponed: '#A8C6D4',
    statusPostponedContainer: '#283D47',
    onStatusPostponedContainer: '#D3E7F0',
    statusDone: '#96D6AD',
    statusDoneContainer: '#1C452C',
    onStatusDoneContainer: '#C8F0D6',
  },
} as const;

export type ColorName = keyof (typeof palettes)['light'];
export type Palette = Record<ColorName, string>;

// Couleurs d'accent au choix (Réglages › Apparence). Elles changent la couleur principale
// (boutons, onglets, puces) ; les couleurs d'état (à faire, retard, reporté, fait) restent fixes.
export type AccentName = 'sarcelle' | 'sauge' | 'prune' | 'ocre' | 'nuit';

type AccentOverride = Partial<Palette>;

export const ACCENTS: Record<AccentName, { label: string; swatch: string; light: AccentOverride; dark: AccentOverride }> = {
  sarcelle: { label: 'Sarcelle', swatch: '#004642', light: {}, dark: {} },
  sauge: {
    label: 'Sauge',
    swatch: '#3F5F34',
    light: { primary: '#3F5F34', primaryContainer: '#56774A', inversePrimary: '#A8D199', surfaceVariant: '#E0E6D8' },
    dark: { primary: '#A8D199', onPrimary: '#14370A', primaryContainer: '#3F5F34', onPrimaryContainer: '#C3EEB3', inversePrimary: '#3F5F34', surfaceVariant: '#434A3F' },
  },
  prune: {
    label: 'Prune',
    swatch: '#6B3A5E',
    light: { primary: '#6B3A5E', primaryContainer: '#865176', inversePrimary: '#F0B3DC', surfaceVariant: '#EEDEE7' },
    dark: { primary: '#F0B3DC', onPrimary: '#4A1A3E', primaryContainer: '#6B3A5E', onPrimaryContainer: '#FFD7EE', inversePrimary: '#6B3A5E', surfaceVariant: '#4C4049' },
  },
  ocre: {
    label: 'Ocre',
    swatch: '#7A5414',
    light: { primary: '#7A5414', primaryContainer: '#946B26', inversePrimary: '#F2BE6E', surfaceVariant: '#EEE2D0' },
    dark: { primary: '#F2BE6E', onPrimary: '#412D00', primaryContainer: '#7A5414', onPrimaryContainer: '#FFDDAE', inversePrimary: '#7A5414', surfaceVariant: '#4D4639' },
  },
  nuit: {
    label: 'Nuit',
    swatch: '#33467A',
    light: { primary: '#33467A', primaryContainer: '#4B5E94', inversePrimary: '#B4C5FF', surfaceVariant: '#DEE1EE' },
    dark: { primary: '#B4C5FF', onPrimary: '#1A2C5E', primaryContainer: '#33467A', onPrimaryContainer: '#DBE1FF', inversePrimary: '#33467A', surfaceVariant: '#45464F' },
  },
};

export const ACCENT_NAMES = Object.keys(ACCENTS) as AccentName[];

const cache = new Map<string, Palette>();

/** Palette claire ou sombre avec l'accent choisi (objet stable pour une même combinaison). */
export function paletteFor(accent: AccentName, dark: boolean): Palette {
  const key = `${accent}-${dark ? 'd' : 'l'}`;
  let p = cache.get(key);
  if (!p) {
    const a = ACCENTS[accent] ?? ACCENTS.sarcelle;
    p = { ...(dark ? palettes.dark : palettes.light), ...(dark ? a.dark : a.light) };
    cache.set(key, p);
  }
  return p;
}

/** Ajoute une opacité (0–1) à une couleur hex #RRGGBB. */
export function alpha(hex: string, opacity: number): string {
  const a = Math.round(Math.min(1, Math.max(0, opacity)) * 255)
    .toString(16)
    .padStart(2, '0');
  return `${hex}${a}`;
}
