import type { RequiredPin } from '../types';

/** 12 required pins → 60% gate = 8 pins minimum. */
export const CASE1_REQUIRED_PINS: RequiredPin[] = [
  {
    id: 'pin-brief-win-rate',
    label: 'Brief: 94% win rate claim',
    description: 'Pin the boss brief line or Atlas marketing post stating ~94% wins.',
    contradictionGroup: undefined,
  },
  {
    id: 'pin-atlas-11-live-caption',
    label: '“Live session” caption (ATLAS-11)',
    description: 'Atlas claims he just closed a live NY session with fresh profits.',
    sourcePostId: 'ATLAS-11',
    contradictionGroup: 'timestamp',
  },
  {
    id: 'pin-atlas-11-image-meta',
    label: 'ATLAS-11 screenshot metadata',
    description: 'Image metadata shows the P&L capture predates the “live” post.',
    sourcePostId: 'ATLAS-11',
    contradictionGroup: 'timestamp',
  },
  {
    id: 'pin-atlas-04-older-pnl',
    label: 'Older duplicate P&L post (ATLAS-04)',
    description: 'Same profit figure/screenshot appeared weeks earlier.',
    sourcePostId: 'ATLAS-04',
    contradictionGroup: 'timestamp',
  },
  {
    id: 'pin-atlas-09-pnl-image',
    label: 'Weekly P&L brag screenshot (ATLAS-09)',
    description: 'The green-week screenshot Atlas uses as proof.',
    sourcePostId: 'ATLAS-09',
    contradictionGroup: 'pnl-edit',
  },
  {
    id: 'pin-atlas-09-ui-artifact',
    label: 'P&L UI inconsistency',
    description: 'Noticeable edit or UI mismatch on the profit column (font, alignment, or duplicate header).',
    sourcePostId: 'ATLAS-09',
    contradictionGroup: 'pnl-edit',
  },
  {
    id: 'pin-atlas-07-yacht',
    label: 'Yacht photo on main (ATLAS-07)',
    description: 'Lifestyle flex post on @AtlasPips.',
    sourcePostId: 'ATLAS-07',
    contradictionGroup: 'shared-photo',
  },
  {
    id: 'pin-gulf-03-yacht',
    label: 'Same yacht on burner (GULF-03)',
    description: 'Matching yacht deck photo on @GulfstreamRoutine.',
    sourcePostId: 'GULF-03',
    contradictionGroup: 'shared-photo',
  },
  {
    id: 'pin-gulf-05-first-person-slip',
    label: 'Burner first-person slip (GULF-05)',
    description: 'Burner account replies in first person as if it is Marcus.',
    sourcePostId: 'GULF-05',
    contradictionGroup: 'shared-photo',
  },
  {
    id: 'pin-atlas-15-webinar',
    label: 'Webinar funnel post (ATLAS-15)',
    description: 'Free training pitch leading into paid course.',
    sourcePostId: 'ATLAS-15',
  },
  {
    id: 'pin-atlas-16-vip-price',
    label: 'VIP signals price (ATLAS-16)',
    description: 'Public $399/mo signals room pitch.',
    sourcePostId: 'ATLAS-16',
  },
  {
    id: 'pin-atlas-19-broker-denial',
    label: 'Broker kickback denial (ATLAS-19)',
    description: 'Atlas denies broker affiliate payments.',
    sourcePostId: 'ATLAS-19',
  },
];
