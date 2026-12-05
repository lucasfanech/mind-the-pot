import { router } from 'expo-router';
import { Fragment } from 'react';

import { AdBanner } from '@/components/AdBanner';
import { GuideRow } from '@/components/GuideLinks';
import { Txt } from '@/components/Txt';
import { ListGroup, RoundButton, Screen, Section, SectionHeader, ThemeToggle, TopBar } from '@/components/ui';
import { tr } from '@/i18n';
import { GUIDE_GROUPS, GUIDES } from '@/lib/guides';
import { useStore } from '@/store/store';
import { spacing } from '@/theme/typography';

export default function GuidesScreen() {
  const done = useStore((s) => s.guidesDone.length);
  const t = tr();
  return (
    <Screen gap={spacing.lg}>
      <TopBar left={<RoundButton icon="arrow_back" label={t.common.back} onPress={() => router.back()} />} title={t.guides.title} right={<ThemeToggle />} />
      <Txt variant="bodyMd" color="onSurfaceVariant">
        {t.guides.intro} {done > 0 ? t.guides.progress(done, GUIDES.length) : t.guides.count(GUIDES.length)}
      </Txt>
      {GUIDE_GROUPS.map((group, i) => (
        <Fragment key={group.id}>
          <Section>
            <SectionHeader title={group.label} />
            <ListGroup>
              {GUIDES.filter((g) => g.group === group.id).map((g) => (
                <GuideRow key={g.id} guide={g} />
              ))}
            </ListGroup>
          </Section>
          {/* Une seule bannière, entre le premier et le deuxième groupe. */}
          {i === 0 ? <AdBanner /> : null}
        </Fragment>
      ))}
    </Screen>
  );
}
