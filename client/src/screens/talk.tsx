import * as Haptics from 'expo-haptics';
import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { Platform, Pressable, View } from 'react-native';

import { Bullets, Card, Chip, Md, Row, Txt } from '@/components/ui';
import { groupById, order, plain, quote, type FlowNode, type Question } from '@/content';
import { usePrefs } from '@/i18n';
import { radius, space, useColors } from '@/theme';

type Kind = 'ask' | 'tell' | 'stop';
const hash = (s: string) => [...s].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
const advice = /\?|^(Pregunta|Ask|Pide|Escucha|Listen|Distingue|Distinguish|Concede|Grant|No |Don)/;
const claims = (q: Question, l: 'es' | 'en') => q[l].answers.flatMap(a => plain(a[1]).split(/(?<=[.!?])\s/)).filter(x => !advice.test(x));
const buzz = (ok: boolean) => Platform.OS !== 'web' && Haptics.notificationAsync(ok ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Warning);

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

export function Talk({ start }: { start: Question }) {
  const { t, lang } = usePrefs(), c = useColors();
  const [q, setQ] = useState(start), [pos, setPos] = useState(0), [tried, setTried] = useState<Kind[]>([]), [good, setGood] = useState(0), [shown, setShown] = useState<number[]>([]);
  const d = q[lang];
  const script = useMemo<FlowNode[]>(() => (d.flow[0][0] === 'them' ? d.flow : [['them', d.q], ...d.flow]), [d]);
  const next = script.findIndex((n, i) => i >= pos && n[0] === 'you'), end = next < 0, upto = end ? script.length : next;
  const yous = script.slice(0, upto).filter(n => n[0] === 'you').length;
  const options = useMemo(() => {
    if (end) return [];
    const you = script[next][1] as string, tells = claims(q, lang);
    const o: [Kind, string][] = [['ask', you], ['tell', tells[yous % tells.length]], ['stop', t.stoppers[hash(q.id + yous) % t.stoppers.length]]];
    return o.map(x => [hash(q.id + x[0] + yous), x] as const).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  }, [end, next, script, q, lang, yous, t.stoppers]);
  const choose = (k: Kind) => {
    buzz(k === 'ask');
    if (k === 'ask') { if (!tried.length) setGood(good + 1); setPos(next + 1); setTried([]); } else if (!tried.includes(k)) setTried([...tried, k]);
  };
  const restart = () => {
    const pool = order.filter(o => o.id !== q.id);
    setQ(pool[Math.floor(Math.random() * pool.length)]); setPos(0); setTried([]); setGood(0); setShown([]);
  };
  const total = script.filter(n => n[0] === 'you').length;

  return (
    <Card>
      <Txt v="label">{groupById[q.g][lang]}</Txt>
      <View style={{ gap: space.m, marginTop: space.s }}>
        {script.slice(0, upto).map((n, i) =>
          n[0] === 'them' ? <Bubble key={i} who={t.skeptic}>{quote(n[1], lang)}</Bubble>
          : n[0] === 'you' ? <Bubble key={i} who={t.you} mine>{n[1]}</Bubble>
          : n[0] === 'fork' ? <View key={i}><Txt v="label">{t.twoRoads}</Txt><Bullets items={n[1]} /></View>
          : <View key={i} style={{ borderLeftWidth: 3, borderLeftColor: c.hi, paddingLeft: space.m }}><Txt v="label">{t.landsOn}</Txt><Md>{n[1]}</Md></View>)}
      </View>

      {!end && <View style={{ gap: space.s, marginTop: space.l }}>
        <Txt v="label">{t.yourMove}</Txt>
        {options.map(([k, text]) => {
          const off = tried.includes(k);
          return (
            <Pressable key={k} disabled={off} onPress={() => choose(k)} accessibilityRole="button" accessibilityState={{ disabled: off }}
              style={({ pressed }) => ({ borderWidth: 1, borderColor: off ? c.bad : c.rule, borderRadius: radius.m, padding: space.m, opacity: off ? 0.6 : pressed ? 0.7 : 1, backgroundColor: c.paper })}>
              <Md>{text}</Md>
              {off && <Txt v="small" style={{ color: c.bad, marginTop: space.xs }}>{t.fb[k]}</Txt>}
            </Pressable>
          );
        })}
      </View>}

      {end && <View style={{ gap: space.m, marginTop: space.l }}>
        <Txt v="h3" style={{ color: good === total ? c.ok : c.ink }}>{good}/{total} {t.firstTry}</Txt>
        {d.comebacks?.length ? <View style={{ gap: space.s }}>
          <Txt v="label">{t.ifPresses}</Txt>
          {d.comebacks.map(([them, reply], i) => <View key={i} style={{ gap: space.s }}>
            <Bubble who={t.skeptic}>{quote(them, lang)}</Bubble>
            {shown.includes(i) ? <Bubble who={t.you} mine>{reply}</Bubble> : <Chip label={t.showReply} onPress={() => setShown([...shown, i])} />}
          </View>)}
        </View> : null}
      </View>}

      <Row style={{ marginTop: space.l }}>
        <Chip label={t.another} on={end} onPress={restart} />
        <Link href={`/q/${q.id}`}><Txt v="link">{t.openFull}</Txt></Link>
      </Row>
    </Card>
  );
}
