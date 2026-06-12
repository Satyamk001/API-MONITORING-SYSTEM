import LegalLayout from '@/components/layout/LegalLayout';

function AcceptableUsePage() {
  return (
    <LegalLayout title="Acceptable Use Policy" lastUpdated="January 1, 2024">
      <h2>1. Prohibited Payloads</h2>
      <p>
        APIScope is designed for API telemetry metadata. You must not send Personally Identifiable Information (PII), sensitive financial data (like credit card numbers), or health information within the <code>serviceName</code> or <code>endpoint</code> fields.
      </p>
      
      <h2>2. Infrastructure Abuse</h2>
      <p>
        Attempts to bypass our rate limits (100 req/min/IP), manipulate the ingestion queue, or intentionally send malformed payloads designed to trigger Poison Messages or Dead Letter Queue (DLQ) overflow are strictly prohibited.
      </p>

      <h2>3. Enforcement</h2>
      <p>
        Accounts found violating this policy will have their <code>canIngest</code> permissions revoked immediately, resulting in <code>403 Forbidden</code> responses for all subsequent telemetry submissions.
      </p>
    </LegalLayout>
  );
}

export default AcceptableUsePage;
