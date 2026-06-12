import LegalLayout from '@/components/layout/LegalLayout';

function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" lastUpdated="January 1, 2024">
      <h2>1. Acceptance of Terms</h2>
      <p>
        By accessing or using the APIScope service, you agree to be bound by these Terms of Service. If you do not agree, you may not use our services.
      </p>
      
      <h2>2. API Usage and Limits</h2>
      <p>
        APIScope provides telemetry ingestion subject to rate limits. The standard ingestion endpoint limits traffic to 100 requests per minute per IP address. Exceeding these limits will result in a <code>429 Too Many Requests</code> response. We reserve the right to throttle or block traffic that threatens the stability of our infrastructure.
      </p>

      <h2>3. Service Level Agreement</h2>
      <p>
        We employ a resilient architecture using RabbitMQ and circuit breakers to guarantee high availability for event ingestion. Our ingestion servers strive for 99.9% uptime, returning a <code>202 Accepted</code> immediately upon validation.
      </p>
    </LegalLayout>
  );
}

export default TermsPage;
