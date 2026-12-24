'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

/** Waits to draw heavy parts until their section is on screen. The space is held, so nothing jumps. */
export function Near({ height, children }: { height: number; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const see = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true));
    // The phone and desktop layouts are both in the page. The hidden one has no size, so it never loads.
    const size = new ResizeObserver(() => {
      if (el.getClientRects().length) see.observe(el.closest('section') ?? el);
      else see.disconnect();
    });
    size.observe(el);
    return () => {
      see.disconnect();
      size.disconnect();
    };
  }, [near]);
  return <span ref={ref} className="grid min-w-0 content-start" style={{ minHeight: height }}>{near && children}</span>;
}
