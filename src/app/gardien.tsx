import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ScrollView, TextInput, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { SitterChecklist } from '@/components/SitterChecklist';
import { Txt } from '@/components/Txt';
import { Button, Card, Chip, RoundButton, Screen, ThemeToggle, TopBar } from '@/components/ui';
import { addDays, diffDays, formatRange, formatShort, todayKey } from '@/lib/dates';
import { parsePayload, verifyPin } from '@/lib/sitter';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing, typography } from '@/theme/typography';

/** Page du gardien : ouverte depuis le lien partagé, sans compte. */
export default function SitterScreen() {
  const { d } = useLocalSearchParams<{ d?: string }>();
  const payload = useMemo(() => parsePayload(d), [d]);
  const { c } = useAppTheme();
  const [pin, setPin] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);
  const [checks, setChecks] = useState<Record<string, string>>({});
  const today = todayKey();

  const storageKey = payload ? `sitter-checks:${payload.h}` : null;
  useEffect(() => {
    if (!storageKey) return;
    AsyncStorage.getItem(storageKey).then((v) => v && setChecks(JSON.parse(v)));
  }, [storageKey]);

  const length = payload ? diffDays(payload.s, payload.e) + 1 : 0;
  const current = payload ? Math.min(Math.max(0, diffDays(payload.s, today)), length - 1) : 0;
  const [day, setDay] = useState(current);
  const expired = !payload || diffDays(payload.e, today) > 1;

  const back = <RoundButton icon="arrow_back" label="Retour" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />;

  if (expired) {
    return (
      <Screen>
        <TopBar left={back} right={<ThemeToggle />} />
        <View style={{ borderRadius: radius.xxl, backgroundColor: c.statusOverdueContainer, padding: spacing.lg, alignItems: 'center', gap: spacing.sm }}>
          <Icon name="cloud_off" size={32} color={c.onStatusOverdueContainer} />
          <Txt variant="titleLg" tint={c.onStatusOverdueContainer} center>
            Lien de garde indisponible
          </Txt>
          <Txt variant="bodyMd" tint={c.onStatusOverdueContainer} center>
            Ce lien de garde a expiré ou n&apos;est pas complet. Demande un nouveau lien à ton proche.
          </Txt>
        </View>
      </Screen>
    );
  }

  if (!unlocked) {
    const submit = async () => {
      const ok = await verifyPin(payload, pin);
      setError(!ok);
      setUnlocked(ok);
    };
    return (
      <Screen>
        <TopBar left={back} title="Garde de plantes" right={<ThemeToggle />} />
        <Card radiusSize="xxl" gap={spacing.md}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
            <Icon name="lock" size={20} color={c.primary} />
            <Txt variant="labelLg" color="primary">
              Chez {payload.o} · {formatRange(payload.s, payload.e)}
            </Txt>
          </View>
          <Txt variant="bodyMd" color="onSurfaceVariant">
            Saisis le code PIN reçu à part pour ouvrir la checklist. Pas besoin de compte.
          </Txt>
          <TextInput
            value={pin}
            onChangeText={(v) => {
              setPin(v.replace(/\D/g, '').slice(0, 4));
              setError(false);
            }}
            keyboardType="number-pad"
            maxLength={4}
            autoFocus
            accessibilityLabel="Code PIN"
            placeholder="••••"
            placeholderTextColor={c.outline}
            onSubmitEditing={submit}
            style={[
              typography.headlineMd,
              { fontFamily: 'RedHatMono_500Medium', letterSpacing: 12, textAlign: 'center', minHeight: 56, borderRadius: radius.lg, borderWidth: 1, borderColor: error ? c.error : c.outlineVariant, backgroundColor: c.surfaceContainerLow, color: c.onSurface },
            ]}
          />
          {error ? (
            <Txt variant="bodyMd" tint={c.error}>
              Code PIN incorrect. Vérifie le message de ton proche.
            </Txt>
          ) : null}
          <Button label="Ouvrir la checklist" icon="check" disabled={pin.length < 4} onPress={submit} />
        </Card>
      </Screen>
    );
  }

  const toggle = (key: string) => {
    const next = { ...checks };
    if (next[key]) delete next[key];
    else next[key] = new Date().toISOString();
    setChecks(next);
    if (storageKey) AsyncStorage.setItem(storageKey, JSON.stringify(next)).catch(() => {});
  };

  return (
    <Screen gap={spacing.lg}>
      <TopBar left={back} right={<ThemeToggle />} />
      <View style={{ gap: spacing.xs }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Txt variant="labelMd" color="onSurfaceVariant">
            {formatRange(payload.s, payload.e)}
          </Txt>
          <Txt variant="labelSm" tint={c.statusDone}>
            Sans compte
          </Txt>
        </View>
        <Txt variant="displayLg">
          Chez {payload.o} · Jour {day + 1}
        </Txt>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.xs }}>
        {Array.from({ length }, (_, i) => (
          <Chip key={i} label={`J${i + 1} · ${formatShort(addDays(payload.s, i))}`} selected={i === day} bordered={false} onPress={() => setDay(i)} />
        ))}
      </ScrollView>
      <SitterChecklist plants={payload.p} day={day} checks={checks} onToggle={toggle} />
      <Txt variant="labelMd" color="onSurfaceVariant">
        En cas de doute, touche la terre : si elle colle encore aux doigts, on attend.
      </Txt>
    </Screen>
  );
}
