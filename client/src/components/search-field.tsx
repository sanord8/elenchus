import { TextInput, useWindowDimensions, type TextInputProps } from 'react-native';

import { font, radius, space, useColors, WIDE } from '@/theme';

export function SearchField(p: TextInputProps) {
  const c = useColors(), wide = useWindowDimensions().width >= WIDE;
  return (
    <TextInput
      autoCorrect={false}
      autoCapitalize="none"
      clearButtonMode="while-editing"
      returnKeyType="search"
      placeholderTextColor={c.muted}
      {...p}
      style={[{ fontFamily: font.text, fontSize: 17, color: c.ink, backgroundColor: c.paper2, borderColor: c.rule, borderWidth: 1, borderRadius: radius.m, paddingHorizontal: space.m, paddingVertical: space.m }, wide && { maxWidth: 760 }, p.style]}
    />
  );
}
