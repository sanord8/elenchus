import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Heat, Md, Txt } from '@/components/ui';
import { groupById, type Question } from '@/content';
import { usePrefs } from '@/i18n';
import { space, useColors } from '@/theme';

export function QuestionRow({ q, showGroup }: { q: Question; showGroup?: boolean }) {
  const { lang } = usePrefs(), c = useColors();
  return (
    <Link href={`/q/${q.id}`} asChild>
      <Pressable accessibilityRole="link" style={StyleSheet.flatten([s.row, { borderBottomColor: c.rule }])}>
        <View style={{ flex: 1, gap: 2 }}>
          {showGroup && <Txt v="label">{groupById[q.g][lang]}</Txt>}
          <Md v="h3">{q[lang].q}</Md>
        </View>
        <Heat h={q.heat} />
      </Pressable>
    </Link>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.m, paddingVertical: space.m, borderBottomWidth: StyleSheet.hairlineWidth },
});
