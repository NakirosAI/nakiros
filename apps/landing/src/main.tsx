import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { I18nProvider, localeAt, messagesOf } from './i18n/I18nProvider';
import { legalAt } from './legal/paths';
import './styles/index.css';

const root = document.getElementById('root')!;
const locale = localeAt(window.location.pathname);
const page = (
  <I18nProvider locale={locale}>
    <App />
  </I18nProvider>
);

if (root.firstElementChild) hydrateRoot(root, page);
else {
  // `vite dev` serves the bare template: no prerendered page to take over.
  document.documentElement.lang = locale;
  document.title = messagesOf(locale).meta.title;
  const legal = legalAt(window.location.pathname);
  if (import.meta.env.DEV && legal) {
    void import('./legal/LegalPage').then(({ LegalPage }) =>
      createRoot(root).render(
        <I18nProvider locale={locale}>
          <LegalPage id={legal} />
        </I18nProvider>,
      ),
    );
  } else createRoot(root).render(page);
}
