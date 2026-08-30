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
  description: string;
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'hub',
    label: 'Office',
    path: '/',
    description: 'Investigation hub and case navigation.',
  },
  {
    id: 'brief',
    label: 'Boss brief',
    path: '/brief',
    description: 'Mission briefing from your boss.',
  },
  {
    id: 'case-file',
    label: 'Case file',
    path: '/case-file',
    description: 'Active case overview and listed claims.',
  },
  {
    id: 'social',
    label: 'Social feed',
    path: '/social',
    description: 'Fake social app — main profile and burner alt.',
  },
  {
    id: 'board',
    label: 'Evidence board',
    path: '/board',
    description: 'Pinned quotes, screenshots, and contradiction links.',
  },
  {
    id: 'verdict',
    label: 'Verdict',
    path: '/verdict',
    description: 'Binary call and charge sheet.',
  },
  {
    id: 'debrief',
    label: 'Debrief',
    path: '/debrief',
    description: 'Boss reaction and case resolution.',
  },
];
