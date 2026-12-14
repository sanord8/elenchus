import { Icon } from '@/components/icon';
import { useColors } from '@/theme';
import { Card, Grid, Screen, Section, Txt } from '@/components/ui';
import { personName, qa } from '@/content';
import { usePrefs } from '@/i18n';
import { useSaved } from '@/state/saved';
import { space } from '@/theme';

export function Library() {
  const { t, lang } = usePrefs(), { saved } = useSaved(), n = saved.q.length + saved.r.length, c = useColors();
  return (
    <Screen title={t.tabs.library}>
      <Grid min={280} gap={space.s}>
      <Card href="/resources" accent>
        <Icon name="book" size={24} color="#ffd84d" />
        <Txt v="h3" style={{ color: '#ffd84d' }}>{t.resources} · {qa.resources.length + qa.books.length}</Txt>
        <Txt v="small" style={{ color: '#e8eef6' }}>{t.resourcesLede}</Txt>
      </Card>
      <Card href="/glossary"><Icon name="doc" size={24} /><Txt v="h3">{t.glossary} · {qa.glossary.length}</Txt><Txt v="small">{t.glossaryLede}</Txt></Card>
      <Card href="/hard"><Icon name="warning" size={24} /><Txt v="h3">{t.hardTitle} · {qa.hard.length}</Txt><Txt v="small" numberOfLines={3}>{t.hardLede}</Txt></Card>
      <Card href="/witnesses"><Icon name="chat" size={24} /><Txt v="h3">{t.witnessesTitle} · {qa.witnesses.length}</Txt><Txt v="small">{t.doors.witnesses}</Txt></Card>
      <Card href="/saved"><Icon name="bookmark" size={24} color={c.ink} /><Txt v="h3">{t.savedTitle}{n ? ` · ${n}` : ''}</Txt></Card>
      </Grid>
      <Section title={t.argsTitle}>
        <Grid min={320} gap={space.s}>{qa.args.map(a => <Card key={a.id} href={`/arg/${a.id}`}><Txt v="h3">{a[lang].name}</Txt><Txt v="small">{a[lang].sum}</Txt><Txt v="muted" style={{ fontSize: 13 }}>{personName(a.thinker, lang)}</Txt></Card>)}</Grid>
      </Section>
      <Section title={t.thinkersTitle}>
        <Grid min={280} gap={space.s}>{qa.thinkers.map(x => <Card key={x.id} href={`/thinker/${x.id}`}><Txt v="h3">{personName(x.id, lang)}{x.years ? `  ·  ${x.years}` : ''}</Txt><Txt v="small">{x[lang].role}</Txt></Card>)}</Grid>
      </Section>
    </Screen>
  );
}
