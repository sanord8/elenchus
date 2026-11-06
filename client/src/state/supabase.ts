import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import * as Linking from 'expo-linking';
import { AppState, Platform } from 'react-native';

/* Publishable key: safe in the client by design; RLS guards every table. Never put the secret key here. */
const URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? 'https://nebevbgijklzsqsvgjpn.supabase.co';
const KEY = process.env.EXPO_PUBLIC_SUPABASE_KEY ?? 'sb_publishable_m0-LU8xbZw7uVtxVRTa3sA_CzqgE8iu';
const server = Platform.OS === 'web' && typeof window === 'undefined';

export const supabase = createClient(URL, KEY, {
  auth: {
    storage: Platform.OS === 'web' ? undefined : AsyncStorage,
    autoRefreshToken: !server,
    persistSession: !server,
    detectSessionInUrl: Platform.OS === 'web' && !server,
  },
});

if (Platform.OS !== 'web') {
  AppState.addEventListener('change', s => (s === 'active' ? supabase.auth.startAutoRefresh() : supabase.auth.stopAutoRefresh()));
}

export type Profile = { id: string; display_name: string; role: 'contributor' | 'editor'; age_ok: boolean; licence_ok: boolean; consent_at: string };
export type Submission = {
  id: string; author: string | null; kind: 'question' | 'answer'; question_id: string | null; lang: 'es' | 'en';
  title: string; body: string; status: 'pending' | 'approved' | 'rejected'; editor_note: string | null; created_at: string;
};

export const redirectTo = () => (Platform.OS === 'web' ? `${window.location.origin}/account` : Linking.createURL('/account'));

/* Native: the email link opens trq://account#access_token=…&refresh_token=… */
export async function sessionFromUrl(url: string | null) {
  const h = url?.split('#')[1];
  if (!h) return;
  const p = new URLSearchParams(h), access_token = p.get('access_token'), refresh_token = p.get('refresh_token');
  if (access_token && refresh_token) await supabase.auth.setSession({ access_token, refresh_token });
}
