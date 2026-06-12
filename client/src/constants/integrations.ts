import type { IntegrationTab } from '@/types';

export const INTEGRATION_TABS: IntegrationTab[] = [
  {
    id: 'universal-rest',
    label: 'UNIVERSAL REST',
    sublabel: 'Language-neutral telemetry submit',
    howItWorks:
      'Any runtime can send telemetry to APIScope with a signed HTTP request. The ingest endpoint validates the API key, accepts the payload, and queues the event for processing.',
    language: 'bash',
    code: `curl -X POST https://api.apiscope.dev/api/hit \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: $APISCOPE_KEY" \\
  -d '{
    "method": "GET",
    "path": "/orders",
    "statusCode": 200,
    "responseTime": 42
  }'`,
  },
  {
    id: 'node-express',
    label: 'NODE.JS / EXPRESS',
    sublabel: 'High-speed middleware pattern',
    howItWorks:
      'Attach the middleware once and it records completed responses without blocking route handlers. Events are submitted after the response lifecycle so user-facing latency stays low.',
    language: 'ts',
    code: `import express from 'express';
import { apiscope } from '@apiscope/express';

const app = express();

app.use(apiscope({
  apiKey: process.env.APISCOPE_KEY,
  serviceName: 'orders-api'
}));`,
  },
  {
    id: 'python-fast',
    label: 'PYTHON / FLASK / FAST',
    sublabel: 'Small adapter for Python services',
    howItWorks:
      'Python applications can wrap request handling and report timing data when a response is produced. The same event contract works across Flask, FastAPI, and worker-backed services.',
    language: 'py',
    code: `from apiscope import APIScope

monitor = APIScope(
    api_key=os.environ["APISCOPE_KEY"],
    service_name="billing-api"
)

app.middleware("http")(monitor.fastapi())`,
  },
  {
    id: 'payload-schema',
    label: 'PAYLOAD SCHEMA',
    sublabel: 'Stable event contract',
    howItWorks:
      'The payload schema keeps integrations predictable while allowing optional metadata for richer analysis. Required fields stay compact so events remain cheap to send and process.',
    language: 'json',
    code: `{
  "method": "POST",
  "path": "/checkout",
  "statusCode": 201,
  "responseTime": 88,
  "timestamp": "2026-06-12T08:45:00.000Z",
  "metadata": {
    "region": "ap-south-1",
    "release": "2026.06.12"
  }
}`,
  },
];
