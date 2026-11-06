import Svg, { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';

import { useColors } from '@/theme';

const hidden = process.env.EXPO_OS === 'web' ? { 'aria-hidden': true } : { accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const };

/* Generic, hand-drawn marks. Never trademarked logos. */
export function Mark({ id, size = 40 }: { id?: string; size?: number }) {
  const c = useColors(), ink = c.prussianInk, hi = c.hi;
  const shapes: Record<string, React.ReactNode> = {
    cross: <Path d="M18 6h4v10h8v4h-8v14h-4V20h-8v-4h8z" fill={ink} />,
    'cross-orthodox': <Path d="M18 4h4v4h6v3h-6v6h8v3h-8v6.5l5-1.6.9 2.9-5.9 1.9V36h-4v-6.5l-5 1.6-.9-2.9 5.9-1.9V20h-8v-3h8v-6h-6V8h6z" fill={ink} />,
    keys: <G stroke={ink} strokeWidth={2.6} fill="none" strokeLinecap="round"><Circle cx={11} cy={11} r={4.5} /><Circle cx={29} cy={11} r={4.5} /><Path d="M14 14l17 17M26 14L9 31M27 27l3-3M13 27l-3-3" /></G>,
    'open-book': <G stroke={ink} strokeWidth={2.2} fill="none" strokeLinejoin="round"><Path d="M20 11c-4-3-9-3-14-2v21c5-1 10-1 14 2 4-3 9-3 14-2V9c-5-1-10-1-14 2zM20 11v21" /></G>,
    trumpet: <G stroke={ink} strokeWidth={2.2} fill="none" strokeLinejoin="round"><Path d="M20 4v6M14 36l2-20h8l2 20zM12 36h16M17 16l3-6 3 6" /></G>,
    tower: <G stroke={ink} strokeWidth={2.2} fill="none" strokeLinejoin="round"><Rect x={9} y={8} width={22} height={24} rx={3} /><Path d="M13 15h14M13 20h14M13 25h10" /></G>,
    'star-david': <G stroke={ink} strokeWidth={2.4} fill="none" strokeLinejoin="round"><Path d="M20 5l13 22H7zM20 35L7 13h26z" /></G>,
    crescent: <G><Circle cx={18} cy={20} r={12} fill={ink} /><Circle cx={23} cy={18} r={10.5} fill={c.prussian} /><Path d="M30 15l1.2 3.4 3.6.1-2.9 2.2 1 3.5-2.9-2.1-3 2.1 1.1-3.5-2.9-2.2 3.6-.1z" fill={ink} /></G>,
    om: <SvgText x={20} y={30} fontSize={28} fill={ink} textAnchor="middle">ॐ</SvgText>,
    wheel: <G stroke={ink} strokeWidth={2.2} fill="none"><Circle cx={20} cy={20} r={13} /><Circle cx={20} cy={20} r={3} />{[0, 45, 90, 135].map(a => <Path key={a} d="M20 7v26" transform={`rotate(${a} 20 20)`} />)}</G>,
    'cross-coptic': <G fill={ink}><Path d="M18 11h4v18h-4zM11 18h18v4H11z" /><Path d="M14 8h12l-4 4h-4zM14 32h12l-4-4h-4zM8 14v12l4-4v-4zM32 14v12l-4-4v-4z" /></G>,
    rose: <G stroke={ink} strokeWidth={2} fill="none"><Circle cx={20} cy={20} r={13} />{[0, 72, 144, 216, 288].map(a => <Circle key={a} cx={20} cy={12} r={5} transform={`rotate(${a} 20 20)`} />)}<Circle cx={20} cy={20} r={4} fill={hi} stroke="none" /></G>,
    bush: <G stroke={ink} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round"><Path d="M20 34V22M20 22l-7-6M20 22l7-6M20 27l-9-2M20 27l9-2M12 34h16" /><Path d="M20 6c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z" fill={hi} stroke="none" /></G>,
    mitre: <G stroke={ink} strokeWidth={2.2} fill="none" strokeLinejoin="round"><Path d="M11 32V16l9-10 9 10v16zM11 26h18M20 10v16M16 15h8" /></G>,
    water: <G stroke={ink} strokeWidth={2.2} fill="none" strokeLinecap="round"><Path d="M20 6c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15z" /><Path d="M7 32c3-2 5-2 8 0s5 2 8 0 5-2 8 0" /></G>,
    dove: <G fill={ink}><Path d="M6 20c6-1 10 1 13 4 2-6 7-12 15-14-3 4-4 8-5 11 2 0 4 1 5 2-4 1-7 3-10 6l-4 4-1-4c-5-1-10-4-13-9z" /></G>,
    khanda: <G stroke={ink} strokeWidth={2.2} fill="none" strokeLinecap="round"><Path d="M20 5v26M17 9l3-4 3 4" /><Circle cx={20} cy={20} r={6.5} /><Path d="M12 9c-6 6-6 16 0 22M28 9c6 6 6 16 0 22M13 33l4-3M27 33l-4-3" /></G>,
    'star-nine': <Path d={Array.from({ length: 18 }, (_, i) => { const r = i % 2 ? 7 : 14, a = (i * Math.PI) / 9 - Math.PI / 2; return `${i ? 'L' : 'M'}${(20 + r * Math.cos(a)).toFixed(1)} ${(20 + r * Math.sin(a)).toFixed(1)}`; }).join('') + 'Z'} fill="none" stroke={ink} strokeWidth={2} strokeLinejoin="round" />,
    menorah: <G stroke={ink} strokeWidth={2} fill="none" strokeLinecap="round"><Path d="M20 10v22M14 32h12M8 12c0 8 5 12 12 12s12-4 12-12M12 12c0 6 3 9 8 9s8-3 8-9M16 12c0 4 2 6 4 6s4-2 4-6" /><Circle cx={20} cy={8} r={1.6} fill={hi} stroke="none" /></G>,
    scroll: <G stroke={ink} strokeWidth={2.2} fill="none" strokeLinejoin="round"><Rect x={8} y={9} width={6} height={22} rx={3} /><Rect x={26} y={9} width={6} height={22} rx={3} /><Path d="M14 12h12v16H14M17 16h6M17 20h6M17 24h4" /></G>,
    candles: <G stroke={ink} strokeWidth={2.2} fill="none" strokeLinejoin="round"><Rect x={11} y={17} width={6} height={16} rx={1} /><Rect x={23} y={17} width={6} height={16} rx={1} /><Path d="M14 9c2 3 2 5 0 6-2-1-2-3 0-6zM26 9c2 3 2 5 0 6-2-1-2-3 0-6z" fill={hi} stroke="none" /><Path d="M8 33h24" /></G>,
    atom: <G stroke={ink} strokeWidth={1.8} fill="none"><Path d="M7 20c0-4 6-7 13-7s13 3 13 7-6 7-13 7-13-3-13-7z" /><Path d="M7 20c0-4 6-7 13-7s13 3 13 7-6 7-13 7-13-3-13-7z" transform="rotate(60 20 20)" /><Path d="M7 20c0-4 6-7 13-7s13 3 13 7-6 7-13 7-13-3-13-7z" transform="rotate(120 20 20)" /><Circle cx={20} cy={20} r={2.2} fill={hi} stroke="none" /></G>,
  };
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" {...hidden}>
      <Rect width={40} height={40} rx={8} fill={c.prussian} />
      {shapes[id ?? ''] ?? <Circle cx={20} cy={20} r={6} fill={hi} />}
    </Svg>
  );
}
