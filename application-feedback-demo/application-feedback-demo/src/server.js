require('dotenv').config();
const express = require('express');
const apiMonitor = require('./middlewares/apiMonitor');

const app = express();
app.use(express.json());

// 1. Apply the monitoring middleware globally
app.use(apiMonitor);

// Simulated Feedback Routes
app.get('/api/feedback', (req, res) => {
  // Simulate fetching feedback
  setTimeout(() => {
    res.json({ success: true, data: [{ id: 1, message: 'Great app!' }] });
  }, Math.random() * 200 + 50); // Random latency
});

app.post('/api/feedback', (req, res) => {
  // Simulate creating feedback
  setTimeout(() => {
    if (!req.body.message) {
      return res.status(400).json({ success: false, error: 'Message is required' });
    }
    res.status(201).json({ success: true, message: 'Feedback saved' });
  }, Math.random() * 300 + 100);
});

app.get('/api/feedback/:id', (req, res) => {
  // Simulate random errors (10% chance)
  if (Math.random() < 0.1) {
    return res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
  res.json({ success: true, data: { id: req.params.id, message: 'Sample feedback' } });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Application Feedback Backend running on port ${PORT}`);
  console.log(`API Monitoring URL: ${process.env.API_MONITORING_URL || 'Not Set'}`);
});
