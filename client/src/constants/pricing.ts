import type { PricingTier } from '@/types';

export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Developer',
    price: 'Free',
    description: 'For side projects and small APIs validating their monitoring setup.',
    cta: 'Start Free',
    features: [
      { text: '25,000 API events / month', included: true },
      { text: '2 monitored services', included: true },
      { text: '7-day raw event retention', included: true },
      { text: 'Request, error and latency metrics', included: true },
      { text: 'RabbitMQ pipeline visibility', included: false },
      { text: 'Team workspaces and alerts', included: false },
    ],
  },
  {
    name: 'Growth',
    price: 2499,
    period: 'mo',
    description: 'For production teams monitoring multiple APIs and event-processing services.',
    cta: 'Start 14-Day Trial',
    highlighted: true,
    features: [
      { text: '2 million API events / month', included: true },
      { text: '20 monitored services', included: true },
      { text: '30-day raw event retention', included: true },
      { text: 'P50, P95 and P99 latency analytics', included: true },
      { text: 'Queue, retry and DLQ visibility', included: true },
      { text: '5 team members and email alerts', included: true },
    ],
  },
  {
    name: 'Scale',
    price: 'Custom',
    description: 'For high-volume platforms requiring longer retention and deployment control.',
    cta: 'Contact Sales',
    features: [
      { text: 'Custom event volume and overages', included: true },
      { text: 'Unlimited monitored services', included: true },
      { text: '90-day or custom retention', included: true },
      { text: 'Advanced analytics and data export', included: true },
      { text: 'Self-hosted deployment option', included: true },
      { text: 'SSO, audit logs and priority support', included: true },
    ],
  },
];
