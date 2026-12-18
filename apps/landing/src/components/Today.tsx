import { Loaf, SoldOut } from '@/art/bakery';
import { TheBag } from '@/art/accounting';
import { RidingAgain } from '@/art/bikes';
import { FirstBowl } from '@/art/pottery';
import { useI18n } from '@/i18n/I18nProvider';

const SWATCHES = ['#12206e', '#2746e0', '#e9ff57', '#ff6040', '#fff8ea'];

/** What Iris does in the product as it is online, then what is still missing. */
export function Today() {
  const { messages } = useI18n();
  const t = messages.today;
  const week = [
    { Art: Loaf, label: t.week.done, kind: 'done' },
    null,
    { Art: SoldOut, label: t.week.yours, kind: 'yours' },
    null,
    { Art: FirstBowl, label: t.week.planned, kind: 'planned' },
  ];
  return (
    <section className="today" id="today">
      <h2>{t.title}</h2>
      <div className="deeds">
        <article className="deed write">
          <div className="deed-words">
            <h3>{t.write.title}</h3>
            <p>{t.write.text}</p>
          </div>
          <div className="slide" aria-hidden="true">
            <TheBag />
            <p>
              <del>{t.write.before}</del>
              <ins>{t.write.after}</ins>
            </p>
          </div>
          <div className="editor" aria-hidden="true">
            <p className="bubble mine">{t.write.ask}</p>
            <p className="bubble">{t.write.done}</p>
          </div>
        </article>
        <article className="deed learn">
          <div className="deed-words">
            <h3>{t.brand.title}</h3>
            <p>{t.brand.text}</p>
          </div>
          <div className="board" aria-hidden="true">
            <div className="board-art"><RidingAgain /></div>
            <p>Cycles Sacha</p>
            <ul>{SWATCHES.map((c) => <li key={c} style={{ background: c }} />)}</ul>
          </div>
        </article>
        <article className="deed audit">
          <div className="deed-words">
            <h3>{t.audit.title}</h3>
            <p>{t.audit.text}</p>
          </div>
          <div className="page" aria-hidden="true">
            <p className="page-title"><s>{t.audit.page}</s></p>
            <p className="bubble">{t.audit.remark}</p>
            <p className="page-fix">{t.audit.fix}</p>
          </div>
        </article>
        <article className="deed plan">
          <div className="deed-words">
            <h3>{t.week.title}</h3>
            <p>{t.week.text}</p>
          </div>
          <ol className="week" aria-hidden="true">
            {week.map((post, i) => (
              <li key={i}>
                <span>{t.week.days[i]}</span>
                {post ? (
                  <div className={`post ${post.kind}`}>
                    <post.Art />
                    <b>{post.label}</b>
                  </div>
                ) : (
                  <div className="post none" />
                )}
              </li>
            ))}
          </ol>
        </article>
      </div>
      <p className="missing">
        <strong>{t.soonTitle}</strong> {t.soon}
      </p>
    </section>
  );
}
