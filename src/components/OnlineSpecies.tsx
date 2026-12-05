import { ActivityIndicator, Pressable, View } from 'react-native';

import { tr } from '@/i18n';
import type { SpeciesPreset } from '@/lib/species';
import type { PlantSearch } from '@/store/usePlantSearch';
import { useAppTheme } from '@/theme/theme';
import { spacing } from '@/theme/typography';

import { Icon } from './Icon';
import { PlantAvatar } from './PlantAvatar';
import { Txt } from './Txt';
import { ListGroup, Section, SectionHeader } from './ui';

/** Résultats de l'autocomplétion en ligne, avec la mention de source exigée par la licence. */
export function OnlineSpecies({
  title,
  query,
  search,
  onPick,
  exclude,
}: {
  title: string;
  query: string;
  search: PlantSearch;
  onPick: (s: SpeciesPreset) => void;
  /** Fiches déjà proposées plus haut (catalogue local). */
  exclude?: Set<string>;
}) {
  const { c } = useAppTheme();
  if (search.status === 'off') return null;
  const hits = exclude ? search.hits.filter((h) => !exclude.has(h.id)) : search.hits;
  const loading = search.status === 'loading';
  const t = tr().catalogue;

  return (
    <Section>
      <SectionHeader title={title} small right={loading ? <ActivityIndicator size="small" color={c.primary} /> : null} />
      {search.status === 'error' ? (
        <Txt variant="bodyMd" color="onSurfaceVariant">
          {t.errors[search.kind]}
        </Txt>
      ) : hits.length > 0 ? (
        <ListGroup style={loading ? { opacity: 0.6 } : undefined}>
          {hits.map((s) => (
            <OnlineRow key={s.id} species={s} onPress={() => onPick(s)} />
          ))}
        </ListGroup>
      ) : (
        <Txt variant="bodyMd" color="onSurfaceVariant">
          {loading ? t.searching : t.noOtherSpecies(query.trim())}
        </Txt>
      )}
      <Txt variant="labelSm" color="onSurfaceVariant">
        {t.trefleCredit}
      </Txt>
    </Section>
  );
}

function OnlineRow({ species, onPress }: { species: SpeciesPreset; onPress: () => void }) {
  const { c } = useAppTheme();
  const subtitle = [species.latin !== species.name ? species.latin : null, species.family].filter(Boolean).join(' · ');
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${species.name}${species.latin && species.latin !== species.name ? `, ${species.latin}` : ''}`}
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        padding: spacing.md,
        backgroundColor: pressed ? c.surfaceContainerLow : 'transparent',
      })}>
      <PlantAvatar seed={species.id} uri={species.imageUrl} size={44} rounded={14} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Txt variant="titleMd" numberOfLines={1}>
          {species.name}
        </Txt>
        {subtitle ? (
          <Txt variant="bodyMd" color="onSurfaceVariant" numberOfLines={1}>
            {subtitle}
          </Txt>
        ) : null}
      </View>
      {species.source !== 'trefle' ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
          <Icon name="book" size={14} color={c.primary} />
          <Txt variant="labelSm" color="primary">
            {tr().catalogue.fullSheet}
          </Txt>
        </View>
      ) : null}
      <Icon name="chevron_right" size={20} color={c.onSurfaceVariant} />
    </Pressable>
  );
}
