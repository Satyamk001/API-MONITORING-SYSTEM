import { motion } from 'framer-motion';
import { StatCard } from '@/components/dashboard/StatCard';
import { BarChart } from '@/components/dashboard/BarChart';
import { EndpointTable } from '@/components/dashboard/EndpointTable';
import SectionLabel from '@/components/shared/SectionLabel';
import RevealWrapper from '@/components/animations/RevealWrapper';
import { useDashboard } from '@/hooks/useDashboard';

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

export default function DashboardPage() {
  const { data, isLoading, error } = useDashboard();

  if (isLoading) {
    return <div className="flex h-64 items-center justify-center font-mono text-sm text-text-muted">Loading telemetry data...</div>;
  }

  if (error || !data) {
    return <div className="flex h-64 items-center justify-center font-mono text-sm text-accent">Error loading telemetry data</div>;
  }

  const stats = data.stats || { totalHits: 0, errorHits: 0, avgLatency: "0" };
  const recentActitivy = data.recentActitivy || [];
  const topEndpoints = data.topEndpoints || [];

  // Generate some fake sparkline data for the demo cards based on the recentActivity
  const successHistory = recentActitivy.map(a => a.totalHits).slice(-15);
  const errorHistory = recentActitivy.map(a => a.errorHits).slice(-15);

  return (
    <div className="space-y-12 pb-12">
      {/* Header */}
      <RevealWrapper>
        <div>
          <SectionLabel number="01" text="TELEMETRY" />
          <div className="font-display text-5xl font-extrabold uppercase leading-[0.8] xl:text-6xl mb-4">
            <div className="text-text-primary">Performance</div>
            <div className="text-text-secondary">Metrics<span className="text-accent">.</span></div>
          </div>
          <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
            Real-time telemetry and ingestion metrics for your production infrastructure.
          </p>
        </div>
      </RevealWrapper>

      {/* Top Stats */}
      <RevealWrapper delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-3">
          <div className="md:border-r border-border">
            <StatCard 
              title="01 // Total Traffic"
              value={stats.totalHits.toLocaleString()}
              unit="HITS"
              subtitle="SYSTEM-WIDE INBOUND"
            >
              <Sparkline values={successHistory} />
            </StatCard>
          </div>
          <div className="md:border-r border-border border-t md:border-t-0">
            <StatCard 
              title="02 // Response Time"
              value={parseFloat(stats.avgLatency).toFixed(0)}
              unit="MS AVG"
              subtitle="MEAN PROCESSING LATENCY"
            >
              <Sparkline values={[42, 38, 45, 52, 40, 39, 44, 48, 42, 40, 45, 41, 43, 38, 41]} />
            </StatCard>
          </div>
          <div className="border-t md:border-t-0 border-border">
            <StatCard 
              title="03 // System Errors"
              value={stats.errorHits.toLocaleString()}
              unit="FAILURES"
              subtitle="ACTIVE EXCEPTION VELOCITY"
              variant="error"
            >
              <Sparkline values={errorHistory} color="stroke-[#c73d25]" />
            </StatCard>
          </div>
        </div>
      </RevealWrapper>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-border pt-12">
        <RevealWrapper delay={0.2}>
          <div>
            <SectionLabel number="02" text="SUCCESS THROUGHPUT" />
            <BarChart 
              data={recentActitivy}
              variant="success"
              title="TELEMETRY 01"
              subtitle="INGESTION"
            />
          </div>
        </RevealWrapper>
        
        <RevealWrapper delay={0.3}>
          <div>
            <SectionLabel number="03" text="ERROR VELOCITY" />
            <BarChart 
              data={recentActitivy}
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
