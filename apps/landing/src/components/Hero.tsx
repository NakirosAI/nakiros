import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { MAC_APP, SIGN_UP } from '@/lib/links';
import { TRADES, type Trade } from '@/lib/trades';
import { Assistant, type AssistantElement, type Pose } from './Assistant';
import { Wake } from './Wake';

interface Props {
  onTrade(id: Trade): void;
  onOther(): void;
}

/** First screen. Iris flies in, says hello and asks a question; the replies lead into the page. */
export function Hero({ onTrade, onOther }: Props) {
  const { messages } = useI18n();
  const t = messages.hero;
  const spot = useRef<HTMLButtonElement>(null);
  const iris = useRef<AssistantElement | null>(null);
  const [pose, setPose] = useState<Pose>('flying');
  const [pokes, setPokes] = useState(0);

  useEffect(() => {
    const landed = setTimeout(() => setPose('awake'), 1100);
    return () => clearTimeout(landed);
  }, []);

  return (
    <section className="hero">
      <Wake from={spot} />
      <div className="hero-words">
        <h1>
          {t.title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h1>
        <p className="lead">{t.lead}</p>
        <p className="actions">
          <a className="button" href={SIGN_UP}>{t.cta}</a>
          <a className="button quiet" href={MAC_APP}>{t.app}</a>
        </p>
        <p className="note">{t.note}</p>
      </div>
      <div className="hero-talk">
        <button
          ref={spot}
          type="button"
          className="hero-iris"
          aria-label={t.poke}
          onClick={() => {
            iris.current?.react?.();
            setPokes((n) => n + 1);
          }}
        >
          <Assistant kind="iris" pose={pose} bare onElement={(el) => (iris.current = el)} />
        </button>
        <p className="bubble" key={pokes} aria-live="polite">
          {pokes ? t.pokes[(pokes - 1) % t.pokes.length] : t.hello}
        </p>
        <p className="replies">
          {TRADES.map(({ id }) => (
            <button key={id} type="button" onClick={() => onTrade(id)}>
              {messages.trades.pick} {messages.trades.items[id].job}
            </button>
          ))}
          <button type="button" onClick={onOther}>{t.other}</button>
        </p>
      </div>
    </section>
  );
}
