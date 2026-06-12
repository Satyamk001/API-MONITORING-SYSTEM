import type { IntegrationTab } from '@/types';

export const INTEGRATION_TABS: IntegrationTab[] = [
  {
    id: 'universal-rest',
    label: 'UNIVERSAL REST',
    sublabel: 'Language-neutral telemetry submit',
    howItWorks:
      'Any runtime can send telemetry to APIScope with a signed HTTP request. The ingest endpoint validates the x-api-key header, checks canIngest permissions, validates required fields (serviceName, endpoint, method, statusCode, latencyMs), and queues the event for processing. Returns 202 Accepted on success.',
    language: 'bash',
    code: `curl -X POST http://localhost:5000/api/hit \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: $MONITORING_API_KEY" \\
  -d '{
    "serviceName": "orders-api",
    "endpoint": "/orders",
    "method": "GET",
    "statusCode": 200,
    "latencyMs": 42
  }'`,
  },
  {
    id: 'node-express',
    label: 'NODE.JS / EXPRESS',
    sublabel: 'res.end() hook middleware',
    howItWorks:
      'The middleware monkey-patches res.end() to measure response time. After the response completes, it dispatches {serviceName, endpoint, method, statusCode, latencyMs} via setImmediate() so the user\'s response is never delayed. Failures are silently swallowed to prevent monitoring from disrupting your application.',
    language: 'ts',
    code: `const express = require('express');
const monitor = require('./monitoring');

const app = express();

// Hooks into res.end() — zero blocking
app.use(monitor({
  apiKey: process.env.MONITORING_API_KEY,
  serviceName: 'orders-api',
  endpoint: 'http://localhost:5000/api/hit'
}));`,
  },
  {
    id: 'python-fast',
    label: 'PYTHON / ANY LANGUAGE',
    sublabel: 'Direct HTTP integration',
    howItWorks:
      'Any language that speaks HTTP can submit telemetry. Send a POST with the required fields and your x-api-key header. The ingest endpoint validates and queues the event identically regardless of the client language.',
    language: 'py',
    code: `import requests, time

start = time.time()
# ... your API handler logic ...
latency = (time.time() - start) * 1000

requests.post(
    "http://localhost:5000/api/hit",
    json={
        "serviceName": "billing-api",
        "endpoint": "/checkout",
        "method": "POST",
        "statusCode": 201,
        "latencyMs": round(latency, 2)
    },
    headers={"x-api-key": os.environ["MONITORING_API_KEY"]}
)`,
  },
  {
    id: 'payload-schema',
    label: 'PAYLOAD SCHEMA',
    sublabel: 'Required event contract',
    howItWorks:
      'The IngestService validates all five required fields before queueing. Invalid methods, out-of-range status codes (100-599), and negative latency values are rejected with 400 errors. The server assigns eventId, timestamp, and links clientId from the API key automatically.',
    language: 'json',
    code: `{
  "serviceName": "checkout-api",
  "endpoint": "/checkout",
  "method": "POST",
  "statusCode": 201,
  "latencyMs": 88
}

// Server auto-adds on ingest:
// eventId, timestamp, clientId,
// apiKeyId, ip, userAgent`,
  },
];
