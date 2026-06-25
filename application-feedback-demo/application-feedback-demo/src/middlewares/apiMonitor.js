const axios = require('axios');

const API_MONITORING_URL = process.env.API_MONITORING_URL;
const API_MONITORING_KEY = process.env.API_MONITORING_KEY;

const apiMonitor = (req, res, next) => {
  const startTime = Date.now();

  res.on('finish', () => {
    const latencyMs = Date.now() - startTime;
    const baseEndpoint = req.originalUrl.split('?')[0];

    const hitData = {
      serviceName: process.env.SERVICE_NAME || 'application-feedback-api',
      endpoint: baseEndpoint,
      method: req.method,
      statusCode: res.statusCode,
      latencyMs: latencyMs
    };

    if (!API_MONITORING_URL || !API_MONITORING_KEY) {
      return;
    }

    axios.post(API_MONITORING_URL, hitData, {
      headers: {
        'x-api-key': API_MONITORING_KEY,
        'Content-Type': 'application/json'
      },
      timeout: 3000
    }).catch(err => {
      console.error('[API Monitor] Failed to send telemetry:', err.message);
    });
  });

  next();
};

module.exports = apiMonitor;
