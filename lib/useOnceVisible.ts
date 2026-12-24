import { useEffect, useRef } from 'react';

/** Runs `callback` once, `delay` ms after the element is mostly on screen. */
export function useOnceVisible<T extends Element>(
  callback: () => void,
  delay = 0,
) {
  const ref = useRef<T>(null);
  const latest = useRef(callback);

  useEffect(() => {
    latest.current = callback;
  });

  useEffect(() => {
    const node = ref.current;
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = setTimeout(() => latest.current(), delay);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [delay]);

  return ref;
}
