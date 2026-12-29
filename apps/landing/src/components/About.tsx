import { useI18n } from '@/i18n/I18nProvider';
import { LEGAL_PATHS } from '@/legal/paths';
import { YOUTUBE_TERMS } from '@/lib/links';

/**
 * What Iris by Nakiros is, said plainly, with what it does with a linked YouTube
 * channel. Google reads this page before it lets Iris use its APIs.
 */
export function About() {
  const { locale, messages } = useI18n();
  const t = messages.about;
  return (
    <section className="about" id="about">
      <h2>{t.title}</h2>
      <div>
        <p className="lead">{t.lead}</p>
        <dl>
          {t.items.map(({ title, text }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <p className="about-links">
          <a href={LEGAL_PATHS[locale].privacy}>{messages.legal.links.privacy}</a>
          <a href={LEGAL_PATHS[locale].terms}>{messages.legal.links.terms}</a>
          <a href={YOUTUBE_TERMS}>{t.youtube}</a>
        </p>
      </div>
    </section>
  );
}
