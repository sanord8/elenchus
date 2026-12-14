import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

import { Chip } from '@/components/ui';
import { usePrefs } from '@/i18n';
import { font, radius, space, useColors } from '@/theme';

const KEY = 'trq-install-dismissed', VISITS = 'trq-visits';
type Deferred = Event & { prompt: () => Promise<void> };

/* Web only: a small dismissible card on the home screen offering to install the app (Android/desktop Chrome via beforeinstallprompt; iOS Safari gets the Share hint). */
export function InstallPrompt() {
  const { t } = usePrefs(), c = useColors();
  const [ev, setEv] = useState<Deferred | null>(null);
  const [gone, setGone] = useState(true);

  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone;
    let dismissed = false, visits = 1;
    try { dismissed = !!localStorage.getItem(KEY); visits = Number(localStorage.getItem(VISITS) || 0) + 1; localStorage.setItem(VISITS, String(visits)); } catch {}
    // Not on the very first visit: someone with a quick doubt should get their answer first.
    if (standalone || dismissed || visits < 2 || window.innerWidth > 900) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const ua = navigator.userAgent;
    if (/iPad|iPhone|iPod/.test(ua) && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua)) timer = setTimeout(() => setGone(false), 0);
    const on = (e: Event) => { e.preventDefault(); setEv(e as Deferred); setGone(false); };
    window.addEventListener('beforeinstallprompt', on);
    return () => { clearTimeout(timer); window.removeEventListener('beforeinstallprompt', on); };
  }, []);

  if (gone) return null;
  const close = () => { try { localStorage.setItem(KEY, '1'); } catch {} setGone(true); };
  const install = async () => { await ev?.prompt(); close(); };
  return (
    <View style={{ borderWidth: 1, borderColor: c.rule, backgroundColor: c.paper2, borderRadius: radius.m, padding: space.l, gap: space.s, marginBottom: space.l }}>
      <Text accessibilityRole="header" style={{ fontFamily: font.display, color: c.ink, fontSize: 16 }}>{t.installTitle}</Text>
      <Text style={{ fontFamily: font.text, color: c.ink2, fontSize: 15, lineHeight: 22 }}>{ev ? t.installBody : t.installIos}</Text>
      <View style={{ flexDirection: 'row', gap: space.s, flexWrap: 'wrap' }}>
        {ev && <Chip label={t.installBtn} on onPress={install} />}
        <Chip label={t.installNo} onPress={close} />
      </View>
    </View>
  );
}
