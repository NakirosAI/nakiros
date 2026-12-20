import { isValidElement, type ReactNode } from 'react';
import Markdown, { defaultUrlTransform, type Components } from 'react-markdown';
import { Footer } from '@/components/Footer';
import { Logo } from '@/components/Logo';
import { PATHS, useI18n } from '@/i18n/I18nProvider';
import { LEGAL_PATHS, type LegalId } from './paths';
import { UPDATED } from './publisher';
import { anchorOf, legalText } from './text';

const textOf = (node: ReactNode): string =>
  Array.isArray(node) ? node.map(textOf).join('')
  : isValidElement<{ children?: ReactNode }>(node) ? textOf(node.props.children)
  : typeof node === 'string' ? node : '';

const COMPONENTS: Components = {
  h2: ({ children }) => <h2 id={anchorOf(textOf(children))}>{children}</h2>,
  // The only inline code in these texts is a fact the publisher has yet to give.
  code: ({ children }) => <mark>{children}</mark>,
};

/** The Markdown renderer drops `tel:` links by default; the publisher's phone needs one. */
const urlOf = (url: string) => (url.startsWith('tel:') ? url : defaultUrlTransform(url));

/** One legal text: what it says in short, its table of contents, then every article. */
export function LegalPage({ id }: { id: LegalId }) {
  const { locale, messages } = useI18n();
  const t = messages.legal;
  const { title, brief, body, articles } = legalText(id, locale, t.blanks);
  const other = locale === 'fr' ? 'en' : 'fr';
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${UPDATED[id]}T00:00:00Z`));
  return (
    <>
      <header className="nav" id="top">
        <a className="skip" href="#main">{messages.nav.skip}</a>
        <a className="brand" href={PATHS[locale]} aria-label={t.home}>
          <Logo />
          Nakiros
        </a>
        <a className="lang" href={LEGAL_PATHS[other][id]} hrefLang={other} lang={other}>{messages.nav.other}</a>
      </header>
      <main id="main" className="legal">
        <header className="legal-head">
          <h1>{title}</h1>
          <p className="note">{t.updated.replace('{date}', date)}</p>
        </header>
        <aside className="legal-brief legal-text">
          <h2>{t.brief}</h2>
          <Markdown components={COMPONENTS} urlTransform={urlOf}>{brief}</Markdown>
          <p className="note">{t.briefNote}</p>
        </aside>
        <nav className="legal-toc" aria-label={t.contents}>
          <ol>
            {articles.map((a) => (
              <li key={a}><a href={`#${anchorOf(a)}`}>{a}</a></li>
            ))}
          </ol>
        </nav>
        <div className="legal-text">
          <Markdown components={COMPONENTS} urlTransform={urlOf}>{body}</Markdown>
        </div>
      </main>
      <Footer legal={id} />
    </>
  );
}
