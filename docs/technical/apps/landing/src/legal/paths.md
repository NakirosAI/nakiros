# paths.ts

**Path:** `apps/landing/src/legal/paths.ts`

The legal texts and their public addresses.

## Exports

### `LegalId`

```ts
export type LegalId = 'notice' | 'terms' | 'sales' | 'privacy';
```

The legal texts: notice, terms of use, terms of sale, privacy policy.

### `LEGAL_PATHS`

```ts
export const LEGAL_PATHS: Record<Locale, Record<LegalId, string>>
```

Public address of each legal text. One static page is prerendered per entry.

### `LEGAL_IDS`

```ts
export const LEGAL_IDS: LegalId[]
```

Legal texts in the order the footer lists them.

### `legalAt`

```ts
export function legalAt(pathname: string): LegalId | undefined
```

Legal text served at a given pathname, if any.
