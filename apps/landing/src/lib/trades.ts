import type { ComponentType } from 'react';
import type { Messages } from '@/i18n/I18nProvider';
import { Sorted, SinceJanuary, TheBag } from '@/art/accounting';
import { Loaf, Rye, SoldOut } from '@/art/bakery';
import { Canal, NewWheels, RidingAgain } from '@/art/bikes';
import { FirstBowl, FirstClass, TheShelf } from '@/art/pottery';

/** Example trades of the demo; their words live in the locale bundles. */
export type Trade = keyof Messages['trades']['items'];

interface Slide {
  Art: ComponentType;
  ink: string;
}

/** The order of the picker, and the pictures of each post. Colours are in `styles/trades.css`. */
export const TRADES: { id: Trade; iris: string; slides: Slide[] }[] = [
  { id: 'pottery', iris: '#ffc9a3', slides: [{ Art: FirstBowl, ink: '#3d1c0f' }, { Art: FirstClass, ink: '#f6ead9' }, { Art: TheShelf, ink: '#3d1c0f' }] },
  { id: 'bakery', iris: '#c2531a', slides: [{ Art: Loaf, ink: '#ffe9c2' }, { Art: Rye, ink: '#3a1a0a' }, { Art: SoldOut, ink: '#fff4dc' }] },
  { id: 'bikes', iris: '#e9ff57', slides: [{ Art: Canal, ink: '#e9ff57' }, { Art: NewWheels, ink: '#12206e' }, { Art: RidingAgain, ink: '#fff8ea' }] },
  { id: 'accounting', iris: '#b3256b', slides: [{ Art: TheBag, ink: '#ffdbe7' }, { Art: SinceJanuary, ink: '#5b1a4a' }, { Art: Sorted, ink: '#5b1a4a' }] },
];
