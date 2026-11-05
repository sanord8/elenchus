import { Stack } from 'expo-router/stack';

import { usePrefs } from '@/i18n';
import { font, useColors } from '@/theme';

export const unstable_settings = {
  home: { initialRouteName: 'index' },
  questions: { initialRouteName: 'questions' },
  beliefs: { initialRouteName: 'beliefs' },
  library: { initialRouteName: 'library' },
  more: { initialRouteName: 'more' },
};

export default function SharedStack({ segment }: { segment: string }) {
  const { t } = usePrefs(), c = useColors();
  const tab = segment.slice(1, -1) as 'home' | 'questions' | 'beliefs' | 'library' | 'more';
  const web = process.env.EXPO_OS === 'web';
  return (
    <Stack screenOptions={{
      headerShown: !web,
      headerShadowVisible: false,
      headerBackButtonDisplayMode: 'minimal',
      headerTintColor: c.ink,
      headerStyle: { backgroundColor: c.paper },
      headerTitleStyle: { fontFamily: font.display, color: c.ink },
      headerLargeTitleStyle: { fontFamily: font.displayBold, color: c.ink },
      contentStyle: { backgroundColor: c.paper },
    }}>
      {tab === 'home' && <Stack.Screen name="index" options={{ title: t.title }} />}
      {tab === 'questions' && <Stack.Screen name="questions" options={{ title: t.tabs.questions, headerLargeTitleEnabled: true }} />}
      {tab === 'beliefs' && <Stack.Screen name="beliefs" options={{ title: t.tabs.beliefs, headerLargeTitleEnabled: true }} />}
      {tab === 'library' && <Stack.Screen name="library" options={{ title: t.tabs.library, headerLargeTitleEnabled: true }} />}
      {tab === 'more' && <Stack.Screen name="more" options={{ title: t.tabs.more, headerLargeTitleEnabled: true }} />}
      <Stack.Screen name="q/[id]" options={{ title: '' }} />
    </Stack>
  );
}
