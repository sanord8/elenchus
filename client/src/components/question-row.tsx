import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Grid, Heat, Md, Txt, useWide } from '@/components/ui';
import { groupById, type Question } from '@/content';
import { usePrefs } from '@/i18n';
import { radius, space, useColors } from '@/theme';

export function QuestionRow({ q, showGroup }: { q: Question; showGroup?: boolean }) {
  const { lang } = usePrefs(), c = useColors(), [hover, setHover] = useState(false);
  return (
    <Link href={`/q/${q.id}`} asChild>
      <Pressable accessibilityRole="link" onHoverIn={() => setHover(true)} onHoverOut={() => setHover(false)}
        style={StyleSheet.flatten([s.row, { borderBottomColor: c.rule, backgroundColor: hover ? c.paper2 : 'transparent' }])}>
        <View style={{ flex: 1, gap: 2 }}>
          {showGroup && <Txt v="label">{groupById[q.g][lang]}</Txt>}
          <Md v="h3">{q[lang].q}</Md>
        </View>
        <Heat h={q.heat} />
      </Pressable>
    </Link>
  );
}

/* Card form for wide grids: the objection plus the first question to ask back. */
export function QuestionCard({ q, showGroup, style }: { q: Question; showGroup?: boolean; style?: StyleProp<ViewStyle> }) {
  const { t, lang } = usePrefs(), c = useColors(), [hover, setHover] = useState(false);
  return (
    <Link href={`/q/${q.id}`} asChild>
      <Pressable accessibilityRole="link" onHoverIn={() => setHover(true)} onHoverOut={() => setHover(false)}
        style={StyleSheet.flatten([s.card, { borderColor: hover ? c.prussian : c.rule, backgroundColor: hover ? c.paper3 : c.paper2 }, style])}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.s }}>
          <Txt v="label" style={{ flex: 1, fontSize: 12 }} numberOfLines={1}>{showGroup ? groupById[q.g][lang] : ''}</Txt>
          <Heat h={q.heat} />
        </View>
        <Md v="h3" style={{ fontSize: 18, lineHeight: 24 }}>{q[lang].q}</Md>
        <View style={{ flex: 1 }} />
        <Txt v="small" numberOfLines={2} style={{ color: c.muted, marginTop: space.xs }}>
          <Txt v="small" style={{ color: c.link }}>{t.firstQ}: </Txt>{q[lang].clarify[0].replace(/\*/g, '')}
        </Txt>
      </Pressable>
    </Link>
  );
}

/* A list of questions: card grid on wide screens, plain rows on phones. */
export function QList({ qs, showGroup, min = 320 }: { qs: Question[]; showGroup?: boolean; min?: number }) {
  const { wide } = useWide();
  if (!wide) return <View>{qs.map(q => <QuestionRow key={q.id} q={q} showGroup={showGroup} />)}</View>;
  return <Grid min={min}>{qs.map(q => <QuestionCard key={q.id} q={q} showGroup={showGroup} />)}</Grid>;
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.m, paddingVertical: space.m, borderBottomWidth: StyleSheet.hairlineWidth },
  card: { borderWidth: 1, borderRadius: radius.m, padding: space.l, gap: space.xs, minHeight: 132 },
});
