import { Link, Stack } from 'expo-router';
import { View } from 'react-native';

import Graph from '@/components/graph';
import { QList, QuestionRow } from '@/components/question-row';
import { Card, Grid, Md, Prose, Screen, Section, Txt } from '@/components/ui';
import {
  answersOf, argById, argSpec, bookAuthor, bookById, locFmt, order, pathById, personById, personName, qa, qById, quote, thinkerById,
} from '@/content';
import { usePrefs } from '@/i18n';
import { space } from '@/theme';

const Missing = () => { const { t } = usePrefs(); return <Screen><Txt v="h2">{t.notFound}</Txt><Link href="/"><Txt v="link">{t.backHome}</Txt></Link></Screen>; };
const Qs = ({ ids }: { ids?: string[] }) => <QList qs={(ids ?? []).filter(i => qById[i]).map(i => qById[i])} showGroup />;

import { Seo } from '@/components/seo';
export function ArgScreen({ id }: { id: string }) {
  const { t, lang } = usePrefs(), a = argById[id];
  if (!a) return <Missing />;
  return (
    <Screen>
      <Stack.Screen options={{ title: t.argsH }} />
      <Seo title={a[lang].name} description={a[lang].sum} path={`/arg/${id}`} />
      <Txt v="h1">{a[lang].name}</Txt>
      <Txt v="small" style={{ marginTop: space.s }}>{a[lang].sum}</Txt>
      <Link href={`/thinker/${a.thinker}`}><Txt v="link">{personName(a.thinker, lang)}</Txt></Link>
      <Section title={t.mapsBy}>
        <Graph spec={argSpec(a, lang, t.kind, t.edge)} labels={t.g} dom={{ matchContents: true, scrollEnabled: false }} />
      </Section>
      {!!a.qs?.length && <Section title={t.related}><Qs ids={a.qs} /></Section>}
    </Screen>
  );
}

export function ThinkerScreen({ id }: { id: string }) {
  const { t, lang } = usePrefs(), x = thinkerById[id] ?? personById[id];
  if (!x) return <Missing />;
  const books = qa.books.filter(b => b.by === id);
  const answered = order.filter(q => answersOf(q, lang).some(a => a.by === id));
  return (
    <Screen>
      <Stack.Screen options={{ title: personName(id, lang) }} />
      <Seo title={personName(id, lang)} description={x[lang].role} path={`/thinker/${id}`} />
      <Txt v="h1">{personName(id, lang)}</Txt>
      <Txt v="muted">{[x.years, x[lang].role].filter(Boolean).join(' · ')}</Txt>
      <Prose>
      {x[lang].idea && <Md style={{ marginTop: space.m }}>{x[lang].idea}</Md>}
      {x[lang].use && <Section title={t.useIt}><Md>{x[lang].use}</Md></Section>}
      {x[lang].note && <Section title={t.note}><Md v="small">{x[lang].note}</Md></Section>}
      {x.quote && <Section><Txt v="italic">{quote(x.quote[lang], lang)}</Txt><Txt v="muted" style={{ fontSize: 13 }}>{x.quote.src}</Txt></Section>}
      </Prose>
      {!!x.args?.length && <Section title={t.argsH}><Grid min={300} gap={space.s}>{x.args.map(a => <Card key={a} href={`/arg/${a}`}><Txt v="h3">{argById[a][lang].name}</Txt></Card>)}</Grid></Section>}
      {!!books.length && <Section title={t.books}>{books.map(b => <Link key={b.id} href={`/book/${b.id}`}><Txt v="italic">{b[lang]}{b.year ? ` (${b.year})` : ''}</Txt></Link>)}</Section>}
      {!!answered.length && <Section title={t.answersN(answered.length)}><QList qs={answered} showGroup /></Section>}
      {!!x.qs?.length && <Section title={t.related}><Qs ids={x.qs} /></Section>}
    </Screen>
  );
}

export function BookScreen({ id }: { id: string }) {
  const { t, lang } = usePrefs(), b = bookById[id];
  if (!b) return <Missing />;
  const uses = order.flatMap(q => [
    ...(q.read ?? []).filter(r => r[0] === id).map(r => ({ q, loc: r[1], note: lang === 'es' ? r[3] : r[2] })),
    ...(q.voices ?? []).filter(v => v.book === id).map(v => ({ q, loc: v.loc, note: undefined })),
  ]);
  return (
    <Screen>
      <Stack.Screen options={{ title: t.booksTitle }} />
      <Txt v="h1" style={{ fontStyle: 'italic' }}>{b[lang]}</Txt>
      {b.by ? <Link href={`/thinker/${b.by}`}><Txt v="link">{bookAuthor(id, lang)}</Txt></Link> : <Txt v="muted">{bookAuthor(id, lang)}</Txt>}
      {b.year && <Txt v="muted">{b.year}</Txt>}
      <Section title={t.passages}>
        <Grid min={340} gap={space.s}>{uses.map(({ q, loc, note }, i) => (
          <Card key={i} href={`/q/${q.id}`}>
            <Md v="h3">{q[lang].q}</Md>
            {locFmt(loc, lang) ? <Txt v="muted" style={{ fontSize: 14 }}>{locFmt(loc, lang)}</Txt> : null}
            {note && <Txt v="small">{note}</Txt>}
          </Card>
        ))}</Grid>
      </Section>
    </Screen>
  );
}

export function PathScreen({ id }: { id: string }) {
  const { t, lang } = usePrefs(), p = pathById[id];
  if (!p) return <Missing />;
  return (
    <Screen>
      <Stack.Screen options={{ title: t.pathsTitle }} />
      <Seo title={p[lang].name} description={p[lang].sum} path={`/path/${id}`} />
      <Txt v="h1">{p[lang].name}</Txt>
      <Txt v="small" style={{ marginTop: space.s }}>{p[lang].sum}</Txt>
      <Section>
        <Grid min={340} gap={space.s}>{p.steps.map(([qid, en, es], i) => (
          <Card key={qid} href={{ pathname: '/q/[id]', params: { id: qid, path: p.id } }}>
            <Txt v="label">{t.step} {i + 1}</Txt>
            <Md v="h3">{qById[qid][lang].q}</Md>
            {(lang === 'es' ? es : en) && <Txt v="small">{t.talk}: {lang === 'es' ? es : en}</Txt>}
          </Card>
        ))}</Grid>
      </Section>
    </Screen>
  );
}

export function WitnessesScreen() {
  const { t, lang } = usePrefs();
  return (
    <Screen title={t.witnessesTitle}>
      <Txt v="small">{t.witnessesLede}</Txt>
      <Grid min={440} gap={space.xl} rowGap={0} fill={false}>{qa.witnesses.map(w => (
        <Section key={w.id} title={w.who}>
          <Txt v="muted" style={{ fontSize: 14 }}>{w[lang].role}</Txt>
          <Md v={w.exact ? 'italic' : 'body'}>{w.exact ? quote(w[lang].text, lang) : w[lang].text}</Md>
          <Txt v="small">{t.why}: {w[lang].point}</Txt>
          <Txt v="muted" style={{ fontSize: 13 }}>{t.source}: {w.src} · {w.exact ? t.exact : t.paraphrase}</Txt>
          <View>{w.qs.filter(i => qById[i]).map(i => <QuestionRow key={i} q={qById[i]} />)}</View>
        </Section>
      ))}</Grid>
    </Screen>
  );
}

