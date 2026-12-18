# entry-server.tsx

**Path:** `apps/landing/src/entry-server.tsx`

Build-time entry used by `scripts/prerender.mjs` to write the static HTML and head tags of each page.

## Exports

### `Page`

```ts
export interface Page { locale: Locale; path: string; legal?: LegalId }
```

A page to write: the landing page, or a legal text when `legal` is set.

### `PAGES`

```ts
export const PAGES: Page[]
```

Pages to write, read by `scripts/prerender.mjs`.

### `LEGAL_BLANKS`

```ts
export const LEGAL_BLANKS: Fact[]
```

Facts the legal texts still miss, for the build to report.

### `render`

```ts
export function render(page: Page)
```

The head tags and the body of one page.
