import * as Sharing from 'expo-sharing';
import { useRef, type ComponentRef } from 'react';
import { Text, View } from 'react-native';
import { captureRef } from 'react-native-view-shot';

import { palettes, font } from '@/theme';

export type ShareCard = { kicker: string; title: string; label: string; line: string; foot: string };

/* Renders the card off screen, captures it, opens the share sheet. Returns false: nothing was downloaded. */
export function useShareImage(card: ShareCard) {
  const ref = useRef<ComponentRef<typeof View>>(null), c = palettes.light;
  const node = (
    <View pointerEvents="none" style={{ position: 'absolute', left: -10000, top: 0 }}>
      <View ref={ref} collapsable={false} style={{ width: 540, height: 675, backgroundColor: c.prussian, padding: 44, justifyContent: 'space-between' }}>
        <View style={{ gap: 22 }}>
          <Text style={{ fontFamily: font.display, fontSize: 16, letterSpacing: 1.6, color: c.hi, textTransform: 'uppercase' }}>{card.kicker}</Text>
          <Text style={{ fontFamily: font.displayBold, fontSize: 36, lineHeight: 42, color: c.prussianInk }}>{card.title}</Text>
          <View style={{ width: 64, height: 5, borderRadius: 3, backgroundColor: c.hi }} />
          <Text style={{ fontFamily: font.display, fontSize: 15, letterSpacing: 1.2, color: c.prussianInk, opacity: 0.75, textTransform: 'uppercase' }}>{card.label}</Text>
          <Text style={{ fontFamily: font.text, fontSize: 24, lineHeight: 34, color: c.prussianInk }}>{card.line}</Text>
        </View>
        <Text style={{ fontFamily: font.display, fontSize: 15, color: c.prussianInk, opacity: 0.75 }}>{card.foot}</Text>
      </View>
    </View>
  );
  const share = async () => {
    const uri = await captureRef(ref, { format: 'png', quality: 1, width: 1080 });
    await Sharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: card.title });
    return false;
  };
  return { node, share };
}
