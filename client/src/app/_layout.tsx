import { BricolageGrotesque_600SemiBold, BricolageGrotesque_700Bold } from '@expo-google-fonts/bricolage-grotesque';
import { Literata_400Regular, Literata_400Regular_Italic, Literata_600SemiBold, useFonts } from '@expo-google-fonts/literata';
import { NotoSerif_400Regular } from '@expo-google-fonts/noto-serif';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router/react-navigation';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import AppTabs from '@/components/app-tabs';
import { PrefsProvider } from '@/i18n';
import { SavedProvider } from '@/state/saved';
import { AuthProvider } from '@/state/auth';
import { palettes, useScheme } from '@/theme';

SplashScreen.preventAutoHideAsync();

function Themed() {
  const scheme = useScheme(), c = palettes[scheme], base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  return (
    <ThemeProvider value={{ ...base, colors: { ...base.colors, background: c.paper, card: c.paper, text: c.ink, border: c.rule, primary: c.link } }}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <AppTabs />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({ BricolageGrotesque_600SemiBold, BricolageGrotesque_700Bold, Literata_400Regular, Literata_400Regular_Italic, Literata_600SemiBold, NotoSerif_400Regular });
  useEffect(() => { if (loaded || error) SplashScreen.hideAsync(); }, [loaded, error]);
  if (!loaded && !error) return null;
  return <PrefsProvider><AuthProvider><SavedProvider><Themed /></SavedProvider></AuthProvider></PrefsProvider>;
}
