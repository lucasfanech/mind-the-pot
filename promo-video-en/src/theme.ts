// Jetons de la DA « Botanical Calm » repris de l'app (src/theme/colors.ts et typography.ts).
import { staticFile } from 'remotion';

export const C = {
  primary: '#004642',
  primaryContainer: '#1B5E5A',
  inversePrimary: '#93D2CC',
  accent: '#C75B4B',
  secondary: '#A13E31',
  secondaryContainer: '#FFDAD4',
  tertiary: '#5F311B',
  tertiaryContainer: '#FFDBCD',
  background: '#FBF9F5',
  surfaceLowest: '#FFFFFF',
  surfaceLow: '#F5F3EF',
  surfaceContainer: '#EFEEEA',
  surfaceHigh: '#EAE8E4',
  surfaceHighest: '#E4E2DE',
  onSurface: '#1B1C1A',
  surfaceVariant: '#DBE4E3',
  onSurfaceVariant: '#3F4947',
  outline: '#6F7978',
  outlineVariant: '#BFC8C7',
  inverseSurface: '#30312E',
  statusDone: '#235D3A',
  statusDoneContainer: '#DFF0E5',
  statusOverdue: '#9B3B2E',
  statusOverdueContainer: '#FFEDEA',
  statusPostponed: '#3E5663',
  statusPostponedContainer: '#E3ECEF',
  // Pot et terre (illustration PlantAvatar de l'app).
  pot: '#C9785F',
  potRim: '#B5654D',
  potShade: '#A9573F',
  soil: '#5F311B',
  // Icône de l'app.
  iconBg: '#22231E',
  iconRing: '#90CCC4', // relevé sur assets/images/icon.png
  iconLeaf: '#F7F8F2',
  // Sombre.
  darkBg: '#131412',
  darkSurface: '#1F201E',
  // Feuillages (dérivés de primary / sauge / statusDone).
  leaf: ['#004642', '#1B5E5A', '#235D3A', '#3F5F34', '#56774A', '#2F6B57'],
  wilt: '#A08A52',
  wiltDark: '#7D6A3C',
} as const;

export const FONT = {
  serif: 'Fraunces',
  serifItalic: 'FrauncesItalic',
  sans: 'Commissioner',
  mono: 'RedHatMono',
} as const;

export const fontFaces = `
@font-face { font-family: 'Fraunces'; src: url('${staticFile('fonts/Fraunces_600SemiBold.ttf')}') format('truetype'); font-weight: 600; }
@font-face { font-family: 'FrauncesItalic'; src: url('${staticFile('fonts/Fraunces_600SemiBold_Italic.ttf')}') format('truetype'); font-weight: 600; font-style: normal; }
@font-face { font-family: 'Commissioner'; src: url('${staticFile('fonts/Commissioner_400Regular.ttf')}') format('truetype'); font-weight: 400; }
@font-face { font-family: 'Commissioner'; src: url('${staticFile('fonts/Commissioner_500Medium.ttf')}') format('truetype'); font-weight: 500; }
@font-face { font-family: 'Commissioner'; src: url('${staticFile('fonts/Commissioner_600SemiBold.ttf')}') format('truetype'); font-weight: 600; }
@font-face { font-family: 'Commissioner'; src: url('${staticFile('fonts/Commissioner_700Bold.ttf')}') format('truetype'); font-weight: 700; }
@font-face { font-family: 'RedHatMono'; src: url('${staticFile('fonts/RedHatMono_500Medium.ttf')}') format('truetype'); font-weight: 500; }
`;

/** Format vertical TikTok / Reels. */
export const W = 1080;
export const H = 1920;
export const FPS = 30;
