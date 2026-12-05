import { Text, type TextProps } from 'react-native';

import type { ColorName } from '@/theme/colors';
import { useAppTheme } from '@/theme/theme';
import { typography, type TypographyVariant } from '@/theme/typography';

interface Props extends TextProps {
  variant?: TypographyVariant;
  color?: ColorName;
  /** Couleur brute, prioritaire sur `color`. */
  tint?: string;
  center?: boolean;
  tabular?: boolean;
  strike?: boolean;
}

export function Txt({ variant = 'bodyMd', color = 'onSurface', tint, center, tabular, strike, style, ...rest }: Props) {
  const { c } = useAppTheme();
  return (
    <Text
      {...rest}
      style={[
        typography[variant],
        { color: tint ?? c[color] },
        center && { textAlign: 'center' },
        tabular && { fontVariant: ['tabular-nums'] },
        strike && { textDecorationLine: 'line-through' },
        style,
      ]}
    />
  );
}
