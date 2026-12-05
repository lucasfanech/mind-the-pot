import { router } from 'expo-router';
import { Fragment, useMemo, useState } from 'react';
import { Pressable, ScrollView, TextInput, View } from 'react-native';

import { AdBanner } from '@/components/AdBanner';
import { Icon } from '@/components/Icon';
import { OnlineSpecies } from '@/components/OnlineSpecies';
import { PlantAvatar } from '@/components/PlantAvatar';
import { Txt } from '@/components/Txt';
import { Chip, ListGroup, RoundButton, Screen, Section, SectionHeader, ThemeToggle, TopBar } from '@/components/ui';
import { tr } from '@/i18n';
import {
  CATEGORIES,
  CATEGORY_META,
  LEVEL_LABEL,
  LIGHT_LABEL,
  SPECIES,
  searchSpecies,
  speciesForPlant,
  type SpeciesCategory,
  type SpeciesPreset,
} from '@/lib/species';
import { useStore } from '@/store/store';
import { ONLINE_SEARCH, usePlantSearch } from '@/store/usePlantSearch';
import { alpha } from '@/theme/colors';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing, typography } from '@/theme/typography';

export default function CatalogueScreen() {
  const plants = useStore((s) => s.plants);
  const { c } = useAppTheme();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<SpeciesCategory | undefined>();

  const owned = useMemo(() => {
    const ids = new Set<string>();
    for (const p of plants) {
      const s = speciesForPlant(p);
      if (s) ids.add(s.id);
    }
    return ids;
  }, [plants]);

  const found = useMemo(() => searchSpecies(query, category), [query, category]);
  const groups = useMemo(
    () => CATEGORIES.map((cat) => ({ cat, items: found.filter((s) => s.category === cat) })).filter((g) => g.items.length > 0),
    [found],
  );
  const localIds = useMemo(() => new Set(found.map((s) => s.id)), [found]);
  const online = usePlantSearch(query);
  const t = tr();

  return (
    <Screen gap={spacing.lg}>
      <TopBar left={<RoundButton icon="arrow_back" label={t.common.back} onPress={() => router.back()} />} title={t.catalogue.title} right={<ThemeToggle />} />
      <Txt variant="bodyMd" color="onSurfaceVariant">
        {t.catalogue.intro(SPECIES.length)}
        {ONLINE_SEARCH ? ` ${t.catalogue.introOnline}` : ''}
      </Txt>

      <View style={{ justifyContent: 'center' }}>
        <View style={{ position: 'absolute', left: 14, zIndex: 1 }} pointerEvents="none">
          <Icon name="search" size={20} color={c.onSurfaceVariant} />
        </View>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={t.catalogue.searchPlaceholder}
          placeholderTextColor={alpha(c.onSurfaceVariant, 0.8)}
          accessibilityLabel={t.catalogue.searchLabel}
          returnKeyType="search"
          selectionColor={c.primary}
          style={[
            typography.bodyMd,
            {
              minHeight: 44,
              paddingLeft: 42,
              paddingRight: spacing.md,
              borderRadius: radius.full,
              backgroundColor: c.surfaceContainerLow,
              borderWidth: 1,
              borderColor: c.outlineVariant,
              color: c.onSurface,
            },
          ]}
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.xs, paddingRight: spacing.page }} style={{ marginRight: -spacing.page }}>
        <Chip label={t.catalogue.allCategories} selected={!category} onPress={() => setCategory(undefined)} />
        {CATEGORIES.map((cat) => (
          <Chip
            key={cat}
            label={CATEGORY_META[cat].label}
            icon={CATEGORY_META[cat].icon}
            selected={category === cat}
            onPress={() => setCategory(category === cat ? undefined : cat)}
          />
        ))}
      </ScrollView>

      {groups.length === 0 ? (
        <Txt variant="bodyMd" color="onSurfaceVariant">
          {online.status === 'off' ? t.catalogue.noResultOffline(query) : t.catalogue.noResult(query)}
        </Txt>
      ) : null}

      {groups.map((g, i) => (
        <Fragment key={g.cat}>
          <Section>
            <SectionHeader
              title={CATEGORY_META[g.cat].label}
              right={
                <Txt variant="labelMd" color="onSurfaceVariant" tabular>
                  {g.items.length}
                </Txt>
              }
            />
            <ListGroup>
              {g.items.map((s) => (
                <SpeciesRow key={s.id} species={s} owned={owned.has(s.id)} />
              ))}
            </ListGroup>
          </Section>
          {/* Une bannière en parcourant le catalogue, jamais au milieu d'une recherche. */}
          {i === 0 && !query.trim() ? <AdBanner /> : null}
        </Fragment>
      ))}

      <OnlineSpecies
        title={t.catalogue.allSpecies}
        query={query}
        search={online}
        exclude={localIds}
        onPick={(s) => router.push({ pathname: '/catalogue/[id]', params: { id: s.id } })}
      />
    </Screen>
  );
}

function SpeciesRow({ species, owned }: { species: SpeciesPreset; owned: boolean }) {
  const { c } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/catalogue/[id]', params: { id: species.id } })}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        padding: spacing.md,
        backgroundColor: pressed ? c.surfaceContainerLow : 'transparent',
      })}>
      <PlantAvatar seed={species.id} size={44} rounded={14} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Txt variant="titleMd" numberOfLines={1}>
          {species.name}
        </Txt>
        <Txt variant="bodyMd" color="onSurfaceVariant" numberOfLines={1}>
          {LIGHT_LABEL[species.light]} · {LEVEL_LABEL[species.level]}
        </Txt>
      </View>
      {owned ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
          <Icon name="check" size={14} color={c.statusDone} />
          <Txt variant="labelSm" tint={c.statusDone}>
            {tr().catalogue.owned}
          </Txt>
        </View>
      ) : null}
      <Icon name="chevron_right" size={20} color={c.onSurfaceVariant} />
    </Pressable>
  );
}
