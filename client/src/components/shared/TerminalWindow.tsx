import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';

interface TerminalWindowProps {
  children: ReactNode;
  language?: string;
  title?: string;
}

function TerminalWindow({ children, language = 'bash', title }: TerminalWindowProps) {
  const [copied, setCopied] = useState(false);
  const copyTimeoutRef = useRef<number | null>(null);
  const copyText = useMemo(() => (typeof children === 'string' ? children : ''), [children]);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (!copyText) {
      return;
    }

    await navigator.clipboard.writeText(copyText);
    setCopied(true);

    if (copyTimeoutRef.current) {
      window.clearTimeout(copyTimeoutRef.current);
    }

    copyTimeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 1600);
  };

  return (
    <div className="not-prose my-6 overflow-hidden border border-border bg-[#141414]">
      {/* Terminal Header */}
      <div className="flex items-center justify-between gap-4 border-b border-[#2a2a2a] bg-[#1a1a1a] px-4 py-2">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 bg-accent" />
          <div className="h-2.5 w-2.5 bg-[#f59e0b]" />
          <div className="h-2.5 w-2.5 bg-border-strong" />
        </div>
        <div className="flex min-w-0 items-center gap-3">
          <div className="truncate font-mono text-[10px] uppercase tracking-widest text-[#888]">
            {title || language}
          </div>
          <button
            type="button"
            onClick={handleCopy}
            disabled={!copyText}
            className="grid h-8 w-8 shrink-0 place-items-center border border-[#333] text-[#888] transition-colors duration-150 hover:border-accent hover:bg-[#202020] hover:text-accent disabled:pointer-events-none disabled:opacity-40"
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
      </div>
      
      {/* Terminal Content */}
      <div className="p-4 overflow-x-auto">
        <pre className="!m-0 !bg-transparent !p-0 !border-0 font-mono text-[13px] leading-relaxed !text-[#e0e0d8] selection:bg-accent selection:text-white">
          <code className="!bg-transparent !p-0 font-normal !text-[#e0e0d8]">{children}</code>
        </pre>
      </div>
    </div>
  );
}

export default TerminalWindow;
