import { Link, router, useLocalSearchParams } from 'expo-router';
import { Pressable, View } from 'react-native';

import { QList, QuestionRow } from '@/components/question-row';
import { Mark } from '@/components/mark';
import { Card, Chip, Grid, Md, Prose, Row, Screen, Section, Tag, Txt } from '@/components/ui';
import { ItemRow } from '@/components/item-row';
import { TermCard } from '@/components/term-card';
import { hardOfTrad, allItems, place, termsOfTrad, tr, tradTree, cellOf, childrenOf, councilById, byYear, eraOf, ERAS, order, qa, qById, tradById, yearFmt, type Council, type Tradition } from '@/content';
import { usePrefs } from '@/i18n';
import { font, radius, space, useColors } from '@/theme';

function TradRow({ t, depth = 0 }: { t: Tradition; depth?: number }) {
  const { t: s, lang } = usePrefs();
  return (
    <>
      <Card href={`/tradition/${t.id}`} style={{ marginLeft: depth * space.l }}>
        <Row style={{ flexWrap: 'nowrap', gap: space.m }}>
          <Mark id={t.sym} size={36} />
          <View style={{ flex: 1 }}>
            <Txt v="h3">{t[lang].name}</Txt>
            <Txt v="muted" style={{ fontSize: 13 }}>{s.kinds[t.kind]} · {s.origin}: {tr(t.origin, lang)}</Txt>
          </View>
        </Row>
      </Card>
      {childrenOf(t.id).map(c => <TradRow key={c.id} t={c} depth={depth + 1} />)}
    </>
  );
}

function CouncilRow({ c }: { c: Council }) {
  const { lang } = usePrefs(), col = useColors();
  return (
    <Link href={`/council/${c.id}`} asChild>
      <Pressable accessibilityRole="link" style={{ flexDirection: 'row', gap: space.m, paddingVertical: space.s }}>
        <Txt style={{ width: 116, fontFamily: font.display, fontSize: 14, color: col.muted }}>{yearFmt(c.year, c.end, lang)}</Txt>
        <View style={{ flex: 1, borderLeftWidth: 2, borderLeftColor: col.hi, paddingLeft: space.m }}>
          <Txt v="h3">{c[lang].name}</Txt>
          <Txt v="muted" style={{ fontSize: 13 }}>{tradById[c.trad][lang].name} · {place(c.place, lang)}</Txt>
        </View>
      </Pressable>
    </Link>
  );
}

import { Seo } from '@/components/seo';
export function Beliefs() {
  const { t } = usePrefs();
  return (
    <Screen title={t.tabs.beliefs}>
      <Seo title={t.tabs.beliefs} description={t.beliefsLede} path="/beliefs" />
      <Txt v="small">{t.beliefsLede}</Txt>
      <Card href="/compare" accent style={{ marginTop: space.l }}>
        <Txt v="h3" style={{ color: '#ffd84d' }}>{t.compare}</Txt>
        <Txt v="small" style={{ color: '#e8eef6' }}>{t.compareLede}</Txt>
      </Card>
      <Section><Grid min={340} gap={space.l} fill={false}>{childrenOf(undefined).map(x => <View key={x.id} style={{ gap: space.s }}><TradRow t={x} /></View>)}</Grid></Section>
      <Section title={t.councilsTitle}>
        <Txt v="small">{t.councilsLede}</Txt>
        {ERAS.map((_, i) => {
          const list = byYear(qa.councils).filter(c => eraOf(c.year) === i);
          return !!list.length && (
            <View key={i} style={{ marginTop: space.l }}>
              <Txt v="label">{t.eras[i]}</Txt>
              <Grid min={420} gap={space.s} fill={false}>{list.map(c => <CouncilRow key={c.id} c={c} />)}</Grid>
            </View>
          );
        })}
      </Section>
    </Screen>
  );
}

export function TraditionScreen({ id }: { id: string }) {
  const { t, lang } = usePrefs(), c = useColors(), x = tradById[id];
  if (!x) return <Screen><Txt v="h2">{t.notFound}</Txt></Screen>;
  const councils = qa.councils.filter(k => k.accepted.includes(id) || k.trad === id || (x.parent && k.trad === x.parent && k.accepted.includes(id)));
  const groupQs = x.g ? order.filter(q => q.g === x.g) : [];
  return (
    <Screen title={x[lang].name} h1={false}>
      <Seo title={x[lang].name} description={x[lang].sum} path={`/tradition/${id}`} />
      <Row style={{ flexWrap: 'nowrap', gap: space.l }}>
        <Mark id={x.sym} size={56} />
        <View style={{ flex: 1 }}>
          <Txt v="h1">{x[lang].name}</Txt>
          <Txt v="muted" style={{ fontSize: 14 }}>{t.kinds[x.kind]} · {t.origin}: {tr(x.origin, lang)}{x.parent ? ` · ${tradById[x.parent][lang].name}` : ''}</Txt>
        </View>
      </Row>
      {x.symNote && <Txt v="muted" style={{ fontSize: 13, marginTop: space.s }}>{x.symNote[lang]}</Txt>}
      <Prose><Md style={{ marginTop: space.m }}>{x[lang].sum}</Md></Prose>
      {!!childrenOf(id).length && <Row style={{ marginTop: space.m }}>{childrenOf(id).map(ch => <Chip key={ch.id} label={ch[lang].name} href={`/tradition/${ch.id}`} />)}</Row>}

      <Section title={t.teachH}>
        <Grid min={380} gap={space.l} fill={false}>{qa.axes.map(a => {
          const { cell, from } = cellOf(x, a.id);
          if (!cell) return null;
          return (
            <View key={a.id} style={{ borderTopWidth: 1, borderTopColor: c.rule, paddingTop: space.s, gap: 2 }}>
              <Row><Txt v="label">{a[lang]}</Txt><Tag label={lang === 'es' ? cell[1] : cell[0]} /></Row>
              <Md>{lang === 'es' ? cell[3] : cell[2]}</Md>
              {!!cell[4] && <Txt v="muted" style={{ fontSize: 13 }}>{t.source}: {tr(cell[4], lang)}</Txt>}
              {from && <Txt v="muted" style={{ fontSize: 13 }}>{t.sharedWith(from[lang].name)}</Txt>}
            </View>
          );
        })}</Grid>
      </Section>

      {!!x.push?.length && (
        <Section title={t.pushH}>
          <View style={{ borderLeftWidth: 4, borderLeftColor: c.hi, paddingLeft: space.m, gap: space.m, maxWidth: 900 }}>
            <Txt v="italic" style={{ fontSize: 14 }}>{t.pushNote}</Txt>
            {x.push.map((p, i) => (
              <View key={i} style={{ gap: 2 }}>
                <Md>{p[lang]}</Md>
                {p.qs.map(q => <Link key={q} href={`/q/${q}`}><Md v="link" style={{ fontSize: 15 }}>{`→ ${qById[q][lang].q}`}</Md></Link>)}
              </View>
            ))}
          </View>
        </Section>
      )}

      {(() => { const own = allItems(lang).filter(it => it.kind === 'source' && it.topics.includes(id) && qa.resources.find(r => r.id === it.id)?.own); return own.length ? <Section title={t.ownWords}>{own.map(it => <ItemRow key={it.id} it={it} />)}</Section> : null; })()}
      {!!hardOfTrad(id).length && <Section title={t.hardTitle}><Card href="/hard"><Txt v="h3">{t.hardTitle} · {hardOfTrad(id).length}</Txt><Txt v="small" numberOfLines={2}>{t.hardLede}</Txt></Card></Section>}
      {!!termsOfTrad(id).length && <Section title={t.terms}>{termsOfTrad(id).map(g => <TermCard key={g.id} g={g} />)}</Section>}
      {!!councils.length && <Section title={t.councilsTitle}>{byYear(councils).map(k => <CouncilRow key={k.id} c={k} />)}</Section>}
      {!!groupQs.length && <Section title={t.groupQs}><QList qs={groupQs} /></Section>}
    </Screen>
  );
}

export function CouncilScreen({ id }: { id: string }) {
  const { t, lang } = usePrefs(), c = councilById[id];
  if (!c) return <Screen><Txt v="h2">{t.notFound}</Txt></Screen>;
  const d = c[lang];
  return (
    <Screen title={d.name} narrow>
      <Seo title={d.name} description={d.sum} path={`/council/${id}`} />
      <Txt v="muted">{yearFmt(c.year, c.end, lang)} · {place(c.place, lang)} · {tradById[c.trad][lang].name}</Txt>
      <Md style={{ marginTop: space.m }}>{d.sum}</Md>
      <Section title={t.decided}>{d.decided.map((x, i) => <Md key={i}>{`• ${x}`}</Md>)}</Section>
      <Section title={t.tension}>{d.tension.map((x, i) => <Md key={i}>{`• ${x}`}</Md>)}</Section>
      <Section title={t.acceptedBy}>
        {c.accepted.length ? <Row>{c.accepted.map(a => <Chip key={a} label={tradById[a][lang].name} href={`/tradition/${a}`} />)}</Row> : <Txt v="muted">{t.noneAccept}</Txt>}
      </Section>
      <Txt v="muted" style={{ fontSize: 13, marginTop: space.l }}>{t.source}: {tr(c.src, lang)}</Txt>
      {!!c.qs.length && <Section title={t.related}>{c.qs.map(q => <QuestionRow key={q} q={qById[q]} showGroup />)}</Section>}
    </Screen>
  );
}

const MAX = 3;
export function Compare() {
  const { t, lang } = usePrefs(), c = useColors();
  const p = useLocalSearchParams<{ ids?: string }>();
  const ids = (p.ids ?? 'catholic,protestant,islam').split(',').filter(i => tradById[i]).slice(0, MAX);
  const toggle = (id: string) => {
    const next = ids.includes(id) ? ids.filter(i => i !== id) : [...ids, id].slice(-MAX);
    router.setParams({ ids: next.join(',') });
  };
  const sel = ids.map(i => tradById[i]);
  return (
    <Screen title={t.compare}>
      <Txt v="small">{t.compareLede}</Txt>
      <Row style={{ marginTop: space.m }}>{tradTree.map(x => <Chip key={x.id} label={x[lang].name} on={ids.includes(x.id)} onPress={() => toggle(x.id)} />)}</Row>
      {sel.length > 0 && qa.axes.map(a => {
        const cells = sel.map(x => cellOf(x, a.id).cell);
        const tags = cells.map(k => k?.[0] ?? '');
        const same = sel.length > 1 && tags.every(x => x && x === tags[0]);
        const shared = (tag: string) => tags.filter(x => x === tag).length > 1;
        return (
          <Section key={a.id} title={`${a[lang]} · ${sel.length > 1 ? (same ? t.same : t.differs) : ''}`}>
            <View style={{ flexDirection: 'row', gap: space.s, flexWrap: 'wrap' }}>
              {sel.map((x, i) => {
                const k = cells[i], quiet = same || (!!k && shared(k[0]));
                return (
                  <View key={x.id} style={{ flexGrow: 1, flexBasis: 200, padding: space.m, borderRadius: radius.m, borderWidth: quiet ? 1 : 2, borderColor: quiet ? c.rule : c.prussian, backgroundColor: quiet ? 'transparent' : c.paper2, gap: 2 }}>
                    <Txt v="label">{x[lang].name}</Txt>
                    <Txt v="h3" style={{ color: quiet ? c.ink2 : c.head }}>{k ? (lang === 'es' ? k[1] : k[0]) : t.notStated}</Txt>
                    {k && <Txt v="small">{lang === 'es' ? k[3] : k[2]}</Txt>}
                  </View>
                );
              })}
            </View>
          </Section>
        );
      })}
    </Screen>
  );
}
