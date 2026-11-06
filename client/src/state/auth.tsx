import type { Session } from '@supabase/supabase-js';
import * as Linking from 'expo-linking';
import { Platform } from 'react-native';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

import { COMMUNITY } from '@/config';

import { sessionFromUrl, supabase, type Profile } from './supabase';

type Auth = { session: Session | null; profile: Profile | null; ready: boolean; reload: () => Promise<void> };
const Ctx = createContext<Auth>({ session: null, profile: null, ready: false, reload: async () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null), [profile, setProfile] = useState<Profile | null>(null), [ready, setReady] = useState(false);
  const load = useCallback(async (s: Session | null) => {
    setSession(s);
    setProfile(s ? ((await supabase.from('profiles').select('*').eq('id', s.user.id).maybeSingle()).data as Profile | null) : null);
    setReady(true);
  }, []);
  useEffect(() => {
    if (!COMMUNITY) return;
    supabase.auth.getSession().then(({ data }) => load(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => { setTimeout(() => load(s), 0); });
    if (Platform.OS !== 'web') Linking.getInitialURL().then(sessionFromUrl);
    const link = Platform.OS !== 'web' ? Linking.addEventListener('url', e => sessionFromUrl(e.url)) : null;
    return () => { data.subscription.unsubscribe(); link?.remove(); };
  }, [load]);
  const reload = useCallback(() => load(session), [load, session]);
  return <Ctx.Provider value={{ session, profile, ready, reload }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
