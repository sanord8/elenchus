'use dom';
import { useEffect, useRef } from 'react';

import '../dom/graph.css';

export type GraphSpec = { nodes: { id: string; k: string; head?: string; text: string; r: number; c: number }[]; edges: { from: string; to: string; k: string; label?: string }[] };

export default function Graph({ spec, labels, autoplay }: { spec: GraphSpec; labels: Record<string, string>; autoplay?: boolean; dom?: import('expo/dom').DOMProps }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require('../dom/graph-engine.js');
    const ctl = (window as any).TRQGraph.render(host.current, spec, { t: labels, minW: 170, maxW: 300 });
    if (autoplay) ctl.autoplay();
  }, [spec, labels, autoplay]);
  return <div ref={host} />;
}
