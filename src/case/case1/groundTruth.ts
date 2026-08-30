import type { CaseGroundTruth } from '../types';

export const CASE1_GROUND_TRUTH: CaseGroundTruth = {
  verdict: 'fake',
  claims: {
    'claim-94-win-rate': 'false',
    'claim-verified-live-results': 'false',
    'claim-course-refund-guarantee': 'false',
    'claim-independent-signals': 'false',
    'claim-no-broker-kickbacks': 'false',
    'claim-solo-operator': 'false',
  },
  stats: {
    actualWinRatePercent: 41,
    recycledAssetCount: 3,
    altAccountHandle: '@GulfstreamRoutine',
  },
};
