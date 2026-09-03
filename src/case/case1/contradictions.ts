import type { ContradictionLink } from '../types';

export const CASE1_CONTRADICTION_LINKS: ContradictionLink[] = [
  {
    id: 'link-timestamp-live-vs-meta',
    pinA: 'pin-atlas-11-live-caption',
    pinB: 'pin-atlas-11-image-meta',
    label: 'Said live. File date is older.',
    contradictionGroup: 'timestamp',
  },
  {
    id: 'link-timestamp-live-vs-archive',
    pinA: 'pin-atlas-11-live-caption',
    pinB: 'pin-atlas-04-older-pnl',
    label: 'Says just closed. Same P&L from weeks ago.',
    contradictionGroup: 'timestamp',
  },
  {
    id: 'link-pnl-image-vs-artifact',
    pinA: 'pin-atlas-09-pnl-image',
    pinB: 'pin-atlas-09-ui-artifact',
    label: 'Green week shot. Profit column drawn twice.',
    contradictionGroup: 'pnl-edit',
  },
  {
    id: 'link-yacht-main-vs-burner',
    pinA: 'pin-atlas-07-yacht',
    pinB: 'pin-gulf-03-yacht',
    label: 'Same yacht photo, two accounts.',
    contradictionGroup: 'shared-photo',
  },
  {
    id: 'link-burner-yacht-vs-slip',
    pinA: 'pin-gulf-03-yacht',
    pinB: 'pin-gulf-05-first-person-slip',
    label: 'Lifestyle account talking like it is Marcus.',
    contradictionGroup: 'shared-photo',
  },
];
