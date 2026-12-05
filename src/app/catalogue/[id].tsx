import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { onNaturalPause } from '@/ads/ads';
import { GuideLinks } from '@/components/GuideLinks';
import { Icon } from '@/components/Icon';
import { PlantAvatar } from '@/components/PlantAvatar';
import { PetNote, SeasonStrip, SpeciesFacts } from '@/components/SpeciesInfo';
import { Txt } from '@/components/Txt';
import { Button, Card, ListGroup, RoundButton, Screen, Section, SectionHeader, Tag, ThemeToggle, TopBar } from '@/components/ui';
import { tr } from '@/i18n';
import { CARE_META, CARE_TYPES } from '@/lib/care';
import { formatInterval, monthOf } from '@/lib/dates';
import { guidesFor } from '@/lib/guides';
import { CATEGORY_META, speciesById, speciesForPlant } from '@/lib/species';
import type { CareType } from '@/lib/types';
import { useStore } from '@/store/store';
import { useToday } from '@/store/ui';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

export default function SpeciesScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const species = speciesById(id);
  const plants = useStore((s) => s.plants);
  const today = useToday();
  const { c } = useAppTheme();
  const insets = useSafeAreaInsets();
  const t = tr();

  if (!species) {
    return (
      <Screen>
        <TopBar left={<RoundButton icon="arrow_back" label={t.common.back} onPress={() => router.back()} />} />
        <Txt variant="bodyLg" color="onSurfaceVariant">
          {t.catalogue.notFound}
        </Txt>
      </Screen>
    );
  }

  const owned = plants.filter((p) => speciesForPlant(p)?.id === species.id);
  const care = CARE_TYPES.filter((type) => species.intervals[type]) as CareType[];

  return (
    <View style={{ flex: 1, backgroundColor: c.surface }}>
      <Screen gap={spacing.lg} bottomSpace={96}>
        <TopBar
          left={
            <RoundButton
              icon="arrow_back"
              label={t.catalogue.backToCatalogue}
              onPress={() => {
                router.back();
                // Fiche lue puis refermée : pause naturelle (le rythme décide s'il y a une pub).
                onNaturalPause();
              }}
            />
          }
          right={<ThemeToggle />}
        />

        <View style={{ gap: spacing.md }}>
          <PlantAvatar seed={species.id} uri={species.imageUrl} width="100%" height={180} rounded={radius.xxl} />
          <View style={{ gap: 2 }}>
            <Txt variant="headlineLg">{species.name}</Txt>
            {species.latin ? (
              <Txt variant="bodyMd" color="onSurfaceVariant">
                {species.latin}
                {species.family ? ` · ${species.family}` : ''}
              </Txt>
            ) : null}
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
            <Tag label={CATEGORY_META[species.category].label} />
            {species.tags?.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </View>
        </View>

        {owned.length > 0 ? (
          <Section>
            <SectionHeader title={t.catalogue.inYourPlants} small />
            <ListGroup>
              {owned.map((p) => (
                <Pressable
                  key={p.id}
                  accessibilityRole="button"
                  onPress={() => router.push(`/plante/${p.id}`)}
                  style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, backgroundColor: pressed ? c.surfaceContainerLow : 'transparent' })}>
                  <PlantAvatar seed={p.id} uri={p.photoUri} size={36} rounded={12} />
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Txt variant="titleMd" numberOfLines={1}>
                      {p.name}
                    </Txt>
                    <Txt variant="labelMd" color="onSurfaceVariant">
                      {p.room}
                    </Txt>
                  </View>
                  <Icon name="chevron_right" size={20} color={c.onSurfaceVariant} />
                </Pressable>
              ))}
            </ListGroup>
          </Section>
        ) : null}

        <SpeciesFacts species={species} />
        <PetNote species={species} />

        <Card variant="low" padding={spacing.md} gap={spacing.xs}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
            <Icon name="water_drop" size={18} color={c.primary} />
            <Txt variant="titleMd">{CARE_META.water.label}</Txt>
          </View>
          <Txt variant="bodyMd">{species.water}</Txt>
          {species.intervals.water ? (
            <Txt variant="labelMd" color="onSurfaceVariant">
              {t.catalogue.waterStart(formatInterval(species.intervals.water))}
            </Txt>
          ) : null}
        </Card>

        {species.sow || species.harvest ? (
          <Section>
            <SectionHeader title={t.catalogue.calendar} />
            <SeasonStrip species={species} month={monthOf(today) + 1} />
          </Section>
        ) : null}

        <Section>
          <SectionHeader title={t.catalogue.startingRhythms} />
          <ListGroup>
            {care.map((type) => (
              <View key={type} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.md }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                  <Icon name={CARE_META[type].icon} size={18} color={c.primary} />
                  <Txt variant="bodyLg">{CARE_META[type].label}</Txt>
                </View>
                <Txt variant="monoMd" tint={c.primary}>
                  {formatInterval(species.intervals[type]!)}
                </Txt>
              </View>
            ))}
          </ListGroup>
        </Section>

        <View style={{ flexDirection: 'row', gap: spacing.sm, borderRadius: radius.xl, backgroundColor: c.statusDoneContainer, padding: spacing.md }}>
          <Icon name="tip" size={20} color={c.onStatusDoneContainer} />
          <Txt variant="bodyMd" tint={c.onStatusDoneContainer} style={{ flex: 1 }}>
            {species.tip}
          </Txt>
        </View>

        <GuideLinks guides={guidesFor(care, species.category)} />

        {species.source === 'trefle' ? (
          <Txt variant="labelSm" color="onSurfaceVariant">
            {t.catalogue.trefleSource}
          </Txt>
        ) : null}
      </Screen>

      <View style={{ position: 'absolute', left: spacing.page, right: spacing.page, bottom: insets.bottom + spacing.lg }}>
        <Button
          label={owned.length > 0 ? t.catalogue.addAnother : t.catalogue.addToPlants}
          icon="add"
          onPress={() => router.push({ pathname: '/plante/edit', params: { species: species.id } })}
          style={{ elevation: 3 }}
        />
      </View>
    </View>
  );
}
