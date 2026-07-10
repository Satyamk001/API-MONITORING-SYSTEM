import { useState } from 'react';
import { DashboardResponseData } from '@/constants/demoData';

interface BarChartProps {
  data: DashboardResponseData['recentActivity'];
  variant: 'success' | 'error';
  title: string;
  subtitle: string;
}

export function BarChart({ data, variant, title, subtitle }: BarChartProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  // Take last 24 points and reverse to chronological order
  const chartData = [...data].slice(0, 24).reverse();
  
  const maxVal = Math.max(...chartData.map(d => variant === 'success' ? d.totalHits : d.errorHits));
  const maxDisplay = maxVal <= 0
    ? 10
    : maxVal <= 10
        ? Math.ceil(maxVal / 2) * 2
        : maxVal <= 100
            ? Math.ceil(maxVal / 10) * 10
            : maxVal <= 1000
                ? Math.ceil(maxVal / 100) * 100
                : Math.ceil(maxVal / 1000) * 1000;

  return (
    <div className="flex flex-col border border-border bg-surface h-[360px]">
      {/* Dark Panel Header Bar */}
      <div className="flex items-center justify-between border-b border-border bg-dark-panel px-5 py-3">
        <div className="font-mono text-[9px] uppercase tracking-widest text-dark-panel-text">
          {subtitle} // {title}
        </div>
        <div className="flex items-center gap-2">
          <span className={`h-1.5 w-1.5 ${variant === 'success' ? 'bg-accent' : 'bg-accent-deep'}`} />
          <span className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
            {variant === 'success' ? 'ACTIVE HITS ◆' : 'EXCEPTIONS ✕'}
          </span>
        </div>
      </div>

      <div className="relative flex-1 p-6 pb-8">
        {/* Y-axis lines */}
        <div className="absolute inset-0 px-6 py-6 flex flex-col justify-between">
          {[maxDisplay, maxDisplay / 2, 0].map((val, i) => (
            <div key={i} className="flex items-center gap-4 w-full">
              <span className="w-8 shrink-0 text-right font-mono text-[9px] text-text-muted">{val.toLocaleString()}</span>
              <div className="h-px flex-1 border-t border-dashed border-border" />
            </div>
          ))}
        </div>

        {/* Bars */}
        <div className="absolute inset-0 px-6 py-6 left-12 flex items-end gap-1.5">
          {chartData.map((point, idx) => {
            const val = variant === 'success' ? point.totalHits : point.errorHits;
            const height = maxVal === 0 ? 0 : (val / maxDisplay) * 100;
            const isHovered = hoverIdx === idx;
            
            return (
              <div
                key={idx}
                className="relative flex h-full flex-1 items-end"
                onMouseEnter={() => setHoverIdx(idx)}
                onMouseLeave={() => setHoverIdx(null)}
              >
                <div 
                  className={`w-full transition-colors duration-150 ${variant === 'success' ? 'bg-chart-success' : 'bg-chart-error'} ${isHovered ? 'opacity-100' : 'opacity-90'}`}
                  style={{ height: `${Math.max(height, 2)}%` }}
                />
                
                {/* Tooltip matching dark panel aesthetic */}
                {isHovered && (
                  <div className="absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 w-32 border border-border bg-dark-panel p-3 shadow-2xl">
                    <div className="mb-2 border-b border-dark-panel-border pb-2 font-mono text-[9px] uppercase tracking-widest text-text-muted">
                      {new Date(point.timeBucket).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`h-1.5 w-1.5 ${variant === 'success' ? 'bg-accent' : 'bg-accent-deep'}`} />
                      <span className="font-mono text-[10px] uppercase text-dark-panel-text font-bold">
                        {variant === 'success' ? 'HITS' : 'ERRORS'}
                      </span>
                      <span className="ml-auto font-mono text-[10px] text-dark-panel-text">
                        {val.toLocaleString()}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
