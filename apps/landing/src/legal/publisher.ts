import type { LegalId } from './paths';

/**
 * Who publishes Nakiros, as the law requires it on the site. Every legal text
 * reads these facts from here. A `null` is a blank only the publisher can fill:
 * it shows highlighted on the page and is listed at the end of every build.
 */
export const PUBLISHER = {
  owner: 'Thomas Ailleaume, entrepreneur individuel (EI)',
  trade: 'Ailleaume Labs',
  siren: '513 208 777',
  address: '57 Grande Rue, 77130 Varennes-sur-Seine, France',
  email: '[thomas@ailleaume.com](mailto:thomas@ailleaume.com)',
  /** The address on the legal notice: on nakiros.com, so the site, its address and the brand match (LinkedIn checks it). */
  contact: '[thomas@nakiros.com](mailto:thomas@nakiros.com)',
  /** Required of every professional site, and of every online seller. */
  phone: '[+33 6 34 22 40 33](tel:+33634224033)',
  /** Name, postal address and site of the consumer mediator we signed up with. */
  mediator: '**CM2C**, 49 rue de Ponthieu, 75008 Paris, France · [+33 1 89 47 00 14](tel:+33189470014) · [litiges@cm2c.net](mailto:litiges@cm2c.net) · [cm2c.net](https://www.cm2c.net/declarer-un-litige.php)',
  /** Where a consumer withdraws online: Iris's « Renoncer au contrat ici » page (signs in first if needed). */
  withdrawal: '[Renoncer au contrat ici](https://iris.nakiros.com/retractation)' as string | null,
};

/** A fact a legal text can quote, written `{{name}}` in the text. */
export type Fact = keyof typeof PUBLISHER;

/**
 * Day each legal text last changed. Set by hand, with the text. The terms of sale carry
 * their own day: it is the version Iris records when someone accepts them.
 */
export const UPDATED: Record<LegalId, string> = { notice: '2026-12-22', terms: '2026-12-24', privacy: '2026-12-24', sales: '2026-12-24' };

/** The facts still missing. The texts must not go live while there is one. */
export const blanks = (): Fact[] => (Object.keys(PUBLISHER) as Fact[]).filter((k) => PUBLISHER[k] === null);
