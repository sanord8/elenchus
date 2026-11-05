import { NativeTabs } from 'expo-router/native-tabs';

import { usePrefs } from '@/i18n';
import { useColors } from '@/theme';

export default function AppTabs() {
  const { t } = usePrefs(), c = useColors();
  return (
    <NativeTabs backgroundColor={c.paper} indicatorColor={c.paper3} tintColor={c.ink} minimizeBehavior="onScrollDown">
      <NativeTabs.Trigger name="(home)">
        <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} md="home" />
        <NativeTabs.Trigger.Label>{t.tabs.home}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="(questions)">
        <NativeTabs.Trigger.Icon sf={{ default: 'questionmark.bubble', selected: 'questionmark.bubble.fill' }} md="forum" />
        <NativeTabs.Trigger.Label>{t.tabs.questions}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="(beliefs)">
        <NativeTabs.Trigger.Icon sf={{ default: 'globe', selected: 'globe' }} md="public" />
        <NativeTabs.Trigger.Label>{t.tabs.beliefs}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="(library)">
        <NativeTabs.Trigger.Icon sf={{ default: 'books.vertical', selected: 'books.vertical.fill' }} md="local_library" />
        <NativeTabs.Trigger.Label>{t.tabs.library}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="(more)">
        <NativeTabs.Trigger.Icon sf="ellipsis.circle" md="more_horiz" />
        <NativeTabs.Trigger.Label>{t.tabs.more}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
