import { useEffect, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { SIGN_UP } from '@/lib/links';
import { useInView } from '@/lib/useInView';
import { Assistant } from './Assistant';

/** Last screen: Iris dozes, then wakes up once the visitor reaches her. */
export function End() {
  const { messages } = useI18n();
  const t = messages.end;
  const [ref, seen] = useInView<HTMLElement>(0.6);
  const [awake, setAwake] = useState(false);

  useEffect(() => {
    if (!seen) return;
    const timer = setTimeout(() => setAwake(true), 1300);
    return () => clearTimeout(timer);
  }, [seen]);

  return (
    <section className="end" ref={ref} onPointerEnter={() => setAwake(true)}>
      <div className="end-iris">
        <Assistant kind="iris" pose={awake ? 'awake' : 'sleeping'} />
        <p className="bubble" key={String(awake)}>{awake ? t.awake : t.asleep}</p>
      </div>
      <h2>{t.title}</h2>
      <p className="actions">
        <a className="button" href={SIGN_UP}>{t.cta}</a>
      </p>
      <p className="note">{t.note}</p>
    </section>
  );
}
