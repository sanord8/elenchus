import { useState } from 'react';
import { ScrollView } from 'react-native';

import { SearchField } from '@/components/search-field';
import { TermCard } from '@/components/term-card';
import { Chip, Screen, Txt } from '@/components/ui';
import { norm, qa, type Term } from '@/content';
import { usePrefs } from '@/i18n';
import { space } from '@/theme';

const LANGS = ['grc', 'hbo', 'ar', 'la', 'sa', 'pi'] as const;

export function Glossary() {
  const { t, lang } = usePrefs();
  const [text, setText] = useState(''), [l, setL] = useState<Term['lang'] | ''>('');
  const n = norm(text);
  const hits = qa.glossary.filter(g => (!l || g.lang === l) && (!n || norm(`${g.term} ${g.tr} ${g[lang].gloss} ${g[lang].note}`).includes(n)));
  return (
    <Screen title={t.glossary}>
      <Txt v="small">{t.glossaryLede}</Txt>
      <SearchField value={text} onChangeText={setText} placeholder={t.glossary} style={{ marginTop: space.m }} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: space.s, paddingVertical: space.s }}>
        <Chip label={t.all} on={!l} onPress={() => setL('')} />
        {LANGS.map(k => <Chip key={k} label={t.langs[k]} on={l === k} onPress={() => setL(l === k ? '' : k)} />)}
      </ScrollView>
      {hits.map(g => <TermCard key={g.id} g={g} />)}
    </Screen>
  );
}
