import { Card, Chip, Grid, Row, Screen, Section, Txt } from '@/components/ui';
import { space } from '@/theme';
import { qa } from '@/content';
import { usePrefs, type ThemePref } from '@/i18n';
import { COMMUNITY } from '@/config';

export function More() {
  const { t, lang, setLang, theme, setTheme } = usePrefs();
  const themes: [ThemePref, string][] = [['auto', t.themeAuto], ['light', t.themeLight], ['dark', t.themeDark]];
  return (
    <Screen title={t.tabs.more}>
      <Grid min={380} gap={space.xl} fill={false}>
      <Section title={t.settings} style={{ marginTop: 0 }}>
        <Txt v="h3">{t.language}</Txt>
        <Row><Chip label="Español" on={lang === 'es'} onPress={() => setLang('es')} /><Chip label="English" on={lang === 'en'} onPress={() => setLang('en')} /></Row>
        <Txt v="h3">{t.theme}</Txt>
        <Row>{themes.map(([k, l]) => <Chip key={k} label={l} on={theme === k} onPress={() => setTheme(k)} />)}</Row>
      </Section>
      <Section title={t.practiceTitle} style={{ marginTop: 0 }}>
        <Card href="/practice" accent><Txt v="h3" style={{ color: '#e8eef6' }}>{t.cards} · {t.quiz} · {t.talk}</Txt><Txt v="small" style={{ color: '#e8eef6' }}>{t.doors.practice}</Txt></Card>
      </Section>
      </Grid>
      {COMMUNITY && <Section title={t.c.community}>
        <Card href="/account"><Txt v="h3">{t.c.account}</Txt><Txt v="small">{t.c.communityLede}</Txt></Card>
        <Card href="/contributions"><Txt v="h3">{t.c.approved}</Txt></Card>
      </Section>}
      <Section title={t.methodTitle}>
        <Txt v="small">{t.methodLede}</Txt>
        <Grid min={300} gap={space.s}>{qa.moves.map(m => <Card key={m.id}><Txt v="h3">{m[lang][0]}</Txt><Txt v="small">{m[lang][1]}</Txt></Card>)}</Grid>
      </Section>
      <Section title={t.pathsTitle}>
        <Txt v="small">{t.pathsLede}</Txt>
        <Grid min={320} gap={space.s}>{qa.paths.map(p => <Card key={p.id} href={`/path/${p.id}`}><Txt v="h3">{p[lang].name}</Txt><Txt v="small">{p[lang].sum}</Txt><Txt v="muted" style={{ fontSize: 13 }}>{t.stepsN(p.steps.length)}</Txt></Card>)}</Grid>
      </Section>
      <Section title={t.about}>
        <Grid min={300} gap={space.s}>
          <Card href="/sources"><Txt v="h3">{t.sourcesTitle}</Txt><Txt v="small">{t.sourcesLede}</Txt></Card>
          <Card href="/privacy"><Txt v="h3">{t.c.privacy}</Txt></Card>
        </Grid>
        <Txt v="muted" style={{ fontSize: 13 }}>{t.contentVersion}: {qa.version} · {qa.questions.length}</Txt>
      </Section>
    </Screen>
  );
}
