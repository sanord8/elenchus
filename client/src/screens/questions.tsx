import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { QuestionCard, QuestionRow } from '@/components/question-row';
import { SearchField } from '@/components/search-field';
import { ChipBar, Chip, Grid, Screen, Section, Split, Txt, useWide } from '@/components/ui';
import { authorsOf, personName, qa, search } from '@/content';
import { usePrefs } from '@/i18n';
import { space } from '@/theme';

const usedAuthors = (() => {
  const n: Record<string, number> = {};
  qa.questions.forEach(q => authorsOf(q).forEach(a => (n[a] = (n[a] || 0) + 1)));
  return Object.entries(n).sort((a, b) => b[1] - a[1]).map(([id]) => id);
})();

export function Questions() {
  const { t, lang } = usePrefs(), { wide } = useWide();
  const p = useLocalSearchParams<{ g?: string; move?: string; by?: string }>();
  const [text, setText] = useState('');
  const [heat, setHeat] = useState(0);
  const set = (k: 'g' | 'move' | 'by', v?: string) => router.setParams({ [k]: p[k] === v ? undefined : v });
  const hits = useMemo(() => search({ text, move: p.move, heat, by: p.by }, lang).filter(q => !p.g || q.g === p.g), [text, p.move, p.by, p.g, heat, lang]);
  const groups = qa.groups.map(g => [g, hits.filter(q => q.g === g.id)] as const).filter(([, qs]) => qs.length);
  const any = !!(p.g || p.move || p.by || heat || text);
  const clear = () => { setText(''); setHeat(0); router.setParams({ g: undefined, move: undefined, by: undefined }); };

  const label = (children: string) => wide ? <Txt v="label" style={{ marginTop: space.m }}>{children}</Txt> : null;
  const filters = (
    <View style={{ gap: space.s }}>
      <SearchField value={text} onChangeText={setText} placeholder={t.search} accessibilityLabel={t.search} />
      {label(t.filterGroup)}
      <ChipBar>
        <Chip label={t.all} on={!p.g} onPress={() => router.setParams({ g: undefined })} />
        {qa.groups.map(g => <Chip key={g.id} label={g[lang]} on={p.g === g.id} onPress={() => set('g', g.id)} />)}
      </ChipBar>
      {label(t.move)}
      <ChipBar>{qa.moves.map(m => <Chip key={m.id} label={m[lang][0]} on={p.move === m.id} onPress={() => set('move', m.id)} />)}</ChipBar>
      {label(t.temperature)}
      <ChipBar>{[1, 2, 3].map(h => <Chip key={h} label={t.heat[h]} on={heat === h} onPress={() => setHeat(heat === h ? 0 : h)} />)}</ChipBar>
      {label(t.filterBy)}
      <ChipBar limit={wide ? 10 : 6}>{usedAuthors.map(a => <Chip key={a} label={personName(a, lang)} on={p.by === a} onPress={() => set('by', a)} />)}</ChipBar>
      {any && <View style={{ marginTop: space.s, alignSelf: 'flex-start' }}><Chip label={`✕ ${t.clearFilters}`} onPress={clear} /></View>}
    </View>
  );

  const results = (
    <>
      <Txt v="muted" style={{ marginTop: wide ? 0 : space.m }}>{t.results(hits.length)}</Txt>
      {!hits.length && <Txt v="muted">{t.noMatch}</Txt>}
      {groups.map(([g, qs]) => (
        <Section key={g.id} title={`${g[lang]} · ${qs.length}`}>
          {g.note && <Txt v="italic" style={{ fontSize: 15 }}>{g.note[lang]}</Txt>}
          {wide
            ? <Grid min={280}>{qs.map(q => <QuestionCard key={q.id} q={q} />)}</Grid>
            : <View>{qs.map(q => <QuestionRow key={q.id} q={q} />)}</View>}
        </Section>
      ))}
    </>
  );

  return (
    <Screen title={t.tabs.questions}>
      <Split asideFirst asideWidth={320} aside={filters} main={results} />
    </Screen>
  );
}
