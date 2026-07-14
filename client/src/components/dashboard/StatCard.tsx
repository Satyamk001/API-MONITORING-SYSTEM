import { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  subtitle: string;
  variant?: 'default' | 'error' | 'warning';
  children?: ReactNode; // For passing sparklines
}

export function StatCard({ title, value, unit, subtitle, variant = 'default', children }: StatCardProps) {
  const valueColor = {
    default: 'text-text-primary',
    error: 'text-accent',
    warning: 'text-status-warning'
  }[variant];

  return (
    <div className="border border-border bg-surface p-6 min-h-[160px] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[9px] uppercase tracking-widest text-text-muted">{title}</span>
      </div>
      
      <div className="mb-2 truncate font-display text-4xl font-extrabold uppercase">
        <span className={valueColor}>{value}</span>
        {unit && <span className="ml-2 text-xl text-accent">{unit}</span>}
      </div>
      
      <div className="font-mono text-[9px] uppercase tracking-widest text-text-muted flex-1">
        {subtitle}
      </div>

      {children && (
        <div className="mt-4 -mx-2 -mb-2">
          {children}
        </div>
      )}
    </div>
  );
}
