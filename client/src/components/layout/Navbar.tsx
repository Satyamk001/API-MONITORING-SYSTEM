import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import Button from '@/components/shared/Button';
import { NAV_ITEMS } from '@/constants/navigation';

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 h-14 w-full border-b border-border bg-background">
      <div className="flex h-full w-full items-center justify-between px-8 lg:px-16 xl:px-24">
        <a
          href="/"
          className="font-display text-xl font-bold uppercase text-text-primary"
          aria-label="APIScope home"
        >
          APISCOPE<span className="text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-xs uppercase tracking-widest text-text-muted transition-colors duration-150 hover:text-text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="sm">
            Login
          </Button>
          <Button variant="primary" size="sm">
            Request Access
          </Button>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center md:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span className="flex w-[18px] flex-col gap-1.5">
            <span className="h-px w-full bg-text-primary" />
            <span className="h-px w-full bg-text-primary" />
            <span className="h-px w-full bg-text-primary" />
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
            className="overflow-hidden border-b border-border bg-surface md:hidden"
          >
            <nav className="flex flex-col gap-5 px-8 py-6" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-mono text-xs uppercase tracking-widest text-text-muted transition-colors duration-150 hover:text-text-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex flex-col items-start gap-4 border-t border-border pt-5">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
                <Button variant="primary" size="sm">
                  Request Access
                </Button>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
