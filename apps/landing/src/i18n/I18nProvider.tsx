import { createContext, useContext, type ReactNode } from 'react';
import en from './locales/en.json';
import fr from './locales/fr.json';

/** Locales the landing page is published in. */
export type Locale = 'fr' | 'en';

/** Shape of a bundle. French is the authoring language; English must match it. */
export type Messages = typeof fr;

const BUNDLES: Record<Locale, Messages> = { fr, en };

/** Public address of each locale. One static page is prerendered per entry. */
export const PATHS: Record<Locale, string> = { fr: '/', en: '/en/' };

/** Locale served at a given pathname. */
export const localeAt = (pathname: string): Locale => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'fr');

/** Bundle of a locale, for code running outside React (the prerendered head). */
export const messagesOf = (locale: Locale): Messages => BUNDLES[locale];

interface I18nContextValue {
  locale: Locale;
  messages: Messages;
}

const I18nContext = createContext<I18nContextValue | null>(null);

/** Root provider. The address decides the locale, so a page never flips language after load. */
export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <I18nContext.Provider value={{ locale, messages: BUNDLES[locale] }}>{children}</I18nContext.Provider>;
}

/** Active locale and its messages. Throws outside an {@link I18nProvider}. */
export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
