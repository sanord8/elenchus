import * as Haptics from 'expo-haptics';
import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { Platform, Pressable, View } from 'react-native';

import { Bullets, Card, Chip, ChipBar, Heat, Md, Row, Split, Txt } from '@/components/ui';
import { groupById, order, plain, qa, qById, quote, type FlowNode, type Question } from '@/content';
import { usePrefs } from '@/i18n';
import { useSaved } from '@/state/saved';
import { radius, readable, space, useColors } from '@/theme';

type Kind = 'ask' | 'tell' | 'stop';
type PressKind = 'right' | 'off' | 'stop';
/* String hash with a final mix, so seeds that differ by one character still scatter. */
const hash = (s: string) => {
  let h = [...s].reduce((x, ch) => (Math.imul(x, 31) + ch.charCodeAt(0)) >>> 0, 7);
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b); h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
  return (h ^ (h >>> 16)) >>> 0;
};
const mix = <T,>(seed: string, xs: T[]) => xs.map((x, i) => [hash(seed + i), x] as const).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const advice = /\?|^(Pregunta|Ask|Pide|Escucha|Listen|Distingue|Distinguish|Concede|Grant|No |Don)/;
const claims = (q: Question, l: 'es' | 'en') => q[l].answers.flatMap(a => plain(a[1]).split(/(?<=[.!?])\s/)).filter(x => !advice.test(x));
const buzz = (ok: boolean) => Platform.OS !== 'web' && Haptics.notificationAsync(ok ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Warning);

/* A reply that is good, but to another objection: from the same group when possible, so it sounds plausible. */
function offTopic(q: Question, i: number, l: 'es' | 'en') {
  const near = order.filter(o => o.id !== q.id && o[l].comebacks?.length);
  const same = near.filter(o => o.g === q.g), pool = same.length ? same : near;
  const o = pool[hash(q.id + i) % pool.length], cb = o[l].comebacks!;
  return cb[hash(o.id + i) % cb.length][1];
}

function Bubble({ who, children, mine }: { who: string; children: string; mine?: boolean }) {
  const c = useColors();
  return (
    <View style={{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '88%', gap: 2 }}>
      <Txt v="label" style={{ alignSelf: mine ? 'flex-end' : 'flex-start' }}>{who}</Txt>
      <View style={{ backgroundColor: mine ? c.prussian : c.paper3, borderRadius: radius.m, paddingHorizontal: space.m, paddingVertical: space.s }}>
        <Md style={{ color: mine ? c.prussianInk : c.ink }}>{children}</Md>
      </View>
    </View>
  );
}

function Option({ text, off, note, onPress }: { text: string; off: boolean; note?: string; onPress: () => void }) {
  const c = useColors();
  return (
    <Pressable disabled={off} onPress={onPress} accessibilityRole="button" accessibilityState={{ disabled: off }}
      style={({ pressed }) => ({ borderWidth: 1, borderColor: off ? c.bad : c.rule, borderRadius: radius.m, padding: space.m, opacity: off ? 0.6 : pressed ? 0.7 : 1, backgroundColor: c.paper })}>
      <Md>{text}</Md>
      {off && note && <Txt v="small" style={{ color: c.bad, marginTop: space.xs }}>{note}</Txt>}
    </Pressable>
  );
}

export type Step = { i: number; n: number; prompt?: string; name: string };

/* One conversation: the flow (ask before you tell), then a pushback round on the comebacks. */
export function Talk({ q, step, onDone, onNext, nextLabel }: { q: Question; step?: Step; onDone: (good: number, total: number) => void; onNext: () => void; nextLabel: string }) {
  const { t, lang } = usePrefs(), c = useColors();
  const d = q[lang], cbs = useMemo(() => d.comebacks ?? [], [d]);
  const [pos, setPos] = useState(0), [tried, setTried] = useState<string[]>([]), [good, setGood] = useState(0);
  const [press, setPress] = useState(0), [reported, setReported] = useState(false);
  const script = useMemo<FlowNode[]>(() => (d.flow[0][0] === 'them' ? d.flow : [['them', d.q], ...d.flow]), [d]);
  const next = script.findIndex((n, i) => i >= pos && n[0] === 'you'), flowEnd = next < 0, upto = flowEnd ? script.length : next;
  const yous = script.slice(0, upto).filter(n => n[0] === 'you').length, total = script.filter(n => n[0] === 'you').length + cbs.length;
  const done = flowEnd && press >= cbs.length;

  const options = useMemo(() => {
    if (flowEnd) return [];
    const tells = claims(q, lang);
    return mix(q.id + yous, [['ask', script[next][1] as string], ['tell', tells[yous % tells.length]], ['stop', t.stoppers[hash(q.id + yous) % t.stoppers.length]]] as [Kind, string][]);
  }, [flowEnd, next, script, q, lang, yous, t.stoppers]);
  const pressOptions = useMemo(() => {
    if (!flowEnd || press >= cbs.length) return [];
    return mix(q.id + 'p' + press, [['right', cbs[press][1]], ['off', offTopic(q, press, lang)], ['stop', t.stoppers[hash(q.id + 'p' + press) % t.stoppers.length]]] as [PressKind, string][]);
  }, [flowEnd, press, cbs, q, lang, t.stoppers]);

  const finish = (g: number) => { if (!reported) { setReported(true); onDone(g, total); } };
  const choose = (k: Kind) => {
    buzz(k === 'ask');
    if (k !== 'ask') { if (!tried.includes(k)) setTried([...tried, k]); return; }
    const g = good + (tried.length ? 0 : 1);
    setGood(g); setPos(next + 1); setTried([]);
    if (script.findIndex((n, i) => i > next && n[0] === 'you') < 0 && !cbs.length) finish(g);
  };
  const choosePress = (k: PressKind) => {
    buzz(k === 'right');
    if (k !== 'right') { if (!tried.includes(k)) setTried([...tried, k]); return; }
    const g = good + (tried.length ? 0 : 1);
    setGood(g); setPress(press + 1); setTried([]);
    if (press + 1 >= cbs.length) finish(g);
  };

  return (
    <Card>
      <Row>
        <Txt v="label">{step ? `${step.name} · ${t.stepOf(step.i, step.n)}` : groupById[q.g][lang]}</Txt>
        <Heat h={q.heat} />
      </Row>
      <View style={{ gap: space.m, marginTop: space.s }}>
        {script.slice(0, upto).map((n, i) =>
          n[0] === 'them' ? <Bubble key={i} who={t.skeptic}>{quote(n[1], lang)}</Bubble>
          : n[0] === 'you' ? <Bubble key={i} who={t.you} mine>{n[1]}</Bubble>
          : n[0] === 'fork' ? <View key={i}><Txt v="label">{t.twoRoads}</Txt><Bullets items={n[1]} /></View>
          : <View key={i} style={{ borderLeftWidth: 3, borderLeftColor: c.hi, paddingLeft: space.m }}><Txt v="label">{t.landsOn}</Txt><Md>{n[1]}</Md></View>)}
      </View>

      {!flowEnd && <View style={{ gap: space.s, marginTop: space.l }}>
        <Txt v="label">{t.yourMove}</Txt>
        {options.map(([k, text]) => <Option key={k} text={text} off={tried.includes(k)} note={t.fb[k]} onPress={() => choose(k)} />)}
      </View>}

      {flowEnd && !!cbs.length && <View style={{ gap: space.m, marginTop: space.l }}>
        <Txt v="h3" style={{ color: c.pink }}>{t.pressTitle}</Txt>
        {cbs.slice(0, Math.min(press + 1, cbs.length)).map(([them, reply], i) => <View key={i} style={{ gap: space.s }}>
          <Bubble who={t.skeptic}>{quote(them, lang)}</Bubble>
          {i < press && <Bubble who={t.you} mine>{reply}</Bubble>}
        </View>)}
        {!done && <View style={{ gap: space.s }}>
          <Txt v="label">{t.pressAsk}</Txt>
          {pressOptions.map(([k, text]) => <Option key={k} text={text} off={tried.includes(k)} note={k === 'off' ? t.fbOff : t.fb.stop} onPress={() => choosePress(k)} />)}
        </View>}
      </View>}

      {done && <View style={{ gap: space.m, marginTop: space.l }}>
        <Txt v="h3" style={{ color: good === total ? c.ok : c.ink }}>{good}/{total} {t.firstTry}</Txt>
        {step?.prompt && <View style={{ borderLeftWidth: 3, borderLeftColor: c.hi, paddingLeft: space.m }}><Txt v="label">{t.discuss}</Txt><Md>{step.prompt}</Md></View>}
      </View>}

      <Row style={{ marginTop: space.l }}>
        <Chip label={nextLabel} on={done} onPress={onNext} />
        <Link href={`/q/${q.id}`}><Txt v="link">{t.openFull}</Txt></Link>
      </Row>
    </Card>
  );
}

type Set = { kind: 'all' | 'saved' | 'group' | 'heat' | 'path'; id?: string };
const same = (a: Set, b: Set) => a.kind === b.kind && a.id === b.id;

/* Pick what to rehearse: everything, saved, a group, a temperature, or a reading path in order. */
export function Rehearse({ start }: { start?: Question }) {
  const { t, lang } = usePrefs(), { saved } = useSaved();
  const [set, setSet] = useState<Set>({ kind: 'all' });
  const [cur, setCur] = useState<string | undefined>(start?.id), [seen, setSeen] = useState<string[]>(start ? [start.id] : []);
  const [score, setScore] = useState({ n: 0, good: 0, total: 0 });
  const path = set.kind === 'path' ? qa.paths.find(p => p.id === set.id) : undefined;
  const pool = useMemo(() =>
    set.kind === 'path' ? (path?.steps.map(s => qById[s[0]]).filter(Boolean) ?? [])
    : set.kind === 'saved' ? order.filter(q => saved.q.includes(q.id))
    : set.kind === 'group' ? order.filter(q => q.g === set.id)
    : set.kind === 'heat' ? order.filter(q => String(q.heat) === set.id)
    : order, [set, path, saved.q]);

  const draw = (from: Question[], skip: string[]) => {
    const left = from.filter(q => !skip.includes(q.id));
    return set.kind === 'path' ? left[0] : left[Math.floor(Math.random() * left.length)];
  };
  const choose = (s: Set) => {
    if (same(s, set)) return;
    const list = s.kind === 'path' ? (qa.paths.find(p => p.id === s.id)?.steps.map(x => qById[x[0]]).filter(Boolean) ?? [])
      : s.kind === 'saved' ? order.filter(q => saved.q.includes(q.id))
      : s.kind === 'group' ? order.filter(q => q.g === s.id)
      : s.kind === 'heat' ? order.filter(q => String(q.heat) === s.id) : order;
    const first = s.kind === 'path' ? list[0] : list[Math.floor(Math.random() * list.length)];
    setSet(s); setCur(first?.id); setSeen(first ? [first.id] : []);
  };
  const advance = () => {
    const n = draw(pool, seen);
    setCur(n?.id); if (n) setSeen([...seen, n.id]);
  };
  const restart = () => { const f = draw(pool, []); setCur(f?.id); setSeen(f ? [f.id] : []); };

  const q = cur ? qById[cur] : undefined;
  const idx = path && q ? path.steps.findIndex(s => s[0] === q.id) : -1;
  const step = path && idx >= 0 ? { i: idx + 1, n: path.steps.length, name: path[lang].name, prompt: lang === 'es' ? path.steps[idx][2] : path.steps[idx][1] } : undefined;
  const last = pool.every(x => seen.includes(x.id));

  const pickers = (
      <View style={{ gap: space.s }}>
        <Txt v="label">{t.rehearseSet}</Txt>
        <ChipBar limit={12}>
          <Chip label={t.setAll} on={set.kind === 'all'} onPress={() => choose({ kind: 'all' })} />
          {!!saved.q.length && <Chip label={`${t.setSaved} (${saved.q.length})`} on={set.kind === 'saved'} onPress={() => choose({ kind: 'saved' })} />}
          {[1, 2, 3].map(h => <Chip key={h} label={t.heat[h]} on={same(set, { kind: 'heat', id: String(h) })} onPress={() => choose({ kind: 'heat', id: String(h) })} />)}
          {qa.groups.filter(g => order.some(q => q.g === g.id)).map(g => <Chip key={g.id} label={g[lang]} on={same(set, { kind: 'group', id: g.id })} onPress={() => choose({ kind: 'group', id: g.id })} />)}
        </ChipBar>
        <Txt v="label" style={{ marginTop: space.s }}>{t.rehearsePaths}</Txt>
        <ChipBar limit={8}>
          {qa.paths.map(p => <Chip key={p.id} label={p[lang].name} on={same(set, { kind: 'path', id: p.id })} onPress={() => choose({ kind: 'path', id: p.id })} />)}
        </ChipBar>
        {!!score.n && <Txt v="muted" style={{ marginTop: space.m }}>{t.session(score.n, score.good, score.total)}</Txt>}
      </View>
  );
  return <Split asideFirst asideWidth={340} aside={<View style={{ marginBottom: space.l }}>{pickers}</View>} main={
    <View style={{ gap: space.m, maxWidth: readable }}>
      {path && <Txt v="small">{path[lang].sum}</Txt>}
      {q ? <Talk key={set.kind + (set.id ?? '') + q.id + seen.length} q={q} step={step}
          onDone={(g, n) => setScore(s => ({ n: s.n + 1, good: s.good + g, total: s.total + n }))}
          onNext={last ? restart : advance} nextLabel={last ? t.again : path ? t.nextStep : t.another} />
        : <Card><Txt>{t.setDone}</Txt><Row style={{ marginTop: space.m }}><Chip label={t.again} on onPress={restart} /></Row></Card>}
      {q && last && pool.length > 1 && <Txt v="muted">{t.setDone}</Txt>}
    </View>
  } />;
}
