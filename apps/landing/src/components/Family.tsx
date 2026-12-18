import { useEffect, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { useInView } from '@/lib/useInView';
import { Assistant, type Kind, type Pose } from './Assistant';

type Next = Exclude<Kind, 'iris'>;

/** Each character shows its own trade: these poses are the working ones. */
const ROUTINE: Pose[] = ['awake', 'waiting', 'thinking', 'flying', 'ready'];

const COLORS: Record<Next, string> = { hestia: 'orchid', hephaistos: 'nakiros', apollon: 'orchid' };

function Portrait({ who }: { who: Next }) {
  const { messages } = useI18n();
  const t = messages.family[who];
  const [ref, seen] = useInView<HTMLElement>(0.35);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!seen) return;
    const beat = setInterval(() => setStep((n) => (n + 1) % ROUTINE.length), 3200);
    return () => clearInterval(beat);
  }, [seen]);

  return (
    <article className={`next ${who}`} ref={ref}>
      <div className="next-face">
        <Assistant kind={who} pose={ROUTINE[step]} color={COLORS[who]} bare />
      </div>
      <div className="next-words">
        <p className="bubble">{t.says}</p>
        <h3>{t.name}</h3>
        <p className="next-job">
          <span>{t.job}</span>
          <span>{t.status}</span>
        </p>
        <p>{t.myth}</p>
      </div>
    </article>
  );
}

/** The next assistants, in their order of arrival, introducing themselves. */
export function Family() {
  const { messages } = useI18n();
  const t = messages.family;
  return (
    <section className="family" id="family">
      <header>
        <h2>{t.title}</h2>
        <p className="lead">{t.lead}</p>
      </header>
      <Portrait who="hestia" />
      <Portrait who="hephaistos" />
      <Portrait who="apollon" />
    </section>
  );
}
