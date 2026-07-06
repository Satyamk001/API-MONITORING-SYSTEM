import type { FeatureCard } from '@/types';

export const FEATURES: FeatureCard[] = [
  {
    id: 'capture',
    number: '01',
    role: 'CAPTURE',
    shortLabel: 'API HIT',
    status: 'CAPTURED',
    metricType: 'capture',
  },
  {
    id: 'producer',
    number: '02',
    role: 'PRODUCER',
    shortLabel: 'INGEST SVC',
    status: 'PUBLISHED',
    metricType: 'producer',
  },
  {
    id: 'queue',
    number: '03',
    role: 'QUEUE',
    shortLabel: 'RABBITMQ',
    status: 'QUEUED',
    metricType: 'queue',
  },
  {
    id: 'consumer',
    number: '04',
    role: 'CONSUMER',
    shortLabel: 'EVENT WORKER',
    status: 'VALIDATED',
    metricType: 'consumer',
  },
  {
    id: 'storage',
    number: '05',
    role: 'STORAGE',
    shortLabel: 'MONGO + PG',
    status: 'STORED',
    metricType: 'storage',
  },
  {
    id: 'analytics',
    number: '06',
    role: 'ANALYTICS',
    shortLabel: 'METRICS API',
    status: 'AGGREGATED',
    metricType: 'analytics',
  },
];
