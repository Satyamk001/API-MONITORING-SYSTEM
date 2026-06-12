import { useEffect, useState } from 'react';
import DocsLayout from '@/components/layout/DocsLayout';
import TerminalWindow from '@/components/shared/TerminalWindow';

const DOCS_SECTIONS = [
  { id: 'documentation', title: 'Documentation' },
  { id: 'api-reference', title: 'API Reference' },
  { id: 'sdk-guides', title: 'SDK Guides' },
  { id: 'payload-schema', title: 'Payload Schema' },
];

function DocsPage() {
  const [activeSection, setActiveSection] = useState<string>('documentation');

  useEffect(() => {
    // Simple intersection observer to update active section on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (visibleSections.length > 0) {
          // Sort by top position to find the uppermost visible section
          visibleSections.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: '-10% 0px -80% 0px' }
    );

    DOCS_SECTIONS.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    // Check hash on load
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      if (DOCS_SECTIONS.some((s) => s.id === id)) {
        setActiveSection(id);
      }
    }

    return () => observer.disconnect();
  }, []);

  return (
    <DocsLayout sections={DOCS_SECTIONS} activeSection={activeSection}>
      <div className="prose prose-sm md:prose-base prose-neutral max-w-none 
                      prose-headings:font-display prose-headings:font-extrabold prose-headings:uppercase 
                      prose-h1:text-5xl prose-h2:text-3xl prose-h3:text-text-secondary 
                      prose-p:text-text-muted prose-p:leading-relaxed
                      prose-a:text-accent prose-a:no-underline hover:prose-a:underline
                      prose-strong:text-text-primary
                      prose-code:font-mono prose-code:text-[13px] prose-code:bg-surface-alt prose-code:px-1.5 prose-code:py-0.5 prose-code:font-normal prose-code:text-text-primary
                      prose-pre:bg-[#1a1a1a] prose-pre:text-white prose-pre:rounded-none prose-pre:border prose-pre:border-border">
        
        <section id="documentation" className="mb-24 scroll-mt-32">
          <h1 className="font-display text-5xl font-extrabold uppercase text-text-primary md:text-6xl">Documentation<span className="text-accent">.</span></h1>
          <p className="lead text-lg">
            Welcome to the APIScope documentation. APIScope is an event-driven telemetry platform designed to monitor your API traffic with zero overhead.
          </p>
          <p>
            Our architecture is built on asynchronous ingestion (Node.js/Express) backed by durable message queues (RabbitMQ). This ensures that even during massive traffic spikes, your telemetry data is never lost, and your user-facing requests are never blocked.
          </p>
        </section>

        <hr className="my-16 border-border" />

        <section id="api-reference" className="mb-24 scroll-mt-32">
          <h2 className="font-display text-4xl font-extrabold uppercase text-text-primary md:text-5xl">API Reference<span className="text-accent">.</span></h2>
          <p>
            The core ingestion endpoint accepts standard HTTP POST requests. It is language-agnostic and relies on strict Zod validation to ensure data integrity.
          </p>
          
          <div className="my-8 flex items-center gap-4 border border-border bg-surface-alt px-4 py-3">
            <span className="bg-accent px-2 py-1 font-mono text-sm font-bold text-white">POST</span>
            <code className="bg-transparent p-0 text-lg font-semibold text-text-primary">/api/hit</code>
          </div>
          <p>Submits a single API event for processing and storage.</p>
          
          <h4 className="mt-8">Headers</h4>
          <div className="overflow-hidden border border-border">
            <table className="m-0 w-full text-left font-mono text-sm">
              <tbody className="divide-y divide-border">
                <tr className="bg-surface">
                  <td className="w-1/3 p-4 font-semibold text-text-primary">Content-Type</td>
                  <td className="p-4 text-text-muted">
                    <span className="text-accent">application/json</span>
                    <span className="ml-3 inline-block bg-surface-alt px-1.5 py-0.5 text-[10px] text-text-secondary border border-border">Required</span>
                  </td>
                </tr>
                <tr className="bg-surface">
                  <td className="w-1/3 p-4 font-semibold text-text-primary">x-api-key</td>
                  <td className="p-4 text-text-muted">
                    <span className="text-accent">string</span>
                    <span className="ml-3 inline-block bg-surface-alt px-1.5 py-0.5 text-[10px] text-text-secondary border border-border">Required</span>
                    <div className="mt-2 font-sans text-xs">Your active API key with <code>canIngest</code> permissions.</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h4 className="mt-12">Response Codes</h4>
          <div className="grid gap-3 font-mono text-sm">
            <div className="flex gap-4 border-l-2 border-[#22c55e] bg-surface pl-4 py-2">
              <span className="font-bold text-[#22c55e]">202</span>
              <span className="font-sans text-text-muted">Accepted. Payload validated and successfully queued in RabbitMQ.</span>
            </div>
            <div className="flex gap-4 border-l-2 border-accent bg-surface pl-4 py-2">
              <span className="font-bold text-accent">400</span>
              <span className="font-sans text-text-muted">Bad Request. Validation error (negative latency, invalid method, missing fields).</span>
            </div>
            <div className="flex gap-4 border-l-2 border-[#f59e0b] bg-surface pl-4 py-2">
              <span className="font-bold text-[#f59e0b]">401</span>
              <span className="font-sans text-text-muted">Unauthorized. Missing API key.</span>
            </div>
            <div className="flex gap-4 border-l-2 border-[#f59e0b] bg-surface pl-4 py-2">
              <span className="font-bold text-[#f59e0b]">403</span>
              <span className="font-sans text-text-muted">Forbidden. Invalid API key, inactive client, or missing permissions.</span>
            </div>
            <div className="flex gap-4 border-l-2 border-border-strong bg-surface pl-4 py-2">
              <span className="font-bold text-border-strong">429</span>
              <span className="font-sans text-text-muted">Too Many Requests. Rate limit exceeded (Default: 100 req/min/IP).</span>
            </div>
            <div className="flex gap-4 border-l-2 border-accent bg-surface pl-4 py-2">
              <span className="font-bold text-accent">503</span>
              <span className="font-sans text-text-muted">Service Unavailable. Ingestion queue backpressure or circuit breaker OPEN.</span>
            </div>
          </div>
        </section>

        <hr className="my-16 border-border" />

        <section id="sdk-guides" className="mb-24 scroll-mt-32">
          <h2 className="font-display text-4xl font-extrabold uppercase text-text-primary md:text-5xl">SDK Guides<span className="text-accent">.</span></h2>
          <p>
            While you can use the raw REST API, our Node.js middleware provides a seamless, zero-overhead integration by hooking into the Express response lifecycle.
          </p>
          
          <h3>Node.js / Express Middleware</h3>
          <p>
            The APIScope middleware monkey-patches the <code>res.end()</code> function. This means we only capture the latency <em>after</em> your server has finished sending the response to the user.
          </p>
          <p>
            To avoid blocking the Node.js event loop, the payload dispatch is wrapped in a <code>setImmediate()</code> call. If the APIScope ingestion server is unreachable, the middleware fails silently, ensuring your application remains highly available.
          </p>
          
          <TerminalWindow language="javascript" title="middleware.js">{`const express = require('express');
const axios = require('axios');

const monitoringMiddleware = (options) => {
    return (req, res, next) => {
        const startTime = Date.now();
        const originalEnd = res.end;

        res.end = function (...args) {
            const latencyMs = Date.now() - startTime;
            
            setImmediate(() => {
                axios.post(options.endpoint, {
                    serviceName: options.serviceName,
                    endpoint: req.originalUrl || req.url,
                    method: req.method,
                    statusCode: res.statusCode,
                    latencyMs: latencyMs
                }, { headers: { 'x-api-key': options.apiKey } }).catch(() => {});
            });

            originalEnd.apply(res, args);
        };
        next();
    };
};

// Usage
app.use(monitoringMiddleware({
    apiKey: process.env.MONITORING_KEY,
    serviceName: 'my-backend-service',
    endpoint: 'http://localhost:5000/api/hit'
}));`}</TerminalWindow>
        </section>

        <hr className="my-16 border-border" />

        <section id="payload-schema" className="mb-24 scroll-mt-32">
          <h2 className="font-display text-4xl font-extrabold uppercase text-text-primary md:text-5xl">Payload Schema<span className="text-accent">.</span></h2>
          <p>
            The telemetry payload requires a specific shape. Once ingested, the server automatically appends a UUID <code>eventId</code>, an ISO <code>timestamp</code>, your linked <code>clientId</code>, the client <code>ip</code>, and the <code>userAgent</code>.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-sm">
              <thead className="border-b border-border bg-surface-alt">
                <tr>
                  <th className="p-3 font-semibold text-text-secondary">Field</th>
                  <th className="p-3 font-semibold text-text-secondary">Type</th>
                  <th className="p-3 font-semibold text-text-secondary">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="p-3 text-text-primary"><code>serviceName</code></td>
                  <td className="p-3 text-accent">string</td>
                  <td className="p-3 text-text-muted">Required. Identifier for the origin microservice (e.g., 'billing-api').</td>
                </tr>
                <tr>
                  <td className="p-3 text-text-primary"><code>endpoint</code></td>
                  <td className="p-3 text-accent">string</td>
                  <td className="p-3 text-text-muted">Required. The URL path accessed.</td>
                </tr>
                <tr>
                  <td className="p-3 text-text-primary"><code>method</code></td>
                  <td className="p-3 text-accent">string</td>
                  <td className="p-3 text-text-muted">Required. HTTP method (GET, POST, PUT, DELETE, etc).</td>
                </tr>
                <tr>
                  <td className="p-3 text-text-primary"><code>statusCode</code></td>
                  <td className="p-3 text-accent">number</td>
                  <td className="p-3 text-text-muted">Required. HTTP response status (100-599).</td>
                </tr>
                <tr>
                  <td className="p-3 text-text-primary"><code>latencyMs</code></td>
                  <td className="p-3 text-accent">number</td>
                  <td className="p-3 text-text-muted">Required. Response time in milliseconds (must be ≥ 0).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </DocsLayout>
  );
}

export default DocsPage;
