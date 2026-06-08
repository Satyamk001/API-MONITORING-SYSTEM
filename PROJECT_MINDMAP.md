# API Monitoring System - Architecture Mindmap

This document serves as a high-level mindmap and architecture guide for the API Monitoring System.
It provides a bird's-eye view, making it easy for new developers to understand the responsibilities of each moving part.

## 🧠 Text-Based Mindmap

```mermaid
mindmap
  root((API Monitoring System))
    Frontend Dashboard
      Tech Stack
        React
        Vite
        SCSS
      Pages
        OverviewPage metrics
        SettingsPage app config
      Components
        Charts Latency, Hits, Status
        Layout Sidebar, TopStats
      Hooks and Context
        ThemeContext
        useDashboardQuery API calls
    Backend Server
      Tech Stack
        Express Node.js
        Mongoose MongoDB
        pg PostgreSQL
        amqplib RabbitMQ
      Services Modular Architecture
        Ingest Service
          Receives raw API logs quickly
          Pushes to RabbitMQ
        Processor Service
          RabbitMQ Consumer
          Batch saves logs to Database
        Analytics Service
          Aggregates hit stats
          Serves metrics to Dashboard
        Auth Service
          JWT Authentication
          UserRepository, AuthService
          Dependency Injection pattern
        Client Service
          App / API Key Management
      Shared Core
        Middlewares
        Database Connections
        Utils Logger, Zod Validations
    Infrastructure
      Docker
        docker-compose yml
        Dockerfile builder/prod
      Databases
        MongoDB Document Data
        PostgreSQL Relational Relational
        RabbitMQ Message Queue Message Queue
    Client Integration Demo
      monitoring js SDK
        Intercepts Express responses
        Sends telemetry to Ingest Service
      Demo Server
        Test application generating logs
```

---

## 🏗️ Folder-by-Folder Breakdown

### 1. `dashboard/` (Frontend)
The user interface where admins and developers view API health and usage.
*   **`src/pages/`**: Primary screens. `OverviewPage.jsx` houses the main charts, while `SettingsPage.jsx` manages configurations.
*   **`src/components/`**: Reusable modules.
    *   `charts/`: Specialized visualizers (Latency, Hits, HTTP Status Distributions).
    *   `layout/`: Structural parts (Sidebar, top navigation).
    *   `ui/`: Base generic components (Buttons, Badges, Cards, Inputs).
*   **`src/themes & styles/`**: SCSS modules and theming hooks (`ThemeSelector`). Handles dark/light mode switches.

### 2. `server/` (Backend Micro-Modules)
A Node.js backend structured heavily around domain-driven design and dependency injection.
*   **`services/auth/`**: Manages users, login, and registration. Follows `Controller -> Service -> Repository` (database logic) flow.
*   **`services/client/`**: Manages the "clients" (the applications that are being monitored) and their API keys.
*   **`services/ingest/`**: Critical fast-path. It exposes endpoints that client apps hit to report their API telemetry. It typically pushes to a message queue and responds immediately (low latency).
*   **`services/processor/`**: Contains `consumer.js`. A background worker that pulls events from RabbitMQ (via `amqplib`) and writes them in batches to MongoDB/PostgreSQL.
*   **`services/analytics/`**: Reads from the databases to compute aggregations (e.g., average latency, hit counts per endpoint) and serves them to the `dashboard`.
*   **`shared/`**: Common dependencies (Logger, configs, DB initialization).

### 3. `demo/` (Client SDK & Examples)
*   **`monitoring.js`**: An SDK/Middleware meant to be imported into *other* people's apps. It hooks into HTTP responses, measures the time taken, and asynchronously beams the data to the `server/ingest` endpoint.

### 4. Infrastructure (`server/docker-compose.yml`)
*   Used to spin up stateful services quickly (RabbitMQ, MongoDB, PostgreSQL) so everything works properly without local system configuration.

## 💡 How Request Data Flows (The Big Picture)

1.  **Generation:** A user hits a route on an app running `demo/monitoring.js`.
2.  **Intercept & Dispatch:** The `monitoring.js` middleware captures the `{ path, method, status, responseTime }` and sends a POST to the backend's `Ingest Service`.
3.  **Queueing:** The `Ingest Service` validates it and offloads it immediately into a **RabbitMQ** queue to prevent blocking.
4.  **Processing:** The `Processor (consumer.js)` reads the queue stream safely and batch-inserts the records into the main **Database** (MongoDB/Postgres).
5.  **Visualization:** The React `Dashboard` routinely pings the `Analytics Service`, fetching aggregated stats and painting the real-time `Charts`.

