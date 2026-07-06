const MOCK_RESPONSES = [
  "I can help you understand your API analytics dashboard. What would you like to know?",
  "To create an API key, navigate to the API Keys section in your dashboard sidebar. Only client admins and super admins can generate new keys.",
  "Your error rate is calculated as (error hits / total hits) × 100 over the selected time range.",
  "APIScope processes hits through a pipeline: Ingestion → Queue (RabbitMQ) → Processing → Storage → Analytics. Each stage is monitored independently.",
  "You can view per-endpoint metrics including total hits, average latency, min/max latency, and error rate in the Dashboard section.",
  "API keys are scoped to environments like 'production' or 'staging'. Each key is tied to a specific client organization.",
  "The system supports three roles: Super Admin (global access), Client Admin (organization-level), and Client Viewer (read-only analytics).",
  "Raw API hit events are stored in MongoDB, while aggregated metrics are kept in PostgreSQL for fast analytics queries.",
  "I'm currently running in demo mode. Connect the RAG backend for full conversational functionality.",
  "To monitor a new service, generate an API key and include it as the x-api-key header in your POST /api/hit requests.",
];

export async function sendMessage(message: string): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 600 + Math.random() * 600));

  const lowerMsg = message.toLowerCase();
  
  if (lowerMsg.includes('key') || lowerMsg.includes('api key')) {
    return MOCK_RESPONSES[1];
  } else if (lowerMsg.includes('error') || lowerMsg.includes('rate')) {
    return MOCK_RESPONSES[2];
  } else if (lowerMsg.includes('pipeline') || lowerMsg.includes('process') || lowerMsg.includes('architecture')) {
    return MOCK_RESPONSES[3];
  } else if (lowerMsg.includes('endpoint') || lowerMsg.includes('metric') || lowerMsg.includes('latency')) {
    return MOCK_RESPONSES[4];
  } else if (lowerMsg.includes('environment') || lowerMsg.includes('scope')) {
    return MOCK_RESPONSES[5];
  } else if (lowerMsg.includes('role') || lowerMsg.includes('admin') || lowerMsg.includes('viewer')) {
    return MOCK_RESPONSES[6];
  } else if (lowerMsg.includes('store') || lowerMsg.includes('database') || lowerMsg.includes('mongo') || lowerMsg.includes('postgres')) {
    return MOCK_RESPONSES[7];
  } else if (lowerMsg.includes('monitor') || lowerMsg.includes('service') || lowerMsg.includes('header')) {
    return MOCK_RESPONSES[9];
  } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
    return MOCK_RESPONSES[0];
  }

  // Fallback
  return MOCK_RESPONSES[8];
}
