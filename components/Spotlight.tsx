'use client';

import { useEffect, useRef } from 'react';

export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    const host = node?.parentElement;
    if (!node || !host) return;

    const track = (e: PointerEvent) => {
      const box = host.getBoundingClientRect();
      node.style.setProperty('--x', `${e.clientX - box.left}px`);
      node.style.setProperty('--y', `${e.clientY - box.top}px`);
    };
    host.addEventListener('pointermove', track, { passive: true });
    return () => host.removeEventListener('pointermove', track);
  }, []);

  return <div ref={ref} aria-hidden className="spotlight" />;
}
