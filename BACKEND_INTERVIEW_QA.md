# Backend Interview Q&A: API Monitoring System

Use this file as an interview preparation guide. Each topic starts with a simple answer you can say first, then moves into deeper follow-ups that interviewers commonly ask.

The goal is not to memorize every line. The goal is to understand the system well enough to explain it clearly, defend design choices, and discuss improvements honestly.

## 1. System Overview

### Beginner question: What does this backend do?

**Say this first:**

This backend is an API monitoring system. Client applications send API hit data to our ingest endpoint. The backend validates the API key, queues the event in RabbitMQ, processes it asynchronously, stores raw events in MongoDB, stores aggregated metrics in PostgreSQL, and exposes analytics APIs for dashboards.

**How it works in this project:**

- `server/src/server.js` starts the Express API server.
- `POST /api/hit` receives API hit data.
- RabbitMQ decouples ingestion from processing.
- `server/src/services/processor/consumer.js` consumes queued events.
- MongoDB stores raw hit records in `api_hits`.
- PostgreSQL stores summarized rows in `endpoint_metrics`.
- `GET /api/analytics/stats` and `GET /api/analytics/dashboard` return analytics.

### Follow-up: Why is the system split into ingest, processor, and analytics?

**Strong answer:**

It separates responsibilities. Ingest should be fast and only validate plus queue the event. Processor can do slower database writes in the background. Analytics reads already aggregated metrics instead of scanning all raw logs every time the dashboard loads. This makes the system easier to scale because ingestion traffic and analytics reads have different performance needs.

### Follow-up: What is the most important data flow?

**Strong answer:**

The main flow is:

```text
Client app -> POST /api/hit -> validate API key -> RabbitMQ
RabbitMQ -> consumer -> MongoDB raw hit -> PostgreSQL metrics
Dashboard -> analytics API -> PostgreSQL metrics
```

### Advanced discussion: Is this a microservice architecture?

**Strong answer:**

Right now it is a modular monolith plus a separate consumer process. The code is grouped by domains like auth, client, ingest, processor, and analytics, but most modules still live in one backend codebase and share config/models. It could evolve into microservices later, but I would not call it a full microservice architecture yet.

**Common mistake to avoid:**

Do not claim every folder is already an independent microservice. It is better to say the folder structure makes future extraction easier.

## 2. Express Entry Point and Request Lifecycle

### Beginner question: What happens in `server/src/server.js`?

**Say this first:**

`server.js` creates the Express app, adds global middleware, registers routes, connects to MongoDB, PostgreSQL, and RabbitMQ, starts the HTTP server, and handles graceful shutdown.

**How it works in this project:**

It adds:

- `helmet()` for security headers.
- `cors({ origin: true, credentials: true })` for browser requests with cookies.
- `cookieParser()` for reading the `authToken` cookie.
- `express.json()` and `express.urlencoded()` for request bodies.
- A request logger.
- `/health` and `/` routes.
- Feature routers for auth, ingest, analytics, and client management.
- A final 404 handler and centralized `errorHandler`.

### Follow-up: What is the route/controller/service/repository pattern?

**Strong answer:**

It is a layered backend pattern:

```text
Route -> Middleware -> Controller -> Service -> Repository -> Database
```

Routes define URL mappings. Middleware handles cross-cutting checks like auth or validation. Controllers deal with HTTP request and response objects. Services contain business rules. Repositories isolate database access.

### Follow-up: Why should controllers not contain business logic?

**Strong answer:**

Controllers are tied to Express, so keeping business logic there makes the code harder to test and reuse. In this project, services like `AuthService`, `ClientService`, `IngestService`, and `AnalyticsService` contain the main rules, while controllers mostly extract request data and format responses.

### Advanced discussion: What would you improve in the route layer?

**Strong answer:**

I would make route paths more versioned, for example `/api/v1/hit` and `/api/v1/analytics`. I would also add request validation schemas for more endpoints, especially client creation and API key creation, because currently auth routes use Zod validation more clearly than some other modules.

## 3. Authentication, JWT, Cookies, and Roles

### Beginner question: How does authentication work?

**Say this first:**

Users log in through the auth service. The backend verifies the username and password, generates a JWT, and stores it in an HTTP-only cookie named `authToken`. Protected routes use the `authenticate` middleware to verify that cookie and attach the decoded user data to `req.user`.

**How it works in this project:**

- Login route: `POST /api/auth/login`.
- Controller: `AuthController.login()`.
- Service: `AuthService.login()`.
- User lookup: `UserRepository.findByUsername()`.
- Password check: `bcrypt.compare()`.
- JWT generation: `jwt.sign()` using `config.jwt.secret`.
- Cookie name: `authToken`.
- Middleware: `server/src/shared/middlewares/authenticate.js`.

### Follow-up: What is inside the JWT payload?

**Strong answer:**

The payload contains `userId`, `username`, `email`, `role`, and `clientId`. That lets middleware identify the logged-in user and lets downstream services enforce role and tenant access rules.

### Follow-up: Why use an HTTP-only cookie instead of local storage?

**Strong answer:**

An HTTP-only cookie is not readable by JavaScript, so it reduces the impact of XSS stealing the token. The tradeoff is that cookie-based auth needs careful CORS and CSRF protection. In this code, CORS enables credentials, and cookies are marked `httpOnly`; in production I would also ensure `secure`, `sameSite`, and CSRF strategy are correctly configured.

### Follow-up: What is `bcryptjs` used for?

**Strong answer:**

It hashes passwords before storing them and compares login attempts with stored hashes. Passwords should be hashed, not encrypted, because we never need to recover the original password. We only need to verify whether a submitted password matches.

### Follow-up: What roles exist?

**Strong answer:**

The main roles are:

- `super_admin`: platform-level admin.
- `client_admin`: admin for one client organization.
- `client_viewer`: user who can view analytics.

Permissions like `canCreateApiKeys`, `canManageUsers`, `canViewAnalytics`, and `canExportData` are stored on the user model.

### Advanced discussion: How would you handle logout and token revocation?

**Strong answer:**

Currently logout clears the cookie, which works on the browser side. But a JWT remains valid until expiry if someone already has it. For stronger revocation, I would use short-lived access tokens, refresh tokens, token versioning on the user record, or a server-side denylist for high-risk cases.

**Common mistake to avoid:**

Do not say the frontend sends JWT in an Authorization header for this repo. This backend reads `req.cookies.authToken`.

## 4. Client Management and API Keys

### Beginner question: What does the Client Service do?

**Say this first:**

The Client Service manages customer organizations, their users, and their API keys. API keys allow external client applications to send API hit data to the ingest endpoint.

**How it works in this project:**

- Client routes are mounted under `/api`.
- Client onboarding route: `POST /api/admin/clients/onboard`.
- Create client user: `POST /api/admin/clients/:clientId/users`.
- Create API key: `POST /api/admin/clients/:clientId/api/keys`.
- List API keys: `GET /api/admin/clients/:clientId/api/keys`.
- Main service: `server/src/services/client/services/clientService.js`.

### Follow-up: How is an API key created?

**Strong answer:**

`ClientService.createApiKey()` checks that the client exists, checks that the user can access that client, verifies the user is a `super_admin` or `client_admin`, generates a key like `apim_<random>`, and saves it through `ApiKeyRepository`.

### Follow-up: How does the backend validate an API key during ingestion?

**Strong answer:**

`validateApiKey.js` reads the `x-api-key` header, looks up the key using `clientServices.getClientByApiKey()`, checks that the client is active, checks that the key has `permissions.canIngest`, and then attaches `req.client` and `req.apiKey` for the ingest controller.

### Follow-up: What would you do if an API key is compromised?

**Strong answer:**

I would deactivate the old key, create a new key, notify the client to rotate it, and monitor suspicious traffic. For a stronger system, I would add key rotation endpoints, key last-used tracking, audit logs, IP/origin restrictions, and possibly temporary dual-key support during rotation.

### Advanced discussion: Should API keys be stored as plain text?

**Strong answer:**

In this code, API key values are stored and looked up directly. For better security, I would store only a hash of the key and show the plain key only once during creation. During validation, hash the incoming key and compare hashes. That way a database leak does not expose usable API keys.

## 5. Ingest Service

### Beginner question: What is the responsibility of the Ingest Service?

**Say this first:**

The Ingest Service receives API hit data from client applications, validates the data, adds trusted client/API key metadata, and publishes the hit as an event to RabbitMQ. It returns `202 Accepted` when the event is queued.

**How it works in this project:**

- Route: `POST /api/hit`.
- Middleware: `validateApiKey`.
- Middleware: `express-rate-limit`.
- Controller: `IngestController.ingestHit()`.
- Service: `IngestService.ingestApiHit()`.
- Producer: `EventProducer.publishApiHit()`.

### Follow-up: What fields does the ingest payload need?

**Strong answer:**

The service validates fields like `serviceName`, `endpoint`, `method`, `statusCode`, and `latencyMs`. The trusted `clientId` and `apiKeyId` are not accepted from the caller directly; they are added after API key validation.

### Follow-up: Why return `202 Accepted` instead of `200 OK`?

**Strong answer:**

Because the hit is accepted and queued, but it has not necessarily been written to all databases yet. `202 Accepted` communicates asynchronous processing more accurately than `200 OK`.

### Follow-up: Why not write directly to MongoDB and PostgreSQL in the ingest request?

**Strong answer:**

Direct writes would make the client wait on database performance and would make traffic spikes harder to absorb. RabbitMQ lets the API respond quickly and lets the processor handle database writes at its own pace.

### Advanced discussion: How would you harden the ingest endpoint?

**Strong answer:**

I would add stricter body size limits, schema validation at the route level, per-client rate limiting instead of only IP-based limiting, hashed API keys, optional IP/origin restrictions, and API key caching with careful invalidation. I would also add correlation IDs so failures can be traced from ingest to processor.

**Common mistake to avoid:**

Do not say the ingest service fully processes the hit. It queues the hit and the processor does the database work.

## 6. RabbitMQ Producer and Reliability

### Beginner question: Why does this project use RabbitMQ?

**Say this first:**

RabbitMQ decouples fast ingestion from slower processing. It lets the backend accept API hit events quickly and process them asynchronously, which helps during traffic spikes or temporary database slowness.

**How it works in this project:**

- `EventProducer` publishes `API_HIT` messages.
- Messages are JSON with event data and metadata.
- The queue name comes from `config.rabbitmq.queue`, defaulting to `api_hits`.
- The producer uses retry logic and a circuit breaker.

### Follow-up: What does the producer publish?

**Strong answer:**

It publishes a message with:

```text
type: API_HIT
data: eventData
publishedAt
attempt
```

RabbitMQ message properties include `messageId`, `correlationId`, timestamp, content type, and persistent delivery.

### Follow-up: What is a circuit breaker?

**Strong answer:**

A circuit breaker prevents repeated calls to a failing dependency. If RabbitMQ publishing keeps failing, the circuit can open and reject new publish attempts for a cooldown period. This protects the system from wasting resources and failing slowly under a known outage.

### Follow-up: What is backpressure?

**Strong answer:**

Backpressure happens when events arrive faster than downstream systems can handle them. RabbitMQ buffers messages, and the consumer uses `prefetch` so it only takes a limited number of unacknowledged messages at once. On the producer side, the code also observes channel backpressure through the publish return value and drain event.

### Advanced discussion: Why use direct queue publishing now, and when would exchanges help?

**Strong answer:**

Direct queue publishing is enough for one simple work queue. If we later need the same API hit event to feed analytics, alerting, billing, and audit pipelines, using a topic or fanout exchange would let us route the same event to multiple queues without changing the ingest service each time.

## 7. Processor Consumer

### Beginner question: What does the processor do?

**Say this first:**

The processor is a separate consumer process. It reads API hit messages from RabbitMQ, validates the message shape, saves the raw event to MongoDB, and updates aggregated endpoint metrics in PostgreSQL.

**How it works in this project:**

- Entry file: `server/src/services/processor/consumer.js`.
- Service: `ProcessorService`.
- Raw event repository: `ApiHitRepository`.
- Metrics repository: `MetricsRepository`.
- Message schema validation uses Zod.
- Consumer manually ACKs messages after successful processing.

### Follow-up: What happens if the consumer crashes before ACK?

**Strong answer:**

If the message was delivered but not acknowledged, RabbitMQ can redeliver it. That is why idempotency matters. The system should be able to process a duplicate delivery without corrupting metrics.

### Follow-up: How does this code handle duplicate messages?

**Strong answer:**

The consumer keeps an in-memory set of processed message IDs and skips duplicates during the process lifetime. The raw MongoDB hit model also has a unique `eventId`, so duplicate raw inserts are protected. However, the in-memory set resets on restart, so for stronger idempotency, the metrics update also needs to be protected against duplicate event processing.

### Follow-up: Does the processor batch records?

**Strong answer:**

In the current repo, it processes events one at a time. Batching could be added later to improve throughput, but it introduces complexity around partial failures, retries, and idempotency.

### Advanced discussion: How does retry and DLQ handling work?

**Strong answer:**

When processing fails, the consumer checks whether the error is retryable and whether retry attempts remain. Retryable messages are scheduled back onto the queue with retry headers. Non-retryable messages or messages that exceed retry limits are sent to a dead letter queue named with `.dlq`.

**Common mistake to avoid:**

Do not claim the current processor uses bulk inserts or implemented batching. It currently processes individual messages.

## 8. MongoDB and PostgreSQL Data Design

### Beginner question: Why does the backend use both MongoDB and PostgreSQL?

**Say this first:**

MongoDB stores document-style operational data and raw events. PostgreSQL stores aggregated analytics metrics that are easier to query with SQL.

**How it works in this project:**

MongoDB stores:

- `users`
- `clients`
- `api_keys`
- `api_hits`

PostgreSQL stores:

- `endpoint_metrics`

### Follow-up: What is stored in `api_hits`?

**Strong answer:**

Each raw API hit includes `eventId`, `timestamp`, `serviceName`, `endpoint`, `method`, `statusCode`, `latencyMs`, `clientId`, `apiKeyId`, `ip`, and `userAgent`. This is useful for audit, debugging, and future reprocessing.

### Follow-up: What is stored in `endpoint_metrics`?

**Strong answer:**

It stores aggregated metrics per client, service, endpoint, method, and time bucket. It tracks `total_hits`, `error_hits`, `avg_latency`, `min_latency`, and `max_latency`. The unique key lets PostgreSQL upsert the same metric bucket instead of creating duplicate rows.

### Follow-up: Why aggregate by time bucket?

**Strong answer:**

Time buckets make dashboard queries faster. Instead of scanning millions of raw hits, the dashboard can read hourly or minute-level summary rows. This is a common tradeoff: more work at write time, faster reads later.

### Advanced discussion: How do you keep MongoDB and PostgreSQL consistent?

**Strong answer:**

This system prioritizes saving the raw MongoDB event first. If metrics update fails after the raw hit is saved, the raw event still exists and can be reprocessed. For stronger consistency, I would add a reprocessing job, event status tracking, or an outbox/reconciliation process.

## 9. Analytics Service

### Beginner question: What does the Analytics Service do?

**Say this first:**

The Analytics Service reads aggregated metrics from PostgreSQL and returns dashboard-friendly data such as total hits, error hits, success hits, error rate, average latency, top endpoints, and time series.

**How it works in this project:**

- Routes:
  - `GET /api/analytics/stats`
  - `GET /api/analytics/dashboard`
- Controller: `AnalyticsController`.
- Service: `AnalyticsService`.
- Repository: `MetricsRepository`.

### Follow-up: How does analytics authorization work?

**Strong answer:**

The route uses `authenticate`, so the user must be logged in. The controller checks whether the user is a super admin. Super admins can query all clients or a specific client. Non-super-admin users must have a valid client association and `permissions.canViewAnalytics`.

### Follow-up: What queries does the dashboard call?

**Strong answer:**

`getDashboard()` combines:

- `getOverallStats()`
- `getTopEndpoints()`
- `getTimeSeries()`

It uses `Promise.allSettled()`, so one failed subquery does not necessarily prevent the whole dashboard response from being assembled.

### Follow-up: Why query PostgreSQL instead of MongoDB for dashboard metrics?

**Strong answer:**

PostgreSQL already has pre-aggregated metrics in `endpoint_metrics`, which makes dashboard queries much cheaper. Querying MongoDB raw hits for every dashboard refresh would become expensive as traffic grows.

### Advanced discussion: How would you make analytics real-time?

**Strong answer:**

For one-way dashboard updates, I would consider Server-Sent Events. The processor could publish a lightweight update after metrics change, and the API server could push updates to subscribed dashboards. For more interactive use cases, WebSockets could work. I would still keep PostgreSQL as the source of truth for metrics.

## 10. Error Handling and Response Format

### Beginner question: How are errors handled?

**Say this first:**

Controllers catch errors and pass them to `next(error)`. The global `errorHandler` middleware formats the error response. Custom errors can use `AppError` to carry an HTTP status code.

**How it works in this project:**

- Utility: `shared/utils/AppError.js`.
- Formatter: `shared/utils/responseFormatter.js`.
- Middleware: `shared/middlewares/errorHandler.js`.
- Controllers generally use `try/catch` and `next(error)`.

### Follow-up: What is the difference between operational and programmer errors?

**Strong answer:**

Operational errors are expected runtime failures, like invalid input, expired token, missing API key, or client not found. They should return clear HTTP responses. Programmer errors are bugs, like accessing a property on `undefined`; those should be logged, fixed, and often treated as internal server errors.

### Follow-up: Why use a response formatter?

**Strong answer:**

It keeps API responses consistent. Clients can expect a predictable shape for success and error responses instead of every controller returning different JSON structures.

### Advanced discussion: What would you improve?

**Strong answer:**

I would standardize validation errors, add correlation IDs to every log and response, avoid leaking internal error messages in production, and add centralized async route wrappers to reduce repeated `try/catch` blocks.

## 11. Logging and Observability

### Beginner question: How does logging work?

**Say this first:**

The backend uses a shared logger, likely Winston-based, to log server events, request details, database operations, and RabbitMQ processing. Logs help debug failures across ingest, processor, and analytics.

**How it works in this project:**

- Logger config: `server/src/shared/config/logger.js`.
- `server.js` logs method, path, IP, and user agent.
- Services and repositories log important operations and errors.
- RabbitMQ producer and consumer log publishing, processing, retries, and failures.

### Follow-up: Why is `console.log` not enough?

**Strong answer:**

Production logs need levels, timestamps, structured fields, and consistent formatting. With structured logs, tools like ELK, Datadog, or CloudWatch can filter by `eventId`, `clientId`, endpoint, or error type.

### Follow-up: How would you trace one API hit end to end?

**Strong answer:**

Use an `eventId` or correlation ID. The ingest service creates an `eventId`, the RabbitMQ message uses it as `messageId` and `correlationId`, the processor logs with it, and database records store it. For a larger system, I would add OpenTelemetry and propagate trace IDs through HTTP and RabbitMQ.

eventId is generated by the ingest service through uuidv4() function which generate a unique 16 byte value for each event.

### Advanced discussion: What metrics would you monitor?

**Strong answer:**

I would monitor request rate, ingest latency, RabbitMQ queue depth, publish failures, consumer processing rate, retry count, DLQ count, MongoDB write failures, PostgreSQL query latency, and analytics API latency. Queue depth and DLQ count are especially important for this architecture.

## 12. Security

### Beginner question: What security controls exist?

**Say this first:**

The backend uses Helmet for security headers, CORS with credentials, JWT cookies for dashboard auth, bcrypt password hashing, API keys for ingest auth, rate limiting on ingest, and role/permission checks for protected operations.

### Follow-up: What does Helmet do?

**Strong answer:**

Helmet sets HTTP security headers that reduce common browser-based attacks, such as clickjacking and some content sniffing issues. It is not complete security by itself, but it is a good baseline.

### Follow-up: What does CORS do here?

**Strong answer:**

CORS controls whether browsers allow the frontend to call the backend from a different origin. This backend enables credentials because auth uses cookies. In production, I would restrict allowed origins rather than allowing all origins dynamically.

### Follow-up: How does rate limiting help?

**Strong answer:**

Rate limiting protects the ingest endpoint from excessive requests. In this code, `express-rate-limit` is applied to `POST /api/hit`. For multiple app instances, the limiter should use shared storage like Redis instead of in-memory state.

### Advanced discussion: What are the biggest security improvements?

**Strong answer:**

I would store hashed API keys, configure strict CORS origins, set cookie `sameSite`, add CSRF protection if needed, validate all request bodies consistently, add request body size limits, add audit logs for admin actions, and avoid default fallback secrets in production.

## 13. Scaling and Performance

### Beginner question: How does this backend scale?

**Say this first:**

The architecture scales by separating ingestion from processing. The Express API can scale horizontally for HTTP traffic, RabbitMQ buffers events, and multiple consumer processes can process queue messages in parallel.

### Follow-up: How would you scale the consumer?

**Strong answer:**

Run multiple instances of the consumer process. RabbitMQ distributes messages across consumers. The consumer uses manual ACKs and `prefetch`, so each worker only handles a limited number of unacknowledged messages.

### Follow-up: How does PostgreSQL handle concurrent metric updates?

**Strong answer:**

The metrics table has a uniqueness constraint on client, service, endpoint, method, and time bucket. `MetricsRepository.upsertEndpointMetrics()` uses `INSERT ... ON CONFLICT DO UPDATE`, so concurrent events update the same aggregate row instead of creating duplicates.

### Follow-up: What is the downside of indexes?

**Strong answer:**

Indexes speed up reads but slow down writes and consume storage. This matters for `api_hits` because raw events may be high volume. Indexes should match real query patterns, not be added blindly.

### Advanced discussion: What bottlenecks would you expect first?

**Strong answer:**

Likely bottlenecks are API key lookup latency, RabbitMQ queue growth, MongoDB raw write throughput, PostgreSQL upsert contention on hot metric buckets, and dashboard query latency over large time ranges. I would measure before optimizing and add caching, partitioning, batching, or rollups based on evidence.

## 14. Docker and Deployment

### Beginner question: What does `docker-compose.yml` do?

**Say this first:**

It defines the local/containerized environment for the backend, including PostgreSQL, MongoDB, RabbitMQ, pgAdmin, the API app, and the consumer.

**How it works in this project:**

- PostgreSQL runs on port `5432`.
- MongoDB runs on port `27017`.
- RabbitMQ uses AMQP port `5672` and management UI port `15672`.
- API app exposes port `5000`.
- Consumer runs separately using `Dockerfile.consumer`.

### Follow-up: What is the difference between Dockerfile and docker-compose?

**Strong answer:**

A Dockerfile describes how to build one image. Docker Compose describes how to run multiple services together, including environment variables, ports, volumes, dependencies, and networks.

### Follow-up: How does graceful shutdown work?

**Strong answer:**

The API server listens for `SIGTERM` and `SIGINT`, closes the HTTP server, disconnects MongoDB, closes PostgreSQL, closes RabbitMQ, and then exits. The consumer also listens for shutdown signals and closes queue/database connections.

### Advanced discussion: What deployment improvements would you add?

**Strong answer:**

I would add health checks for consumer readiness, centralize secrets management, run migrations safely before deployment, set resource limits, monitor queue depth, and fix the `processor` npm script path because `server/package.json` points to `src/modules/processor/consumer.js` while the actual file is under `src/services/processor/consumer.js`.

## 15. Common Interview Deep Dives

### Q: Explain idempotency in this system

**Strong answer:**

RabbitMQ can redeliver messages if a consumer crashes before ACK, so processing must tolerate duplicates. This project uses `eventId` as a unique identifier. MongoDB protects raw events with a unique `eventId`, and the consumer keeps an in-memory processed ID set. For stronger idempotency, I would make the PostgreSQL metrics update duplicate-safe too, for example by recording processed event IDs durably or using a separate processed-events table.

### Q: What is a Dead Letter Queue?

**Strong answer:**

A DLQ stores messages that cannot be processed successfully after retries or are considered non-retryable. This prevents a bad message from blocking the main queue. In this code, failed messages can be sent to a queue named like `api_hits.dlq` with headers describing the reason and error.

### Q: What is the Outbox Pattern, and does this project need it?

**Strong answer:**

The Outbox Pattern stores an event in the same database transaction as a state change, then a separate worker publishes that event to a broker. It prevents losing events when a database write succeeds but message publishing fails. This project publishes ingest events before database writes, so the classic outbox is not central to the current ingest flow. It could be useful later for admin events, audit events, billing events, or any workflow that must atomically update a database and publish an event.

### Q: How would you add API versioning?

**Strong answer:**

I would introduce versioned route prefixes like `/api/v1/hit` and `/api/v1/analytics`. For breaking payload changes, keep v1 handlers while adding v2 handlers. Services can share internal logic where possible, but validation schemas and controllers may differ per version.

### Q: How would you add pagination?

**Strong answer:**

For analytics time series, `MetricsRepository.getMetrics()` already supports `limit` and `offset` internally. I would expose safe query parameters, cap `limit`, validate values, and return metadata. For very large datasets, cursor-based pagination is better than offset pagination because large offsets get slower.

### Q: How would you handle a RabbitMQ outage?

**Strong answer:**

The producer already has retry and circuit breaker behavior. During an outage, publish attempts may fail or be rejected while the circuit is open. Operationally, I would alert on publish failures, queue connection failures, and rejected ingest events. Depending on requirements, I might add local durable buffering, but that increases complexity and failure modes.

### Q: How would you explain multi-tenancy?

**Strong answer:**

The system is logically multi-tenant. Each client organization has users and API keys, and API hits are tagged with `clientId`. Analytics queries resolve the allowed client based on the logged-in user. Super admins can query across clients, while client users can only see their own client data.

### Q: What would you improve first if this were production?

**Strong answer:**

My first improvements would be hashed API key storage, stricter CORS and cookie settings, consistent validation for all write routes, durable idempotency for metrics processing, shared rate-limit storage, migration tooling for PostgreSQL, and better observability around queue depth, retries, and DLQ messages.

## 16. Quick Revision Answers

Use these for fast practice before an interview.

**What is the backend stack?**

Node.js, Express, MongoDB with Mongoose, PostgreSQL with `pg`, RabbitMQ with `amqplib`, JWT, bcrypt, Zod, Winston, Docker.

**What is the main backend pattern?**

Layered architecture: route, middleware, controller, service, repository, database.

**What does ingest do?**

Validates API key and hit payload, creates an event, publishes it to RabbitMQ, returns `202 Accepted`.

**What does processor do?**

Consumes RabbitMQ events, saves raw hits to MongoDB, updates aggregated metrics in PostgreSQL.

**What does analytics do?**

Reads PostgreSQL metrics and returns dashboard stats, top endpoints, and time series.

**How does dashboard auth work?**

Login sets an HTTP-only `authToken` cookie containing a JWT. Middleware verifies it and sets `req.user`.

**How does ingest auth work?**

Client apps send `x-api-key`. The backend validates it and attaches `req.client` and `req.apiKey`.

**Why RabbitMQ?**

To decouple fast HTTP ingestion from slower background processing and absorb traffic spikes.

**Why MongoDB?**

For users, clients, API keys, and raw API hit documents.

**Why PostgreSQL?**

For structured aggregated metrics and efficient dashboard queries.

**What is the key scaling strategy?**

Run multiple API server instances and multiple consumer instances, monitor RabbitMQ queue depth, and optimize database writes/queries.

**What is the safest way to discuss future improvements?**

Say: "Currently the repo does X. In production, I would improve it by adding Y because Z."

1. Problem – What real-world issue were you solving?
Client applications needed a reliable, high-performance way to monitor and track their API usage, endpoint health, and latencies. If we processed these hits synchronously (writing directly to a database on every request), traffic spikes would bottleneck the system, increase latency for the client applications reporting the hits, and potentially cause data loss. We needed a scalable, multi-tenant platform that could absorb massive bursts of API traffic instantly while providing secure, aggregated analytics dashboards for different client organizations.

2. Architecture – High-level system design and component interactions
The system uses a decoupled, event-driven architecture built on a modular monolith with a separate consumer process:

Ingest Layer (Express.js): A high-throughput API endpoint (POST /api/hit) that validates the client's API key, performs rate limiting, and quickly publishes the hit event to a message queue, returning a 202 Accepted.
Message Broker (RabbitMQ): Acts as a buffer to decouple fast ingestion from slower database writes, absorbing traffic spikes.
Background Processor (Node.js): A separate consumer process that pulls events from RabbitMQ, validates them, and performs the database writes.
Dual-Database Strategy:
MongoDB: Stores operational data (Users, Clients, API Keys) and the raw, unaggregated API hit events.
PostgreSQL: Stores pre-aggregated, time-bucketed metrics (total hits, errors, latencies) optimized for fast dashboard queries.
Analytics Layer: Exposes protected APIs that query PostgreSQL to serve dashboards.
3. Your Contribution – The specific features and infrastructure you built
Decoupled Ingestion Pipeline: Implemented the RabbitMQ Event Producer with retry strategies and a circuit breaker to protect the ingest endpoint from broker outages.
Background Consumer: Built the processor service that consumes RabbitMQ messages asynchronously and handles the dual-write logic to MongoDB and PostgreSQL.
Database Schema & Aggregation: Designed the PostgreSQL endpoint_metrics table using INSERT ... ON CONFLICT DO UPDATE to safely and concurrently aggregate metrics (upserts) into hourly time buckets.
Multi-tenant Security & RBAC: Implemented JWT-based authentication and role-based access control (Super Admin vs. Client Admin/Viewer) ensuring clients can only query their own organization's metrics.
Clean Code Architecture: Structured the project using a layered pattern (Route → Middleware → Controller → Service → Repository) to isolate business logic from Express and database layers, using Dependency Injection principles.
4. Challenges – The technical obstacles you encountered and how you resolved them
Idempotency and Duplicate Events: RabbitMQ guarantees "at-least-once" delivery, meaning a consumer crash before an acknowledgment could result in processing the same hit twice. Resolution: I generated a unique eventId during ingestion. The consumer maintains an in-memory set of processed IDs to skip immediate duplicates, and MongoDB enforces a unique index on eventId to prevent duplicate raw inserts.
Concurrent Metric Upsert Contention: Multiple consumer instances processing hits for the same endpoint simultaneously could cause race conditions when updating the aggregated PostgreSQL row. Resolution: I utilized PostgreSQL's native atomic upsert capabilities (ON CONFLICT on a unique constraint combining client_id, service_name, endpoint, method, and time_bucket) to safely aggregate metrics concurrently.
Handling Broker Failures: If RabbitMQ went down, the ingest endpoint would hang or crash. Resolution: I implemented a circuit breaker pattern on the RabbitMQ producer to fail fast during known outages, preventing resource exhaustion on the Node server. I also configured Dead Letter Queues (DLQ) for unprocessable messages to prevent poison pills from blocking the consumer.
5. Trade-offs – Why you selected particular technologies
RabbitMQ vs. Kafka: I chose RabbitMQ because the primary requirement was a simple, reliable asynchronous work queue to decouple ingestion from processing. We didn't need long-term event streaming, massive replayability, or partition-based ordering that Kafka provides. RabbitMQ's direct queue publishing and manual acknowledgments were a perfect fit with lower operational overhead.
MongoDB vs. PostgreSQL: Rather than forcing one database to do everything, I chose both for their specific strengths. MongoDB was chosen for flexible, high-volume storage of raw API hits (useful for audit logs and future reprocessing). However, scanning millions of raw MongoDB documents for every dashboard load would be too slow. I introduced PostgreSQL specifically to hold pre-aggregated time-series data, trading extra write complexity in the processor for lighting-fast SQL reads in the analytics API.
Asynchronous (202 Accepted) vs. Synchronous (200 OK) Ingest: I traded immediate consistency for high availability. By returning 202 Accepted immediately after queuing the message, the API remains blazing fast for clients, even though there's a slight eventual consistency delay before metrics appear on the dashboard.
6. Learnings – The engineering principles you gained from the project
Decoupling for Resilience: I learned firsthand how decoupling the ingestion layer from the database processing layer is critical for distributed systems that must handle unpredictable traffic spikes without degrading client performance.
Designing for Failure: Integrating circuit breakers, Dead Letter Queues, and idempotency mechanisms taught me the importance of assuming dependencies will fail and designing the system to degrade gracefully rather than crash.
CQRS-like Data Patterns: Recognizing that the write-heavy ingest workload and the read-heavy analytics workload had conflicting database needs taught me how to separate operational data from analytical data.
7. Future Enhancements – How you would evolve the system to support greater scale
Security: Migrate API key storage from plain-text to hashed values in MongoDB (similar to passwords), only showing the plain key to the user once upon creation.
Scale Processing: Introduce batch processing in the RabbitMQ consumer (e.g., processing 100 messages at a time) to dramatically increase database write throughput.
Distributed Rate Limiting: Move the in-memory express-rate-limit state to Redis so rate limits are globally enforced across multiple horizontally scaled Express server instances.
Real-time Analytics: Implement Server-Sent Events (SSE) or WebSockets to push live metric updates from the processor to the frontend dashboard, eliminating the need for client polling.
Message Routing: Transition RabbitMQ from direct queues to topic or fanout exchanges. This would allow us to easily route the exact same API hit events to new future pipelines (e.g., a billing service or an anomaly alerting service) without changing the core ingest code.
