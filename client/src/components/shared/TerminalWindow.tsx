import { ReactNode } from 'react';

interface TerminalWindowProps {
  children: ReactNode;
  language?: string;
  title?: string;
}

function TerminalWindow({ children, language = 'bash', title }: TerminalWindowProps) {
  return (
    <div className="my-6 overflow-hidden border border-border bg-[#141414] shadow-sm">
      {/* Terminal Header */}
      <div className="flex items-center justify-between border-b border-[#2a2a2a] bg-[#1a1a1a] px-4 py-2">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        </div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-[#888]">
          {title || language}
        </div>
      </div>
      
      {/* Terminal Content */}
      <div className="p-4 overflow-x-auto">
        <pre className="!m-0 !bg-transparent !p-0 !border-0 text-[13px] leading-relaxed text-[#e0e0d8] font-mono">
          <code className="!bg-transparent !p-0 font-normal">{children}</code>
        </pre>
      </div>
    </div>
  );
}

export default TerminalWindow;
