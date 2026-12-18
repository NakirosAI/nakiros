import { renderToString } from 'react-dom/server';
import App from './App';
import { I18nProvider, messagesOf, PATHS, type Locale } from './i18n/I18nProvider';
import { LegalPage } from './legal/LegalPage';
import { LEGAL_IDS, LEGAL_PATHS, type LegalId } from './legal/paths';
import { blanks } from './legal/publisher';
import { legalText } from './legal/text';
import { IRIS, SITE } from './lib/links';

/** A page to write: the landing page, or a legal text when `legal` is set. */
export interface Page {
  locale: Locale;
  path: string;
  legal?: LegalId;
}

const LOCALES = Object.keys(PATHS) as Locale[];

/** Pages to write, read by `scripts/prerender.mjs`. */
export const PAGES: Page[] = [
  ...LOCALES.map((locale) => ({ locale, path: PATHS[locale] })),
  ...LEGAL_IDS.flatMap((legal) => LOCALES.map((locale) => ({ locale, path: LEGAL_PATHS[locale][legal], legal }))),
];

/** Facts the legal texts still miss, for the build to report. */
export const LEGAL_BLANKS = blanks();

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Canonical address, and the same page in each locale. */
const linksOf = (path: string, paths: Record<Locale, string>) => [
  `<link rel="canonical" href="${SITE}${path}" />`,
  ...LOCALES.map((locale) => `<link rel="alternate" hreflang="${locale}" href="${SITE}${paths[locale]}" />`),
  `<link rel="alternate" hreflang="x-default" href="${SITE}${paths.fr}" />`,
];

function legalHeadOf({ locale, path }: Page, legal: LegalId): string {
  const t = messagesOf(locale).legal;
  return [
    `<title>${esc(legalText(legal, locale, t.blanks).title)} · Nakiros</title>`,
    `<meta name="description" content="${esc(t.descriptions[legal])}" />`,
    ...linksOf(path, { fr: LEGAL_PATHS.fr[legal], en: LEGAL_PATHS.en[legal] }),
  ].join('\n    ');
}

function headOf(locale: Locale): string {
  const { meta, faq } = messagesOf(locale);
  const url = SITE + PATHS[locale];
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${SITE}/#nakiros`, name: 'Nakiros', url: `${SITE}/`, logo: `${SITE}/favicon.svg` },
      {
        '@type': 'SoftwareApplication',
        name: 'Iris by Nakiros',
        url: `${IRIS}/`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, macOS',
        publisher: { '@id': `${SITE}/#nakiros` },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      },
      {
        '@type': 'FAQPage',
        inLanguage: locale,
        mainEntity: faq.items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    ...linksOf(PATHS[locale], PATHS),
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Nakiros" />',
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/og-${locale}.jpg" />`,
    `<meta property="og:image:alt" content="${esc(meta.ogAlt)}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}

/** The head tags and the body of one page. */
export function render(page: Page) {
  const { locale, legal } = page;
  return {
    head: legal ? legalHeadOf(page, legal) : headOf(locale),
    html: renderToString(<I18nProvider locale={locale}>{legal ? <LegalPage id={legal} /> : <App />}</I18nProvider>),
  };
}
