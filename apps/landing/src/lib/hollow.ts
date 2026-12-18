import type { Locale, Messages } from '@/i18n/I18nProvider';

/** What Iris asks next, depending on the kind of phrase she crossed out. */
export type Question = keyof Messages['test']['questions'];

/** A stretch of the sentence; `asks` is set when anyone could have written it. */
export interface Piece {
  text: string;
  asks?: Question;
}

/**
 * Ready-made phrases per locale, grouped by the question that replaces them.
 * Order matters: the longest wording of a group comes first.
 */
const LEXICON: Record<Locale, Record<Question, string[]>> = {
  fr: {
    opening: [
      'bienvenue (?:sur|chez|dans)(?: (?:le|la|notre))?(?: (?:site|boutique|univers|page))?',
      'n[’\']hésitez pas(?: à)?', 'entre tradition et modernité', 'depuis toujours', 'une large gamme de', 'un large choix de',
      'pour (?:tous|toutes)(?: vos| les)? (?:projets|envies|besoins|goûts|budgets)', 'et bien plus encore', 'clé en main',
    ],
    craft: ['(?:un |notre |le )?savoir[- ]faire(?: (?:artisanal|unique|reconnu|ancestral|français))?', '(?:notre |une |l[’\'])?expertise(?: (?:reconnue|unique))?', 'fait avec (?:soin|amour)', 'dans les règles de l[’\']art'],
    passion: ['(?:avec |par |notre |une )?passion', 'passionnée?s?(?: (?:par|de))?', 'amoureux d(?:e|u|es)', 'avec amour'],
    quality: [
      '(?:de |haute |grande )?(?:très )?(?:haute |grande )?qualité(?: (?:supérieure|irréprochable|premium))?', 'haut de gamme', 'd[’\']exception', 'exceptionnel(?:le)?s?',
      'excellence', 'premium', 'authentiques?', 'authenticité', 'soigneusement sélectionnée?s?', 'incontournables?', 'raffinée?s?',
    ],
    tailored: [
      '(?:des |une |de )?solutions?(?: (?:sur[- ]mesure|adaptées?|innovantes?|complètes?|personnalisées?|globales?))*', 'sur[- ]mesure', 'personnalisée?s?',
      '(?:vous |t[’\'])?accompagn(?:e|ent|ons|er)', '(?:un )?accompagnement', 'à (?:votre|ton) écoute', 'répond(?:re|ons|ent)? à (?:tous )?(?:vos|tes) (?:besoins|attentes)',
      'adaptée?s? à (?:vos|tes) besoins',
    ],
    experience: [
      '(?:une |d[’\']une )?expérience (?:unique|inoubliable|client|exceptionnelle|immersive)', 'inoubliables?', 'plus qu[’\']une? [\\p{L}-]+', 'au cœur d(?:e la|e l[’\']|e|u|es)(?: (?:ville|quartier|région|nature))?',
      'moments? (?:de partage|uniques?|d[’\']exception)', 'cadre (?:idyllique|chaleureux|unique)', '(?:ambiance|accueil) (?:conviviale?|chaleureu(?:x|se))', 'uniques?',
    ],
    novelty: ['innovante?s?', 'innovation', 'nouvelle génération', 'de demain', 'révolutionnaires?', 'révolutionn(?:e|ent|ons)', 'réinvent(?:e|ent|ons|er)', 'à la pointe(?: de la technologie)?'],
    trust: [
      '(?:votre|ta) satisfaction(?: est notre priorité)?', 'notre priorité', 'de confiance', 'en toute confiance', '(?:une |notre )?équipe (?:dynamique|professionnelle|qualifiée|à taille humaine|d[’\']experts)',
      'à taille humaine', 'professionnalisme', 'proximité', 'leader(?: (?:du|de|en|sur)(?: marché)?)?', '(?:la )?référence (?:du|de|en|dans)', 'réactivité', 'valeurs humaines',
    ],
  },
  en: {
    opening: [
      'welcome to(?: (?:our|the))?(?: (?:website|site|store|shop|page|world))?', 'don[’\']t hesitate to', 'feel free to', 'a wide (?:range|selection) of', 'for all your (?:projects|needs)',
      'and (?:so )?much more', 'one[- ]stop shop', '(?:where )?tradition meets modernity', 'look no further',
    ],
    craft: ['(?:artisan )?know[- ]how', '(?:our )?expertise', 'craftsmanship', 'crafted with (?:care|love)', 'handcrafted with (?:care|love)', 'attention to detail'],
    passion: ['passion(?:ate)?(?: about)?', 'with love', 'we love what we do'],
    quality: ['(?:high|top|highest|premium|superior)[- ]quality', 'quality', 'high[- ]end', 'premium', 'excellence', 'authentic', 'exceptional', 'best[- ]in[- ]class', 'world[- ]class', 'carefully (?:selected|curated)', 'finest', 'curated'],
    tailored: [
      '(?:tailor[- ]made|tailored|bespoke|custom|innovative|complete|end[- ]to[- ]end) (?:solutions?|support)', 'solutions?', 'tailor[- ]made', 'tailored', 'bespoke', 'personali[sz]ed',
      'support(?:s|ing)? you', 'meets? (?:all )?your needs',
    ],
    experience: ['(?:a |an )?(?:unique|unforgettable|seamless|immersive|exceptional) experience', 'unforgettable', 'more than (?:just )?an? [\\p{L}-]+', '(?:in|at) the heart of(?: the)?(?: (?:city|town|neighbou?rhood))?', 'warm (?:atmosphere|welcome)', 'unique'],
    novelty: ['innovative', 'innovation', 'next[- ]gen(?:eration)?', 'of tomorrow', 'revolutionary', 'revolutioni[sz](?:e|es|ing)', 'reinvent(?:s|ing)?', 'cutting[- ]edge', 'state[- ]of[- ]the[- ]art', 'game[- ]chang(?:er|ing)'],
    trust: ['your satisfaction(?: is our (?:top )?priority)?', 'our (?:top )?priority', 'trusted', '(?:a |our )?(?:dynamic|professional|dedicated|expert) team', 'team of experts', 'professionalism', 'industry[- ]leading', 'leading provider', 'human[- ]sized'],
  },
};

const PATTERNS = Object.fromEntries(
  (Object.keys(LEXICON) as Locale[]).map((locale) => [
    locale,
    (Object.entries(LEXICON[locale]) as [Question, string[]][]).map(([asks, list]) => ({
      asks,
      find: new RegExp(`(?<![\\p{L}])(?:${list.join('|')})(?![\\p{L}])`, 'giu'),
    })),
  ]),
) as Record<Locale, { asks: Question; find: RegExp }[]>;

/** Splits a sentence into what stays and what anyone could have written. */
export function readSentence(text: string, locale: Locale): Piece[] {
  const hits = PATTERNS[locale]
    .flatMap(({ asks, find }) => [...text.matchAll(find)].map((m) => ({ asks, from: m.index, to: m.index + m[0].length })))
    .sort((a, b) => a.from - b.from || b.to - a.to);
  const pieces: Piece[] = [];
  let at = 0;
  for (const { asks, from, to } of hits) {
    if (from < at) continue;
    if (from > at) pieces.push({ text: text.slice(at, from) });
    pieces.push({ text: text.slice(from, to), asks });
    at = to;
  }
  if (at < text.length) pieces.push({ text: text.slice(at) });
  return pieces;
}

/** A number is the simplest sign of a detail that belongs to someone. */
export const hasDetail = (text: string) => /\d/.test(text);

/** Below this, there is no sentence to judge yet. */
export const isSentence = (text: string) => text.trim().split(/\s+/).length >= 4;
