import LegalLayout from '@/components/layout/LegalLayout';

function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="January 1, 2024">
      <h2>1. Information We Collect</h2>
      <p>
        APIScope collects data primarily for the purpose of monitoring API telemetry. We collect event data that you explicitly send to our ingestion endpoints (<code>/api/hit</code>). This includes service names, endpoints, HTTP methods, status codes, and latency measurements.
      </p>
      
      <h2>2. How We Use Your Data</h2>
      <p>
        The telemetry data collected is used strictly to provide you with insights, analytics, and monitoring dashboards. We do not sell your API event data to third parties. Raw event data is retained in our fast-access databases (MongoDB) with a strict 30-day Time-To-Live (TTL) policy before being permanently deleted.
      </p>

      <h2>3. Data Security</h2>
      <p>
        We implement industry-standard security measures, including in-transit encryption (TLS) and at-rest encryption for all data stores. Ingestion relies on API key validation via <code>x-api-key</code> headers. You are responsible for keeping your API keys secure.
      </p>
    </LegalLayout>
  );
}

export default PrivacyPage;
