import type { ReactNode } from 'react';

/** A 4:5 slide background. Scenes keep their top 45% calm: the post's words go there. */
export function Scene({ bg, children }: { bg: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <rect width="400" height="500" fill={bg} />
      {children}
    </svg>
  );
}

/** Points of a regular ring, rounded so the server and the browser write the same markup. */
export const ring = (n: number, r: number, turn = 0): [number, number][] =>
  Array.from({ length: n }, (_, i) => {
    const a = turn + (i * Math.PI * 2) / n;
    return [Math.round(Math.cos(a) * r * 10) / 10, Math.round(Math.sin(a) * r * 10) / 10];
  });
