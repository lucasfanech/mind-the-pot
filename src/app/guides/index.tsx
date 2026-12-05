import { router } from 'expo-router';

import { GuideRow } from '@/components/GuideLinks';
import { Txt } from '@/components/Txt';
import { ListGroup, RoundButton, Screen, Section, SectionHeader, ThemeToggle, TopBar } from '@/components/ui';
import { GUIDE_GROUPS, GUIDES } from '@/lib/guides';
import { useStore } from '@/store/store';
import { spacing } from '@/theme/typography';

export default function GuidesScreen() {
  const done = useStore((s) => s.guidesDone.length);
  return (
    <Screen gap={spacing.lg}>
      <TopBar left={<RoundButton icon="arrow_back" label="Retour" onPress={() => router.back()} />} title="Guides" right={<ThemeToggle />} />
      <Txt variant="bodyMd" color="onSurfaceVariant">
        Des gestes simples, une étape à la fois. {done > 0 ? `${done} sur ${GUIDES.length} déjà lus.` : `${GUIDES.length} guides de 2 à 10 minutes.`}
      </Txt>
      {GUIDE_GROUPS.map((group) => (
        <Section key={group.id}>
          <SectionHeader title={group.label} />
          <ListGroup>
            {GUIDES.filter((g) => g.group === group.id).map((g) => (
              <GuideRow key={g.id} guide={g} />
            ))}
          </ListGroup>
        </Section>
      ))}
    </Screen>
  );
}
