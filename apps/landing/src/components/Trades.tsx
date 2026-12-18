import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { TRADES, type Trade } from '@/lib/trades';
import { Assistant, type Pose } from './Assistant';

interface Props {
  trade: Trade;
  onTrade(id: Trade): void;
}

/**
 * Iris at work on four made-up brands. Picking a trade repaints the section,
 * Iris included, and plays the conversation that leads to the post.
 */
export function Trades({ trade, onTrade }: Props) {
  const { messages } = useI18n();
  const t = messages.trades;
  const item = t.items[trade];
  const { iris, slides } = TRADES.find(({ id }) => id === trade)!;
  const [pose, setPose] = useState<Pose>('ready');
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setPose('thinking');
    const done = setTimeout(() => setPose('ready'), 1500);
    return () => clearTimeout(done);
  }, [trade]);

  return (
    <section className="trades" id="iris" data-trade={trade}>
      <h2>{t.title}</h2>
      <fieldset className="picker">
        <legend>{t.pick}</legend>
        {TRADES.map(({ id }) => (
          <label key={id}>
            <input type="radio" name="trade" value={id} checked={id === trade} onChange={() => onTrade(id)} />
            <span>{t.items[id].job}</span>
          </label>
        ))}
      </fieldset>
      <div className="work">
        <div className="talk" key={trade}>
          <figure className="site">
            <figcaption>{item.brand}</figcaption>
            <blockquote>
              <s>{item.hollow}</s>
            </blockquote>
          </figure>
          <p className="bubble">{item.verdict}</p>
          <p className="bubble mine">{item.reply}</p>
          <p className="bubble">
            {item.found} {t.post}
          </p>
        </div>
        <div className="work-iris">
          <Assistant kind="iris" pose={pose} color={iris} bare />
        </div>
        <ol className="slides" aria-label={t.slides} key={`${trade}-post`} tabIndex={0}>
          {slides.map(({ Art, ink }, i) => (
            <li key={i} style={{ color: ink }}>
              <Art />
              <p>{item.slides[i]}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="note">{t.note.replace('{brand}', item.brand)}</p>
    </section>
  );
}
