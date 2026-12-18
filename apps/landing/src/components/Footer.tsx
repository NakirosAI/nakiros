import { PATHS, useI18n } from '@/i18n/I18nProvider';
import { LEGAL_IDS, LEGAL_PATHS, type LegalId } from '@/legal/paths';
import { IRIS, MAC_APP } from '@/lib/links';
import { Logo } from './Logo';

/**
 * Where the name comes from, the few links worth keeping at hand, and the legal
 * texts. `legal` is the one being read, when the page is one of them.
 */
export function Footer({ legal }: { legal?: LegalId }) {
  const { locale, messages } = useI18n();
  const t = messages.footer;
  const other = locale === 'fr' ? 'en' : 'fr';
  return (
    <footer className="footer">
      <p className="brand">
        <Logo />
        Nakiros
      </p>
      <p className="origin">{messages.family.origin}</p>
      <nav aria-label={t.line}>
        <a href={IRIS}>{t.open}</a>
        <a href={MAC_APP}>{t.app}</a>
        <a href={legal ? LEGAL_PATHS[other][legal] : PATHS[other]} hrefLang={other} lang={other}>{messages.nav.other}</a>
        <a href="#top">{t.top}</a>
      </nav>
      <nav className="legal-links" aria-label={messages.legal.label}>
        {LEGAL_IDS.map((id) => (
          <a key={id} href={LEGAL_PATHS[locale][id]} aria-current={id === legal ? 'page' : undefined}>{messages.legal.links[id]}</a>
        ))}
      </nav>
    </footer>
  );
}
