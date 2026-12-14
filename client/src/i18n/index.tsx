import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { enLoaded, loadEnglish, type Lang } from '@/content';
import { U } from './app-strings';
import { C } from './privacy-strings';
import { T } from './strings';

export type ThemePref = 'auto' | 'light' | 'dark';
const dict = { es: { ...T.es, ...U.es, ...C.es }, en: { ...T.en, ...U.en, ...C.en } };
export type Strings = typeof dict.es;

const deviceLang = (): Lang => (getLocales()[0]?.languageCode === 'en' ? 'en' : 'es');
type Prefs = { lang: Lang; theme: ThemePref; setLang: (l: Lang) => void; setTheme: (t: ThemePref) => void; t: Strings };
const Ctx = createContext<Prefs | null>(null);
const KEY = 'trq-prefs';

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [want, setLang] = useState<Lang>(deviceLang);
  const [enOk, setEnOk] = useState(enLoaded);
  // English text is a separate download: keep showing Spanish until it has arrived.
  useEffect(() => { if (want === 'en' && !enOk) loadEnglish().then(() => setEnOk(true)).catch(() => {}); }, [want, enOk]);
  const lang: Lang = want === 'en' && enOk ? 'en' : 'es';
  const [theme, setTheme] = useState<ThemePref>('auto');
  const [ready, setReady] = useState(false);
  useEffect(() => {
    AsyncStorage.getItem(KEY).then(s => {
      const p = s ? JSON.parse(s) : {};
      if (p.lang === 'es' || p.lang === 'en') setLang(p.lang);
      if (['auto', 'light', 'dark'].includes(p.theme)) setTheme(p.theme);
    }).catch(() => {}).finally(() => setReady(true));
  }, []);
  useEffect(() => { if (ready) AsyncStorage.setItem(KEY, JSON.stringify({ lang: want, theme })).catch(() => {}); }, [ready, want, theme]);
  useEffect(() => { if (typeof document !== 'undefined') document.documentElement.lang = lang; }, [lang]);
  const value = useMemo(() => ({ lang, theme, setLang, setTheme, t: dict[lang] as Strings }), [lang, theme]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const usePrefs = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('PrefsProvider missing');
  return c;
};
