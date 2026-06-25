/**
 * API Monitoring Middleware for Express.js
 *
 * This middleware intercepts incoming requests, measures their latency,
 * and asynchronously sends telemetry data to the API Monitoring System.
 *
 * Dependencies:
 * - axios (npm install axios) or natively supported fetch in Node 18+
 *
 * Environment Variables Required:
 * - API_MONITORING_URL=http://<your-monitoring-system>/api/hit
 * - API_MONITORING_KEY=apim_<your_api_key_here>
 */

const axios = require('axios'); // Ensure axios is installed, or replace with native fetch

const API_MONITORING_URL = process.env.API_MONITORING_URL;
const API_MONITORING_KEY = process.env.API_MONITORING_KEY;

const apiMonitor = (req, res, next) => {
  // Record the start time of the request
  const startTime = Date.now();

  // Listen for the 'finish' event to know when the response has been sent to the client
  res.on('finish', () => {
    const latencyMs = Date.now() - startTime;

    // Remove query parameters to prevent cardinality explosion in metrics
    // e.g., /api/users?id=123 -> /api/users
    const baseEndpoint = req.originalUrl.split('?')[0];

    // Construct the payload matching the ingest schema
    const hitData = {
      serviceName: process.env.SERVICE_NAME || 'application-feedback-api',
      endpoint: baseEndpoint,
      method: req.method,
      statusCode: res.statusCode,
      latencyMs: latencyMs
    };

    // If configuration is missing, just skip silently or log a warning
    if (!API_MONITORING_URL || !API_MONITORING_KEY) {
      console.warn('[API Monitor] Missing API_MONITORING_URL or API_MONITORING_KEY. Telemetry skipped.');
      return;
    }

    // Asynchronously fire-and-forget the telemetry event
    axios.post(API_MONITORING_URL, hitData, {
      headers: {
        'x-api-key': API_MONITORING_KEY,
        'Content-Type': 'application/json'
      },
      timeout: 3000 // Short timeout to prevent hanging sockets
    }).catch(err => {
      // Catch errors silently so it doesn't crash the main app
      // Optionally log this depending on your logging setup
      console.error('[API Monitor] Failed to send telemetry:', err.message);
    });
  });

  // Pass control to the next middleware/route handler
  next();
};

module.exports = apiMonitor;