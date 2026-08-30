import type { BossBrief } from '../types';

export const CASE1_BRIEF: BossBrief = {
  bossName: 'Director Cole',
  firmName: 'Keystone Integrity Group',
  subject: 'Complaint bundle — @AtlasPips (Marcus Hale)',
  body: `Contractor,

We picked up a complaint bundle on Marcus Hale, posting as @AtlasPips on Chirp. He runs a free "Atlas Pip Mastery" webinar, sells a $997 course, and pushes a $399/month VIP signals room. Public posts lean hard on win-rate theater, lifestyle flex, and screenshots of green P&L weeks.

Your job is not to arrest anyone. Read the public footprint, compare claims to evidence, and file a recommendation: fake guru or not. If we recommend action, downstream clients handle deplatforming, payout holds, and media — you just need a clean record.

The brief lists headline claims below. The burner alt is not named here; if one exists, that's on you to find in the feed.

— Cole`,
  enforcementMeaning:
    'Recommendation goes to platform trust teams and a payment processor partner. Outcomes are deplatforming, frozen affiliate payouts, and optional media exposure — all off-screen.',
  claims: [
    {
      id: 'claim-94-win-rate',
      label: '94% win rate',
      summary: 'Atlas publicly claims ~94% win rate on FX/BTC trades.',
    },
    {
      id: 'claim-verified-live-results',
      label: 'Live verified results',
      summary: 'Posts present P&L screenshots as live, current-session results.',
    },
    {
      id: 'claim-course-refund-guarantee',
      label: 'Course refund guarantee',
      summary: 'Marketing implies the $997 course is effectively risk-free if the student is not profitable.',
    },
    {
      id: 'claim-independent-signals',
      label: 'Signals are independent',
      summary: 'VIP signals are marketed as a separate product, not just a course upsell.',
    },
    {
      id: 'claim-no-broker-kickbacks',
      label: 'No broker kickbacks',
      summary: 'Atlas states he is not paid to promote any broker or prop firm.',
    },
    {
      id: 'claim-solo-operator',
      label: 'Solo operator',
      summary: 'Brand presents Marcus as a single trader, not a team or persona operation.',
    },
  ],
};
