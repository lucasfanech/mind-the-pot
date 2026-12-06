import { Children, Fragment, isValidElement, type ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  type PressableProps,
  type ScrollViewProps,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { tr } from '@/i18n';
import { alpha } from '@/theme/colors';
import { useAppTheme, useToggleTheme } from '@/theme/theme';
import { radius, spacing, typography } from '@/theme/typography';

import { Icon } from './Icon';
import { Txt } from './Txt';

// ---------- Boutons ----------

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'surface';

interface ButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  label: string;
  icon?: string;
  variant?: ButtonVariant;
  size?: 'lg' | 'md' | 'sm';
  style?: StyleProp<ViewStyle>;
}

export function Button({ label, icon, variant = 'primary', size = 'lg', style, disabled, ...rest }: ButtonProps) {
  const { c } = useAppTheme();
  const bg: Record<ButtonVariant, string> = {
    primary: c.primary,
    secondary: c.surfaceContainer,
    outline: c.surfaceContainer,
    ghost: 'transparent',
    surface: c.surfaceContainerLowest,
  };
  const fg = variant === 'primary' ? c.onPrimary : variant === 'ghost' ? c.onSurfaceVariant : c.onSurface;
  const height = size === 'lg' ? 52 : size === 'md' ? 44 : 40;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      {...rest}
      style={({ pressed }) => [
        styles.button,
        {
          minHeight: height,
          backgroundColor: bg[variant],
          paddingHorizontal: size === 'lg' ? spacing.xl : spacing.lg,
          opacity: disabled ? 0.45 : pressed ? 0.82 : 1,
        },
        variant === 'outline' && { borderWidth: 1, borderColor: c.outlineVariant },
        style,
      ]}>
      {icon ? <Icon name={icon} size={20} color={fg} /> : null}
      <Txt variant={size === 'sm' ? 'labelMd' : 'labelLg'} tint={fg} numberOfLines={1}>
        {label}
      </Txt>
    </Pressable>
  );
}

interface RoundButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  icon: string;
  label: string;
  variant?: 'surface' | 'primary' | 'plain';
  size?: number;
  iconSize?: number;
  style?: StyleProp<ViewStyle>;
}

export function RoundButton({ icon, label, variant = 'surface', size = 40, iconSize = 20, style, ...rest }: RoundButtonProps) {
  const { c } = useAppTheme();
  const bg = variant === 'primary' ? c.primary : variant === 'surface' ? c.surfaceContainer : 'transparent';
  const fg = variant === 'primary' ? c.onPrimary : c.onSurface;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={4}
      {...rest}
      style={({ pressed }) => [
        { width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.8 : 1 },
        style,
      ]}>
      <Icon name={icon} size={iconSize} color={fg} />
    </Pressable>
  );
}

export function ThemeToggle({ size = 40 }: { size?: number }) {
  const toggle = useToggleTheme();
  const { c } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={tr().common.themeToggle}
      onPress={toggle}
      hitSlop={4}
      style={({ pressed }) => ({
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: c.surfaceContainer,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: pressed ? 0.8 : 1,
      })}>
      <Icon name="contrast" size={18} color={c.onSurfaceVariant} />
    </Pressable>
  );
}

// ---------- Chips & badges ----------

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: string;
  bordered?: boolean;
}

export function Chip({ label, selected, onPress, icon, bordered = true }: ChipProps) {
  const { c } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? c.primary : c.surfaceContainer,
          borderColor: selected ? c.primary : bordered ? c.outlineVariant : c.surfaceContainer,
          opacity: pressed ? 0.85 : 1,
        },
      ]}>
      {icon ? <Icon name={icon} size={16} color={selected ? c.onPrimary : c.onSurface} /> : null}
      <Txt variant="labelMd" tint={selected ? c.onPrimary : c.onSurface}>
        {label}
      </Txt>
    </Pressable>
  );
}

export type Tone = 'todo' | 'overdue' | 'postponed' | 'done';

export function useTone(tone: Tone) {
  const { c } = useAppTheme();
  switch (tone) {
    case 'todo':
      return { solid: c.statusTodo, bg: c.statusTodoContainer, fg: c.onStatusTodoContainer };
    case 'overdue':
      return { solid: c.statusOverdue, bg: c.statusOverdueContainer, fg: c.onStatusOverdueContainer };
    case 'postponed':
      return { solid: c.statusPostponed, bg: c.statusPostponedContainer, fg: c.onStatusPostponedContainer };
    case 'done':
      return { solid: c.statusDone, bg: c.statusDoneContainer, fg: c.onStatusDoneContainer };
  }
}

export function Badge({ label, icon, tone }: { label: string; icon?: string; tone: Tone }) {
  const t = useTone(tone);
  return (
    <View accessibilityRole="text" style={[styles.badge, { backgroundColor: t.bg }]}>
      {icon ? <Icon name={icon} size={14} color={t.fg} /> : null}
      <Txt variant="labelSm" tint={t.fg}>
        {label}
      </Txt>
    </View>
  );
}

export function Tag({ label }: { label: string }) {
  const { c } = useAppTheme();
  return (
    <View style={[styles.tag, { backgroundColor: c.surfaceVariant }]}>
      <Txt variant="labelMd" color="onSurfaceVariant">
        {label}
      </Txt>
    </View>
  );
}

export function Dot({ color, size = 6 }: { color: string; size?: number }) {
  return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color }} />;
}

// ---------- Surfaces ----------

interface CardProps {
  children: ReactNode;
  variant?: 'elevated' | 'low' | 'plain';
  radiusSize?: 'xl' | 'xxl';
  padding?: number;
  gap?: number;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
}

export function Card({ children, variant = 'elevated', radiusSize = 'xl', padding = spacing.lg, gap = spacing.md, style, onPress }: CardProps) {
  const { c, dark } = useAppTheme();
  const base: ViewStyle = {
    borderRadius: radius[radiusSize],
    padding,
    gap,
    backgroundColor:
      variant === 'elevated' ? (dark ? c.surfaceContainerLow : c.surfaceContainerLowest) : variant === 'low' ? c.surfaceContainerLow : 'transparent',
    borderWidth: variant === 'elevated' ? 1 : 0,
    borderColor: dark ? c.outlineVariant : alpha(c.outlineVariant, 0.6),
  };
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [base, { opacity: pressed ? 0.9 : 1 }, style]}>
        {children}
      </Pressable>
    );
  }
  return <View style={[base, style]}>{children}</View>;
}

/** Liste groupée dans une carte, avec séparateurs fins (list-* des maquettes). */
export function ListGroup({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { c, dark } = useAppTheme();
  const items = Children.toArray(children).filter(isValidElement);
  return (
    <View
      style={[
        {
          borderRadius: radius.xl,
          backgroundColor: dark ? c.surfaceContainerLow : c.surfaceContainerLowest,
          borderWidth: 1,
          borderColor: dark ? c.outlineVariant : alpha(c.outlineVariant, 0.6),
          overflow: 'hidden',
        },
        style,
      ]}>
      {items.map((child, i) => (
        <Fragment key={child.key ?? i}>
          {i > 0 ? <View style={{ height: StyleSheet.hairlineWidth * 2, backgroundColor: dark ? c.outlineVariant : alpha(c.outlineVariant, 0.4) }} /> : null}
          {child}
        </Fragment>
      ))}
    </View>
  );
}

export function SectionHeader({ title, right, small }: { title: string; right?: ReactNode; small?: boolean }) {
  return (
    <View style={styles.sectionHeader}>
      <Txt variant={small ? 'labelMd' : 'titleMd'} color={small ? 'onSurfaceVariant' : 'onSurface'} accessibilityRole="header">
        {title}
      </Txt>
      {right}
    </View>
  );
}

export function Section({ children, gap = spacing.sm }: { children: ReactNode; gap?: number }) {
  return <View style={{ gap }}>{children}</View>;
}

// ---------- Écrans ----------

interface ScreenProps extends ScrollViewProps {
  children: ReactNode;
  /** Espace réservé pour la barre d'onglets ou un bouton flottant. */
  bottomSpace?: number;
  gap?: number;
  scroll?: boolean;
}

export function Screen({ children, bottomSpace = spacing.xl, gap = spacing.xl, scroll = true, contentContainerStyle, ...rest }: ScreenProps) {
  const { c } = useAppTheme();
  const insets = useSafeAreaInsets();
  const content: ViewStyle = {
    paddingTop: insets.top + spacing.lg,
    paddingHorizontal: spacing.page,
    paddingBottom: bottomSpace + insets.bottom,
    gap,
  };
  if (!scroll) {
    return <View style={[{ flex: 1, backgroundColor: c.surface }, content, contentContainerStyle]}>{children}</View>;
  }
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: c.surface }}
      contentContainerStyle={[content, contentContainerStyle]}
      keyboardShouldPersistTaps="handled"
      {...rest}>
      {children}
    </ScrollView>
  );
}

export function TopBar({ left, title, right }: { left?: ReactNode; title?: string; right?: ReactNode }) {
  return (
    <View style={styles.topBar}>
      <View style={styles.topBarSide}>{left}</View>
      {title ? (
        <Txt variant="titleLg" numberOfLines={1} style={{ flex: 1, textAlign: 'center' }} accessibilityRole="header">
          {title}
        </Txt>
      ) : (
        <View style={{ flex: 1 }} />
      )}
      <View style={[styles.topBarSide, { justifyContent: 'flex-end' }]}>{right}</View>
    </View>
  );
}

// ---------- Formulaires ----------

export function Field({ label, ...props }: TextInputProps & { label: string }) {
  const { c, dark } = useAppTheme();
  return (
    <View style={{ gap: spacing.xs }}>
      <Txt variant="labelMd" color="onSurfaceVariant">
        {label}
      </Txt>
      <TextInput
        placeholderTextColor={alpha(c.onSurfaceVariant, 0.7)}
        selectionColor={c.primary}
        {...props}
        style={[
          typography.bodyLg,
          {
            minHeight: 44,
            paddingHorizontal: spacing.md,
            paddingVertical: props.multiline ? spacing.sm : 0,
            borderRadius: radius.lg,
            backgroundColor: dark ? c.surfaceContainerLow : c.surfaceContainerLowest,
            borderWidth: 1,
            borderColor: c.outlineVariant,
            color: c.onSurface,
            textAlignVertical: props.multiline ? 'top' : 'center',
          },
          props.style,
        ]}
      />
    </View>
  );
}

interface StepperProps {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  format?: (v: number) => string;
  label: string;
}

export function Stepper({ value, onChange, min = 1, max = 999, step = 1, format = String, label }: StepperProps) {
  const { c } = useAppTheme();
  return (
    <View style={styles.stepper}>
      <RoundButton icon="remove" label={tr().common.decrease(label)} size={36} iconSize={18} disabled={value <= min} onPress={() => onChange(Math.max(min, value - step))} />
      <Txt variant="monoMd" tint={c.primary} style={{ minWidth: 88, textAlign: 'center' }} accessibilityLabel={tr().common.labelValue(label, format(value))}>
        {format(value)}
      </Txt>
      <RoundButton icon="add" label={tr().common.increase(label)} size={36} iconSize={18} disabled={value >= max} onPress={() => onChange(Math.min(max, value + step))} />
    </View>
  );
}

export function PillToggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  const { c } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      onPress={() => onChange(!value)}
      hitSlop={8}
      style={{
        paddingHorizontal: spacing.sm,
        paddingVertical: 4,
        borderRadius: radius.full,
        backgroundColor: value ? c.primary : c.surfaceContainer,
        borderWidth: value ? 0 : 1,
        borderColor: c.outlineVariant,
      }}>
      <Txt variant="labelSm" tint={value ? c.onPrimary : c.onSurfaceVariant}>
        {value ? tr().common.on : tr().common.off}
      </Txt>
    </Pressable>
  );
}

export function Segmented<T extends string>({ options, value, onChange }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  const { c } = useAppTheme();
  return (
    <View style={{ flexDirection: 'row', backgroundColor: c.surfaceContainer, borderRadius: radius.full, padding: 4 }}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(o.value)}
            style={{ paddingHorizontal: spacing.sm + 2, paddingVertical: 4, borderRadius: radius.full, backgroundColor: active ? c.primary : 'transparent' }}>
            <Txt variant="labelSm" tint={active ? c.onPrimary : c.onSurfaceVariant}>
              {o.label}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderRadius: radius.full,
    paddingVertical: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: 36,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    alignSelf: 'flex-start',
  },
  tag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 40,
  },
  topBarSide: {
    minWidth: 40,
    flexDirection: 'row',
    gap: spacing.xs,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
