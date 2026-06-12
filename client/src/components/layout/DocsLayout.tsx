import { ReactNode } from 'react';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';

interface Section {
  id: string;
  title: string;
}

interface DocsLayoutProps {
  children: ReactNode;
  sections: Section[];
  activeSection: string;
}

function DocsLayout({ children, sections, activeSection }: DocsLayoutProps) {
  return (
    <div className="min-h-screen bg-background selection:bg-accent/20">
      <Navbar />
      
      <div className="mx-auto flex max-w-7xl flex-col lg:flex-row">
        {/* Sidebar Navigation */}
        <aside className="w-full shrink-0 border-b border-border lg:w-64 lg:border-b-0 lg:border-r">
          <div className="sticky top-0 p-8 lg:p-12 lg:pt-32">
            <h2 className="mb-6 font-mono text-[10px] uppercase tracking-widest text-text-muted">
              ON THIS PAGE
            </h2>
            <nav className="flex flex-col gap-3">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={`font-mono text-xs tracking-wider transition-colors duration-150 ${
                    activeSection === section.id
                      ? 'font-semibold text-accent'
                      : 'text-text-muted hover:text-text-primary'
                  }`}
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="min-w-0 flex-1 px-8 py-16 lg:px-16 lg:py-32 xl:px-24">
          <div className="mx-auto max-w-3xl">
            {children}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default DocsLayout;
