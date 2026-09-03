import { CASE1 } from './case';

export type ScreenId =
  | 'hub'
  | 'brief'
  | 'case-file'
  | 'social'
  | 'board'
  | 'verdict'
  | 'debrief';

export type NavItem = {
  id: ScreenId;
  label: string;
  path: string;
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'hub', label: 'Desk', path: '/' },
  { id: 'brief', label: 'Cole', path: '/brief' },
  { id: 'case-file', label: 'Case', path: '/case-file' },
  { id: 'social', label: CASE1.meta.platformName, path: '/social' },
  { id: 'board', label: 'Board', path: '/board' },
  { id: 'verdict', label: 'Verdict', path: '/verdict' },
  { id: 'debrief', label: 'Score', path: '/debrief' },
];
