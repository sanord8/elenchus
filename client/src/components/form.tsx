import { Pressable, TextInput, View, type TextInputProps } from 'react-native';

import { Txt } from '@/components/ui';
import { font, radius, space, useColors } from '@/theme';

export function Field({ label, hint, ...p }: TextInputProps & { label: string; hint?: string }) {
  const c = useColors();
  return (
    <View style={{ gap: space.xs }}>
      <Txt v="label">{label}</Txt>
      <TextInput accessibilityLabel={label} placeholder={hint} placeholderTextColor={c.muted} {...p}
        style={[{ fontFamily: font.text, fontSize: 17, color: c.ink, backgroundColor: c.paper2, borderColor: c.rule, borderWidth: 1, borderRadius: radius.m, padding: space.m, minHeight: p.multiline ? 140 : undefined, textAlignVertical: p.multiline ? 'top' : 'center' }, p.style]} />
    </View>
  );
}

export function Check({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) {
  const c = useColors();
  return (
    <Pressable onPress={() => onChange(!on)} accessibilityRole="checkbox" accessibilityState={{ checked: on }} style={{ flexDirection: 'row', gap: space.m, alignItems: 'flex-start' }}>
      <View style={{ width: 22, height: 22, marginTop: 3, borderRadius: radius.s, borderWidth: 2, borderColor: on ? c.prussian : c.muted, backgroundColor: on ? c.prussian : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        {on && <Txt style={{ color: c.prussianInk, fontSize: 14, lineHeight: 16 }}>✓</Txt>}
      </View>
      <Txt v="small" style={{ flex: 1 }}>{label}</Txt>
    </Pressable>
  );
}
