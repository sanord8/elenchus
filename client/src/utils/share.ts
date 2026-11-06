import * as Clipboard from 'expo-clipboard';
import * as Linking from 'expo-linking';
import { Platform, Share } from 'react-native';

const WEB = process.env.EXPO_PUBLIC_WEB_URL;
export const linkTo = (path: string) =>
  Platform.OS === 'web' ? `${window.location.origin}${path}` : WEB ? `${WEB.replace(/\/$/, '')}${path}` : Linking.createURL(path);

/* Native: system share sheet. Web: Web Share API when present, else clipboard. Returns true when copied. */
export async function shareText(message: string, url?: string): Promise<boolean> {
  const full = url ? `${message}\n\n${url}` : message;
  if (Platform.OS !== 'web') { await Share.share({ message: full }); return false; }
  const nav = navigator as Navigator & { share?: (d: { text: string; url?: string }) => Promise<void> };
  if (nav.share) { try { await nav.share({ text: message, url }); return false; } catch { /* cancelled or blocked */ } }
  await Clipboard.setStringAsync(full);
  return true;
}
