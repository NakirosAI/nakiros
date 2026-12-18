# hollow.ts

**Path:** `apps/landing/src/lib/hollow.ts`

Finds ready-made phrases in a sentence, locally and without AI. Used by `PhraseTest`.

## Exports

### `Question`

```ts
export type Question = keyof Messages['test']['questions'];
```

What Iris asks next, depending on the kind of phrase she crossed out.

### `Piece`

```ts
export interface Piece {
  text: string;
  asks?: Question;
}
```

A stretch of the sentence; `asks` is set when anyone could have written it.

### `readSentence`

```ts
export function readSentence(text: string, locale: Locale): Piece[]
```

Splits a sentence into what stays and what anyone could have written.

### `hasDetail`

```ts
export const hasDetail = (text: string) => …
```

A number is the simplest sign of a detail that belongs to someone.

### `isSentence`

```ts
export const isSentence = (text: string) => …
```

Below this, there is no sentence to judge yet.
