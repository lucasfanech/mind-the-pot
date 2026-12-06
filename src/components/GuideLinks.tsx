import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { tr } from '@/i18n';
import type { Guide } from '@/lib/guides';
import { useStore } from '@/store/store';
import { useAppTheme } from '@/theme/theme';
import { spacing } from '@/theme/typography';

import { Icon } from './Icon';
import { Txt } from './Txt';
import { ListGroup, Section, SectionHeader } from './ui';

/** Ligne d'un guide : icône, titre, nombre d'étapes, coche si déjà lu. */
export function GuideRow({ guide }: { guide: Guide }) {
  const done = useStore((s) => s.guidesDone.includes(guide.id));
  const { c } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/guides/[id]', params: { id: guide.id } })}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        padding: spacing.md,
        backgroundColor: pressed ? c.surfaceContainerLow : 'transparent',
      })}>
      <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: c.surfaceVariant, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={guide.icon} size={20} color={c.primary} />
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Txt variant="titleMd" numberOfLines={2}>
          {guide.title}
        </Txt>
        <Txt variant="labelMd" color="onSurfaceVariant">
          {tr().catalogue.guideMeta(guide.steps.length, guide.minutes)}
        </Txt>
      </View>
      {done ? <Icon name="check_circle" size={18} color={c.statusDone} /> : <Icon name="chevron_right" size={20} color={c.onSurfaceVariant} />}
    </Pressable>
  );
}

export function GuideLinks({ guides, title }: { guides: Guide[]; title?: string }) {
  if (guides.length === 0) return null;
  return (
    <Section>
      <SectionHeader title={title ?? tr().catalogue.guidesTitle} />
      <ListGroup>
        {guides.map((g) => (
          <GuideRow key={g.id} guide={g} />
        ))}
      </ListGroup>
    </Section>
  );
}
