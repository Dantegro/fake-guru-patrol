import type { BossBrief } from '../types';

export const CASE1_BRIEF: BossBrief = {
  bossName: 'Director Cole',
  firmName: 'Keystone Integrity Group',
  subject: '@AtlasPips (Marcus Hale)',
  body: `Complaint stack. Webinar, $997 course, $399 VIP. He posts 94% like weather.

Read the feed. File fake or not. Other accounts are your problem.

Cole`,
  enforcementMeaning:
    'Goes to Twitter/X and a processor. They pull accounts. We do not.',
  claims: [
    {
      id: 'claim-94-win-rate',
      label: '94% win rate',
      summary: 'He says he is around 94% on FX and BTC.',
    },
    {
      id: 'claim-verified-live-results',
      label: 'Live verified results',
      summary: 'The P&L shots are sold as live, this-session results.',
    },
    {
      id: 'claim-course-refund-guarantee',
      label: 'Course refund guarantee',
      summary: 'The $997 pitch reads like you get your money back if you stay red.',
    },
    {
      id: 'claim-independent-signals',
      label: 'Signals are independent',
      summary: 'VIP is sold as its own product, not an upsell bolted onto the course.',
    },
    {
      id: 'claim-no-broker-kickbacks',
      label: 'No broker kickbacks',
      summary: 'He says nobody pays him to send deposits.',
    },
    {
      id: 'claim-solo-operator',
      label: 'Solo operator',
      summary: 'He talks like it is just him. No team, no other accounts.',
    },
  ],
};
