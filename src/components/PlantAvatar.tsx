import { Image } from 'expo-image';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import type { Palette } from '@/theme/colors';
import { useAppTheme } from '@/theme/theme';

interface Props {
  seed: string;
  uri?: string;
  size?: number;
  width?: number | `${number}%`;
  height?: number;
  rounded?: number;
  style?: StyleProp<ViewStyle>;
  dim?: number;
}

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function tones(c: Palette): { bg: string; leaf: string }[] {
  return [
    { bg: c.surfaceVariant, leaf: c.primaryContainer },
    { bg: c.statusDoneContainer, leaf: c.statusDone },
    { bg: c.tertiaryContainer, leaf: c.primaryContainer },
    { bg: c.statusPostponedContainer, leaf: c.statusDone },
    { bg: c.surfaceContainerHigh, leaf: c.primary },
  ];
}

/** Photo de la plante, ou illustration tonale déterministe quand il n'y en a pas. */
export function PlantAvatar({ seed, uri, size = 48, width, height, rounded = 16, style, dim = 1 }: Props) {
  const { c, dark } = useAppTheme();
  const w = width ?? size;
  const h = height ?? size;
  const box: ViewStyle = { width: w, height: h, borderRadius: rounded, overflow: 'hidden', opacity: dim };

  if (uri) {
    return <Image source={{ uri }} style={[box, style as object]} contentFit="cover" transition={120} accessibilityIgnoresInvertColors />;
  }

  const n = hash(seed);
  const tone = tones(c)[n % 5];
  const variant = Math.floor(n / 5) % 3;
  const leaf = dark ? c.primary : tone.leaf;
  return (
    <View style={[box, { backgroundColor: tone.bg, alignItems: 'center', justifyContent: 'center' }, style]}>
      <Svg width="100%" height="100%" viewBox="0 0 48 48" preserveAspectRatio="xMidYMid meet">
        {variant === 0 && (
          <>
            <Path d="M24 28V17" stroke={leaf} strokeWidth={1.6} strokeLinecap="round" />
            <Path d="M24 22c-9 0-12.5-7.2-11-13.6 7.6 0 11.8 5.6 11 13.6z" fill={leaf} />
            <Path d="M24 19c6 0 12.5-4.4 11.8-11.6-7 0-11.8 4-11.8 11.6z" fill={leaf} opacity={0.82} />
          </>
        )}
        {variant === 1 && (
          <>
            <Path d="M20 28c-2-8-2-16 1-23 2 7 2 15 1 23z" fill={leaf} />
            <Path d="M23.6 28c-1-10 0-18 3.4-25 2 8 1 16-.6 25z" fill={leaf} opacity={0.85} />
            <Path d="M27 28c1-6 4-12 8-16-1 7-4 12-6 16z" fill={leaf} opacity={0.7} />
          </>
        )}
        {variant === 2 && (
          <>
            <Circle cx={16.5} cy={20} r={5} fill={leaf} opacity={0.75} />
            <Circle cx={24} cy={14.5} r={6} fill={leaf} />
            <Circle cx={31.5} cy={20} r={5} fill={leaf} opacity={0.75} />
            <Circle cx={20} cy={25} r={4} fill={leaf} opacity={0.9} />
            <Circle cx={28} cy={25} r={4} fill={leaf} opacity={0.9} />
          </>
        )}
        <Path d="M14.5 30.5h19l-2.2 12.2a1.6 1.6 0 0 1-1.6 1.3H18.3a1.6 1.6 0 0 1-1.6-1.3z" fill="#C9785F" />
        <Rect x={12.5} y={27.5} width={23} height={4.2} rx={1.6} fill="#B5654D" />
      </Svg>
    </View>
  );
}
