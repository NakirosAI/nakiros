import { useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { hasDetail, isSentence, readSentence } from '@/lib/hollow';
import { SIGN_UP } from '@/lib/links';
import { Assistant, type Pose } from './Assistant';

/**
 * The visitor's own sentence, read as it is typed. Everything happens in the
 * page: a list of ready-made phrases, no AI and no request.
 */
export function PhraseTest() {
  const { locale, messages } = useI18n();
  const t = messages.test;
  const [text, setText] = useState(t.examples[0]!);

  const pieces = readSentence(text, locale);
  const hollow = pieces.filter((p) => p.asks);
  const detail = hasDetail(text);
  let pose: Pose = 'awake';
  let says = t.idle;
  if (hollow.length) {
    pose = 'thinking';
    const count = hollow.length === 1 ? t.one : t.many.replace('{n}', String(hollow.length));
    says = `${count} ${t.questions[hollow[0]!.asks!]}`;
  } else if (isSentence(text)) {
    pose = detail ? 'ready' : 'waiting';
    says = detail ? t.concrete : t.plain;
  } else if (text.trim()) says = t.short;

  return (
    <section className="test" id="test">
      <h2>{t.title}</h2>
      <div className="desk">
        <div className="desk-iris">
          <Assistant kind="iris" pose={pose} bare />
          <p className="bubble" aria-live="polite">{says}</p>
        </div>
        <div className="sheet">
          <label htmlFor="sentence">{t.label}</label>
          <div className="writing">
            <p aria-hidden="true">
              {pieces.map((p, i) => (p.asks ? <s key={i}>{p.text}</s> : <span key={i}>{p.text}</span>))}{' '}
            </p>
            <textarea id="sentence" value={text} maxLength={320} rows={1} spellCheck={false} placeholder={t.placeholder} onChange={(e) => setText(e.target.value)} />
          </div>
          <p className="samples">
            {t.samples}
            {t.sampleNames.map((name, i) => (
              <button key={name} type="button" aria-pressed={text === t.examples[i]} onClick={() => setText(t.examples[i]!)}>
                {name}
              </button>
            ))}
          </p>
        </div>
      </div>
      <div className="after">
        <p>{t.honest}</p>
        <a className="button" href={SIGN_UP}>{t.cta}</a>
      </div>
    </section>
  );
}
