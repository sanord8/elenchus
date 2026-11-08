import { Card, Grid, Md, Prose, Screen, Txt } from '@/components/ui';
import { bookById, locFmt, personName, qa, quote } from '@/content';
import { usePrefs } from '@/i18n';
import { space } from '@/theme';

/* Every verbatim quotation in the app, with its source. The page where the quoting rule is public. */
export function SourcesScreen() {
  const { t, lang } = usePrefs();
  const items: { who: string; text: string; src: string }[] = [];
  qa.witnesses.forEach(w => { if (w.exact && w[lang]) items.push({ who: w.who, text: w[lang].text, src: w.src }); });
  qa.questions.forEach(q => (q.voices ?? []).forEach(v => {
    if (v.exact && v[lang]) {
      const b = v.book ? bookById[v.book] : null;
      const src = v.book && b ? `${b[lang]}${v.loc ? ', ' + locFmt(v.loc, lang) : ''}` : v.loc ? locFmt(v.loc, lang) : '';
      items.push({ who: personName(v.by, lang), text: v[lang], src });
    }
  }));
  qa.thinkers.forEach(x => { if (x.quote) items.push({ who: personName(x.id, lang), text: x.quote[lang], src: x.quote.src }); });
  return (
    <Screen title={t.sourcesTitle}>
      <Txt v="small">{t.sourcesLede}</Txt>
      <Txt v="h2" style={{ marginTop: 24 }}>{t.sourcesPolicyH}</Txt>
      <Prose><Md>{t.sourcesPolicy}</Md></Prose>
      <Txt v="h2" style={{ marginTop: 24 }}>{t.sourcesExactH}</Txt>
      <Grid min={380} gap={space.s}>{items.map((i, k) => (
        <Card key={k}>
          <Md v="italic">{quote(i.text, lang)}</Md>
          <Txt v="small">— {i.who} · <Txt v="muted" style={{ fontSize: 13 }}>{t.exact}</Txt></Txt>
          <Txt v="muted" style={{ fontSize: 13 }}>{t.source}: {i.src}</Txt>
        </Card>
      ))}</Grid>
    </Screen>
  );
}
