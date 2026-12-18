# text.ts

**Path:** `apps/landing/src/legal/text.ts`

Reads a legal text from `legal/texts/<id>.<locale>.md` and fills in the publisher’s facts.

## Exports

### `LegalText`

```ts
export interface LegalText { title: string; brief: string; body: string; articles: string[] }
```

A legal text, split where its layout changes.

### `anchorOf`

```ts
export const anchorOf: (heading: string) => string
```

Anchor of a heading: « 3. Les prix » gives `3-les-prix`.

### `legalText`

```ts
export function legalText(id: LegalId, locale: Locale, labels: Partial<Record<Fact, string>>): LegalText
```

Reads a legal text and fills in the publisher’s facts. A missing one becomes
inline code holding `labels[fact]`, which the page shows as a blank.
