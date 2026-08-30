import type { CaseImage } from '../types';

/** Placeholder SVGs in public/assets/case1 — swap for PNGs later without changing ids. */
export const CASE1_IMAGES: CaseImage[] = [
  {
    id: 'pnl-aug-win',
    src: '/assets/case1/pnl-aug-win.svg',
    alt: 'Trading platform screenshot showing a large weekly profit',
    meta: {
      capturedAt: { day: -18, hour: 16, minute: 42 },
      deviceLabel: 'Screenshot — captured 18 days before case start',
    },
  },
  {
    id: 'yacht-st-martin',
    src: '/assets/case1/yacht-st-martin.svg',
    alt: 'Yacht deck photo, turquoise water, morning light',
  },
  {
    id: 'lambo-rental',
    src: '/assets/case1/lambo-rental.svg',
    alt: 'Orange supercar outside a hotel valet',
  },
  {
    id: 'webinar-slide',
    src: '/assets/case1/webinar-slide.svg',
    alt: 'Webinar slide: Atlas Pip Mastery — limited seats',
  },
];
