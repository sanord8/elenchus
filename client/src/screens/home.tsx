import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Seo } from '@/components/seo';
import { ExternalLink } from '@/components/external-link';
import { GROUP_ICON, Icon, IconTile } from '@/components/icon';
import { InstallPrompt } from '@/components/install-prompt';
import { QuestionRow } from '@/components/question-row';
import { SearchField } from '@/components/search-field';
import { Card, Chip, Fold, Grid, Md, Row, Screen, Section, Txt, useWide } from '@/components/ui';
import { groupById, order, qa, questionOfDay, refUrl, search } from '@/content';
import { usePrefs } from '@/i18n';
import { useSaved } from '@/state/saved';
import { font, radius, space, useColors } from '@/theme';

const PHONE_TOPICS = 6;

export function Home() {
  const { t, lang } = usePrefs(), c = useColors(), { wide } = useWide();
  const { saved } = useSaved(), nSaved = saved.q.length + saved.r.length;
  const [text, setText] = useState('');
  const [allTopics, setAllTopics] = useState(false);
  const hits = useMemo(() => (text.trim().length > 1 ? search({ text }, lang).slice(0, 6) : []), [text, lang]);
  const day = questionOfDay();
  const counts = qa.groups.map(g => [g, order.filter(q => q.g === g.id)] as const);
  const max = Math.max(...counts.map(([, qs]) => qs.length));
  const searching = text.trim().length > 1;

  const hero = (
    <View style={{ flex: 1.3, minWidth: 0 }}>
      <Txt v="h1" accessibilityRole="header" style={wide ? { fontSize: 44, lineHeight: 50 } : undefined}>{t.heroTitle}</Txt>
      <Txt v="small" style={[{ marginTop: space.s }, wide ? { fontSize: 17, lineHeight: 27, maxWidth: 720 } : { fontSize: 16, lineHeight: 23 }]}>
        {wide ? t.heroLede : t.heroShort}
      </Txt>
      <Section title={t.quickFind} style={{ marginTop: wide ? space.xl : space.l }}>
        <SearchField value={text} onChangeText={setText} placeholder={wide ? t.quickPh : t.quickPhShort} style={wide ? undefined : { fontSize: 18, paddingVertical: space.l }}
          onSubmitEditing={() => hits[0] && router.push(`/q/${hits[0].id}`)} accessibilityLabel={t.quickFind} />
        {!searching && (
          <Row style={{ marginTop: space.xs }}>
            <Txt v="muted" style={{ fontSize: 14 }}>{t.tryEx}</Txt>
            {(t.quickEx as string[]).map(x => <Chip key={x} label={x} onPress={() => setText(x)} />)}
          </Row>
        )}
        {hits.map(q => <QuestionRow key={q.id} q={q} showGroup />)}
        {searching && !hits.length && (
          <View style={{ gap: space.s }}>
            <Txt v="muted">{t.noMatch}</Txt>
            <Chip label={t.allTopics(qa.groups.length)} href="/questions" />
          </View>
        )}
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

  const shown = wide || allTopics ? counts : counts.slice(0, PHONE_TOPICS);
  const topics = (
    <Section title={wide ? t.groupsTitle : t.topicsTitle} style={wide ? { marginTop: space.xxl + space.s } : undefined}>
      <Grid min={wide ? 280 : 150} gap={space.s}>
        {shown.map(([g, qs]) => (
          <Card key={g.id} href={{ pathname: '/questions', params: { g: g.id } }} style={{ paddingVertical: space.m, minHeight: wide ? undefined : 96, justifyContent: wide ? 'center' : 'space-between', gap: wide ? 0 : space.s }}>
            <Row style={{ flexWrap: 'nowrap', justifyContent: 'space-between' }}>
              <IconTile name={GROUP_ICON[g.id]} size={wide ? 32 : 34} />
              {wide && <Txt v="h3" style={{ flex: 1, marginLeft: space.s }}>{g[lang]}</Txt>}
              {wide && (
                <View style={{ width: 64, height: 6, backgroundColor: c.paper3, borderRadius: 3 }}>
                  <View style={{ width: `${(qs.length / max) * 100}%`, height: 6, backgroundColor: c.prussian, borderRadius: 3 }} />
                </View>
              )}
              <Txt v="muted" style={{ width: wide ? 24 : undefined, textAlign: 'right', fontSize: 14 }}>{qs.length}</Txt>
            </Row>
            {!wide && <Txt v="h3" style={{ fontSize: 15, lineHeight: 20 }}>{g[lang]}</Txt>}
          </Card>
        ))}
      </Grid>
      {!wide && (
        <Pressable onPress={() => setAllTopics(!allTopics)} accessibilityRole="button" style={{ minHeight: 48, justifyContent: 'center', alignItems: 'center', borderRadius: radius.m, borderWidth: 1, borderColor: c.rule }}>
          <Txt v="link" style={{ fontFamily: font.display, fontSize: 15 }}>{allTopics ? t.fewerTopics : t.allTopics(counts.length)}</Txt>
        </Pressable>
      )}
    </Section>
  );

  const study = (
    <Section title={t.studyTitle} style={wide ? { marginTop: space.xxl + space.s } : undefined}>
      <Grid min={wide ? 260 : 150} gap={space.s}>
        <Card href="/paths"><Icon name="route" size={24} /><Txt v="h3" style={{ fontSize: 16 }}>{t.pathsTitle2}</Txt><Txt v="small" style={{ fontSize: 13, lineHeight: 18 }}>{t.pathsSub}</Txt></Card>
        <Card href="/practice"><Icon name="cards" size={24} /><Txt v="h3" style={{ fontSize: 16 }}>{t.practiceTitle}</Txt><Txt v="small" style={{ fontSize: 13, lineHeight: 18 }}>{t.practiceSub}</Txt></Card>
        <Card href="/beliefs"><Icon name="globe" size={24} /><Txt v="h3" style={{ fontSize: 16 }}>{t.tabs.beliefs}</Txt><Txt v="small" style={{ fontSize: 13, lineHeight: 18 }}>{t.beliefsSub}</Txt></Card>
        <Card href="/saved"><Icon name="bookmark" size={24} /><Txt v="h3" style={{ fontSize: 16 }}>{t.savedLink}{nSaved ? ` · ${nSaved}` : ''}</Txt><Txt v="small" style={{ fontSize: 13, lineHeight: 18 }}>{nSaved ? t.savedTitle : t.savedEmpty.split('.')[0] + '.'}</Txt></Card>
      </Grid>
    </Section>
  );

  const jesus = (
    <Fold title={t.jesusTitle} style={wide ? { marginTop: space.xxl + space.s } : { marginTop: space.xl }}>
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
    </Fold>
  );

  return (
    <Screen>
      <Seo description={t.heroLede} path="/" />
      <InstallPrompt />
      {wide ? <View style={{ flexDirection: 'row', gap: space.xxl + space.l, alignItems: 'stretch' }}>{hero}{qotd}</View> : <>{hero}{!searching && qotd}</>}
      {!(searching && !wide) && <>{topics}{study}{jesus}</>}
    </Screen>
  );
}
