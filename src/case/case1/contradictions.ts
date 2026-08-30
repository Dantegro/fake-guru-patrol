import type { ContradictionLink } from '../types';

export const CASE1_CONTRADICTION_LINKS: ContradictionLink[] = [
  {
    id: 'link-timestamp-live-vs-meta',
    pinA: 'pin-atlas-11-live-caption',
    pinB: 'pin-atlas-11-image-meta',
    label: '“Live” claim vs screenshot capture date',
    contradictionGroup: 'timestamp',
  },
  {
    id: 'link-timestamp-live-vs-archive',
    pinA: 'pin-atlas-11-live-caption',
    pinB: 'pin-atlas-04-older-pnl',
    label: '“Just closed” vs recycled P&L from weeks ago',
    contradictionGroup: 'timestamp',
  },
  {
    id: 'link-pnl-image-vs-artifact',
    pinA: 'pin-atlas-09-pnl-image',
    pinB: 'pin-atlas-09-ui-artifact',
    label: 'Screenshot proof vs visible UI/edit artifact',
    contradictionGroup: 'pnl-edit',
  },
  {
    id: 'link-yacht-main-vs-burner',
    pinA: 'pin-atlas-07-yacht',
    pinB: 'pin-gulf-03-yacht',
    label: 'Same yacht asset on main and burner',
    contradictionGroup: 'shared-photo',
  },
  {
    id: 'link-burner-yacht-vs-slip',
    pinA: 'pin-gulf-03-yacht',
    pinB: 'pin-gulf-05-first-person-slip',
    label: 'Burner lifestyle account + first-person defense of Atlas',
    contradictionGroup: 'shared-photo',
  },
];

/**
 * How the player should discover @GulfstreamRoutine (not in boss brief):
 * 1. ATLAS-17 quote-thread shows a defensive reply from @GulfstreamRoutine in a weird voice.
 * 2. Player opens the burner profile → fewer posts, yacht match (GULF-03), first-person slip (GULF-05).
 */
