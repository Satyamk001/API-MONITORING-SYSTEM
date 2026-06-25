const axios = require('axios');

const BASE_URL = 'http://localhost:4000';

const endpoints = [
  { method: 'get', url: '/api/feedback', weight: 5 },
  { method: 'post', url: '/api/feedback', data: { message: 'Automated feedback' }, weight: 2 },
  { method: 'post', url: '/api/feedback', data: {}, weight: 1 }, // Will cause 400 error
  { method: 'get', url: '/api/feedback/123', weight: 3 }, // 10% chance of 500 error
];

async function generateTraffic() {
  console.log('Starting traffic generator to Application Feedback API...');
  
  setInterval(async () => {
    // Pick a random endpoint based on weight
    const totalWeight = endpoints.reduce((sum, ep) => sum + ep.weight, 0);
    let randomNum = Math.random() * totalWeight;
    let selectedEndpoint = endpoints[0];
    
    for (const ep of endpoints) {
      if (randomNum < ep.weight) {
        selectedEndpoint = ep;
        break;
      }
      randomNum -= ep.weight;
    }

    try {
      if (selectedEndpoint.method === 'get') {
        await axios.get(`${BASE_URL}${selectedEndpoint.url}`);
      } else {
        await axios.post(`${BASE_URL}${selectedEndpoint.url}`, selectedEndpoint.data);
      }
      process.stdout.write('.');
    } catch (err) {
      process.stdout.write('x'); // Error occurred (which is expected for some endpoints)
    }
  }, 500); // 2 requests per second
}

generateTraffic();
