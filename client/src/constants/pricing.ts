import type { PricingTier } from '@/types';

export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Hobby',
    price: 'Free',
    description: 'For local prototypes and small services that need basic traffic visibility.',
    cta: 'Start Free',
    features: [
      { text: '10,000 events per month', included: true },
      { text: 'One monitored application', included: true },
      { text: 'Seven-day event retention', included: true },
      { text: 'Basic endpoint analytics', included: true },
      { text: 'Team member invites', included: false },
      { text: 'Priority support', included: false },
    ],
  },
  {
    name: 'Pro',
    price: 29,
    period: 'mo',
    description: 'For production teams tracking API behavior across multiple services.',
    cta: 'Upgrade',
    highlighted: true,
    features: [
      { text: '1 million events per month', included: true },
      { text: 'Ten monitored applications', included: true },
      { text: 'Thirty-day event retention', included: true },
      { text: 'Advanced latency analytics', included: true },
      { text: 'Team member invites', included: true },
      { text: 'Priority support', included: false },
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For organizations with strict retention, compliance, and infrastructure needs.',
    cta: 'Contact Sales',
    features: [
      { text: 'Custom event volume', included: true },
      { text: 'Unlimited monitored applications', included: true },
      { text: 'Custom retention policies', included: true },
      { text: 'Dedicated deployment options', included: true },
      { text: 'SSO and audit controls', included: true },
      { text: 'Priority support', included: true },
    ],
  },
];
