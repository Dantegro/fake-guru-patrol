import type { CaseImage } from '../types';

export const CASE1_IMAGES: CaseImage[] = [
  {
    id: 'pnl-aug-win',
    src: '/assets/case1/pnl-aug-win.svg',
    alt: 'Trading platform screenshot, large weekly profit',
    meta: {
      capturedAt: { day: -18, hour: 16, minute: 42 },
      deviceLabel: 'AtlasFX Pro export',
    },
  },
  {
    id: 'yacht-st-martin',
    src: '/assets/case1/yacht-st-martin.svg',
    alt: 'Yacht deck, blue water',
  },
  {
    id: 'lambo-rental',
    src: '/assets/case1/lambo-rental.svg',
    alt: 'Orange supercar at a hotel valet',
  },
  {
    id: 'webinar-slide',
    src: '/assets/case1/webinar-slide.svg',
    alt: 'Webinar slide, Atlas Pip Mastery, limited seats',
  },
];
