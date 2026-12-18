# legal/

**Path:** `apps/landing/src/legal/`

The legal texts of Nakiros, in French (authoritative) and English: terms of use, terms of sale, privacy policy, legal notice. Each is a Markdown file in `texts/`, prerendered as a page without any script.

A text opens with its title, a short list that sums it up, then `---` and the articles. Prices and limits are copied from Iris (`apps/api/src/domain/plans.ts` in its own repository): change both together, and set `UPDATED`.

## Files

- [LegalPage.tsx](./LegalPage.md) — One legal text: summary, table of contents, articles.
- [paths.ts](./paths.md) — The legal texts and their public addresses.
- [publisher.ts](./publisher.md) — Who publishes Nakiros, and the facts still missing.
- [text.ts](./text.md) — Reads a text and fills in the publisher’s facts.
