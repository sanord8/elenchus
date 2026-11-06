import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

type Kind = 'q' | 'r';
type Saved = Record<Kind, string[]>;
type Ctx = { saved: Saved; has: (k: Kind, id: string) => boolean; toggle: (k: Kind, id: string) => boolean };
const C = createContext<Ctx | null>(null);
const KEY = 'trq-saved';

export function SavedProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Saved>({ q: [], r: [] });
  const [ready, setReady] = useState(false);
  useEffect(() => {
    AsyncStorage.getItem(KEY).then(s => { const p = s ? JSON.parse(s) : {}; setSaved({ q: Array.isArray(p.q) ? p.q : [], r: Array.isArray(p.r) ? p.r : [] }); })
      .catch(() => {}).finally(() => setReady(true));
  }, []);
  useEffect(() => { if (ready) AsyncStorage.setItem(KEY, JSON.stringify(saved)).catch(() => {}); }, [ready, saved]);
  const has = useCallback((k: Kind, id: string) => saved[k].includes(id), [saved]);
  const toggle = useCallback((k: Kind, id: string) => {
    const on = !saved[k].includes(id);
    setSaved(s => ({ ...s, [k]: on ? [...s[k], id] : s[k].filter(x => x !== id) }));
    return on;
  }, [saved]);
  return <C.Provider value={useMemo(() => ({ saved, has, toggle }), [saved, has, toggle])}>{children}</C.Provider>;
}

export const useSaved = () => { const c = useContext(C); if (!c) throw new Error('SavedProvider missing'); return c; };
