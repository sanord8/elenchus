import { Link, useLocalSearchParams, router } from 'expo-router';
import { View } from 'react-native';

import { ExternalLink } from '@/components/external-link';
import { QuestionRow } from '@/components/question-row';
import { Chip, ChipBar, Grid, Md, Prose, Row, Screen, Section, Tag, Txt } from '@/components/ui';
import { hardById, qa, qById, quote, tradById, type HardText } from '@/content';
import { usePrefs } from '@/i18n';
import { font, radius, space, useColors } from '@/theme';

/* One hard text: the passage, how its own tradition reads it, questions to ask, and how not to use it. */
export function HardCard({ h, full }: { h: HardText; full?: boolean }) {
  const { t, lang } = usePrefs(), c = useColors(), d = h[lang];
  return (
    <View style={{ borderWidth: 1, borderColor: h.weak ? c.bad : c.rule, borderRadius: radius.m, backgroundColor: c.paper2, padding: space.l, gap: space.s, flexGrow: 1 }}>
      <Row style={{ justifyContent: 'space-between' }}>
        <ExternalLink href={h.url as any} accessibilityHint={t.openRef}>
          <Txt v="label" style={{ color: c.link }}>{h.ref[lang]} ↗</Txt>
        </ExternalLink>
        <Row style={{ gap: space.xs }}>
          {h.weak && <Tag label={t.hardWeak} />}
          <Tag label={tradById[h.trad]?.[lang].name ?? h.trad} />
        </Row>
      </Row>
      <Link href={`/hard?id=${h.id}`}><Txt v="h2" style={{ fontSize: 19 }}>{d.title}</Txt></Link>
      <Md v="small">{d.sum}</Md>
      {d.text && (
        <View style={{ borderLeftWidth: 3, borderLeftColor: c.hi, paddingLeft: space.m, gap: 2 }}>
          <Md v="italic" style={{ fontSize: 16, lineHeight: 25 }}>{quote(d.text, lang)}</Md>
          {h.tr && <Txt v="muted" style={{ fontSize: 12 }}>{t.hardTr}: {h.tr[lang]}</Txt>}
        </View>
      )}
      {h.grade && <Txt v="muted" style={{ fontSize: 13, color: h.weak ? c.bad : c.muted }}>{h.grade[lang]}</Txt>}
      {full && <>
        <Txt v="label" style={{ marginTop: space.s }}>{t.hardRead}</Txt>
        {d.read.map((x, i) => <Md key={i} v="small">{x}</Md>)}
        {!!d.ask.length && <>
          <Txt v="label" style={{ marginTop: space.s }}>{t.hardAsk}</Txt>
          {d.ask.map((x, i) => <Row key={i} style={{ flexWrap: 'nowrap', alignItems: 'flex-start' }}><Txt style={{ fontFamily: font.display, color: c.link }}>?</Txt><Md style={{ flex: 1 }}>{x}</Md></Row>)}
        </>}
        {d.care && (
          <View style={{ backgroundColor: c.paper3, borderRadius: radius.s, padding: space.m, marginTop: space.s }}>
            <Txt v="label">{t.hardCare}</Txt>
            <Md v="small">{d.care}</Md>
          </View>
        )}
        {!!h.qs.length && <View style={{ marginTop: space.s }}>{h.qs.filter(q => qById[q]).map(q => <QuestionRow key={q} q={qById[q]} showGroup />)}</View>}
        {!!h.see?.length && (
          <Row style={{ marginTop: space.s }}>
            <Txt v="muted" style={{ fontSize: 13 }}>{t.hardSee}:</Txt>
            {h.see.filter(x => hardById[x]).map(x => <Chip key={x} label={hardById[x].ref[lang]} onPress={() => router.setParams({ id: x })} />)}
          </Row>
        )}
      </>}
    </View>
  );
}

export function HardTexts() {
  const { t, lang } = usePrefs();
  const p = useLocalSearchParams<{ topic?: string; id?: string }>();
  const one = p.id ? hardById[p.id] : undefined;
  if (one) {
    return (
      <Screen title={t.hardTitle} narrow>
        <Link href={{ pathname: '/hard', params: { topic: one.topic } }}><Txt v="link" style={{ fontSize: 15 }}>← {t.hardBack}</Txt></Link>
        <View style={{ marginTop: space.m }}><HardCard h={one} full /></View>
      </Screen>
    );
  }
  const topics = qa.hardTopics.filter(x => !p.topic || x.id === p.topic);
  return (
    <Screen title={t.hardTitle}>
      <Prose><Txt v="small">{t.hardLede}</Txt></Prose>
      <View style={{ marginTop: space.m }}>
        <ChipBar>
          <Chip label={t.hardAll} on={!p.topic} onPress={() => router.setParams({ topic: undefined })} />
          {qa.hardTopics.map(x => <Chip key={x.id} label={x[lang]} on={p.topic === x.id} onPress={() => router.setParams({ topic: p.topic === x.id ? undefined : x.id })} />)}
        </ChipBar>
      </View>
      {topics.map(x => (
        <Section key={x.id} title={x[lang]}>
          <Grid min={400} gap={space.m}>{qa.hard.filter(h => h.topic === x.id).map(h => <HardCard key={h.id} h={h} full />)}</Grid>
        </Section>
      ))}
    </Screen>
  );
}
