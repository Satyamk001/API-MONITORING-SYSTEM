import { DashboardResponseData } from '@/constants/demoData';
import SectionLabel from '@/components/shared/SectionLabel';
import RevealWrapper from '@/components/animations/RevealWrapper';
import { useNavigate } from 'react-router-dom';

interface EndpointTableProps {
  endpoints: DashboardResponseData['topEndpoints'];
}

export function EndpointTable({ endpoints }: EndpointTableProps) {
  const navigate = useNavigate();
  return (
    <div className="space-y-6">
      <RevealWrapper>
        <SectionLabel text="RESOURCE MAPPING" />
        <div className="font-display text-4xl font-bold uppercase leading-[0.9] mb-4">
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
            <button onClick={() => navigate('/app/live-traffic')} className="flex items-center font-mono text-[9px] uppercase tracking-widest text-accent hover:text-accent-deep focus:outline-none focus:underline transition-colors">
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
                  <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Service</th>
                  <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Endpoint</th>
                  <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted text-center">Method</th>
                  <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted text-right">Total Hits</th>
                  <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted text-right">Avg Latency</th>
                  <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted text-right">Errors</th>
                  <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted text-right">Error Rate</th>
                </tr>
              </thead>
              <tbody>
                {endpoints.map((ep, idx) => {
                  const methodColor = ep.method === 'GET' ? 'text-blue-500 bg-blue-500/10 border-blue-500/20'
                    : ep.method === 'POST' ? 'text-accent bg-accent/10 border-accent/20'
                    : ep.method === 'PUT' ? 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20'
                    : ep.method === 'DELETE' ? 'text-red-500 bg-red-500/10 border-red-500/20'
                    : 'text-text-muted bg-surface-alt border-border';

                  return (
                    <tr key={idx} className="border-b border-border last:border-0 hover:bg-surface-alt transition-colors group">
                      <td className="px-6 py-4">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">{ep.serviceName}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-mono text-[10px] text-text-primary tracking-widest font-bold">{ep.endpoint}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex items-center justify-center border px-2.5 py-0.5 font-mono text-[9px] font-bold ${methodColor}`}>
                          {ep.method}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-mono text-[10px] text-text-primary font-bold tracking-widest">{ep.totalHits.toLocaleString()}</span>
                        <span className="ml-1 font-mono text-[8px] uppercase tracking-widest text-text-muted">REQ</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-mono text-[10px] text-text-primary font-bold tracking-widest">{parseFloat(ep.avgLatency).toFixed(0)}</span>
                        <span className="ml-1 font-mono text-[8px] uppercase tracking-widest text-text-muted">ms</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className={`font-mono text-[10px] font-bold tracking-widest ${ep.errorHits > 0 ? 'text-accent' : 'text-text-primary'}`}>
                          {ep.errorHits.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className={`font-mono text-[10px] font-bold tracking-widest ${parseFloat(ep.errorRate) > 0 ? 'text-accent' : 'text-text-primary'}`}>
                          {ep.errorRate}%
                        </span>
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
