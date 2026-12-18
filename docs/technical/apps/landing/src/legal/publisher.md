# publisher.ts

**Path:** `apps/landing/src/legal/publisher.ts`

Who publishes Nakiros, and the day the legal texts last changed.

## Exports

### `PUBLISHER`

```ts
export const PUBLISHER = { owner, trade, siren, address, email, phone, mediator, withdrawal }
```

Who publishes Nakiros, as the law requires it on the site. Every legal text
reads these facts from here. A `null` is a blank only the publisher can fill:
it shows highlighted on the page and is listed at the end of every build.

### `Fact`

```ts
export type Fact = keyof typeof PUBLISHER;
```

A fact a legal text can quote, written `{{name}}` in the text.

### `UPDATED`

```ts
export const UPDATED: string
```

Day the legal texts last changed. Set by hand, with the texts.

### `blanks`

```ts
export const blanks: () => Fact[]
```

The facts still missing. The texts must not go live while there is one.
