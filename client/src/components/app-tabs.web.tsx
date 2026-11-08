import { usePathname } from 'expo-router';
import { Tabs, TabList, TabSlot, TabTrigger, type TabListProps, type TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { usePrefs } from '@/i18n';
import { font, pageMax, space, useColors, WIDE } from '@/theme';

const OWNER: Record<string, string> = {
  questions: 'questions', beliefs: 'beliefs', compare: 'beliefs', tradition: 'beliefs', council: 'beliefs',
  library: 'library', resources: 'library', glossary: 'library', saved: 'library', witnesses: 'library', hard: 'library', book: 'library', thinker: 'library', arg: 'library',
  q: 'questions',
  more: 'more', practice: 'more', path: 'more', account: 'more', submit: 'more', moderation: 'more', privacy: 'more', contributions: 'more',
};

function TabButton({ children, isFocused: routed, tab, ...props }: TabTriggerSlotProps & { tab: string }) {
  const c = useColors(), first = usePathname().split('/')[1] ?? '', owner = first ? OWNER[first] : 'home', narrow = useWindowDimensions().width < 480;
  const isFocused = owner ? owner === tab : routed;
  return (
    <Pressable {...(props as any)} style={({ pressed, hovered }: any) => [s.tab, narrow && { paddingHorizontal: 5 }, { borderBottomColor: isFocused ? c.hi : 'transparent', opacity: pressed ? 0.7 : 1, backgroundColor: hovered ? c.paper2 : 'transparent' }]}>
      <Text style={{ fontFamily: font.display, fontSize: narrow ? 13 : 15, color: isFocused ? c.ink : c.ink2 }}>{children}</Text>
    </Pressable>
  );
}

function Bar({ children, ...props }: TabListProps) {
  const { t, lang, setLang } = usePrefs(), c = useColors(), w = useWindowDimensions().width, wide = w >= 720;
  const pad = w >= WIDE ? Math.max(space.xl, Math.round(w * 0.05)) : wide ? space.l : space.s;
  return (
    <View style={{ width: '100%', backgroundColor: c.paper, borderBottomColor: c.rule, borderBottomWidth: StyleSheet.hairlineWidth }}>
    <View {...props} style={[s.bar, { paddingHorizontal: pad, maxWidth: pageMax, alignSelf: 'center', gap: wide ? space.l : space.xs }]}>
          {wide && <Text style={[s.brand, { color: c.ink }]}>{t.title}</Text>}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.tabs} contentContainerStyle={{ gap: wide ? space.xs : 0 }}>{children}</ScrollView>
          <Pressable accessibilityRole="button" accessibilityLabel={t.language} onPress={() => setLang(lang === 'es' ? 'en' : 'es')} style={[s.lang, { borderColor: c.rule }]}>
            <Text style={{ fontFamily: font.display, color: c.ink }}>{lang === 'es' ? 'EN' : 'ES'}</Text>
          </Pressable>
    </View>
    </View>
  );
}

export default function AppTabs() {
  const { t } = usePrefs();
  return (
    <Tabs>
      <TabList asChild>
        <Bar>
            <TabTrigger name="(home)" href="/(home)" asChild><TabButton tab="home">{t.tabs.home}</TabButton></TabTrigger>
            <TabTrigger name="(questions)" href="/(questions)/questions" asChild><TabButton tab="questions">{t.tabs.questions}</TabButton></TabTrigger>
            <TabTrigger name="(beliefs)" href="/(beliefs)/beliefs" asChild><TabButton tab="beliefs">{t.tabs.beliefs}</TabButton></TabTrigger>
            <TabTrigger name="(library)" href="/(library)/library" asChild><TabButton tab="library">{t.tabs.library}</TabButton></TabTrigger>
            <TabTrigger name="(more)" href="/(more)/more" asChild><TabButton tab="more">{t.tabs.more}</TabButton></TabTrigger>
        </Bar>
      </TabList>
      <TabSlot style={{ flex: 1 }} />
    </Tabs>
  );
}

const s = StyleSheet.create({
  bar: { width: '100%', flexDirection: 'row', alignItems: 'center', height: 56 },
  brand: { fontFamily: font.displayBold, fontSize: 18 },
  tabs: { flex: 1, minWidth: 0 },
  tab: { paddingHorizontal: space.m, height: 56, justifyContent: 'center', borderBottomWidth: 3 },
  lang: { borderWidth: 1, borderRadius: 3, paddingHorizontal: space.s, paddingVertical: 4 },
});
