import { useI18n } from '@/i18n/I18nProvider';

/** Objections, in the visitor's words. */
export function Faq() {
  const { messages } = useI18n();
  const t = messages.faq;
  return (
    <section className="faq" id="faq">
      <h2>{t.title}</h2>
      <div>
        {t.items.map(({ q, a }) => (
          <details key={q} name="faq">
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
