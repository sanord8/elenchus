import { Link, Stack, type Href } from 'expo-router';
import { Children, cloneElement, isValidElement, useState, type ReactElement, type ReactNode } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from 'react-native';

import { GridBg } from '@/components/icon';
import { usePrefs } from '@/i18n';
import { tap } from '@/utils/haptics';
import { font, maxWidth, pageMax, radius, readable, space, useColors, WIDE } from '@/theme';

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

/* Layout. Phones keep the single column; from WIDE up the page spreads to ~90% of the window. */
export function useWide() {
  const w = useWindowDimensions().width;
  return { w, wide: w >= WIDE, xl: w >= 1280 };
}

export function Screen({ children, title, h1, narrow }: { children: ReactNode; title?: string; h1?: boolean; narrow?: boolean }) {
  const c = useColors(), { w, wide } = useWide();
  const page: ViewStyle = wide
    ? { maxWidth: narrow ? maxWidth + 64 : pageMax, paddingHorizontal: Math.max(space.xl, Math.round(w * 0.05)), paddingTop: space.xl }
    : {};
  return (
    <ScrollView style={{ backgroundColor: c.paper }} contentInsetAdjustmentBehavior="automatic" keyboardShouldPersistTaps="handled">
      {title !== undefined && <Stack.Screen options={{ title }} />}
      <View style={[s.page, page]}>
        {h1 !== false && title && process.env.EXPO_OS === 'web' && <Txt v="h1" accessibilityRole="header" style={{ marginBottom: space.s }}>{title}</Txt>}
        {children}
      </View>
    </ScrollView>
  );
}

/* Equal-width columns that fill the row; one column on phones. `fill` stretches each child to the row height. */
export function Grid({ children, min = 300, gap = space.m, rowGap, fill = true, style }: { children: ReactNode; min?: number; gap?: number; rowGap?: number; fill?: boolean; style?: StyleProp<ViewStyle> }) {
  const { w: win } = useWide();
  const [W, setW] = useState(0);
  const width = W || Math.min(win * 0.9, pageMax);
  const cols = Math.max(1, Math.floor((width + gap) / (min + gap)));
  const items = Children.toArray(children).filter(Boolean);
  if (cols === 1) return <View onLayout={e => setW(e.nativeEvent.layout.width)} style={[{ gap: rowGap ?? gap }, style]}>{items}</View>;
  const cw = Math.floor((width - gap * (cols - 1)) / cols) - 0.5;
  return (
    <View onLayout={e => setW(e.nativeEvent.layout.width)} style={[{ flexDirection: 'row', flexWrap: 'wrap', columnGap: gap, rowGap: rowGap ?? gap }, style]}>
      {items.map((ch, i) => (
        <View key={(isValidElement(ch) && ch.key) || i} style={{ width: cw }}>
          {fill && isValidElement(ch) ? cloneElement(ch as ReactElement<{ style?: StyleProp<ViewStyle> }>, { style: [(ch.props as { style?: StyleProp<ViewStyle> }).style, { flexGrow: 1 }] }) : ch}
        </View>
      ))}
    </View>
  );
}

/* Main column + side panel on wide screens (panel sticks while the main column scrolls); stacked on phones. */
export function Split({ main, aside, asideWidth = 340, asideFirst }: { main: ReactNode; aside: ReactNode; asideWidth?: number; asideFirst?: boolean }) {
  const { wide } = useWide();
  if (!wide) return <>{asideFirst ? aside : null}{main}{asideFirst ? null : aside}</>;
  const side = (
    <View style={[{ width: asideWidth, flexShrink: 0 }, Platform.OS === 'web' ? ({ position: 'sticky', top: space.l, alignSelf: 'flex-start', maxHeight: '100vh', overflowY: 'auto', paddingBottom: space.xl } as unknown as ViewStyle) : null]}>{aside}</View>
  );
  return (
    <View style={{ flexDirection: 'row', gap: space.xxl + space.s, alignItems: 'flex-start', marginTop: space.l }}>
      {asideFirst && side}
      <View style={{ flex: 1, minWidth: 0 }}>{main}</View>
      {!asideFirst && side}
    </View>
  );
}

/* Prose stays at a readable measure even on a wide page. */
export const Prose = ({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) => <View style={[{ maxWidth: readable }, style]}>{children}</View>;

/* Filter chips: wrap on wide screens (mouse users can't side-scroll) with a "+N" toggle for long sets; side-scroll on phones. */
export function ChipBar({ children, limit }: { children: ReactNode; limit?: number }) {
  const { t } = usePrefs(), { wide } = useWide();
  const [open, setOpen] = useState(false);
  const items = Children.toArray(children).filter(Boolean);
  if (!wide) return <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: space.s, paddingVertical: 2 }}>{items}</ScrollView>;
  const cut = limit && !open && items.length > limit + 2 ? limit : items.length;
  return (
    <Row>
      {items.slice(0, cut)}
      {cut < items.length && <Chip label={t.moreN(items.length - cut)} onPress={() => setOpen(true)} />}
      {open && limit && <Chip label={t.fewer} onPress={() => setOpen(false)} />}
    </Row>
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

/* Collapsible section for phones: a 48px header with a count and chevron; wide screens keep the plain open section. */
export function Fold({ title, count, open = false, children, style }: { title: string; count?: number; open?: boolean; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const c = useColors(), { wide } = useWide(), [on, setOn] = useState(open);
  if (wide) return <Section title={title} style={style}>{children}</Section>;
  return (
    <View style={[{ marginTop: space.m, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: c.rule }, style]}>
      <Pressable onPress={() => { tap(); setOn(!on); }} accessibilityRole="button" accessibilityState={{ expanded: on }}
        style={({ pressed }) => ({ minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: space.s, opacity: pressed ? 0.6 : 1 })}>
        <Txt v="h3" style={{ flex: 1, color: c.head }}>{title}</Txt>
        {count ? <Txt v="muted" style={{ fontSize: 14 }}>{count}</Txt> : null}
        <Text style={{ fontFamily: font.display, fontSize: 18, color: c.ink2, width: 20, textAlign: 'center' }}>{on ? '▾' : '▸'}</Text>
      </Pressable>
      {on && <View style={{ gap: space.s, paddingBottom: space.m }}>{children}</View>}
    </View>
  );
}


export function Card({ children, href, onPress, style, accent }: { children: ReactNode; href?: Href | string; onPress?: () => void; style?: StyleProp<ViewStyle>; accent?: boolean }) {
  const c = useColors(), [hover, setHover] = useState(false), [down, setDown] = useState(false);
  const box = (pressed: boolean): StyleProp<ViewStyle> => [
    s.card, { backgroundColor: accent ? c.prussian : hover ? c.paper3 : c.paper2, borderColor: accent ? c.prussian : hover ? c.prussian : c.rule, opacity: pressed ? 0.85 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }, accent && { overflow: 'hidden' }, style,
  ];
  const h = { onHoverIn: () => setHover(true), onHoverOut: () => setHover(false), onPressIn: () => setDown(true), onPressOut: () => setDown(false) };
  if (href) return <Link href={href as Href} asChild><Pressable accessibilityRole="link" {...h} style={StyleSheet.flatten(box(down))}>{accent && <GridBg />}{children}</Pressable></Link>;
  if (onPress) return <Pressable onPress={onPress} accessibilityRole="button" {...h} style={StyleSheet.flatten(box(down))}>{accent && <GridBg />}{children}</Pressable>;
  return <View style={box(false)}>{accent && <GridBg />}{children}</View>;
}

export function Chip({ label, on, onPress, href }: { label: string; on?: boolean; onPress?: () => void; href?: Href }) {
  const c = useColors(), [down, setDown] = useState(false);
  const body = (
    <Pressable onPress={onPress && (() => { tap(); onPress(); })} accessibilityRole="button" accessibilityState={{ selected: !!on }}
      onPressIn={() => setDown(true)} onPressOut={() => setDown(false)}
      style={StyleSheet.flatten([s.chip, { borderColor: on ? c.ink : c.rule, backgroundColor: on ? c.ink : 'transparent', transform: [{ scale: down ? 0.96 : 1 }] }])}>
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
  chip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: space.m, paddingVertical: 9, minHeight: 40, justifyContent: 'center' },
});
