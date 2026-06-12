import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={[
        'rounded-none border border-border bg-surface',
        hover ? 'transition-shadow hover:border-border-strong hover:shadow-card-hover' : '',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
}

export default Card;
