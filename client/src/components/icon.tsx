import Svg, { Circle, Defs, Path, Pattern, Rect } from 'react-native-svg';

import { useColors } from '@/theme';

const hidden = process.env.EXPO_OS === 'web' ? ({ 'aria-hidden': true } as object) : ({ accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' } as object);

/* One stroke style for the whole app (24px grid, 2px round line), matching the hand-drawn marks in mark.tsx. */
const SHAPES: Record<string, string> = {
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L21 21',
  home: 'M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10',
  chat: 'M4 5h16v11h-9l-5 4v-4H4z',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3.5 3.2 3.5 14.8 0 18M12 3c-3.5 3.2-3.5 14.8 0 18',
  book: 'M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  question: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.8.4-1.1.9-1.1 1.8M12 17h.01',
  scale: 'M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z',
  cross: 'M12 3v18M6 9h12',
  compass: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z',
  moon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
  doc: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7',
  star: 'M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.8 6.4 20l1.3-6.2L3 9.5l6.3-.7z',
  church: 'M4 21V10l8-6 8 6v11M9 21v-6a3 3 0 0 1 6 0v6',
  warning: 'M12 3l10 18H2zM12 10v5M12 18h.01',
  sprout: 'M12 21V11M12 11c0-4 3-6 7-6 0 4-3 6-7 6M12 15c0-3-2-5-6-5 0 3 2 5 6 5',
  david: 'M12 3l8 14H4zM12 21L4 7h16z',
  one: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 12h.01',
  bookmark: 'M7 3h10v18l-5-4-5 4z',
  share: 'M12 15V3M8 7l4-4 4 4M5 12v8h14v-8',
  route: 'M12 3v18M5 6h11l3 3-3 3H5z',
  cards: 'M3 8h13v12H3zM8 8V5a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-4',
  chevron: 'M9 6l6 6-6 6',
};

/* Topic and tradition ids to icons. Anything unknown falls back to a question mark. */
export const GROUP_ICON: Record<string, string> = {
  skeptic: 'question', culture: 'scale', bible: 'book', salvation: 'cross', spiritual: 'compass', doubts: 'chat',
  islam: 'moon', jw: 'doc', lds: 'star', catholic: 'church', difficulties: 'warning', progressive: 'sprout', jewish: 'david', oneness: 'one',
};

export function Icon({ name, size = 22, color, strokeWidth = 2 }: { name: string; size?: number; color?: string; strokeWidth?: number }) {
  const c = useColors();
  const d = SHAPES[name] ?? SHAPES.question;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color ?? c.ink} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
      {...hidden}>
      <Path d={d} />
    </Svg>
  );
}

/* Faint blueprint grid for dark hero cards; sits behind the content. */
export function GridBg() {
  const c = useColors();
  return (
    <Svg pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} width="100%" height="100%"
      {...hidden}>
      <Defs>
        <Pattern id="grid" width={22} height={22} patternUnits="userSpaceOnUse">
          <Path d="M22 0H0V22" fill="none" stroke={c.grid} strokeWidth={1} />
        </Pattern>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#grid)" />
    </Svg>
  );
}

/* Rounded tile that holds an icon, tinted like the paper cards. */
export function IconTile({ name, size = 36 }: { name: string; size?: number }) {
  const c = useColors();
  return (
    <Svg width={size} height={size} viewBox="0 0 36 36" {...hidden}>
      <Rect width={36} height={36} rx={9} fill={c.prussian} />
      <Circle cx={30} cy={6} r={2.2} fill={c.hi} />
      <Svg x={7} y={7} width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={c.prussianInk} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <Path d={SHAPES[name] ?? SHAPES.question} />
      </Svg>
    </Svg>
  );
}
