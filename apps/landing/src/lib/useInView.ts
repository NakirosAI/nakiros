import { useEffect, useRef, useState, type RefObject } from 'react';

/** True while at least `amount` of the element is on screen. */
export function useInView<T extends Element>(amount = 0.4): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const watcher = new IntersectionObserver(([entry]) => setSeen(Boolean(entry?.isIntersecting)), { threshold: amount });
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, [amount]);
  return [ref, seen];
}
