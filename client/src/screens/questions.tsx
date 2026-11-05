import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';

import { QuestionRow } from '@/components/question-row';
import { SearchField } from '@/components/search-field';
import { Chip, Row, Screen, Section, Txt } from '@/components/ui';
import { authorsOf, personName, qa, search } from '@/content';
import { usePrefs } from '@/i18n';
import { space } from '@/theme';

const usedAuthors = (() => {
  const n: Record<string, number> = {};
  qa.questions.forEach(q => authorsOf(q).forEach(a => (n[a] = (n[a] || 0) + 1)));
  return Object.entries(n).sort((a, b) => b[1] - a[1]).map(([id]) => id);
})();

function Scroller({ children }: { children: React.ReactNode }) {
  return <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: space.s, paddingVertical: 2 }}>{children}</ScrollView>;
}

export function Questions() {
  const { t, lang } = usePrefs();
  const p = useLocalSearchParams<{ g?: string; move?: string; by?: string }>();
  const [text, setText] = useState('');
  const [heat, setHeat] = useState(0);
  const set = (k: 'g' | 'move' | 'by', v?: string) => router.setParams({ [k]: p[k] === v ? undefined : v });
  const hits = useMemo(() => search({ text, move: p.move, heat, by: p.by }, lang).filter(q => !p.g || q.g === p.g), [text, p.move, p.by, p.g, heat, lang]);
  const groups = qa.groups.map(g => [g, hits.filter(q => q.g === g.id)] as const).filter(([, qs]) => qs.length);

  return (
    <Screen title={t.tabs.questions}>
      <SearchField value={text} onChangeText={setText} placeholder={t.search} accessibilityLabel={t.search} />
      <View style={{ gap: space.s, marginTop: space.m }}>
        <Scroller>
          <Chip label={t.all} on={!p.g} onPress={() => router.setParams({ g: undefined })} />
          {qa.groups.map(g => <Chip key={g.id} label={g[lang]} on={p.g === g.id} onPress={() => set('g', g.id)} />)}
        </Scroller>
        <Scroller>
          {qa.moves.map(m => <Chip key={m.id} label={m[lang][0]} on={p.move === m.id} onPress={() => set('move', m.id)} />)}
        </Scroller>
        <Scroller>
          {[1, 2, 3].map(h => <Chip key={h} label={t.heat[h]} on={heat === h} onPress={() => setHeat(heat === h ? 0 : h)} />)}
          {usedAuthors.map(a => <Chip key={a} label={personName(a, lang)} on={p.by === a} onPress={() => set('by', a)} />)}
        </Scroller>
      </View>
      <Txt v="muted" style={{ marginTop: space.m }}>{t.results(hits.length)}</Txt>
      {!hits.length && <Txt v="muted">{t.noMatch}</Txt>}
      {groups.map(([g, qs]) => (
        <Section key={g.id} title={g[lang]}>
          {g.note && <Txt v="italic" style={{ fontSize: 15 }}>{g.note[lang]}</Txt>}
          <Row style={{ flexDirection: 'column', alignItems: 'stretch', gap: 0 }}>{qs.map(q => <QuestionRow key={q.id} q={q} />)}</Row>
        </Section>
      ))}
    </Screen>
  );
}
