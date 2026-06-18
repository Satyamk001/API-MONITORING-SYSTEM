import { DashboardResponseData } from '@/constants/demoData';
import SectionLabel from '@/components/shared/SectionLabel';
import RevealWrapper from '@/components/animations/RevealWrapper';

interface EndpointTableProps {
  endpoints: DashboardResponseData['topEndpoints'];
}

export function EndpointTable({ endpoints }: EndpointTableProps) {
  return (
    <div className="space-y-6">
      <RevealWrapper>
        <SectionLabel number="04" text="RESOURCE MAPPING" />
        <div className="font-display text-4xl font-extrabold uppercase leading-[0.8] mb-4">
          <div className="text-text-primary">Top Active</div>
          <div className="text-text-secondary">Endpoints<span className="text-accent">.</span></div>
        </div>
      </RevealWrapper>

      <RevealWrapper delay={0.2}>
        <div className="border border-border bg-surface">
          {/* Dark Panel Header */}
          <div className="flex items-center justify-between border-b border-border bg-dark-panel px-5 py-3">
            <span className="font-mono text-[9px] uppercase tracking-widest text-dark-panel-text">
              METRICS // INGESTION_ROUTES
            </span>
            <button className="flex items-center font-mono text-[9px] uppercase tracking-widest text-accent hover:text-[#c73d25] transition-colors">
              Full Resource Map
              <svg className="ml-2 h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border bg-surface-alt">
                  <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Resource Path</th>
                  <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted text-right">Throughput</th>
                  <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted text-right">Latency</th>
                  <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted text-center">Reliability</th>
                  <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {endpoints.map((ep, idx) => {
                  const reliability = 100 - parseFloat(ep.errorRate);
                  return (
                    <tr key={idx} className="border-b border-border last:border-0 hover:bg-surface-alt transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="flex h-8 w-8 items-center justify-center border border-border bg-background text-text-muted transition-colors">
                            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                              <path d="M9 18l6-6-6-6" />
                            </svg>
                          </div>
                          <div>
                            <div className="font-mono text-[10px] text-text-primary tracking-widest font-bold">{ep.endpoint}</div>
                            <div className="font-mono text-[8px] uppercase tracking-widest text-text-muted mt-0.5">{ep.serviceName}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-mono text-[10px] text-text-primary font-bold tracking-widest">{ep.totalHits.toLocaleString()}</span>
                        <span className="ml-1 font-mono text-[8px] uppercase tracking-widest text-text-muted">REQ</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-mono text-[10px] text-text-primary font-bold tracking-widest">{parseFloat(ep.avgLatency).toFixed(0)}</span>
                        <span className="ml-1 font-mono text-[8px] uppercase tracking-widest text-text-muted">ms</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="inline-flex items-center justify-center border border-border bg-background px-3 py-1 font-mono text-[8px] uppercase tracking-widest text-text-muted">
                          {reliability > 99 ? 'Verified' : 'Warning'}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span className="h-1.5 w-1.5 bg-accent" />
                          <span className="font-mono text-[9px] uppercase tracking-widest text-text-primary font-bold">Active</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </RevealWrapper>
    </div>
  );
}
