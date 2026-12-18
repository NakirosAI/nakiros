# trades.ts

**Path:** `apps/landing/src/lib/trades.ts`

Example trades of the demo, with their pictures and colours.

## Exports

### `Trade`

```ts
export type Trade = keyof Messages['trades']['items'];
```

Example trades of the demo; their words live in the locale bundles.

### `TRADES`

```ts
export const TRADES: { id: Trade; iris: string; slides: Slide[] }[]
```

The order of the picker, and the pictures of each post. Colours are in `styles/trades.css`.
