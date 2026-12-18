# Scene.tsx

**Path:** `apps/landing/src/art/Scene.tsx`

Shared frame and geometry helper of the post scenes.

## Exports

### `Scene`

```ts
export function Scene({ bg, children }: { bg: string; children: ReactNode })
```

A 4:5 slide background. Scenes keep their top 45% calm: the post's words go there.

### `ring`

```ts
export const ring = (n: number, r: number, turn = 0): [number, number][] => …
```

Points of a regular ring, rounded so the server and the browser write the same markup.
