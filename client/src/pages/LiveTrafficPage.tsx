import { useState } from 'react';
import SectionLabel from '@/components/shared/SectionLabel';
import RevealWrapper from '@/components/animations/RevealWrapper';
import { useAuth } from '@/app/auth/AuthContext';
import { useLiveTraffic } from '@/hooks/useLiveTraffic';
import { LiveTrafficFilters } from '@/services/liveTrafficService';

export default function LiveTrafficPage() {
  const { user } = useAuth();
  const isSuperAdmin = user?.role === 'super_admin';
  const clientId = isSuperAdmin ? undefined : user?.clientId;

  const [localFilters, setLocalFilters] = useState<LiveTrafficFilters>({
    endpoint: '',
    serviceName: '',
    ip: '',
    method: '',
    statusCode: '',
    startTime: '',
    endTime: '',
  });

  const [activeFilters, setActiveFilters] = useState<LiveTrafficFilters>({ page: 1 });

  const { data, isLoading, error } = useLiveTraffic(clientId, activeFilters);

  const handleApplyFilters = () => {
    setActiveFilters({ ...localFilters, page: 1 });
  };

  const handleClearFilters = () => {
    const emptyFilters = {
      endpoint: '',
      serviceName: '',
      ip: '',
      method: '',
      statusCode: '',
      startTime: '',
      endTime: '',
    };
    setLocalFilters(emptyFilters);
    setActiveFilters({ page: 1 });
  };

  const handlePageChange = (newPage: number) => {
    setActiveFilters(prev => ({ ...prev, page: newPage }));
  };

  const events = data?.events || [];
  const limit = data?.limit || 50;
  const page = data?.page || 1;
  const totalPages = data?.totalPages || 1;

  const getMethodColor = (method: string) => {
    switch (method.toUpperCase()) {
      case 'GET': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      case 'POST': return 'text-accent bg-accent/10 border-accent/20';
      case 'PUT': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      case 'DELETE': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'PATCH': return 'text-purple-500 bg-purple-500/10 border-purple-500/20';
      default: return 'text-text-muted bg-surface-alt border-border';
    }
  };

  const getStatusColor = (status: number) => {
    if (status >= 200 && status < 300) return 'text-green-500';
    if (status >= 400 && status < 500) return 'text-yellow-500';
    if (status >= 500) return 'text-red-500';
    return 'text-text-muted';
  };

  return (
    <div className="space-y-12 pb-12">
      {/* Header */}
      <RevealWrapper>
        <div className="border-l-2 border-accent pl-6">
          <div className="font-display text-4xl font-extrabold text-text-primary">
            Live Request Explorer
          </div>
          <p className="mt-2 text-sm text-text-secondary">
            Real-time inspection of inbound packets across your distributed infrastructure.
          </p>
        </div>
      </RevealWrapper>

      {/* Filter Bar */}
      <RevealWrapper delay={0.1}>
        <div className="border border-border bg-surface p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <svg className="h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-text-primary">
              TELEMETRY COMMAND CENTER
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
            <div className="flex flex-col gap-2">
              <label className="font-mono text-[9px] font-bold uppercase tracking-widest text-text-muted">RESOURCE PATH</label>
              <input
                type="text"
                placeholder=">_ /api/v1/..."
                value={localFilters.endpoint}
                onChange={(e) => setLocalFilters({ ...localFilters, endpoint: e.target.value })}
                className="border border-border bg-transparent px-3 py-2 font-mono text-xs text-text-primary outline-none focus:border-accent transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-mono text-[9px] font-bold uppercase tracking-widest text-text-muted">SERVICE IDENTITY</label>
              <input
                type="text"
                placeholder="e.g. auth-srv"
                value={localFilters.serviceName}
                onChange={(e) => setLocalFilters({ ...localFilters, serviceName: e.target.value })}
                className="border border-border bg-transparent px-3 py-2 font-mono text-xs text-text-primary outline-none focus:border-accent transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-mono text-[9px] font-bold uppercase tracking-widest text-text-muted">ORIGIN HOST</label>
              <input
                type="text"
                placeholder="127.0.0.1"
                value={localFilters.ip}
                onChange={(e) => setLocalFilters({ ...localFilters, ip: e.target.value })}
                className="border border-border bg-transparent px-3 py-2 font-mono text-xs text-text-primary outline-none focus:border-accent transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-mono text-[9px] font-bold uppercase tracking-widest text-text-muted">HTTP METHOD</label>
              <select
                value={localFilters.method}
                onChange={(e) => setLocalFilters({ ...localFilters, method: e.target.value })}
                className="appearance-none border border-border bg-transparent px-3 py-2 font-mono text-xs text-text-primary outline-none focus:border-accent transition-colors"
              >
                <option value="">ANY METHOD</option>
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="PATCH">PATCH</option>
                <option value="DELETE">DELETE</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-mono text-[9px] font-bold uppercase tracking-widest text-text-muted">STATUS CODE</label>
              <input
                type="text"
                placeholder="e.g. 500"
                value={localFilters.statusCode}
                onChange={(e) => setLocalFilters({ ...localFilters, statusCode: e.target.value })}
                className="border border-border bg-transparent px-3 py-2 font-mono text-xs text-text-primary outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>
          
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-5">
             <div className="flex flex-col gap-2 md:col-span-2">
              <label className="font-mono text-[9px] font-bold uppercase tracking-widest text-text-muted">START TIME</label>
              <input
                type="datetime-local"
                value={localFilters.startTime}
                onChange={(e) => setLocalFilters({ ...localFilters, startTime: e.target.value })}
                className="border border-border bg-transparent px-3 py-2 font-mono text-xs text-text-primary outline-none focus:border-accent transition-colors"
              />
            </div>
             <div className="flex flex-col gap-2 md:col-span-2">
              <label className="font-mono text-[9px] font-bold uppercase tracking-widest text-text-muted">END TIME</label>
              <input
                type="datetime-local"
                value={localFilters.endTime}
                onChange={(e) => setLocalFilters({ ...localFilters, endTime: e.target.value })}
                className="border border-border bg-transparent px-3 py-2 font-mono text-xs text-text-primary outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
            <button
              onClick={handleClearFilters}
              className="font-mono text-[10px] font-bold uppercase tracking-widest text-text-muted transition-colors hover:text-text-primary"
            >
              CLEAR FILTERS
            </button>
            <button
              onClick={handleApplyFilters}
              className="flex items-center gap-2 bg-accent px-6 py-2.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-accent/90"
            >
              APPLY TELEMETRY FILTER <span className="text-lg leading-none">→</span>
            </button>
          </div>
        </div>
      </RevealWrapper>

      {/* Table Section */}
      <RevealWrapper delay={0.2}>
        <div className="border border-border bg-surface flex flex-col">
          <div className="flex items-center justify-between border-b border-border p-4">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
              </span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-text-primary">
                LIVE PIPELINE ACTIVE
              </span>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
              DISPLAYING {events.length > 0 ? ((page - 1) * limit) + 1 : 0} - {Math.min(page * limit, data?.total || 0)} OF {data?.total || 0} EVENTS
            </span>
          </div>

          <div className="flex-1 overflow-x-auto min-h-[400px]">
            {isLoading ? (
              <div className="flex h-64 items-center justify-center font-mono text-sm text-text-muted">
                Loading live traffic...
              </div>
            ) : error ? (
              <div className="flex h-64 items-center justify-center font-mono text-sm text-accent">
                Error loading live traffic data
              </div>
            ) : events.length === 0 ? (
              <div className="flex h-[400px] flex-col items-center justify-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-border">
                  <svg className="h-6 w-6 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="font-mono text-[14px] font-bold uppercase tracking-widest text-text-primary">
                  NO PACKET HISTORY
                </h3>
                <p className="mt-2 text-sm text-text-muted">
                  Start sending traffic to your API to see live telemetry.
                </p>
              </div>
            ) : (
                <table className="w-full text-left font-mono text-[11px]">
                  <thead className="border-b border-border bg-surface-alt text-[9px] text-text-muted">
                    <tr>
                      <th className="px-6 py-4 font-normal uppercase tracking-widest">TIMESTAMP</th>
                      <th className="px-6 py-4 font-normal uppercase tracking-widest">METHOD</th>
                      <th className="px-6 py-4 font-normal uppercase tracking-widest">ENDPOINT</th>
                      <th className="px-6 py-4 font-normal uppercase tracking-widest">STATUS</th>
                      <th className="px-6 py-4 font-normal uppercase tracking-widest">LATENCY</th>
                      <th className="px-6 py-4 font-normal uppercase tracking-widest">ORIGIN (IP)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {events.map((event, index) => (
                      <tr key={index} className="transition-colors hover:bg-surface-alt">
                        <td className="px-6 py-3 text-text-secondary whitespace-nowrap">
                          {new Date(event.timestamp).toLocaleString()}
                        </td>
                        <td className="px-6 py-3">
                          <span className={`inline-flex items-center justify-center border px-2 py-0.5 font-bold ${getMethodColor(event.method)}`}>
                            {event.method}
                          </span>
                        </td>
                        <td className="px-6 py-3 text-text-primary">{event.endpoint}</td>
                        <td className={`px-6 py-3 font-bold ${getStatusColor(event.statusCode)}`}>
                          {event.statusCode}
                        </td>
                        <td className="px-6 py-3 text-text-secondary">{event.latencyMs}ms</td>
                        <td className="px-6 py-3 text-text-secondary">{event.ip}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            )}
          </div>
          
          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-border p-4 bg-surface-alt">
                <button
                  onClick={() => handlePageChange(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="font-mono text-[10px] font-bold uppercase tracking-widest text-text-muted hover:text-text-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  ← PREVIOUS PAGE
                </button>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-text-primary">
                  PAGE {page} OF {totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="font-mono text-[10px] font-bold uppercase tracking-widest text-text-muted hover:text-text-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  NEXT PAGE →
                </button>
            </div>
          )}
        </div>
      </RevealWrapper>
    </div>
  );
}
