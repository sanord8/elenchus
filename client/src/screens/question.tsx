import { Link, Stack, type Href } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';

import { Flash, useFlash } from '@/components/flash';
import { COMMUNITY } from '@/config';
import { useShareImage } from '@/components/share-image';
import { useSaved } from '@/state/saved';
import { printableQ, printDoc } from '@/utils/printable';
import { printHtml } from '@/utils/print';
import { linkTo, shareText } from '@/utils/share';
import { ExternalLink } from '@/components/external-link';
import { FlowSteps } from '@/components/flow-steps';
import { TermCard } from '@/components/term-card';
import { Bullets, Card, Chip, Grid, Heat, Md, Row, Screen, Section, Split, Tag, Txt, useWide } from '@/components/ui';
import {
  answersOf, argsOf, hardOf, termsOf, authorsOf, bookAuthor, bookById, groupById, locFmt, moveById, pathById, personName, plain, qById, quote, refUrl, seeAlso, thinkersOf, witnessesOf, type Answer,
} from '@/content';
import { usePrefs } from '@/i18n';
import { font, space, useColors } from '@/theme';

export function QuestionScreen({ id, path }: { id: string; path?: string }) {
  const { t, lang } = usePrefs(), c = useColors(), { wide } = useWide();
  const q = qById[id];
  const p = path ? pathById[path] : undefined;
  const stepIdx = p ? p.steps.findIndex(s => s[0] === id) : -1;
  const [sel, setSel] = useState(0);
  const [flash, show] = useFlash();
  const { has, toggle } = useSaved();
  const img = useShareImage({ kicker: q ? groupById[q.g][lang] : '', title: plain(q?.[lang].q ?? ''), label: t.firstQ, line: plain(q?.[lang].clarify[0] ?? ''), foot: `${t.title} · ${linkTo(`/q/${id}`).replace(/^\w+:\/\//, '')}` });
  if (!q) return <Screen><Txt v="h2">{t.notFound}</Txt><Link href="/"><Txt v="link">{t.backHome}</Txt></Link></Screen>;
  const d = q[lang], all = answersOf(q, lang), a = all[Math.min(sel, all.length - 1)];
  const cite = (x: Answer) => x.book ? `${bookById[x.book]?.[lang]}${locFmt(x.loc, lang) ? ', ' + locFmt(x.loc, lang) : ''}` : '';
  const asText = (x: Answer) => `${plain(d.q)}\n\n${x.exact ? quote(plain(x.text), lang) : plain(x.text)}\n\n— ${personName(x.by, lang)}${cite(x) ? ', ' + cite(x) : ''}`;
  const url = linkTo(`/q/${q.id}`);
  const share = async (x: Answer) => { if (await shareText(asText(x), url)) show(t.copiedLink); };
  const shareQ = async () => { if (await shareText(`${plain(d.q)}\n\n${t.firstQ}: ${plain(d.clarify[0])}`, url)) show(t.copiedLink); };
  const print = (pocket: boolean) => printHtml(printDoc(printableQ(q, lang, t, pocket, url), lang));
  const saved = has('q', q.id);
  const related = { w: witnessesOf[q.id] ?? [], th: thinkersOf[q.id] ?? [], ar: argsOf[q.id] ?? [] };

  return (
    <View style={{ flex: 1 }}>
    <Screen>
      <Stack.Screen options={{ title: groupById[q.g][lang] }} />
      <Row>
        <Txt v="label">{groupById[q.g][lang]}</Txt>
        <Heat h={q.heat} />
        <Txt v="muted" style={{ fontSize: 13 }}>{t.heat[q.heat]}</Txt>
      </Row>
      <Md v="h1" style={{ marginTop: space.s }}>{d.q}</Md>
      <Row style={{ marginTop: space.s }}>
        {q.moves.map(m => <Tag key={m} label={moveById[m][lang][0]} />)}
      </Row>
      {p && stepIdx >= 0 && (
        <Row style={{ marginTop: space.m, gap: space.m, flexWrap: 'wrap', alignItems: 'center' }}>
          <Txt v="label" style={{ textTransform: 'none' }}>{t.pathIn}: {p[lang].name} · {t.step} {stepIdx + 1} {t.ofPath} {p.steps.length}</Txt>
          {stepIdx > 0 && <Link href={{ pathname: '/q/[id]', params: { id: p.steps[stepIdx - 1][0], path: p.id } }}><Txt v="link" style={{ fontSize: 15 }}>← {t.prevStep}</Txt></Link>}
          {stepIdx < p.steps.length - 1 && <Link href={{ pathname: '/q/[id]', params: { id: p.steps[stepIdx + 1][0], path: p.id } }}><Txt v="link" style={{ fontSize: 15 }}>{t.nextStep} →</Txt></Link>}
        </Row>
      )}
      {!wide && <>
      <Row style={wide ? { gap: space.s } : { marginTop: space.m }}>
        <Chip label={saved ? `★ ${t.savedOn}` : `☆ ${t.save}`} on={saved} onPress={() => show(toggle('q', q.id) ? t.savedToast : t.unsavedToast)} />
        <Chip label={t.shareQ} onPress={shareQ} />
        <Chip label={t.shareImg} onPress={async () => { if (await img.share()) show(t.imgSaved); }} />
        <Chip label={t.print} onPress={() => print(false)} />
        <Chip label={t.pocket} onPress={() => print(true)} />
        <Chip label={t.rehearse} href={`/practice?mode=talk&q=${q.id}`} />
        {COMMUNITY && <Chip label={t.c.submit} href={`/submit?q=${q.id}` as Href} />}
      </Row>
      <Txt v="muted" style={{ marginTop: space.s, fontSize: 14 }}>{t.answeredBy}: {authorsOf(q).map(x => personName(x, lang)).join(' · ')}</Txt>

      </>}
      <Split asideWidth={340} main={<>
      <Grid min={300} gap={space.xl} rowGap={0} fill={false}>
        <Section title={t.askFirst} style={wide ? { marginTop: 0 } : undefined}><Bullets items={d.clarify} mark="?" /></Section>
        <Section title={t.assume} style={wide ? { marginTop: 0 } : undefined}><Bullets items={d.assume} /></Section>
      </Grid>
      <Section title={t.map}><FlowSteps flow={d.flow} /></Section>

      <Section title={t.answers}>
        {all.length > 1 && <Row>{all.map((x, i) => <Chip key={i} label={x.voice ? x.label : x.label} on={i === sel} onPress={() => setSel(i)} />)}</Row>}
        <Card>
          {a.voice && <Link href={`/thinker/${a.by}`}><Txt v="h3">{personName(a.by, lang)}</Txt></Link>}
          {a.ctx && <Txt v="italic" style={{ fontSize: 15 }}>{a.ctx}</Txt>}
          {a.text.split('\n\n').map((p, i) => <Md key={i} v={a.exact ? 'italic' : 'body'}>{a.exact && i === 0 ? quote(p, lang) : p}</Md>)}
          {a.book && <Link href={`/book/${a.book}`}><Txt v="muted" style={{ fontSize: 14 }}>{cite(a)} · {a.exact ? t.exact : t.paraphrase}</Txt></Link>}
          <Pressable onPress={() => share(a)} accessibilityRole="button" style={{ alignSelf: 'flex-start', marginTop: space.s }}>
            <Txt v="link" style={{ fontFamily: font.display, fontSize: 15 }}>{Platform.OS === 'web' ? t.copy : t.share}</Txt>
          </Pressable>
        </Card>
      </Section>

      {!!d.comebacks?.length && (
        <Section title={t.comebacks}>
          <Grid min={340} gap={space.s}>{d.comebacks.map(([they, you], i) => (
            <Card key={i} style={{ borderLeftWidth: 4, borderLeftColor: c.pinkLine }}>
              <Txt v="label" style={{ color: c.pink }}>{t.theySay}</Txt>
              <Md v="italic">{quote(they, lang)}</Md>
              <Txt v="label" style={{ marginTop: space.s }}>{t.youSay}</Txt>
              <Md>{you}</Md>
            </Card>
          ))}</Grid>
        </Section>
      )}

      {d.defuse && (
        <Section title={t.defuse}>
          <View style={{ borderLeftWidth: 4, borderLeftColor: c.hi, paddingLeft: space.m }}><Md>{d.defuse}</Md></View>
        </Section>
      )}

      {!!d.facts?.length && (
        <Section title={t.facts}>
          {d.facts.map(([f, src], i) => <View key={i}><Md>{f}</Md><Txt v="muted" style={{ fontSize: 14 }}>{src}</Txt></View>)}
        </Section>
      )}

      {!!q.read?.length && (
        <Section title={t.read}>
          {q.read.map(([b, loc, en, es], i) => (
            <View key={i}>
              <Text style={{ fontFamily: font.textItalic, fontSize: 16, color: c.ink }}>{bookById[b]?.[lang]}<Text style={{ fontFamily: font.text, color: c.ink2 }}>{locFmt(loc, lang) ? `, ${locFmt(loc, lang)}` : ''} · {bookAuthor(b, lang)}</Text></Text>
              {(lang === 'es' ? es : en) && <Txt v="small">{lang === 'es' ? es : en}</Txt>}
            </View>
          ))}
        </Section>
      )}



      {!!related.w.length && (
        <Section title={t.witnessesH}>
          {related.w.map(w => (
            <Card key={w.id}>
              <Txt v="h3">{w.who}</Txt>
              <Txt v="muted" style={{ fontSize: 14 }}>{w[lang].role}</Txt>
              <Md v={w.exact ? 'italic' : 'body'}>{w.exact ? quote(w[lang].text, lang) : w[lang].text}</Md>
              <Txt v="small">{t.why}: {w[lang].point}</Txt>
              <Txt v="muted" style={{ fontSize: 13 }}>{t.source}: {w.src} · {w.exact ? t.exact : t.paraphrase}</Txt>
            </Card>
          ))}
        </Section>
      )}


      </>} aside={<>
        {wide ? <Section style={{ marginTop: space.s }}>
      <Row style={wide ? { gap: space.s } : { marginTop: space.m }}>
        <Chip label={saved ? `★ ${t.savedOn}` : `☆ ${t.save}`} on={saved} onPress={() => show(toggle('q', q.id) ? t.savedToast : t.unsavedToast)} />
        <Chip label={t.shareQ} onPress={shareQ} />
        <Chip label={t.shareImg} onPress={async () => { if (await img.share()) show(t.imgSaved); }} />
        <Chip label={t.print} onPress={() => print(false)} />
        <Chip label={t.pocket} onPress={() => print(true)} />
        <Chip label={t.rehearse} href={`/practice?mode=talk&q=${q.id}`} />
        {COMMUNITY && <Chip label={t.c.submit} href={`/submit?q=${q.id}` as Href} />}
      </Row>
      <Txt v="muted" style={{ marginTop: space.s, fontSize: 14 }}>{t.answeredBy}: {authorsOf(q).map(x => personName(x, lang)).join(' · ')}</Txt>

        </Section> : null}
      {!!d.refs?.length && (
        <Section title={t.refs}>
          <Row>{[...new Set(d.refs)].map(r => <ExternalLink key={r} href={refUrl(r, lang) as any} accessibilityHint={t.openRef}><Txt v="link" style={{ fontSize: 15 }}>{r}</Txt></ExternalLink>)}</Row>
        </Section>
      )}
      {!!hardOf(q.id).length && (
        <Section title={t.hardIn}>
          {hardOf(q.id).map(h => <Link key={h.id} href={`/hard?id=${h.id}`}><Txt v="link" style={{ fontSize: 15 }}>{h.ref[lang]} · {h[lang].title}</Txt></Link>)}
        </Section>
      )}
      {!!termsOf(q.id).length && <Section title={t.terms}>{termsOf(q.id).map(g => <TermCard key={g.id} g={g} links={false} />)}</Section>}
      {!!(related.th.length || related.ar.length) && (
        <Section title={`${t.thinkersH} · ${t.argsH}`}>
          {related.ar.map(x => <Link key={x.id} href={`/arg/${x.id}`}><Txt v="link">{x[lang].name}</Txt></Link>)}
          {related.th.map(x => <Link key={x.id} href={`/thinker/${x.id}`}><Txt v="link">{personName(x.id, lang)}</Txt></Link>)}
        </Section>
      )}
      {!!seeAlso(q).length && (
        <Section title={t.seeAlso}>
          {seeAlso(q).map(o => <Link key={o} href={`/q/${o}`}><Md v="link">{qById[o][lang].q}</Md></Link>)}
        </Section>
      )}
      </>} />
    </Screen>
    {img.node}
    <Flash msg={flash} />
    </View>
  );
}
