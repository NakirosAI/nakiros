# I18nProvider.tsx

**Path:** `apps/landing/src/i18n/I18nProvider.tsx`

Locales, their addresses, the provider and the `useI18n` hook.

## Exports

### `Locale`

```ts
export type Locale = 'fr' | 'en';
```

Locales the landing page is published in.

### `Messages`

```ts
export type Messages = typeof fr;
```

Shape of a bundle. French is the authoring language; English must match it.

### `PATHS`

```ts
export const PATHS: Record<Locale, string>
```

Public address of each locale. One static page is prerendered per entry.

### `localeAt`

```ts
export const localeAt = (pathname: string): Locale => …
```

Locale served at a given pathname.

### `messagesOf`

```ts
export const messagesOf = (locale: Locale): Messages => …
```

Bundle of a locale, for code running outside React (the prerendered head).

### `I18nProvider`

```ts
export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode })
```

Root provider. The address decides the locale, so a page never flips language after load.

### `useI18n`

```ts
export function useI18n(): I18nContextValue
```

Active locale and its messages. Throws outside an `I18nProvider`.
