import LegalLayout from '@/components/layout/LegalLayout';

function DpaPage() {
  return (
    <LegalLayout title="Data Processing Agreement" lastUpdated="January 1, 2024">
      <h2>1. Purpose and Scope</h2>
      <p>
        This Data Processing Agreement (DPA) outlines the terms under which APIScope processes telemetry data on behalf of our customers. This agreement is essential for customers subject to GDPR, CCPA, or similar privacy frameworks.
      </p>
      
      <h2>2. Processing of Telemetry Data</h2>
      <p>
        We process API events solely to generate metrics, alerts, and analytics as configured in your dashboard. Our ingestion service (<code>IngestService</code>) drops unauthorized payloads immediately.
      </p>

      <h2>3. Data Deletion</h2>
      <p>
        Raw telemetry events are stored in MongoDB and are automatically purged after 30 days via TTL indexes. Aggregated metric data (stored in PostgreSQL) is retained for longer periods to provide historical analytics, but is decoupled from individual event identifiers.
      </p>
    </LegalLayout>
  );
}

export default DpaPage;
