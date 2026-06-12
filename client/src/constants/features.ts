import type { FeatureCard } from '@/types';

export const FEATURES: FeatureCard[] = [
  {
    icon: 'activity',
    title: 'Live Traffic Tracking',
    description:
      'Capture request method, route, status code, latency, and client identity as events move through production systems.',
    tags: ['LIVE DATA', 'STATS'],
  },
  {
    icon: 'layers',
    title: 'Queue Processing',
    description:
      'Move ingestion work off the request path with durable RabbitMQ delivery and asynchronous processing.',
    tags: ['RABBITMQ', 'ASYNC'],
  },
  {
    icon: 'database',
    title: 'Multi-DB Storage',
    description:
      'Persist operational events and relational account data across MongoDB and PostgreSQL with clear ownership.',
    tags: ['MONGO', 'POSTGRES'],
  },
  {
    icon: 'shield',
    title: 'JWT Auth & API Keys',
    description:
      'Protect tenant access with signed user sessions and scoped keys for monitored applications.',
    tags: ['KEYS', 'SECURITY'],
  },
  {
    icon: 'bar-chart-2',
    title: 'Analytics Engine',
    description:
      'Aggregate hit volume, endpoint health, error ratios, and latency patterns for quick operational review.',
    tags: ['METRICS', 'AGGREGATION'],
  },
  {
    icon: 'code-2',
    title: 'SDK Integration',
    description:
      'Add telemetry to server applications through a small middleware pattern or direct REST event submission.',
    tags: ['NODE.JS', 'ANY LANG'],
  },
];
