import { createElement, useEffect, useRef } from 'react';

/** Characters drawn on this page. */
export type Kind = 'iris' | 'hestia' | 'hephaistos' | 'apollon';

/** Poses every character understands; each one plays its own version of them. */
export type Pose = 'awake' | 'waiting' | 'thinking' | 'flying' | 'ready' | 'sleeping';

/** Public surface of the web components in `@/assistants`. */
export interface AssistantElement extends HTMLElement {
  lookAt?(x: number, y: number): void;
  react?(): void;
  updateMotion?(): void;
  tick?(now: number): void;
}

const LOAD: Record<Kind, () => Promise<unknown>> = {
  iris: () => import('@/assistants/iris.js'),
  hestia: () => import('@/assistants/hestia.js'),
  hephaistos: () => import('@/assistants/hephaistos.js'),
  apollon: () => import('@/assistants/apollon.js'),
};

interface Props {
  kind: Kind;
  pose?: Pose;
  /** A palette name of the component, or a `#rrggbb` colour. */
  color?: string;
  /** Drops the light on the floor, for coloured or light grounds. */
  bare?: boolean;
  className?: string;
  /** Receives the element, to call `react()` on it. */
  onElement?(el: AssistantElement | null): void;
}

/**
 * One animated character. Its script loads when it comes near the screen, its
 * eyes follow the pointer, and it stops drawing while it is out of sight.
 */
export function Assistant({ kind, pose = 'awake', color = 'nakiros', bare, className, onElement }: Props) {
  const ref = useRef<AssistantElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    onElement?.(el);
    let gone = false;
    let seen = false;
    let wrapped = false;

    const wake = async () => {
      await LOAD[kind]();
      if (gone) return;
      if (!wrapped && el.tick) {
        wrapped = true;
        const tick = el.tick;
        el.tick = (now) => {
          if (seen && !gone) tick(now);
        };
      }
      el.updateMotion?.();
    };
    const watcher = new IntersectionObserver(
      ([entry]) => {
        const now = Boolean(entry?.isIntersecting);
        if (now && !seen) {
          seen = true;
          void wake();
        } else seen = now;
      },
      { rootMargin: '240px' },
    );
    watcher.observe(el);

    const look = (e: PointerEvent) => {
      if (!seen || e.pointerType === 'touch') return;
      const box = el.getBoundingClientRect();
      el.lookAt?.((e.clientX - box.x - box.width / 2) / 420, (e.clientY - box.y - box.height / 2) / 320);
    };
    window.addEventListener('pointermove', look, { passive: true });
    return () => {
      gone = true;
      watcher.disconnect();
      window.removeEventListener('pointermove', look);
      onElement?.(null);
    };
    // The element is the same for the whole life of the component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind]);

  return createElement(`nakiros-${kind}`, {
    ref,
    state: pose,
    color,
    bare: bare ? '' : undefined,
    class: className,
    'aria-hidden': 'true',
  });
}
