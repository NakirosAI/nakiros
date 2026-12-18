# src/

**Path:** `apps/landing/src/`

Source of the Nakiros marketing site: one page written as a conversation with Iris, prerendered in French (`/`) and English (`/en/`), and the legal texts.

`assistants/` holds the characters as standalone web components, copied unchanged from the Nakiros Studio sources. `styles/` holds one stylesheet per section.

## Subfolders

- [art/](./art/README.md) — SVG scenes of the example posts, three per made-up brand.
- [components/](./components/README.md) — The sections of the page, in reading order in `App.tsx`, and the pieces they share.
- [i18n/](./i18n/README.md) — Locale provider and `useI18n` hook.
- [legal/](./legal/README.md) — The legal texts, their addresses and the publisher’s facts.
- [lib/](./lib/README.md) — Links, the example trades, the ready-made phrase reader, and one viewport hook.

## Files

- [App.tsx](./App.md) — The Nakiros landing page, written as a conversation.
- [entry-server.tsx](./entry-server.md) — Build-time entry used by `scripts/prerender.mjs` to write the static HTML and head tags of each page.
- [main.tsx](./main.md) — Browser entry: takes over the prerendered landing page, or renders from scratch under `vite dev`.
