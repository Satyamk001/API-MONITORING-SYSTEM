import type { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

function Section({ children, className = '', id }: SectionProps) {
  return (
    <section id={id} className={['w-full px-8 py-24 lg:px-16 xl:px-24', className].join(' ')}>
      {children}
    </section>
  );
}

export default Section;
