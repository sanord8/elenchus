import { Screen, Section, Txt } from '@/components/ui';
import { usePrefs } from '@/i18n';

export function Privacy() {
  const { t } = usePrefs();
  return (
    <Screen title={t.c.privacy}>
      {t.privacyText.map(([h, p]) => <Section key={h} title={h}><Txt>{p}</Txt></Section>)}
    </Screen>
  );
}
