import { Card, Grid, Screen, Txt } from '@/components/ui';
import { qa } from '@/content';
import { usePrefs } from '@/i18n';
import { space } from '@/theme';

export function Paths() {
  const { t, lang } = usePrefs();
  return (
    <Screen title={t.pathsTitle}>
      <Txt v="small" style={{ marginBottom: space.m }}>{t.pathsLede}</Txt>
      <Grid min={320} gap={space.s}>
        {qa.paths.map(p => (
          <Card key={p.id} href={`/path/${p.id}`}>
            <Txt v="h3">{p[lang].name}</Txt><Txt v="small">{p[lang].sum}</Txt>
            <Txt v="muted" style={{ fontSize: 13 }}>{t.stepsN(p.steps.length)}</Txt>
          </Card>
        ))}
      </Grid>
    </Screen>
  );
}
