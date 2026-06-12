import type { ReactNode } from 'react';

type BadgeVariant = 'orange' | 'outline' | 'dark' | 'green';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  orange: 'bg-accent text-white',
  outline: 'border border-border text-text-muted',
  dark: 'bg-dark-panel text-dark-panel-text',
  green: 'border border-green-600 text-green-600',
};

function Badge({ children, variant = 'outline', className = '' }: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-none px-2.5 py-1 font-mono text-xs uppercase tracking-wider',
        variantClasses[variant],
        className,
      ].join(' ')}
    >
      {children}
    </span>
  );
}

export default Badge;
