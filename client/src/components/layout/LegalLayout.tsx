import { ReactNode } from 'react';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';

interface LegalLayoutProps {
  children: ReactNode;
  title: string;
  lastUpdated?: string;
}

function LegalLayout({ children, title, lastUpdated }: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-background selection:bg-accent/20">
      <Navbar />
      
      <main className="px-8 py-24 lg:px-16 lg:py-32 xl:px-24">
        <div className="mx-auto max-w-3xl">
          <header className="mb-16 border-b border-border pb-8">
            <h1 className="font-display text-4xl font-extrabold uppercase text-text-primary md:text-5xl">
              {title}<span className="text-accent">.</span>
            </h1>
            {lastUpdated && (
              <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-text-muted">
                LAST UPDATED: {lastUpdated}
              </p>
            )}
          </header>
          
          <div className="prose prose-sm md:prose-base prose-neutral max-w-none 
                          prose-headings:font-display prose-headings:font-extrabold prose-headings:uppercase 
                          prose-h2:text-text-primary prose-h3:text-text-secondary 
                          prose-p:text-text-muted prose-p:leading-relaxed
                          prose-a:text-accent prose-a:no-underline hover:prose-a:underline
                          prose-strong:text-text-primary
                          prose-code:font-mono prose-code:text-[13px] prose-code:bg-surface-alt prose-code:px-1.5 prose-code:py-0.5 prose-code:font-normal prose-code:text-text-primary
                          prose-pre:bg-[#1a1a1a] prose-pre:text-white prose-pre:rounded-none prose-pre:border prose-pre:border-border">
            {children}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default LegalLayout;
