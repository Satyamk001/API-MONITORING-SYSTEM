# Backend Codebase Mindmap 

This file explains the backend of the API Monitoring System in one place.
Read it from top to bottom if you are new to the project.

## 1. Big Picture

The backend tracks API hits from client applications.

Simple idea:

```text
Client app sends API hit data
        |
        v
Express backend validates API key
        |
        v
Backend puts hit event into RabbitMQ queue
        |
        v
Consumer reads event from queue
        |
        v
Raw hit is saved in MongoDB
Aggregated metrics are saved in PostgreSQL
        |
        v
Dashboard APIs read PostgreSQL metrics
```

The system uses three main storage/message tools:

- MongoDB: stores users, clients, API keys, and raw API hit events.
- PostgreSQL: stores summarized endpoint metrics for analytics.
- RabbitMQ: holds API hit events between ingestion and processing.

## 2. Main Mindmap

```mermaid
mindmap
  root((Backend))
    Entry Point
      server/src/server.js
        Creates Express app
        Adds global middleware
        Connects MongoDB
        Connects PostgreSQL
        Connects RabbitMQ
        Mounts API routes
        Starts HTTP server
    Services
      Auth
        Routes
          server/src/services/auth/routes/authRouter.js
        Controller
          AuthController
        Service
          AuthService
        Repository
          UserRepository
        Model
          User
        Purpose
          Super admin onboarding
          Login
          Register users
          Profile
          Logout
      Client Management
        Routes
          server/src/services/client/routes/clientRoutes.js
        Controller
          ClientController
        Service
          ClientService
        Repositories
          ClientRepository
          ApiKeyRepository
          UserRepository
        Models
          Client
          ApiKey
          User
        Purpose
          Create client organizations
          Create client users
          Create API keys
          List API keys
      Ingest
        Routes
          server/src/services/ingest/routes/ingestRoutes.js
        Controller
          IngestController
        Service
          IngestService
        Event Producer
          EventProducer
        Purpose
          Receive API hit data
          Validate API key
          Rate limit requests
          Publish hit event to RabbitMQ
      Processor
        Consumer
          server/src/services/processor/consumer.js
        Service
          ProcessorService
        Repositories
          ApiHitRepository
          MetricsRepository
        Purpose
          Read RabbitMQ messages
          Save raw events in MongoDB
          Update metrics in PostgreSQL
      Analytics
        Routes
          server/src/services/analytics/routes/analyticsRoutes.js
        Controller
          AnalyticsController
        Service
          AnalyticsService
        Repository
          MetricsRepository
        Purpose
          Dashboard data
          Overall stats
          Top endpoints
          Time series
    Shared Layer
      Config
        MongoDB connection
        PostgreSQL connection
        RabbitMQ connection
        Logger
        Env config
      Middleware
        authenticate
        authorize
        validate
        validateApiKey
        errorHandler
        requestLogger
      Models
        User
        Client
        ApiKey
        ApiHits
      Utils
        AppError
        ResponseFormatter
        SecurityUtils
      Events
        Event contracts
        Producer
        Retry strategy
        Circuit breaker
```

## 3. Folder Map

```text
server/
  package.json
  docker-compose.yml
  Dockerfile
  Dockerfile.consumer
  scripts/
    init-postgres.sql
  src/
    server.js
    shared/
      config/
      constants/
      events/
      middlewares/
      models/
      utils/
    services/
      auth/
      client/
      ingest/
      processor/
      analytics/
```

What each top-level backend area means:

- `server/src/server.js`: starts the HTTP API server.
- `server/src/shared`: reusable code used by many services.
- `server/src/services`: feature modules. Each module owns one business area.
- `server/scripts/init-postgres.sql`: creates the PostgreSQL metrics table.
- `server/docker-compose.yml`: runs MongoDB, PostgreSQL, RabbitMQ, app server, and consumer in containers.

## 4. Request Flow Pattern

Most HTTP features follow this pattern:

```text
Route -> Middleware -> Controller -> Service -> Repository -> Database
```

Meaning:

- Route: defines the URL and HTTP method.
- Middleware: checks auth, API key, validation, rate limit, etc.
- Controller: reads `req`, calls service, sends `res`.
- Service: contains business logic and rules.
- Repository: talks to the database.
- Database/model: stores or retrieves data.

Example:

```text
POST /api/auth/login
  -> authRouter.js
  -> validate(loginSchema)
  -> AuthController.login()
  -> AuthService.login()
  -> UserRepository.findByUsername()
  -> MongoDB users collection
```

## 5. Entry Point: `server/src/server.js`

This is the first backend file to read.

It does these jobs:

1. Creates the Express app.
2. Adds security and parsing middleware:
   - `helmet()`
   - `cors()`
   - `cookieParser()`
   - `express.json()`
   - `express.urlencoded()`
3. Adds request logging.
4. Adds health check route:
   - `GET /health`
5. Adds root route:
   - `GET /`
6. Mounts feature routes:
   - `/api/auth`
   - `/api/hit`
   - `/api/analytics`
   - `/api`
7. Connects to:
   - MongoDB
   - PostgreSQL
   - RabbitMQ
8. Starts server on `config.port`.
9. Handles graceful shutdown.

## 6. API Routes

### Auth Routes

File:

```text
server/src/services/auth/routes/authRouter.js
```

Routes:

```text
POST /api/auth/onboard-super-admin
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile
GET  /api/auth/logout
```

Purpose:

- Create the first super admin.
- Let super admin register users.
- Login users and set `authToken` cookie.
- Get current logged-in user profile.
- Clear login cookie on logout.

Main files:

```text
routes/authRouter.js
controller/authController.js
service/authService.js
repository/UserRepository.js
validation/authSchema.js
shared/models/User.js
```

### Client Management Routes

File:

```text
server/src/services/client/routes/clientRoutes.js
```

Routes:

```text
POST /api/admin/clients/onboard
POST /api/admin/clients/:clientId/users
POST /api/admin/clients/:clientId/api/keys
GET  /api/admin/clients/:clientId/api/keys
```

Purpose:

- Create a client organization.
- Create users under a client.
- Create API keys for a client.
- List API keys for a client.

Main files:

```text
routes/clientRoutes.js
controller/clientController.js
services/clientService.js
repository/ClientRepository.js
repository/ApiKeyRepository.js
shared/models/Client.js
shared/models/ApiKey.js
```

### Ingest Route

File:

```text
server/src/services/ingest/routes/ingestRoutes.js
```

Route:

```text
POST /api/hit
```

Purpose:

External client applications call this endpoint to report API usage.

Before the controller runs:

1. `validateApiKey` checks `x-api-key`.
2. `ingestLimiter` applies rate limiting.

Required hit fields:

```text
serviceName
endpoint
method
statusCode
latencyMs
clientId is added by backend after API key validation
```

Main files:

```text
routes/ingestRoutes.js
controller/ingestController.js
services/ingestServices.js
shared/middlewares/validateApiKey.js
shared/events/producer/eventProducer.js
```

### Analytics Routes

File:

```text
server/src/services/analytics/routes/analyticsRoutes.js
```

Routes:

```text
GET /api/analytics/stats
GET /api/analytics/dashboard
```

Purpose:

- Return total hits, errors, success hits, error rate, average latency.
- Return dashboard data with stats, top endpoints, and recent activity.

Main files:

```text
routes/analyticsRoutes.js
controller/analyticsController.js
services/analyticsService.js
processor/repository/MetricsRepository.js
```

## 7. Main Data Flow: API Hit Tracking

This is the most important flow in the backend.

```text
1. Client app sends POST /api/hit with x-api-key.

2. validateApiKey middleware:
   - Reads x-api-key from request headers.
   - Finds API key in MongoDB.
   - Finds the client attached to that API key.
   - Rejects inactive clients or invalid API keys.
   - Adds req.client and req.apiKey.

3. IngestController.ingestHit():
   - Builds hitData from request body.
   - Adds clientId, apiKeyId, IP, and user agent.
   - Calls IngestService.ingestApiHit().

4. IngestService.ingestApiHit():
   - Validates required fields.
   - Creates an eventId.
   - Normalizes method, status code, and latency.
   - Publishes event to RabbitMQ through EventProducer.
   - Returns 202 Accepted if queued.

5. EventProducer:
   - Wraps event as type API_HIT.
   - Publishes persistent JSON message to RabbitMQ.
   - Uses retry strategy and circuit breaker.

6. Processor consumer:
   - Reads message from RabbitMQ queue.
   - Validates message shape.
   - Skips duplicate message IDs.
   - Calls ProcessorService.processEvent().

7. ProcessorService:
   - Saves raw hit to MongoDB through ApiHitRepository.
   - Updates hourly endpoint metrics in PostgreSQL through MetricsRepository.

8. Analytics APIs:
   - Read aggregated metrics from PostgreSQL.
   - Return dashboard-ready data.
```

## 8. Auth Flow

> **Note:** For a complete and highly detailed breakdown of Login/Logout flows, Registration, API Key management rules, and a comprehensive Role-to-Endpoint Permission Matrix, please refer to the `AUTH_AUTHORIZATION_GUIDE.md` file in the root folder.

```text
Login request
  -> POST /api/auth/login
  -> validate(loginSchema)
  -> AuthController.login()
  -> AuthService.login()
  -> UserRepository.findByUsername()
  -> bcrypt password compare
  -> JWT token generated
  -> token saved in authToken cookie
```

Important details:

- JWT payload contains:
  - `userId`
  - `username`
  - `email`
  - `role`
  - `clientId`
- `authenticate` middleware reads the JWT from cookie `authToken`.
- After authentication, request gets:

```js
req.user = {
  userId,
  email,
  username,
  role,
  clientId
}
```

## 9. Client and API Key Flow

```text
Admin creates client
  -> ClientService.createClient()
  -> ClientRepository.create()
  -> MongoDB clients collection

Admin creates client user
  -> ClientService.createClientUser()
  -> checks user can access client
  -> checks role is super_admin or client_admin
  -> validates role
  -> UserRepository.create()
  -> MongoDB users collection

Admin creates API key
  -> ClientService.createApiKey()
  -> checks client exists
  -> checks user can access client
  -> checks role is super_admin or client_admin
  -> generates key like apim_<random>
  -> ApiKeyRepository.create()
  -> MongoDB api_keys collection
```

Roles:

```text
super_admin
  Can manage everything.

client_admin
  Belongs to one client.
  Can create API keys and manage client users.

client_viewer
  Belongs to one client.
  Can view analytics by default.
```

## 10. Analytics Flow

```text
User calls GET /api/analytics/dashboard
  -> authenticate middleware
  -> AnalyticsController.getDashboard()
  -> checks permission with ensureCanViewAnalytics()
  -> resolves clientId
  -> validates time range
  -> AnalyticsService.getOverallStats()
  -> AnalyticsService.getTopEndpoints()
  -> AnalyticsService.getTimeSeries()
  -> MetricsRepository queries PostgreSQL endpoint_metrics
```

Super admin behavior:

- Can query all clients if no `clientId` query parameter is passed.
- Can query one client by passing `clientId`.

Client user behavior:

- Can only query their own `clientId`.
- Must have `permissions.canViewAnalytics`.

## 11. Databases and Data Ownership

### MongoDB Collections

MongoDB stores document-style operational data.

```text
users
  Model: shared/models/User.js
  Stores login users, roles, permissions, password hash.

clients
  Model: shared/models/Client.js
  Stores organizations using the monitoring system.

api_keys
  Model: shared/models/ApiKey.js
  Stores API keys for client ingestion.

api_hits
  Model: shared/models/ApiHits.js
  Stores raw API hit events.
```

### PostgreSQL Tables

PostgreSQL stores analytics summaries.

```text
endpoint_metrics
  SQL file: server/scripts/init-postgres.sql
  Stores hourly aggregated metrics per:
    client_id
    service_name
    endpoint
    method
    time_bucket
```

Columns include:

```text
total_hits
error_hits
avg_latency
min_latency
max_latency
```

### RabbitMQ Queue

RabbitMQ stores messages temporarily between ingest and processor.

```text
Queue name comes from config.rabbitmq.queue
Default queue: api_hits
Event type: API_HIT
```

## 12. Shared Middleware

```text
authenticate.js
  Reads JWT from authToken cookie.
  Adds req.user.

authorize.js
  Allows only selected roles.

validate.js
  Validates request body using Zod schemas.

validateApiKey.js
  Reads x-api-key.
  Finds client and API key.
  Adds req.client and req.apiKey.

requestLogger.js
  Logs incoming requests.

errorHandler.js
  Converts thrown errors into HTTP responses.
```

## 13. Shared Utilities

```text
AppError.js
  Custom error with message and status code.

responseFormatter.js
  Creates consistent success/error JSON response shapes.

SecurityUtils.js
  Password validation and security helpers.
```

## 14. Dependency Injection Pattern

Each feature has a `Dependencies/dependencies.js` file.

Purpose:

- Create repositories.
- Create services.
- Create controllers.
- Export ready-to-use objects for routes.

Typical dependency chain:

```text
Model -> Repository -> Service -> Controller -> Route
```

Why this helps:

- Controllers do not create services directly.
- Services do not know about Express.
- Repositories isolate database logic.
- Code is easier to test and replace.

## 15. Reliability Features

The event system has extra protection around RabbitMQ.

```text
RetryStrategy
  Retries temporary failures with delay.

CircuitBreaker
  Stops repeated failing operations temporarily.

ConfirmChannelManager
  Uses RabbitMQ confirm channels so publish success/failure can be known.

Dead Letter Queue behavior in consumer
  Bad messages can be routed to queue_name.dlq.
```

## 16. Beginner Reading Order

Read files in this order:

```text
1. server/src/server.js
2. server/src/shared/config/index.js
3. server/src/services/auth/routes/authRouter.js
4. server/src/services/auth/controller/authController.js
5. server/src/services/auth/service/authService.js
6. server/src/shared/middlewares/authenticate.js
7. server/src/services/client/routes/clientRoutes.js
8. server/src/services/client/services/clientService.js
9. server/src/services/ingest/routes/ingestRoutes.js
10. server/src/services/ingest/services/ingestServices.js
11. server/src/shared/events/producer/eventProducer.js
12. server/src/services/processor/consumer.js
13. server/src/services/processor/service/ProcessorService.js
14. server/src/services/analytics/services/analyticsService.js
15. server/src/services/processor/repository/MetricsRepository.js
```

## 17. Common Questions

### Why both MongoDB and PostgreSQL?

MongoDB stores flexible raw data and account-related documents.
PostgreSQL stores analytics summaries that are easier to query with SQL aggregation.

### Why RabbitMQ?

API hit ingestion should be fast.
Instead of saving and aggregating everything during the HTTP request, the backend queues the hit and processes it later.

### What does the consumer do?

The consumer is a separate process that reads RabbitMQ messages and updates databases.
It is not the same as the Express API server.

### What is an API key used for?

External client apps use `x-api-key` to prove they are allowed to send API hit data.

### What is JWT used for?

Dashboard/admin users use JWT cookies for login and protected routes.

## 18. Important Notes

- Main API server command in `server/package.json` is `node src/server.js`.
- The processor/consumer entry file is `server/src/services/processor/consumer.js`.
- `server/package.json` currently has a `processor` script pointing to `src/modules/processor/consumer.js`, but this repository stores the file under `src/services/processor/consumer.js`.
- API hit ingestion returns `202 Accepted` because the hit is queued, not fully processed during the request.
- Raw hits are stored in MongoDB first. PostgreSQL metrics update is treated as secondary.

