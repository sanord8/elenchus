import { StyleSheet, Text, View } from 'react-native';

import { Md } from '@/components/ui';
import type { FlowNode } from '@/content';
import { usePrefs } from '@/i18n';
import { font, radius, space, useColors } from '@/theme';

/* Conversation map as a vertical blueprint: works everywhere, prints, reads well on a phone. */
export function FlowSteps({ flow }: { flow: FlowNode[] }) {
  const { t } = usePrefs(), c = useColors();
  const box = (who: 'them' | 'you' | 'land' | 'fork', text: string, key: string) => {
    const land = who === 'land', you = who === 'you';
    return (
      <View key={key} style={[s.box, {
        backgroundColor: land ? c.hi : you ? 'rgba(255,255,255,0.08)' : 'transparent',
        borderColor: land ? c.hi : c.prussianInk, borderStyle: who === 'fork' ? 'dashed' : 'solid', flex: who === 'fork' ? 1 : undefined,
      }]}>
        <Text style={[s.head, { color: land ? c.hiInk : c.hi }]}>{t.who[who]}</Text>
        <Md v="small" style={{ color: land ? c.hiInk : c.prussianInk }}>{text}</Md>
      </View>
    );
  };
  return (
    <View style={[s.canvas, { backgroundColor: c.prussian }]} accessibilityLabel={t.map}>
      {flow.map((n, i) => (
        <View key={i} style={{ gap: space.s }}>
          {i > 0 && <View style={[s.wire, { backgroundColor: c.prussianInk }]} />}
          {n[0] === 'fork'
            ? <View style={{ flexDirection: 'row', gap: space.s }}>{n[1].map((x, j) => box('fork', x, `${i}-${j}`))}</View>
            : box(n[0], n[1], String(i))}
        </View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  canvas: { borderRadius: radius.m, padding: space.l, gap: 0 },
  box: { borderWidth: 1, borderRadius: radius.s, padding: space.m, gap: 2 },
  head: { fontFamily: font.display, fontSize: 12, letterSpacing: 0.8, textTransform: 'uppercase' },
  wire: { width: 1.5, height: space.l, alignSelf: 'center', opacity: 0.6, marginBottom: space.s },
});
