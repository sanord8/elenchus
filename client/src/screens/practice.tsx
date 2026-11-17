import * as Haptics from 'expo-haptics';
import { Link, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Platform } from 'react-native';

import { Card, Chip, Heat, Md, Row, Screen, Section, Txt } from '@/components/ui';
import { groupById, moveById, order, qa, qById, questionOfDay, quote, type Question } from '@/content';
import { Rehearse } from '@/screens/talk';
import { usePrefs } from '@/i18n';
import { space, useColors } from '@/theme';

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const shuffle = <T,>(a: T[]) => a.map(x => [Math.random(), x] as const).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const buzz = (ok: boolean) => Platform.OS !== 'web' && Haptics.notificationAsync(ok ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Warning);

function Flashcard() {
  const { t, lang } = usePrefs(), c = useColors();
  const [q, setQ] = useState(questionOfDay), [open, setOpen] = useState(false), d = q[lang];
  return (
    <Card>
      <Row><Txt v="label">{groupById[q.g][lang]}</Txt><Heat h={q.heat} /></Row>
      <Md v="h2">{d.q}</Md>
      {open && <>
        <Txt v="label" style={{ marginTop: space.m }}>{t.firstQ}</Txt><Md>{d.clarify[0]}</Md>
        <Txt v="label" style={{ marginTop: space.m }}>{t.landing}</Txt><Md>{d.flow[d.flow.length - 1][1] as string}</Md>
        {d.comebacks?.[0] && <><Txt v="label" style={{ marginTop: space.m, color: c.pink }}>{t.comebacks}</Txt><Md v="italic">{quote(d.comebacks[0][0], lang)}</Md><Md>{d.comebacks[0][1]}</Md></>}
        <Link href={`/q/${q.id}`}><Txt v="link">{t.openFull}</Txt></Link>
      </>}
      <Row style={{ marginTop: space.m }}>
        {!open && <Chip label={t.showHow} on onPress={() => setOpen(true)} />}
        <Chip label={t.nextCard} onPress={() => { setQ(pick(order)); setOpen(false); }} />
      </Row>
    </Card>
  );
}

const quizFor = (q: Question) => shuffle([q.moves[0], ...shuffle(qa.moves.map(m => m.id).filter(m => !q.moves.includes(m) && m !== 'bridge')).slice(0, 2)]);

function Quiz() {
  const { t, lang } = usePrefs(), c = useColors();
  const [q, setQ] = useState(questionOfDay);
  const [opts, setOpts] = useState(() => [q.moves[0], ...qa.moves.map(m => m.id).filter(m => !q.moves.includes(m) && m !== 'bridge').slice(0, 2)]);
  const [chosen, setChosen] = useState<string>();
  const [score, setScore] = useState([0, 0]);
  const next = () => { const n = pick(order); setQ(n); setOpts(quizFor(n)); setChosen(undefined); };
  const choose = (m: string) => {
    if (chosen) return;
    const ok = q.moves.includes(m);
    setChosen(m); setScore(([r, n]) => [r + (ok ? 1 : 0), n + 1]); buzz(ok);
  };
  const you = q[lang].flow.find(n => n[0] === 'you');
  return (
    <Card>
      <Txt v="muted">{t.score(score[0], score[1])}</Txt>
      <Md v="h2">{q[lang].q}</Md>
      <Txt v="small">{t.quizAsk}</Txt>
      {opts.map(m => {
        const right = chosen && q.moves.includes(m), wrong = chosen === m && !right;
        return (
          <Card key={m} onPress={() => choose(m)} style={{ borderColor: right ? c.ok : wrong ? c.bad : c.rule, borderWidth: right || wrong ? 2 : 1 }}>
            <Txt v="h3">{moveById[m][lang][0]}</Txt>
            <Txt v="small">{moveById[m][lang][1]}</Txt>
          </Card>
        );
      })}
      {chosen && <>
        <Txt v="body"><Txt style={{ color: q.moves.includes(chosen) ? c.ok : c.bad }}>{q.moves.includes(chosen) ? t.right : t.wrong}</Txt>{t.inThisQ} {q.moves.map(m => moveById[m][lang][0]).join(', ')}.</Txt>
        {you && <Md v="italic">{quote(you[1] as string, lang)}</Md>}
        <Row><Chip label={t.nextQuiz} on onPress={next} /><Link href={`/q/${q.id}`}><Txt v="link">{t.openFull}</Txt></Link></Row>
      </>}
    </Card>
  );
}

export function Practice() {
  const { t } = usePrefs(), p = useLocalSearchParams<{ mode?: string; q?: string }>();
  const [mode, setMode] = useState<'cards' | 'quiz' | 'talk'>(p.mode === 'talk' || p.mode === 'quiz' ? p.mode : 'cards');
  return (
    <Screen title={t.practiceTitle}>
      <Txt v="small">{t.practiceLede}</Txt>
      <Row style={{ marginVertical: space.m }}>
        <Chip label={t.cards} on={mode === 'cards'} onPress={() => setMode('cards')} />
        <Chip label={t.quiz} on={mode === 'quiz'} onPress={() => setMode('quiz')} />
        <Chip label={t.talk} on={mode === 'talk'} onPress={() => setMode('talk')} />
      </Row>
      <Section style={{ marginTop: 0 }}>{mode === 'cards' ? <Flashcard /> : mode === 'quiz' ? <Quiz /> : <Rehearse key={p.q} start={qById[p.q ?? ''] ?? questionOfDay()} />}</Section>
    </Screen>
  );
}
