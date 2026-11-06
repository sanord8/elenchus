import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

import { font, radius, space, useColors } from '@/theme';

export function useFlash(): [string, (m: string) => void] {
  const [msg, set] = useState('');
  useEffect(() => { if (!msg) return; const id = setTimeout(() => set(''), 2200); return () => clearTimeout(id); }, [msg]);
  return [msg, set];
}

export function Flash({ msg }: { msg: string }) {
  const c = useColors();
  if (!msg) return null;
  return (
    <View accessibilityLiveRegion="polite" role="status" style={{ position: 'absolute', bottom: 24, alignSelf: 'center', backgroundColor: c.ink, borderRadius: radius.m, paddingHorizontal: space.l, paddingVertical: space.s }}>
      <Text style={{ fontFamily: font.display, color: c.paper }}>{msg}</Text>
    </View>
  );
}
