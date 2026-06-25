# Application Feedback (Demo Backend)

This is a simulated Express.js backend that represents the "Application Feedback" app. It has been pre-integrated with the API Monitoring middleware (`src/middlewares/apiMonitor.js`).

## Running Phase 2 (Integration)

1. Rename `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` and replace `your_generated_api_key_here` with the API key you generated in Phase 1 (e.g., `apim_...`).

3. Start the "Application Feedback" backend:
   ```bash
   node src/server.js
   ```

## Running Phase 3 (Verification & Traffic Generation)

With the backend running in one terminal window, open a new terminal and generate automated traffic:

```bash
node traffic-generator.js
```

You will see dots (`.`) and (`x`) appearing, indicating successful and failed (400/500) requests being simulated. 

Every single request is intercepted by the `apiMonitor` middleware and forwarded to your API Monitoring System backend.

### View Analytics

1. Go back to your main API Monitoring System Dashboard.
2. Log in using the `feedback_admin` account you provisioned in Phase 1.
3. Check the **Dashboard** — you should see real-time hits, latencies, and errors populate immediately!
