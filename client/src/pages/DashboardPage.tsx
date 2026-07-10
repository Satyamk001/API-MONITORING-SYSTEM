import { useState } from 'react';
import { StatCard } from '@/components/dashboard/StatCard';
import { BarChart } from '@/components/dashboard/BarChart';
import { EndpointTable } from '@/components/dashboard/EndpointTable';
import SectionLabel from '@/components/shared/SectionLabel';
import RevealWrapper from '@/components/animations/RevealWrapper';
import { useDashboard } from '@/hooks/useDashboard';
import { useAuth } from '@/app/auth/AuthContext';
import { useOrganizations } from '@/hooks/useOrganizations';
import { useOrgDetails } from '@/hooks/useOrgDetails';
import { useTimeWindow } from '@/app/TimeWindowContext';

function Sparkline({ values, color = 'stroke-accent' }: { values: number[], color?: string }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = Math.max(max - min, 1);

  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 100;
      const y = 100 - ((value - min) / range) * 100;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-12 w-full" aria-hidden="true">
      <path d="M0 100H100M0 50H100M0 0H100" className="stroke-border" strokeWidth="1" strokeDasharray="2 4" />
      <polyline points={points} fill="none" className={color} strokeWidth="2" />
      <circle cx="100" cy={points.split(' ').at(-1)?.split(',')[1]} r="2" className={color.replace('stroke-', 'fill-')} />
    </svg>
  );
}

function OrgSelector({ selectedClientId, onSelect }: { selectedClientId: string | undefined; onSelect: (id: string | undefined) => void }) {
  const { data: orgs } = useOrganizations();

  return (
    <div className="flex items-center gap-4 border border-border bg-dark-panel px-5 py-3 mb-8">
      <span className="font-mono text-[9px] uppercase tracking-widest text-dark-panel-text">
        FILTER // ORGANIZATION
      </span>
      <div className="w-px h-4 bg-dark-panel-border" />
      <select
        value={selectedClientId || ''}
        onChange={e => onSelect(e.target.value || undefined)}
        className="flex-1 max-w-xs border border-dark-panel-border bg-dark-panel px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-dark-panel-text outline-none focus:border-text-primary appearance-none transition-colors"
      >
        <option value="">ALL ORGANIZATIONS</option>
        {orgs?.map(org => (
          <option key={org._id} value={org._id}>{org.name}</option>
        ))}
      </select>
      {selectedClientId && (
        <button
          onClick={() => onSelect(undefined)}
          className="font-mono text-[9px] uppercase tracking-widest text-accent hover:text-text-primary focus:outline-none focus:underline transition-colors"
        >
          Clear
        </button>
      )}
    </div>
  );
}

function OrgContextBanner({ clientId }: { clientId: string }) {
  const { data: org } = useOrgDetails(clientId);

  return (
    <div className="flex items-center gap-4 border border-border bg-dark-panel px-5 py-3 mb-8">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping bg-accent opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 bg-accent" />
      </span>
      <span className="font-mono text-[9px] uppercase tracking-widest text-dark-panel-text">
        ORG: <span className="text-accent font-bold">{org?.name || '...'}</span>
      </span>
      {org?.slug && (
        <>
          <div className="w-px h-4 bg-dark-panel-border" />
          <span className="font-mono text-[8px] uppercase tracking-widest text-dark-panel-text opacity-50">
            /{org.slug}
          </span>
        </>
      )}
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const isSuperAdmin = user?.role === 'super_admin';
  const isClientUser = user?.role === 'client_admin' || user?.role === 'client_viewer';

  const [selectedClientId, setSelectedClientId] = useState<string | undefined>(undefined);

  const dashboardClientId = isSuperAdmin ? selectedClientId : undefined;
  const { data, isLoading, error } = useDashboard(dashboardClientId);

  const { window } = useTimeWindow();

  if (isLoading) {
    return (
      <div className="space-y-12 pb-12 animate-pulse">
        <div className="space-y-4">
          <div className="h-3 w-24 bg-border" />
          <div className="h-10 w-64 bg-border" />
          <div className="h-3 w-80 bg-border" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3">
          {[0, 1, 2].map(i => (
            <div key={i} className="border border-border bg-surface p-6 min-h-[160px]">
              <div className="h-2 w-20 bg-border mb-4" />
              <div className="h-8 w-24 bg-border mb-2" />
              <div className="h-2 w-32 bg-border" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-border pt-12">
          <div className="border border-border bg-surface h-[360px]" />
          <div className="border border-border bg-surface h-[360px]" />
        </div>
        <div className="border-t border-border pt-12">
          <div className="border border-border bg-surface h-[300px]" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-4">
        <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
          Failed to load telemetry data
        </span>
        <button
          onClick={() => globalThis.location.reload()}
          className="border border-border bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-text-primary hover:border-border-strong focus:outline-none focus:border-text-primary transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  const stats = data.stats || { totalHits: 0, errorHits: 0, avgLatency: 0 };
  const recentActivity = data.recentActivity || [];
  const topEndpoints = data.topEndpoints || [];

  const successHistory = recentActivity.map(a => a.totalHits).slice(-15);
  const errorHistory = recentActivity.map(a => a.errorHits).slice(-15);
  const latencyHistory = recentActivity.map(a => parseFloat(a.avgLatency) || 0).slice(-15);

  const windowLabel = window === '1h' ? 'LAST HOUR' : window === '24h' ? 'LAST 24 HOURS' : 'LAST 7 DAYS';

  return (
    <div className="space-y-12 pb-12">
      {/* Header */}
      <RevealWrapper>
        <div>
          <SectionLabel text="TELEMETRY" />
          <div className="font-display text-4xl font-bold uppercase leading-[0.9] mb-4">
            <div className="text-text-primary">Performance</div>
            <div className="text-text-secondary">Metrics<span className="text-accent">.</span></div>
          </div>
          <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
            Telemetry and ingestion metrics for your production infrastructure // {windowLabel}
          </p>
        </div>
      </RevealWrapper>

      {/* Org Selector for super_admin */}
      {isSuperAdmin && (
        <RevealWrapper delay={0.05}>
          <OrgSelector selectedClientId={selectedClientId} onSelect={setSelectedClientId} />
        </RevealWrapper>
      )}

      {/* Org Context for client users */}
      {isClientUser && user?.clientId && (
        <RevealWrapper delay={0.05}>
          <OrgContextBanner clientId={user.clientId} />
        </RevealWrapper>
      )}

      {/* Top Stats */}
      <RevealWrapper delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-3">
          <div className="md:border-r border-border">
            <StatCard
              title="Total Traffic"
              value={stats.totalHits.toLocaleString()}
              unit="HITS"
              subtitle="SYSTEM-WIDE INBOUND"
            >
              <Sparkline values={successHistory} />
            </StatCard>
          </div>
          <div className="md:border-r border-border border-t md:border-t-0">
            <StatCard
              title="Response Time"
              value={Number(stats.avgLatency || 0).toFixed(0)}
              unit="MS AVG"
              subtitle="MEAN PROCESSING LATENCY"
            >
              <Sparkline values={latencyHistory} />
            </StatCard>
          </div>
          <div className="border-t md:border-t-0 border-border">
            <StatCard
              title="System Errors"
              value={stats.errorHits.toLocaleString()}
              unit="FAILURES"
              subtitle="ACTIVE EXCEPTION VELOCITY"
              variant="error"
            >
              <Sparkline values={errorHistory} color="stroke-accent-deep" />
            </StatCard>
          </div>
        </div>
      </RevealWrapper>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-border pt-12">
        <RevealWrapper delay={0.2}>
          <div>
            <SectionLabel text="SUCCESS THROUGHPUT" />
            <BarChart
              data={recentActivity}
              variant="success"
              title="TELEMETRY 01"
              subtitle="INGESTION"
            />
          </div>
        </RevealWrapper>

        <RevealWrapper delay={0.3}>
          <div>
            <SectionLabel text="ERROR VELOCITY" />
            <BarChart
              data={recentActivity}
              variant="error"
              title="TELEMETRY 02"
              subtitle="EXCEPTIONS"
            />
          </div>
        </RevealWrapper>
      </div>

      {/* Table */}
      <div className="border-t border-border pt-12">
        <EndpointTable endpoints={topEndpoints} />
      </div>
    </div>
  );
}
