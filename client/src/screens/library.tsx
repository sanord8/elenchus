import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { SearchField } from '@/components/search-field';
import { Card, Screen, Section, Txt } from '@/components/ui';
import { bookAuthor, norm, personName, qa } from '@/content';
import { usePrefs } from '@/i18n';
import { space } from '@/theme';

export function Library() {
  const { t, lang } = usePrefs();
  const [text, setText] = useState('');
  const books = useMemo(() => {
    const n = norm(text);
    return qa.books.filter(b => !n || norm(`${b[lang]} ${bookAuthor(b.id, lang)}`).includes(n)).sort((a, b) => bookAuthor(a.id, lang).localeCompare(bookAuthor(b.id, lang)));
  }, [text, lang]);
  return (
    <Screen title={t.tabs.library}>
      <Card href="/saved" accent><Txt v="h3" style={{ color: '#ffd84d' }}>★ {t.savedTitle}</Txt></Card>
      <Txt v="small" style={{ marginTop: space.l }}>{t.booksLede}</Txt>
      <Section title={t.witnessesTitle}>
        <Card href="/witnesses"><Txt v="h3">{t.witnessesTitle} · {qa.witnesses.length}</Txt><Txt v="small">{t.doors.witnesses}</Txt></Card>
      </Section>
      <Section title={t.argsTitle}>
        {qa.args.map(a => <Card key={a.id} href={`/arg/${a.id}`}><Txt v="h3">{a[lang].name}</Txt><Txt v="small">{a[lang].sum}</Txt><Txt v="muted" style={{ fontSize: 13 }}>{personName(a.thinker, lang)}</Txt></Card>)}
      </Section>
      <Section title={t.thinkersTitle}>
        {qa.thinkers.map(x => <Card key={x.id} href={`/thinker/${x.id}`}><Txt v="h3">{personName(x.id, lang)}{x.years ? `  ·  ${x.years}` : ''}</Txt><Txt v="small">{x[lang].role}</Txt></Card>)}
      </Section>
      <Section title={t.booksTitle}>
        <SearchField value={text} onChangeText={setText} placeholder={t.booksTitle} />
        {books.map(b => (
          <Link key={b.id} href={`/book/${b.id}`} style={{ paddingVertical: space.xs }}>
            <View>
              <Txt v="italic">{b[lang]}</Txt>
              <Txt v="muted" style={{ fontSize: 14 }}>{bookAuthor(b.id, lang)}{b.year ? ` · ${b.year}` : ''}</Txt>
            </View>
          </Link>
        ))}
      </Section>
    </Screen>
  );
}
