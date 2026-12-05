import { useColorScheme } from 'react-native';

import { useStore } from '@/store/store';

import { paletteFor, type Palette } from './colors';

export interface AppTheme {
  c: Palette;
  dark: boolean;
}

export function useAppTheme(): AppTheme {
  const system = useColorScheme();
  const mode = useStore((s) => s.settings.themeMode);
  const accent = useStore((s) => s.settings.accent);
  const dark = mode === 'system' ? system === 'dark' : mode === 'dark';
  return { c: paletteFor(accent, dark), dark };
}

/** Bascule clair/sombre (bouton "contraste" des en-têtes). */
export function useToggleTheme(): () => void {
  const system = useColorScheme();
  const mode = useStore((s) => s.settings.themeMode);
  const update = useStore((s) => s.updateSettings);
  return () => {
    const isDark = mode === 'system' ? system === 'dark' : mode === 'dark';
    update({ themeMode: isDark ? 'light' : 'dark' });
  };
}
