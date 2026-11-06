import { Link, Stack, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from 'react-native';

import { usePrefs } from '@/i18n';
import { font, maxWidth, radius, space, useColors } from '@/theme';

type Variant = 'body' | 'h1' | 'h2' | 'h3' | 'label' | 'small' | 'muted' | 'italic' | 'link';
export function Txt({ v = 'body', style, ...p }: TextProps & { v?: Variant }) {
  const c = useColors();
  const base: Record<Variant, TextStyle> = {
    body: { fontFamily: font.text, fontSize: 17, lineHeight: 27, color: c.ink },
    h1: { fontFamily: font.displayBold, fontSize: 30, lineHeight: 35, color: c.ink, letterSpacing: -0.4 },
    h2: { fontFamily: font.display, fontSize: 20, lineHeight: 26, color: c.head },
    h3: { fontFamily: font.display, fontSize: 17, lineHeight: 23, color: c.ink },
    label: { fontFamily: font.display, fontSize: 13, lineHeight: 17, color: c.muted, textTransform: 'uppercase', letterSpacing: 0.8 },
    small: { fontFamily: font.text, fontSize: 14, lineHeight: 21, color: c.ink2 },
    muted: { fontFamily: font.text, fontSize: 15, lineHeight: 23, color: c.muted },
    italic: { fontFamily: font.textItalic, fontSize: 17, lineHeight: 27, color: c.ink2 },
    link: { fontFamily: font.text, fontSize: 17, lineHeight: 27, color: c.link },
  };
  return <Text {...p} style={[base[v], style]} />;
}

/* Greek runs (basic Greek + polytonic) get the Greek font; the bundled Literata has no Greek glyphs. */
const GREEK_RE = /([\u0370-\u03ff\u1f00-\u1fff]+)/g;
const isGreek = (s: string) => /^[\u0370-\u03ff\u1f00-\u1fff]+$/.test(s);
function greekRuns(s: string): ReactNode[] {
  return s.split(GREEK_RE).map((part, i) =>
    isGreek(part) ? <Text key={i} style={{ fontFamily: font.greek }}>{part}</Text> : part as unknown as ReactNode);
}

/* Inline **bold** and *italic*, as used in the content. */
export function Md({ children, v = 'body', style }: { children: string; v?: Variant; style?: StyleProp<TextStyle> }) {
  const parts = children.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <Txt v={v} style={style}>
      {parts.map((s, i) =>
        s.startsWith('**') ? <Text key={i} style={{ fontFamily: font.textBold }}>{greekRuns(s.slice(2, -2))}</Text>
          : s.startsWith('*') && s.length > 2 ? <Text key={i} style={{ fontFamily: font.textItalic }}>{greekRuns(s.slice(1, -1))}</Text>
          : greekRuns(s))}
    </Txt>
  );
}

export function Screen({ children, title, h1 }: { children: ReactNode; title?: string; h1?: boolean }) {
  const c = useColors();
  return (
    <ScrollView style={{ backgroundColor: c.paper }} contentInsetAdjustmentBehavior="automatic" keyboardShouldPersistTaps="handled">
      {title !== undefined && <Stack.Screen options={{ title }} />}
      <View style={s.page}>
        {h1 !== false && title && process.env.EXPO_OS === 'web' && <Txt v="h1" accessibilityRole="header" style={{ marginBottom: space.s }}>{title}</Txt>}
        {children}
      </View>
    </ScrollView>
  );
}

export function Section({ title, children, style }: { title?: string; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ gap: space.s, marginTop: space.xl }, style]}>
      {title ? <Txt v="label" accessibilityRole="header">{title}</Txt> : null}
      {children}
    </View>
  );
}

export function Card({ children, href, onPress, style, accent }: { children: ReactNode; href?: Href | string; onPress?: () => void; style?: StyleProp<ViewStyle>; accent?: boolean }) {
  const c = useColors();
  const box = (pressed: boolean): StyleProp<ViewStyle> => [
    s.card, { backgroundColor: accent ? c.prussian : c.paper2, borderColor: accent ? c.prussian : c.rule, opacity: pressed ? 0.75 : 1 }, style,
  ];
  if (href) return <Link href={href as Href} asChild><Pressable accessibilityRole="link" style={StyleSheet.flatten(box(false))}>{children}</Pressable></Link>;
  if (onPress) return <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => box(pressed)}>{children}</Pressable>;
  return <View style={box(false)}>{children}</View>;
}

export function Chip({ label, on, onPress, href }: { label: string; on?: boolean; onPress?: () => void; href?: Href }) {
  const c = useColors();
  const body = (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: !!on }}
      style={StyleSheet.flatten([s.chip, { borderColor: on ? c.ink : c.rule, backgroundColor: on ? c.ink : 'transparent' }])}>
      <Text style={{ fontFamily: font.display, fontSize: 14, color: on ? c.paper : c.ink }}>{label}</Text>
    </Pressable>
  );
  return href ? <Link href={href} asChild>{body}</Link> : body;
}

export function Tag({ label }: { label: string }) {
  const c = useColors();
  return <Text style={{ fontFamily: font.display, fontSize: 13, color: c.ink2, backgroundColor: c.paper3, paddingHorizontal: 7, paddingVertical: 2, borderRadius: radius.s, overflow: 'hidden' }}>{label}</Text>;
}

export function Heat({ h }: { h: 1 | 2 | 3 }) {
  const c = useColors(), { t } = usePrefs();
  return (
    <View accessible accessibilityLabel={`${t.temperature}: ${t.heat[h]}`} style={{ flexDirection: 'row', gap: 3, alignItems: 'center' }}>
      {[1, 2, 3].map(i => <View key={i} style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: i <= h ? (h === 3 ? c.bad : c.ink2) : c.rule }} />)}
    </View>
  );
}

export const Row = ({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) => (
  <View style={[{ flexDirection: 'row', flexWrap: 'wrap', gap: space.s, alignItems: 'center' }, style]}>{children}</View>
);

export function Bullets({ items, mark = '–' }: { items: string[]; mark?: string }) {
  const c = useColors();
  return (
    <View style={{ gap: space.s }}>
      {items.map((x, i) => (
        <View key={i} style={{ flexDirection: 'row', gap: space.s }}>
          <Text style={{ fontFamily: font.display, color: c.muted, fontSize: 17, lineHeight: 27 }}>{mark}</Text>
          <Md style={{ flex: 1 }}>{x}</Md>
        </View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  page: { width: '100%', maxWidth, alignSelf: 'center', paddingHorizontal: space.l, paddingTop: space.l, paddingBottom: 96 },
  card: { borderWidth: StyleSheet.hairlineWidth, borderRadius: radius.m, padding: space.l, gap: space.xs },
  chip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: space.m, paddingVertical: 6 },
});
