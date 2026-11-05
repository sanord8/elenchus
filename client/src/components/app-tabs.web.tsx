import { Tabs, TabList, TabSlot, TabTrigger, type TabListProps, type TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { usePrefs } from '@/i18n';
import { font, space, useColors } from '@/theme';

function TabButton({ children, isFocused, ...props }: TabTriggerSlotProps) {
  const c = useColors();
  return (
    <Pressable {...(props as any)} style={({ pressed, hovered }: any) => [s.tab, { borderBottomColor: isFocused ? c.hi : 'transparent', opacity: pressed ? 0.7 : 1, backgroundColor: hovered ? c.paper2 : 'transparent' }]}>
      <Text style={{ fontFamily: font.display, fontSize: 15, color: isFocused ? c.ink : c.ink2 }}>{children}</Text>
    </Pressable>
  );
}

function Bar({ children, ...props }: TabListProps) {
  const { t, lang, setLang } = usePrefs(), c = useColors(), wide = useWindowDimensions().width >= 720;
  return (
    <View {...props} style={[s.bar, { backgroundColor: c.paper, borderBottomColor: c.rule }]}>
          {wide && <Text style={[s.brand, { color: c.ink }]}>{t.title}</Text>}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.tabs} contentContainerStyle={{ gap: space.xs }}>{children}</ScrollView>
          <Pressable accessibilityRole="button" accessibilityLabel={t.language} onPress={() => setLang(lang === 'es' ? 'en' : 'es')} style={[s.lang, { borderColor: c.rule }]}>
            <Text style={{ fontFamily: font.display, color: c.ink }}>{lang === 'es' ? 'EN' : 'ES'}</Text>
          </Pressable>
    </View>
  );
}

export default function AppTabs() {
  const { t } = usePrefs();
  return (
    <Tabs>
      <TabList asChild>
        <Bar>
            <TabTrigger name="(home)" href="/(home)" asChild><TabButton>{t.tabs.home}</TabButton></TabTrigger>
            <TabTrigger name="(questions)" href="/(questions)/questions" asChild><TabButton>{t.tabs.questions}</TabButton></TabTrigger>
            <TabTrigger name="(beliefs)" href="/(beliefs)/beliefs" asChild><TabButton>{t.tabs.beliefs}</TabButton></TabTrigger>
            <TabTrigger name="(library)" href="/(library)/library" asChild><TabButton>{t.tabs.library}</TabButton></TabTrigger>
            <TabTrigger name="(more)" href="/(more)/more" asChild><TabButton>{t.tabs.more}</TabButton></TabTrigger>
        </Bar>
      </TabList>
      <TabSlot style={{ flex: 1 }} />
    </Tabs>
  );
}

const s = StyleSheet.create({
  bar: { width: '100%', flexDirection: 'row', alignItems: 'center', gap: space.l, paddingHorizontal: space.l, height: 56, borderBottomWidth: StyleSheet.hairlineWidth },
  brand: { fontFamily: font.displayBold, fontSize: 18 },
  tabs: { flex: 1, minWidth: 0 },
  tab: { paddingHorizontal: space.m, height: 56, justifyContent: 'center', borderBottomWidth: 3 },
  lang: { borderWidth: 1, borderRadius: 3, paddingHorizontal: space.s, paddingVertical: 4 },
});
