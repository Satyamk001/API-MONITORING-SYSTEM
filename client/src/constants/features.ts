import type { FeatureCard } from '@/types';

export const FEATURES: FeatureCard[] = [
  {
    icon: 'activity',
    title: 'Live Traffic Tracking',
    description:
      'Capture serviceName, endpoint, method, statusCode, latencyMs, clientId, ip, and userAgent for every API hit through validated ingest events.',
    tags: ['LIVE DATA', 'ZOD VALIDATED'],
  },
  {
    icon: 'layers',
    title: 'Queue Processing',
    description:
      'Move ingestion off the request path with a durable RabbitMQ queue, confirm-channel publishing, Dead Letter Queue routing, and Circuit Breaker protection (CLOSED → OPEN → HALF_OPEN).',
    tags: ['RABBITMQ', 'CIRCUIT BREAKER'],
  },
  {
    icon: 'database',
    title: 'Multi-DB Storage',
    description:
      'Raw event documents persist in MongoDB with compound indexes and a 30-day TTL. Aggregated time-bucketed metrics upsert into PostgreSQL via atomic ON CONFLICT DO UPDATE.',
    tags: ['MONGO RAW', 'PG METRICS'],
  },
  {
    icon: 'shield',
    title: 'JWT Auth & API Keys',
    description:
      'User sessions use signed JWT tokens. Monitored applications authenticate via x-api-key header with canIngest permission checks and client active-status verification.',
    tags: ['X-API-KEY', 'JWT'],
  },
  {
    icon: 'bar-chart-2',
    title: 'Analytics Engine',
    description:
      'Hourly time-bucket aggregation with weighted average latency recalculation, LEAST/GREATEST for min/max tracking, and per-endpoint error rate computation on every upsert.',
    tags: ['TIME BUCKETS', 'UPSERT'],
  },
  {
    icon: 'code-2',
    title: 'SDK Integration',
    description:
      'Express middleware monkey-patches res.end() to measure response time and dispatches telemetry via setImmediate() — zero blocking, silent failure mode, works with any HTTP framework.',
    tags: ['RES.END HOOK', 'ANY LANG'],
  },
];
