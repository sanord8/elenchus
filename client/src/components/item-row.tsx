import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ExternalLink } from '@/components/external-link';
import { Txt } from '@/components/ui';
import type { Item } from '@/content';
import { usePrefs } from '@/i18n';
import { useSaved } from '@/state/saved';
import { font, space, useColors } from '@/theme';

export function ItemRow({ it }: { it: Item }) {
  const { t } = usePrefs(), c = useColors(), { has, toggle } = useSaved();
  const key = `${it.kind === 'book' ? 'b' : 'r'}:${it.id}`, on = has('r', key);
  const body = (
    <View style={{ flex: 1, gap: 2 }}>
      <Txt v="h3" style={it.kind === 'book' ? { fontStyle: 'italic' } : undefined}>{it.title}</Txt>
      <Txt v="muted" style={{ fontSize: 13 }}>{[t.kindsR[it.kind], it.by, it.year, it.lang?.map(l => l.toUpperCase()).join('/')].filter(Boolean).join(' · ')}</Txt>
      {!!it.note && <Txt v="small">{it.note}</Txt>}
    </View>
  );
  return (
    <View style={[s.row, { borderBottomColor: c.rule }]}>
      {it.url
        ? <ExternalLink href={it.url as any} style={{ flex: 1 }}>{body}</ExternalLink>
        : <Link href={`/book/${it.id}`} style={{ flex: 1 }}>{body}</Link>}
      <Pressable onPress={() => toggle('r', key)} accessibilityRole="button" accessibilityLabel={on ? t.savedOn : t.save} hitSlop={10}>
        <Text style={{ fontFamily: font.display, fontSize: 22, color: on ? c.hi : c.muted }}>{on ? '★' : '☆'}</Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({ row: { flexDirection: 'row', gap: space.m, alignItems: 'flex-start', paddingVertical: space.m, borderBottomWidth: StyleSheet.hairlineWidth } });
