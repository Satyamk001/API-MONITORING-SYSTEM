import { AnimatePresence, motion, useInView } from 'framer-motion';
import type { ReactNode } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import SectionLabel from '@/components/shared/SectionLabel';
import { INTEGRATION_TABS } from '@/constants/integrations';

type StatCounterProps = {
  prefix?: string;
  target: number;
  suffix?: string;
  decimals?: number;
  label: string;
};

const codeTokenPattern =
  /(\/\/.*|#.*|https?:\/\/[^\s'"`]+|'[^']*'|"[^"]*"|\b\d+(?:\.\d+)?\b|\b[a-zA-Z_][\w-]*(?=\s*:))/g;

function easeOutCubic(value: number) {
  return 1 - Math.pow(1 - value, 3);
}

function AnimatedCounter({ prefix = '', target, suffix = '', decimals = 0, label }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) {
      return undefined;
    }

    let frame = 0;
    const duration = 1600;
    const startedAt = performance.now();

    const tick = (time: number) => {
      const progress = Math.min((time - startedAt) / duration, 1);
      setValue(target * easeOutCubic(progress));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, target]);

  return (
    <div ref={ref} className="px-8 py-4 first:pl-0 last:pr-0">
      <div className="font-display text-5xl font-extrabold uppercase text-text-primary">
        {prefix}
        {value.toFixed(decimals)}
        {suffix}
      </div>
      <div className="mt-1 font-mono text-xs uppercase tracking-widest text-text-muted">{label}</div>
    </div>
  );
}

function ProtocolIcon() {
  return <span className="h-2 w-2 bg-accent" aria-hidden="true" />;
}

function renderCodeLine(line: string, lineIndex: number) {
  const parts: ReactNode[] = [];
  let lastIndex = 0;

  line.replace(codeTokenPattern, (match, _group, _decimal, offset: number) => {
    if (offset > lastIndex) {
      parts.push(line.slice(lastIndex, offset));
    }

    const isComment = match.startsWith('//') || match.startsWith('#');
    const isUrl = match.includes('http://') || match.includes('https://');
    const isQuoted = match.startsWith('"') || match.startsWith("'");
    const isNumber = /^\d/.test(match);
    const isKey = /^[a-zA-Z_]/.test(match);

    let className = 'text-dark-panel-text';
    if (isComment) {
      className = 'text-[#546e7a] italic';
    } else if (isUrl) {
      className = 'text-[#82aaff]';
    } else if (isKey) {
      className = 'text-[#c792ea]';
    } else if (isNumber) {
      className = 'text-[#f78c6c]';
    } else if (isQuoted) {
      className = 'text-[#c3e88d]';
    }

    parts.push(
      <span key={`${lineIndex}-${offset}`} className={className}>
        {match}
      </span>,
    );
    lastIndex = offset + match.length;
    return match;
  });

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts.length > 0 ? parts : ' ';
}

function CodeBlock({ code }: { code: string }) {
  const lines = useMemo(() => code.split('\n'), [code]);

  return (
    <pre className="overflow-x-auto whitespace-pre p-6 font-mono text-sm leading-relaxed text-dark-panel-text selection:bg-accent selection:text-white">
      <code>
        {lines.map((line, index) => (
          <span key={`${index}-${line}`} className="block">
            {renderCodeLine(line, index)}
          </span>
        ))}
      </code>
    </pre>
  );
}

function IntegrationsSection() {
  const [activeTabId, setActiveTabId] = useState(INTEGRATION_TABS[0].id);
  const [copied, setCopied] = useState(false);
  const copyTimeoutRef = useRef<number | null>(null);
  const activeTab = useMemo(
    () => INTEGRATION_TABS.find((tab) => tab.id === activeTabId) ?? INTEGRATION_TABS[0],
    [activeTabId],
  );

  useEffect(() => {
    setCopied(false);
  }, [activeTabId]);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyCode = async () => {
    await navigator.clipboard.writeText(activeTab.code);
    setCopied(true);

    if (copyTimeoutRef.current) {
      window.clearTimeout(copyTimeoutRef.current);
    }

    copyTimeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 1600);
  };

  return (
    <section id="integrations" className="border-t border-border bg-background px-8 py-24 lg:px-16 xl:px-24">
      <div className="mb-12">
        <SectionLabel number="04" text="UNIVERSAL INGESTION PROTOCOL V1.2" />

        <h2 className="font-display text-6xl font-extrabold uppercase leading-none lg:text-8xl">
          <span className="text-text-primary">Agnostic</span>
          <span className="text-text-secondary">
            {' '}
            Integration<span className="text-accent">.</span>
          </span>
        </h2>

        <p className="mt-6 max-w-sm border-l-2 border-accent pl-4 text-sm leading-relaxed text-text-muted">
          APIScope is language-independent. Whether your system is built in Node, Go, Python, or
          Rust, our protocol speaks the universal language of HTTP.
        </p>
      </div>

      <div className="flex flex-col border border-border lg:flex-row">
        <aside className="bg-background lg:w-[22%] lg:border-r lg:border-border">
          <div className="border-b border-border px-6 py-4 font-mono text-[10px] uppercase tracking-widest text-text-muted">
            Protocol Stacks
          </div>
          <div>
            {INTEGRATION_TABS.map((tab) => {
              const isActive = tab.id === activeTab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={[
                    'block w-full border-b border-border px-6 py-5 text-left transition-colors duration-200',
                    isActive ? 'border-l-2 border-l-accent bg-surface' : 'hover:bg-surface-alt',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'block text-sm font-medium',
                      isActive ? 'text-accent' : 'text-text-primary',
                    ].join(' ')}
                  >
                    {tab.label}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    {tab.sublabel}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="flex flex-col border-t border-border px-8 py-8 lg:w-[35%] lg:border-r lg:border-t-0 lg:border-border">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text-primary">
              <ProtocolIcon />
              <span>Protocol: Universal_Rest_V1.Json</span>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-accent">
              <span aria-hidden="true">●</span> Language Agnostic
            </div>
          </div>

          <div>
            <div className="mb-3 font-mono text-[10px] uppercase tracking-wide text-text-muted">
              How It Works
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={activeTab.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.2 }}
                className="text-sm leading-relaxed text-text-secondary"
              >
                {activeTab.howItWorks}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="mt-6 border border-dashed border-border p-5">
            <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-text-muted">
              The Ingestion Rule
            </div>
            <p className="text-sm italic text-text-primary">If it speaks HTTP, it speaks APIScope.</p>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="font-mono text-[10px] uppercase tracking-widest">
                <span className="block text-text-muted">Method</span>
                <span className="text-accent">Post</span>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-widest">
                <span className="block text-text-muted">Payload</span>
                <span className="text-accent">Json</span>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-border pt-5">
            <div className="bg-dark-panel px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-dark-panel-text">
              <span aria-hidden="true">▶</span> Works With: Go, Rust, Ruby, PHP, Java & More.
            </div>
          </div>
        </div>

        <div className="flex min-h-[460px] flex-col overflow-hidden border-t border-border bg-dark-panel lg:w-[43%] lg:border-t-0">
          <div className="flex items-center justify-between gap-4 border-b border-[#2a2a2a] bg-[#1a1a1a] px-5 py-3">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#888]">
              Runtime Sample / {activeTab.label}
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className="grid h-9 w-9 place-items-center border border-[#333] text-[#888] transition-colors duration-150 hover:border-accent hover:bg-[#202020] hover:text-accent"
              aria-label={copied ? 'Code copied' : 'Copy code'}
              title={copied ? 'Copied' : 'Copy code'}
            >
              {copied ? (
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                >
                  <rect x="9" y="9" width="11" height="11" />
                  <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
                </svg>
              )}
            </button>
          </div>
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <CodeBlock code={activeTab.code} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[#2a2a2a] px-6 py-3">
            <div className="flex flex-wrap gap-4 font-mono text-[10px] uppercase tracking-widest text-[#666]">
              <span>Secure Ingestion</span>
              <span>◈ Any Architecture</span>
            </div>
            <a
              href="/docs"
              className="font-mono text-[10px] uppercase tracking-widest text-accent transition-[filter] hover:brightness-125"
            >
              View Full API Spec ↗
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
        <AnimatedCounter prefix="< " target={2} suffix="MS" label="Middleware overhead" />
        <AnimatedCounter target={202} label="Accepted status code" />
        <AnimatedCounter target={30} suffix=" DAY" label="TTL event retention" />
      </div>
    </section>
  );
}

export default IntegrationsSection;
