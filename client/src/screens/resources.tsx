import { useMemo, useState } from 'react';
import { ScrollView } from 'react-native';

import { ItemRow } from '@/components/item-row';
import { SearchField } from '@/components/search-field';
import { Chip, Screen, Txt } from '@/components/ui';
import { allItems, norm, qa, tradTree, type Item } from '@/content';
import { usePrefs } from '@/i18n';
import { space } from '@/theme';

const KINDS = ['all', 'book', 'site', 'video', 'tool', 'source'] as const;
const Scroller = ({ children }: { children: React.ReactNode }) => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: space.s, paddingVertical: 2 }}>{children}</ScrollView>
);

export function Resources() {
  const { t, lang } = usePrefs();
  const [text, setText] = useState(''), [kind, setKind] = useState<(typeof KINDS)[number]>('all');
  const [lng, setLng] = useState<'' | 'es' | 'en'>(''), [topic, setTopic] = useState('');
  const items = useMemo(() => { const a = allItems(lang), mine = (it: Item) => (it.lang?.includes(lang) ? 0 : it.lang ? 2 : 1); return a.map((it, i) => [it, i] as const).sort((x, y) => mine(x[0]) - mine(y[0]) || x[1] - y[1]).map(x => x[0]); }, [lang]);
  const n = norm(text);
  const hits = items.filter((it: Item) =>
    (kind === 'all' || it.kind === kind) && (!lng || !it.lang || it.lang.includes(lng)) && (!topic || it.topics.includes(topic)) &&
    (!n || norm(`${it.title} ${it.by} ${it.note}`).includes(n)));
  const topics = [...qa.groups.map(g => [g.id, g[lang]]), ...tradTree.filter(x => x.kind !== 'family').map(x => [x.id, x[lang].name])];
  return (
    <Screen title={t.resources}>
      <Txt v="small">{t.resourcesLede}</Txt>
      <SearchField value={text} onChangeText={setText} placeholder={t.resources} style={{ marginTop: space.m }} />
      <Scroller>{KINDS.map(k => <Chip key={k} label={t.kindsR[k]} on={kind === k} onPress={() => setKind(k)} />)}</Scroller>
      <Scroller>
        {([['', t.langAny], ['es', t.langEs], ['en', t.langEn]] as const).map(([k, l]) => <Chip key={k} label={l} on={lng === k} onPress={() => setLng(k)} />)}
      </Scroller>
      <Scroller>{topics.map(([id, name]) => <Chip key={id} label={name} on={topic === id} onPress={() => setTopic(topic === id ? '' : id)} />)}</Scroller>
      <Txt v="muted" style={{ marginTop: space.s }}>{hits.length}</Txt>
      {hits.map(it => <ItemRow key={`${it.kind}:${it.id}`} it={it} />)}
    </Screen>
  );
}
