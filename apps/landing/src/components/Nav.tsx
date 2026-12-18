import { PATHS, useI18n } from '@/i18n/I18nProvider';
import { SIGN_UP } from '@/lib/links';
import { Logo } from './Logo';

/** Top bar: the sections, the other language, and the way in. */
export function Nav() {
  const { locale, messages } = useI18n();
  const t = messages.nav;
  const other = locale === 'fr' ? 'en' : 'fr';
  return (
    <header className="nav" id="top">
      <a className="skip" href="#main">{t.skip}</a>
      <a className="brand" href="#top" aria-label={t.home}>
        <Logo />
        Nakiros
      </a>
      <nav aria-label={t.label}>
        <a href="#iris">{t.example}</a>
        <a href="#test">{t.test}</a>
        <a href="#family">{t.family}</a>
        <a href="#start">{t.start}</a>
      </nav>
      <a className="lang" href={PATHS[other]} hrefLang={other} lang={other}>{t.other}</a>
      <a className="button small" href={SIGN_UP}>{t.cta}</a>
    </header>
  );
}
