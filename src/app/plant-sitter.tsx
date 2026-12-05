import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ScrollView, Share, View } from 'react-native';

import { SitterChecklist } from '@/components/SitterChecklist';
import { Txt } from '@/components/Txt';
import { Button, Card, Chip, Field, RoundButton, Screen, Stepper, ThemeToggle, TopBar } from '@/components/ui';
import { addDays, diffDays, formatRange, formatShort, todayKey } from '@/lib/dates';
import { buildLink, buildPayload, randomPin, sitterPlan } from '@/lib/sitter';
import { useStore } from '@/store/store';
import { useUi } from '@/store/ui';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

export default function PlantSitterScreen() {
  const plants = useStore((s) => s.plants);
  const seasonal = useStore((s) => s.settings.seasonalAdjust);
  const ownerName = useStore((s) => s.settings.ownerName);
  const updateSettings = useStore((s) => s.updateSettings);
  const stored = useStore((s) => s.sitter);
  const setSitter = useStore((s) => s.setSitter);
  const showToast = useUi((s) => s.showToast);
  const { c } = useAppTheme();

  const today = todayKey();
  const session = useMemo(
    () => stored ?? { pin: randomPin(), start: addDays(today, 1), end: addDays(today, 7), ownerName, createdAt: new Date().toISOString() },
    [stored, today, ownerName],
  );
  useEffect(() => {
    if (!stored) setSitter(session);
  }, [stored, session, setSitter]);

  const startIn = Math.max(0, diffDays(today, session.start));
  const length = diffDays(session.start, session.end) + 1;
  const plan = useMemo(() => sitterPlan(plants, session.start, session.end, seasonal), [plants, session.start, session.end, seasonal]);
  const [rawPreviewDay, setPreviewDay] = useState(0);
  const previewDay = Math.min(rawPreviewDay, length - 1);
  const [previewChecks, setPreviewChecks] = useState<Record<string, string>>({});

  const update = (patch: Partial<typeof session>) => setSitter({ ...session, ...patch });

  const makeLink = async () => buildLink(await buildPayload({ ...session, ownerName: ownerName || 'moi' }, plants, seasonal));

  const copy = async () => {
    await Clipboard.setStringAsync(await makeLink());
    showToast(`Lien copié · envoie le code ${session.pin} séparément`);
  };

  const share = async () => {
    const link = await makeLink();
    await Share.share({
      message: `Merci de veiller sur mes plantes du ${formatRange(session.start, session.end)} 🌿\nOuvre ce lien avec l'app Mind the Pot (gratuite, sans compte) :\n${link}\n\nJe t'envoie le code PIN à part.`,
    });
  };

  return (
    <Screen gap={spacing.xl}>
      <TopBar left={<RoundButton icon="arrow_back" label="Retour aux réglages" onPress={() => router.back()} />} title="Mode Plant-Sitter" right={<ThemeToggle />} />

      <Card radiusSize="xxl" gap={spacing.md}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Txt variant="labelMd" color="primary">
            Côté propriétaire
          </Txt>
          <Txt variant="monoMd" color="onSurfaceVariant">
            {formatRange(session.start, session.end)}
          </Txt>
        </View>
        <Txt variant="bodyMd" color="onSurfaceVariant">
          Partage une checklist claire sans obliger ton proche à créer un compte.
        </Txt>
        <Field label="Ton prénom (affiché au gardien)" value={ownerName} onChangeText={(v) => updateSettings({ ownerName: v })} placeholder="Ex. Camille" />
        <View style={{ gap: spacing.sm }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Txt variant="labelMd" color="onSurfaceVariant">
              Départ
            </Txt>
            <Stepper
              label="Départ"
              value={startIn}
              min={0}
              max={90}
              format={(v) => (v === 0 ? "Aujourd'hui" : formatShort(addDays(today, v)))}
              onChange={(v) => update({ start: addDays(today, v), end: addDays(today, v + length - 1) })}
            />
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Txt variant="labelMd" color="onSurfaceVariant">
              Durée
            </Txt>
            <Stepper label="Durée" value={length} min={1} max={60} format={(v) => `${v} j`} onChange={(v) => update({ end: addDays(session.start, v - 1) })} />
          </View>
        </View>
        <View style={{ borderRadius: radius.lg, backgroundColor: c.surfaceContainerLow, padding: spacing.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Txt variant="labelSm" color="onSurfaceVariant">
              Code PIN d&apos;accès
            </Txt>
            <Txt variant="headlineMd" style={{ fontFamily: 'RedHatMono_500Medium', letterSpacing: 2 }}>
              {session.pin}
            </Txt>
          </View>
          <Button label="Copier le lien" size="sm" onPress={copy} disabled={plants.length === 0} />
        </View>
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          <Button label="Partager" icon="share" variant="secondary" size="md" style={{ flex: 1 }} onPress={share} disabled={plants.length === 0} />
          <Button label="Nouveau code" icon="restore" variant="ghost" size="md" style={{ flex: 1 }} onPress={() => update({ pin: randomPin() })} />
        </View>
        <Txt variant="labelMd" color="onSurfaceVariant">
          Ton proche ouvre le lien avec Mind the Pot (gratuite), saisit le code et coche au fur et à mesure. Envoie le code par un autre canal que le lien.
        </Txt>
      </Card>

      <Card variant="low" radiusSize="xxl" gap={spacing.md} style={{ borderWidth: 1, borderColor: c.outlineVariant }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Txt variant="labelMd" color="onSurfaceVariant">
            Aperçu côté gardien
          </Txt>
          <Txt variant="labelSm" tint={c.statusDone}>
            Sans compte
          </Txt>
        </View>
        <Txt variant="headlineMd">
          Chez {ownerName || 'toi'} · Jour {previewDay + 1}
        </Txt>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.xs }}>
          {Array.from({ length }, (_, i) => (
            <Chip key={i} label={`J${i + 1} · ${formatShort(addDays(session.start, i))}`} selected={i === previewDay} bordered={false} onPress={() => setPreviewDay(i)} />
          ))}
        </ScrollView>
        {plants.length === 0 ? (
          <Txt variant="bodyMd" color="onSurfaceVariant">
            Ajoute des plantes pour préparer la checklist.
          </Txt>
        ) : (
          <SitterChecklist
            plants={plan}
            day={previewDay}
            checks={previewChecks}
            onToggle={(k) => {
              const next = { ...previewChecks };
              if (next[k]) delete next[k];
              else next[k] = new Date().toISOString();
              setPreviewChecks(next);
            }}
          />
        )}
      </Card>
    </Screen>
  );
}
