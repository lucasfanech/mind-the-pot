import { View } from 'react-native';

import { inMonthRange } from '@/lib/care';
import { HUMIDITY_LABEL, LEVEL_LABEL, LIGHT_LABEL, monthsLabel, petLabel, type SpeciesPreset } from '@/lib/species';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

import { Icon } from './Icon';
import { Txt } from './Txt';

const LETTERS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

function Fact({ icon, label, value }: { icon: string; label: string; value: string }) {
  const { c } = useAppTheme();
  return (
    <View style={{ width: '48.5%', flexGrow: 1, borderRadius: radius.lg, backgroundColor: c.surfaceContainerLow, padding: spacing.md, gap: 2 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
        <Icon name={icon} size={16} color={c.primary} />
        <Txt variant="labelSm" color="onSurfaceVariant">
          {label}
        </Txt>
      </View>
      <Txt variant="labelLg">{value}</Txt>
    </View>
  );
}

/** Lumière, humidité, animaux, difficulté : les 4 repères d'une fiche. */
export function SpeciesFacts({ species }: { species: SpeciesPreset }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
      <Fact icon="wb_sunny" label="Lumière" value={LIGHT_LABEL[species.light]} />
      <Fact icon="humidity" label="Humidité" value={HUMIDITY_LABEL[species.humidity]} />
      <Fact icon="paw" label="Animaux" value={species.petSafe === undefined ? 'Non renseigné' : species.petSafe ? 'Sans danger' : 'Toxique'} />
      <Fact icon="gauge" label="Entretien" value={LEVEL_LABEL[species.level]} />
    </View>
  );
}

export function PetNote({ species }: { species: SpeciesPreset }) {
  if (species.petSafe === undefined) return null;
  return (
    <Txt variant="labelSm" color="onSurfaceVariant">
      {petLabel(species)} · indication générale : en cas de doute ou d&apos;ingestion, demande conseil à ton vétérinaire.
    </Txt>
  );
}

/** Frise des 12 mois : semis/plantation et récolte (potager, aromatiques). */
export function SeasonStrip({ species, month }: { species: SpeciesPreset; month: number }) {
  const { c } = useAppTheme();
  if (!species.sow && !species.harvest) return null;
  const rows: { key: string; label: string; range?: [number, number]; color: string }[] = [
    { key: 'sow', label: 'Semis / plantation', range: species.sow, color: c.tertiary },
    { key: 'harvest', label: species.category === 'balcon' ? 'Floraison' : 'Récolte', range: species.harvest, color: c.statusDone },
  ];
  return (
    <View style={{ gap: spacing.sm }}>
      <View style={{ flexDirection: 'row', gap: 3 }}>
        {LETTERS.map((l, i) => {
          const m = i + 1;
          const current = m === month;
          return (
            <View key={i} style={{ flex: 1, alignItems: 'center', gap: 3 }}>
              <Txt variant="labelSm" tint={current ? c.primary : c.onSurfaceVariant} accessibilityElementsHidden>
                {l}
              </Txt>
              {rows.map((r) => (
                <View
                  key={r.key}
                  style={{
                    alignSelf: 'stretch',
                    height: 10,
                    borderRadius: 3,
                    backgroundColor: r.range && inMonthRange(m, r.range) ? r.color : c.surfaceContainer,
                  }}
                />
              ))}
              {current ? <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: c.primary }} /> : <View style={{ height: 4 }} />}
            </View>
          );
        })}
      </View>
      {rows.map((r) =>
        r.range ? (
          <View key={r.key} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
            <View style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: r.color }} />
            <Txt variant="labelMd" color="onSurfaceVariant">
              {r.label} : {monthsLabel(r.range)}
            </Txt>
          </View>
        ) : null,
      )}
    </View>
  );
}
