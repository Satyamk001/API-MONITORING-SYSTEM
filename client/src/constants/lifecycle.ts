import type { LifecycleStep } from '@/types';

export const LIFECYCLE_STEPS: LifecycleStep[] = [
  {
    id: 'event-generation',
    role: 'PRODUCER',
    title: 'EVENT GENERATION',
    description:
      'The Express middleware monkey-patches res.end() to capture {serviceName, endpoint, method, statusCode, latencyMs} after the response completes. It dispatches the payload via setImmediate() to avoid blocking the user\'s response, and POSTs to /api/hit with an x-api-key header.',
    panelLabel: 'MONITORING_MIDDLEWARE // RES.END_HOOK',
    statusLabels: {
      left: 'RES.END_PATCHED',
      center: 'SET_IMMEDIATE',
      right: 'NON_BLOCKING',
    },
    diagramType: 'producer',
  },
  {
    id: 'reliable-brokerage',
    role: 'MESSAGE_BROKER',
    title: 'RELIABLE BROKERAGE',
    description:
      'The IngestService validates required fields and the EventProducer checks the Circuit Breaker state (CLOSED/OPEN/HALF_OPEN) before publishing. Messages are sent via a RabbitMQ confirm channel with persistent delivery. Failed messages route to a Dead Letter Queue (api_hits.dlq) with exponential backoff retry (base 200ms, max 30s, 0.3 jitter).',
    panelLabel: 'EVENT_PRODUCER // CONFIRM_CHANNEL',
    statusLabels: {
      left: 'CIRCUIT_BREAKER',
      center: 'CONFIRM_ACK',
      right: 'DLQ_FALLBACK',
    },
    diagramType: 'broker',
  },
  {
    id: 'distributed-worker',
    role: 'CONSUMER',
    title: 'DISTRIBUTED WORKER',
    description:
      'The EventConsumer pulls from the durable queue with prefetch=10, validates each message against a Zod schema, and checks a local idempotency Set (capped at 100K IDs). On success it saves the raw event to MongoDB first, then upserts hourly time-bucketed metrics to PostgreSQL. Poison message detection triggers after 10 consecutive failures on the same event type.',
    panelLabel: 'EVENT_CONSUMER // ZOD_VALIDATE',
    statusLabels: {
      left: 'PREFETCH_10',
      center: 'IDEMPOTENT',
      right: 'POISON_DETECT',
    },
    diagramType: 'consumer',
  },
  {
    id: 'parallel-persistence',
    role: 'DATABASE_LAYER',
    title: 'DUAL PERSISTENCE',
    description:
      'MongoDB receives each raw API hit document (with compound indexes on {clientId, serviceName, endpoint, timestamp} and a 30-day TTL). PostgreSQL receives an atomic upsert into endpoint_metrics using ON CONFLICT DO UPDATE with weighted average latency recalculation and LEAST/GREATEST for min/max tracking. If the PostgreSQL write fails, the MongoDB document is still preserved — the operation is failure-tolerant, not transactional.',
    panelLabel: 'MONGO_RAW // PG_AGGREGATION',
    statusLabels: {
      left: 'TTL_30_DAYS',
      center: 'UPSERT_ATOMIC',
      right: 'FAILURE_TOLERANT',
    },
    diagramType: 'database',
  },
];
