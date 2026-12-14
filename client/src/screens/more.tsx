import { Card, Chip, Fold, Grid, Row, Screen, Section, Txt } from '@/components/ui';
import { space } from '@/theme';
import { qa } from '@/content';
import { usePrefs, type ThemePref } from '@/i18n';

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
      <Section title={t.studyTitle}>
        <Grid min={300} gap={space.s}>
          <Card href="/paths"><Txt v="h3">{t.pathsTitle2}</Txt><Txt v="small">{t.pathsLede}</Txt></Card>
          <Card href="/saved"><Txt v="h3">★ {t.savedTitle}</Txt></Card>
        </Grid>
      </Section>
      <Fold title={t.methodTitle} style={{ marginTop: space.xl }}>
        <Txt v="small">{t.methodLede}</Txt>
        <Grid min={300} gap={space.s}>{qa.moves.map(m => <Card key={m.id}><Txt v="h3">{m[lang][0]}</Txt><Txt v="small">{m[lang][1]}</Txt></Card>)}</Grid>
      </Fold>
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
