# Implementation Plan: Integrating API Monitoring into "Application Feedback"

This document outlines the step-by-step process to integrate the **API Monitoring System** into your **Application Feedback** Node.js backend. This will allow the admin of the "Application Feedback" app to monitor API usage, security, and analytics via the API Monitoring dashboard.

## Phase 1: Provisioning the Client in API Monitoring System

Before the "Application Feedback" app can send telemetry data, it must be registered as a Client Organization within the API Monitoring System.

### Step 1.1: Create the Client Organization (done)

1. Log into the API Monitoring System dashboard as a **Super Admin**.
2. Navigate to **Organizations** and click **+ New Org**.
3. Fill in the details:
   - **Name**: Application Feedback
   - **Email**: <admin@applicationfeedback.com> (or equivalent)
   - **Description**: Production environment for Application Feedback backend.
4. Submit to create the organization.

### Step 1.2: Provision a Client Admin Account (done)

1. Go to the newly created "Application Feedback" organization console.
2. Under the **Users** tab, click **+ Add User**.
3. Create a user account:
   - **Username**: feedback_admin
   - **Email**: <admin@applicationfeedback.com>
   - **Password**: (A strong password matching the system requirements)
   - **Role**: `CLIENT_ADMIN`
4. This account will be used by the admin of "Application Feedback" to log into the API Monitoring dashboard and view analytics.

### Step 1.3: Generate an API Key (done)

1. In the same organization console, switch to the **API Keys** tab.
2. Click **+ Add Key**.
3. Fill in the details:
   - **Name**: App Feedback Backend
   - **Environment**: `production`
   - **Description**: Backend Node.js express telemetry integration.
4. **Important**: Copy the generated API Key (`apim_...`). It will only be shown once.

---

## Phase 2: Integrating the Telemetry Middleware in "Application Feedback"

The "Application Feedback" backend (assuming it's an Express.js/Node.js app) needs a middleware to intercept incoming requests, calculate latency, and asynchronously send the data to the API Monitoring System.

### Step 2.1: Add Configuration Variables

In the "Application Feedback" backend, add the following environment variables to your `.env` file:

```env
API_MONITORING_URL=http://<api-monitoring-system-domain>/api/hit
API_MONITORING_KEY=apim_your_generated_key_here
```

### Step 2.2: Use the Generated Monitoring Middleware

I have generated the ready-to-use middleware code for you. You can find it at:
`sdk/node-express/apiMonitor.js`

Copy this file into your "Application Feedback" backend, e.g., to `src/middlewares/apiMonitor.js`.

### Step 2.3: Apply the Middleware Globally

In the main entry point of the "Application Feedback" backend (e.g., `server.js` or `app.js`), register the middleware **before** your routes:

```javascript
const express = require('express');
const apiMonitor = require('./middlewares/apiMonitor');

const app = express();

// ... other global middlewares (cors, helmet, json parsers) ...

// Apply the API Monitoring middleware
app.use(apiMonitor);

// ... your application feedback routes ...
app.use('/api/feedback', feedbackRoutes);

app.listen(3000, () => {
  console.log('Application Feedback backend is running.');
});
```

---

## Phase 3: Verification and Analytics

1. **Trigger Traffic**: Send a few requests to the "Application Feedback" backend using Postman, curl, or a frontend app.
2. **Verify Ingestion**: The middleware should send `POST /api/hit` requests to the API Monitoring System. The API Monitoring System will return `202 Accepted` and queue the events in RabbitMQ.
3. **View Dashboard**:
   - Go to the API Monitoring System UI.
   - Log in using the `feedback_admin` account created in Step 1.2.
   - Navigate to the **Dashboard**. You should see the recent API hits, error rates, average latencies, and a breakdown of top endpoints.

## Future Enhancements

- **Batching**: If the Application Feedback app receives very high traffic, update the middleware to batch telemetry events and send them in chunks every 5 seconds to reduce network overhead.
- **Circuit Breaker**: Implement a circuit breaker in the middleware to stop sending events if the API Monitoring System becomes unreachable, protecting the "Application Feedback" app's resources.
