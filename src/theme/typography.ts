import type { TextStyle } from 'react-native';

// Sur Android, chaque graisse est une famille distincte : on n'utilise jamais fontWeight.
export const fonts = {
  serif: 'Fraunces_600SemiBold',
  sans: 'Commissioner_400Regular',
  sansMedium: 'Commissioner_500Medium',
  sansSemiBold: 'Commissioner_600SemiBold',
  mono: 'RedHatMono_500Medium',
} as const;

export const typography = {
  displayLg: { fontFamily: fonts.serif, fontSize: 30, lineHeight: 36, letterSpacing: -0.25 },
  headlineLg: { fontFamily: fonts.serif, fontSize: 28, lineHeight: 34, letterSpacing: -0.25 },
  headlineMd: { fontFamily: fonts.serif, fontSize: 22, lineHeight: 28, letterSpacing: -0.15 },
  titleLg: { fontFamily: fonts.sansSemiBold, fontSize: 18, lineHeight: 24 },
  titleMd: { fontFamily: fonts.sansSemiBold, fontSize: 16, lineHeight: 22 },
  bodyLg: { fontFamily: fonts.sans, fontSize: 16, lineHeight: 24 },
  bodyMd: { fontFamily: fonts.sans, fontSize: 14, lineHeight: 20 },
  labelLg: { fontFamily: fonts.sansSemiBold, fontSize: 14, lineHeight: 20, letterSpacing: 0.1 },
  labelMd: { fontFamily: fonts.sansMedium, fontSize: 12, lineHeight: 16, letterSpacing: 0.2 },
  labelSm: { fontFamily: fonts.sansMedium, fontSize: 11, lineHeight: 14, letterSpacing: 0.2 },
  monoMd: { fontFamily: fonts.mono, fontSize: 13, lineHeight: 18, fontVariant: ['tabular-nums'] },
} satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  section: 32,
  page: 20,
} as const;

export const radius = {
  sm: 8,
  md: 12, // DEFAULT
  lg: 16, // "rounded-md" des maquettes
  xl: 20, // "rounded-lg" des maquettes (cartes)
  xxl: 24, // "rounded-xl" des maquettes
  full: 9999,
} as const;

export const motion = {
  stateChange: 120,
  surfaceEnter: 260,
  surfaceExit: 180,
} as const;
