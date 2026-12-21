import { useI18n } from '@/i18n/I18nProvider';
import { MAC_APP, SIGN_UP } from '@/lib/links';
import { Assistant } from './Assistant';

/** The two ways to use Iris today and what each one costs, then the Mac app. */
export function Start() {
  const { messages } = useI18n();
  const t = messages.start;
  const ways = [
    { key: 'solo', href: SIGN_UP, ...t.solo },
    { key: 'iris', href: SIGN_UP, ...t.iris },
  ];
  return (
    <section className="start" id="start">
      <h2>{t.title}</h2>
      <div className="ways">
        {ways.map((way) => (
          <article key={way.key} className={way.key}>
            <h3>{way.title}</h3>
            <p>{way.text}</p>
            <ul>
              {way.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
            <a className="button" href={way.href}>{way.cta}</a>
            {way.key === 'iris' && <Assistant kind="iris" pose="flying" bare />}
          </article>
        ))}
      </div>
      <p className="note">{t.mac.text} <a href={MAC_APP}>{t.mac.link}</a></p>
    </section>
  );
}
