import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';

import { ExternalLink } from '@/components/external-link';
import { QuestionRow } from '@/components/question-row';
import { SearchField } from '@/components/search-field';
import { Card, Grid, Md, Row, Screen, Section, Txt, useWide } from '@/components/ui';
import { groupById, order, qa, questionOfDay, refUrl, search } from '@/content';
import { usePrefs } from '@/i18n';
import { font, space, useColors } from '@/theme';

export function Home() {
  const { t, lang } = usePrefs(), c = useColors(), { wide } = useWide();
  const [text, setText] = useState('');
  const hits = useMemo(() => (text.trim().length > 1 ? search({ text }, lang).slice(0, 6) : []), [text, lang]);
  const day = questionOfDay();
  const counts = qa.groups.map(g => [g, order.filter(q => q.g === g.id)] as const);
  const max = Math.max(...counts.map(([, qs]) => qs.length));

  const hero = (
    <View style={{ flex: 1.3, minWidth: 0 }}>
      <Txt v="h1" accessibilityRole="header" style={wide ? { fontSize: 44, lineHeight: 50 } : undefined}>{t.heroTitle}</Txt>
      <Txt v="small" style={[{ marginTop: space.s }, wide && { fontSize: 17, lineHeight: 27, maxWidth: 720 }]}>{t.heroLede}</Txt>
      <Section title={t.quickFind}>
        <SearchField value={text} onChangeText={setText} placeholder={t.quickPh}
          onSubmitEditing={() => hits[0] && router.push(`/q/${hits[0].id}`)} accessibilityLabel={t.quickFind} />
        {hits.map(q => <QuestionRow key={q.id} q={q} showGroup />)}
        {text.trim().length > 1 && !hits.length && <Txt v="muted">{t.noMatch}</Txt>}
      </Section>
    </View>
  );
  const qotd = (
    <Section title={t.qotd} style={wide ? { flex: 1, marginTop: 0 } : undefined}>
      <Card accent href={`/q/${day.id}`} style={wide ? { flexGrow: 1, padding: space.xl, justifyContent: 'center' } : undefined}>
        <Text style={{ fontFamily: font.display, color: c.hi, fontSize: 13, letterSpacing: 0.8, textTransform: 'uppercase' }}>{groupById[day.g][lang]}</Text>
        <Md v="h2" style={[{ color: c.prussianInk }, wide && { fontSize: 26, lineHeight: 32 }]}>{day[lang].q}</Md>
        <Text style={{ fontFamily: font.text, color: c.prussianInk, opacity: 0.85, fontSize: 15, marginTop: space.s }}>
          {t.firstQ}: {day[lang].clarify[0]}
        </Text>
      </Card>
    </Section>
  );

  return (
    <Screen>
      {wide ? <View style={{ flexDirection: 'row', gap: space.xxl + space.l, alignItems: 'stretch' }}>{hero}{qotd}</View> : <>{hero}{qotd}</>}

      <Section title={t.groupsTitle} style={wide ? { marginTop: space.xxl + space.s } : undefined}>
        <Grid min={280} gap={space.s}>
          {counts.map(([g, qs]) => (
            <Card key={g.id} href={{ pathname: '/questions', params: { g: g.id } }} style={{ paddingVertical: space.m }}>
              <Row style={{ flexWrap: 'nowrap' }}>
                <Txt v="h3" style={{ flex: 1 }}>{g[lang]}</Txt>
                <View style={{ width: 64, height: 6, backgroundColor: c.paper3, borderRadius: 3 }}>
                  <View style={{ width: `${(qs.length / max) * 100}%`, height: 6, backgroundColor: c.prussian, borderRadius: 3 }} />
                </View>
                <Txt v="muted" style={{ width: 24, textAlign: 'right' }}>{qs.length}</Txt>
              </Row>
            </Card>
          ))}
        </Grid>
      </Section>

      <Section title={t.jesusTitle} style={wide ? { marginTop: space.xxl + space.s } : undefined}>
        <Grid min={340} gap={wide ? space.l : space.s} fill={false}>
          {(t.jesus as string[][]).map(([q, ref, why]) => (
            <View key={ref} style={{ gap: 2, borderLeftWidth: 3, borderLeftColor: c.hi, paddingLeft: space.m, marginBottom: space.s }}>
              <Txt v="italic">{lang === 'es' ? `«${q}»` : `“${q}”`}</Txt>
              <Txt v="small">{why}</Txt>
              <ExternalLink href={refUrl(ref, lang) as any}><Txt v="link" style={{ fontSize: 14 }}>{ref}</Txt></ExternalLink>
            </View>
          ))}
        </Grid>
        <Txt v="muted" style={{ fontSize: 13 }}>
          {t.jesusCount[0]}307{t.jesusCount[1]}183{t.jesusCount[2]}3{t.jesusCount[3]} {t.jesusSrc}
        </Txt>
      </Section>
    </Screen>
  );
}
