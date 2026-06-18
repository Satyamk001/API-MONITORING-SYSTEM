import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@/components/shared/Button';
import RequestAccessDialog from '@/components/shared/RequestAccessDialog';
import { NAV_ITEMS } from '@/constants/navigation';

function Navbar() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash);

    syncHash();
    window.addEventListener('hashchange', syncHash);

    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  return (
    <header className="fixed left-0 top-0 z-50 h-16 w-full border-b border-border bg-background">
      <div className="grid h-full w-full grid-cols-[1fr_auto] items-center px-5 sm:px-8 md:grid-cols-[auto_1fr_auto] lg:px-16 xl:px-24">
        <a
          href="/"
          className="group flex h-full items-center border-r border-border pr-5 sm:pr-8"
          aria-label="APIScope home"
        >
          <span className="grid h-8 w-8 place-items-center border border-text-primary bg-text-primary font-display text-lg font-bold uppercase leading-none text-background transition-colors duration-150 group-hover:border-accent group-hover:bg-accent">
            A
          </span>
          <span className="ml-3 flex flex-col leading-none">
            <span className="font-display text-xl font-bold uppercase tracking-normal text-text-primary">
              APISCOPE<span className="text-accent">.</span>
            </span>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-widest text-text-muted">
              Event Pipeline
            </span>
          </span>
        </a>

        <nav
          className="mx-6 hidden h-10 items-center justify-self-center border border-border bg-surface-alt md:flex"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={[
                'group relative flex h-full items-center border-r border-border px-4 font-mono text-[10px] uppercase tracking-widest transition-colors duration-150 last:border-r-0 lg:px-5',
                activeHash === item.href
                  ? 'bg-background text-text-primary'
                  : 'text-text-muted hover:bg-background hover:text-text-primary',
              ].join(' ')}
            >
              <span
                className={[
                  'mr-2 h-1.5 w-1.5 bg-border-strong transition-colors duration-150',
                  activeHash === item.href ? 'bg-accent' : 'group-hover:bg-accent',
                ].join(' ')}
                aria-hidden="true"
              />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden h-full items-center border-l border-border pl-5 md:flex lg:pl-8">
          <div className="mr-5 hidden flex-col items-end leading-none xl:flex">
            <span className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
              System
            </span>
            <span className="mt-1 flex items-center font-mono text-[10px] uppercase tracking-widest text-text-primary">
              <span className="mr-2 h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              Live
            </span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
            Login
          </Button>
          <Button variant="primary" size="sm" className="ml-4" onClick={() => setDialogOpen(true)}>
            Request Access
          </Button>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center justify-self-end border border-border bg-surface-alt transition-colors duration-150 hover:border-text-primary md:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span className="flex w-[18px] flex-col gap-1.5">
            <span className="h-px w-full bg-text-primary transition-colors duration-150" />
            <span className="h-px w-full bg-accent transition-colors duration-150" />
            <span className="h-px w-full bg-text-primary transition-colors duration-150" />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden border-b border-border bg-background md:hidden"
          >
            <nav className="px-5 py-5 sm:px-8" aria-label="Mobile navigation">
              <div className="mb-4 grid grid-cols-2 border border-border bg-surface-alt">
                <div className="border-r border-border p-4">
                  <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
                    System
                  </p>
                  <p className="mt-2 flex items-center font-mono text-[10px] uppercase tracking-widest text-text-primary">
                    <span className="mr-2 h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                    Live
                  </p>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
                    Mode
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-text-primary">
                    Monitor
                  </p>
                </div>
              </div>

              <div className="border border-border bg-surface">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={[
                    'group flex items-center border-b border-border px-4 py-4 font-mono text-xs uppercase tracking-widest transition-colors duration-150 last:border-b-0',
                    activeHash === item.href
                      ? 'bg-surface-alt text-text-primary'
                      : 'text-text-muted hover:bg-surface-alt hover:text-text-primary',
                  ].join(' ')}
                  onClick={() => setMobileOpen(false)}
                >
                  <span
                    className={[
                      'mr-3 h-1.5 w-1.5 bg-border-strong transition-colors duration-150',
                      activeHash === item.href ? 'bg-accent' : 'group-hover:bg-accent',
                    ].join(' ')}
                    aria-hidden="true"
                  />
                  {item.label}
                </a>
              ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
                  Login
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    setDialogOpen(true);
                    setMobileOpen(false);
                  }}
                >
                  Request Access
                </Button>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <RequestAccessDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </header>
  );
}

export default Navbar;
