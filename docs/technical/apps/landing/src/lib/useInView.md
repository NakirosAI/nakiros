# useInView.ts

**Path:** `apps/landing/src/lib/useInView.ts`

True while at least `amount` of the element is on screen.

## Exports

### `useInView`

```ts
export function useInView<T extends Element>(amount = 0.4): [RefObject<T | null>, boolean]
```

True while at least `amount` of the element is on screen.
