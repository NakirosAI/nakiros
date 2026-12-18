import type { Locale } from '@/i18n/I18nProvider';
import type { LegalId } from './paths';
import { PUBLISHER, type Fact } from './publisher';

const FILES = import.meta.glob<string>('./texts/*.md', { query: '?raw', import: 'default', eager: true });

/** A legal text, split where its layout changes. */
export interface LegalText {
  title: string;
  /** The few lines that sum it up, as a Markdown list. */
  brief: string;
  /** The articles, in Markdown. */
  body: string;
  /** Second-level headings, for the table of contents. */
  articles: string[];
}

/** Anchor of a heading: « 3. Les prix » gives `3-les-prix`. */
export const anchorOf = (heading: string) =>
  heading.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * Reads a legal text and fills in the publisher's facts. A missing one becomes
 * inline code holding `labels[fact]`, which the page shows as a blank.
 */
export function legalText(id: LegalId, locale: Locale, labels: Partial<Record<Fact, string>>): LegalText {
  const source = FILES[`./texts/${id}.${locale}.md`];
  if (!source) throw new Error(`No legal text: ${id}.${locale}`);
  const filled = source.replace(/\{\{(\w+)\}\}/g, (_, name: string) => {
    if (!(name in PUBLISHER)) throw new Error(`Unknown fact {{${name}}} in ${id}.${locale}`);
    const fact = name as Fact;
    return PUBLISHER[fact] ?? `\`${labels[fact] ?? fact}\``;
  });
  const [head = '', ...rest] = filled.split('\n---\n');
  const body = rest.join('\n---\n');
  const [title = '', ...brief] = head.trim().split('\n');
  return {
    title: title.replace(/^# /, ''),
    brief: brief.join('\n').trim(),
    body,
    articles: [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1]!),
  };
}
