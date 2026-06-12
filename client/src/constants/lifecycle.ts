import type { LifecycleStep } from '@/types';

export const LIFECYCLE_STEPS: LifecycleStep[] = [
  {
    id: 'event-generation',
    role: 'PRODUCER',
    title: 'EVENT GENERATION',
    description:
      'Application middleware records request metadata and dispatches a compact telemetry payload after the response finishes.',
    panelLabel: 'EXPRESS_PRODUCER // API_HIT',
    statusLabels: {
      left: 'REQUEST_CLOSED',
      center: 'PAYLOAD_READY',
      right: 'NON_BLOCKING',
    },
    diagramType: 'producer',
  },
  {
    id: 'reliable-brokerage',
    role: 'MESSAGE_BROKER',
    title: 'RELIABLE BROKERAGE',
    description:
      'RabbitMQ accepts the event stream and buffers bursts so ingest endpoints remain fast during traffic spikes.',
    panelLabel: 'RABBITMQ_EXCHANGE // DURABLE_QUEUE',
    statusLabels: {
      left: 'ACK_PENDING',
      center: 'ROUTED',
      right: 'DURABLE',
    },
    diagramType: 'broker',
  },
  {
    id: 'distributed-worker',
    role: 'CONSUMER',
    title: 'DISTRIBUTED WORKER',
    description:
      'Processor workers consume queued events, normalize fields, and prepare batches for persistent storage.',
    panelLabel: 'CONSUMER_WORKER // BATCH_PROCESSOR',
    statusLabels: {
      left: 'PREFETCH_SET',
      center: 'BATCH_OPEN',
      right: 'ACK_SAFE',
    },
    diagramType: 'consumer',
  },
  {
    id: 'parallel-persistence',
    role: 'DATABASE_LAYER',
    title: 'PARALLEL PERSISTENCE',
    description:
      'Operational telemetry and account metadata land in purpose-fit stores for analytics queries and tenant management.',
    panelLabel: 'MONGO_POSTGRES // WRITE_PATH',
    statusLabels: {
      left: 'EVENT_SAVED',
      center: 'CLIENT_LINKED',
      right: 'QUERY_READY',
    },
    diagramType: 'database',
  },
];
