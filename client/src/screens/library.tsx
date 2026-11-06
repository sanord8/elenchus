import { Card, Screen, Section, Txt } from '@/components/ui';
import { personName, qa } from '@/content';
import { usePrefs } from '@/i18n';
import { useSaved } from '@/state/saved';
import { space } from '@/theme';

export function Library() {
  const { t, lang } = usePrefs(), { saved } = useSaved(), n = saved.q.length + saved.r.length;
  return (
    <Screen title={t.tabs.library}>
      <Card href="/resources" accent>
        <Txt v="h3" style={{ color: '#ffd84d' }}>{t.resources} · {qa.resources.length + qa.books.length}</Txt>
        <Txt v="small" style={{ color: '#e8eef6' }}>{t.resourcesLede}</Txt>
      </Card>
      <Card href="/glossary" style={{ marginTop: space.s }}><Txt v="h3">{t.glossary} · {qa.glossary.length}</Txt><Txt v="small">{t.glossaryLede}</Txt></Card>
      <Card href="/saved" style={{ marginTop: space.s }}><Txt v="h3">★ {t.savedTitle}{n ? ` · ${n}` : ''}</Txt></Card>
      <Section title={t.witnessesTitle}>
        <Card href="/witnesses"><Txt v="h3">{t.witnessesTitle} · {qa.witnesses.length}</Txt><Txt v="small">{t.doors.witnesses}</Txt></Card>
      </Section>
      <Section title={t.argsTitle}>
        {qa.args.map(a => <Card key={a.id} href={`/arg/${a.id}`}><Txt v="h3">{a[lang].name}</Txt><Txt v="small">{a[lang].sum}</Txt><Txt v="muted" style={{ fontSize: 13 }}>{personName(a.thinker, lang)}</Txt></Card>)}
      </Section>
      <Section title={t.thinkersTitle}>
        {qa.thinkers.map(x => <Card key={x.id} href={`/thinker/${x.id}`}><Txt v="h3">{personName(x.id, lang)}{x.years ? `  ·  ${x.years}` : ''}</Txt><Txt v="small">{x[lang].role}</Txt></Card>)}
      </Section>
    </Screen>
  );
}
