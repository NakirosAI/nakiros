import type { Locale } from '@/i18n/I18nProvider';

/** The legal texts: notice, terms of use, terms of sale, privacy policy. */
export type LegalId = 'notice' | 'terms' | 'sales' | 'privacy';

/** Public address of each legal text. One static page is prerendered per entry. */
export const LEGAL_PATHS: Record<Locale, Record<LegalId, string>> = {
  fr: { terms: '/cgu/', sales: '/cgv/', privacy: '/confidentialite/', notice: '/mentions-legales/' },
  en: { terms: '/en/terms/', sales: '/en/sales-terms/', privacy: '/en/privacy/', notice: '/en/legal-notice/' },
};

/** Legal texts in the order the footer lists them. */
export const LEGAL_IDS = Object.keys(LEGAL_PATHS.fr) as LegalId[];

/** Legal text served at a given pathname, if any. */
export function legalAt(pathname: string): LegalId | undefined {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return LEGAL_IDS.find((id) => Object.values(LEGAL_PATHS).some((paths) => paths[id] === path));
}
