import { useColorScheme } from 'react-native';

import { usePrefs } from '@/i18n';

const light = {
  paper: '#edf0f3', paper2: '#e3e8ee', paper3: '#d8dfe7',
  ink: '#14233f', ink2: '#3f4f6b', muted: '#525f76', rule: '#c5cfdb',
  prussian: '#183c6e', prussianInk: '#e8eef6', grid: 'rgba(232,238,246,0.09)',
  hi: '#ffd84d', hiInk: '#14233f', link: '#1d4f96', head: '#183c6e', ok: '#1f6b4a', bad: '#9c2f22',
  pink: '#a61e4d', pinkLine: '#e64980', // pushback ("if they reply…"): text ≥5.3:1, line ≥3:1
};
const dark: typeof light = {
  paper: '#0f1828', paper2: '#132036', paper3: '#1a2a44',
  ink: '#dde5ef', ink2: '#a8b6c9', muted: '#8b99b0', rule: '#263652',
  prussian: '#0b2344', prussianInk: '#dfe8f3', grid: 'rgba(223,232,243,0.07)',
  hi: '#ffd84d', hiInk: '#14233f', link: '#8cb8f5', head: '#ffd84d', ok: '#6fd3a2', bad: '#f19a8b',
  pink: '#ff8fb8', pinkLine: '#ff8fb8',
};
export const palettes = { light, dark };
export type Palette = typeof light;

export const font = {
  display: 'BricolageGrotesque_600SemiBold',
  displayBold: 'BricolageGrotesque_700Bold',
  text: 'Literata_400Regular',
  textItalic: 'Literata_400Regular_Italic',
  textBold: 'Literata_600SemiBold',
  greek: 'NotoSerif_400Regular',
};
export const space = { xs: 4, s: 8, m: 12, l: 16, xl: 24, xxl: 32 } as const;
export const radius = { s: 3, m: 6, l: 12 } as const;
export const maxWidth = 760;
export const pageMax = 1600;
export const readable = 860;
export const WIDE = 900;

export function useScheme(): 'light' | 'dark' {
  const sys = useColorScheme(), { theme } = usePrefs();
  return theme === 'auto' ? (sys === 'dark' ? 'dark' : 'light') : theme;
}
export const useColors = () => palettes[useScheme()];
